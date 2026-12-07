"""Exercise site selection and rollback without touching a host Nginx installation."""
import importlib.util
import sys
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

MODULE = Path(__file__).with_name('nginx-route.py')
spec = importlib.util.spec_from_file_location('nginx_route', MODULE)
route = importlib.util.module_from_spec(spec)
spec.loader.exec_module(route)

SITE = '''server { listen 80; server_name cedar.show; return 301 https://$host$request_uri; }
server {
    listen [::]:443 ssl;
    server_name "cedar.show" www.cedar.show;
    location = /react/mcp { proxy_pass http://react; }
    location / { add_header X-Example "quoted # and }"; }
}
server { listen 443 ssl; server_name maple.show; }
'''


class NginxRouteTest(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.path = Path(directory.name) / 'cedar'
        self.path.write_text(SITE)
        self.path.chmod(0o640)
        self.link = self.path.with_name('enabled')
        self.link.symlink_to(self.path)
        for mocked in [
            patch.object(sys, 'argv', ['nginx-route.py']),
            patch.object(route.subprocess, 'check_output', return_value=f'# configuration file {self.link}:\n'.encode()),
        ]:
            mocked.start()
            self.addCleanup(mocked.stop)

    def test_scoped_and_repeatable(self):
        with patch.object(route.subprocess, 'run') as run:
            route.main()
            route.main()
        self.assertEqual(self.path.read_text(), SITE.replace('server {\n', 'server {' + route.ROUTE + '\n', 1))
        self.assertEqual(run.call_count, 2)
        self.assertTrue(self.link.is_symlink())
        self.assertEqual(self.path.stat().st_mode & 0o777, 0o640)

    def test_restores_site_on_reload_failure(self):
        with patch.object(route.subprocess, 'run', side_effect=[None, subprocess.CalledProcessError(1, 'reload'), None, None]):
            with self.assertRaises(subprocess.CalledProcessError):
                route.main()
        self.assertEqual(self.path.read_text(), SITE)

    def test_shared_or_ambiguous_site_requires_resolution(self):
        for text in [SITE.replace('www.cedar.show', 'maple.show'), SITE + SITE]:
            self.path.write_text(text)
            with self.assertRaises(SystemExit):
                route.main()
            self.assertEqual(self.path.read_text(), text)


if __name__ == '__main__':
    unittest.main()
