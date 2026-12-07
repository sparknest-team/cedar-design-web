import { translateNavigation } from './i18n/navigation'
import { hopeTheme } from 'vuepress-theme-hope'

import { zhNavBar } from './configs/navbar/index'
import { enSideBar, zhSideBar } from './configs/sidebar/index'

const hostname = process.env.HOSTNAME ?? 'https://xxx.com/pages/cedar-design-web'

export default hopeTheme(
  {
    hostname,
    pageInfo: false,

    author: {
      name: '孟帅、吴甲明',
    },

    logo: '/logo.svg',

    repo: 'https://github.com/sparknest-team/cedar-design-web',

    navbarLayout: {
      start: ['Brand'],
      center: ['Links'],
      end: [],
    },

    // docsDir: 'demo/theme-docs/src',

    locales: {
      '/en-US/': {
        selectLanguageName: 'English',
        navbar: translateNavigation(zhNavBar),
        sidebar: enSideBar,
        prevLink: false, nextLink: false,
      },
      '/zh-CN/': {
        selectLanguageName: '简体中文',
        // Navbar
        navbar: zhNavBar,

        // Sidebar
        sidebar: zhSideBar,

        prevLink: false,
        nextLink: false,
      },
    },

    plugins: {
      // Cedar supplies its own SVG icons; the theme icon plugin loads Iconify from a CDN.
      icon: false,
      activeHeaderLinks: false,
      redirect: { switchLocale: false, config: { '/': '/zh-CN/' } },
      photoSwipe: false,
      components: {
        components: ['Badge', 'VPCard'],
      },
      // markdownImage: {
      //   figure: true,
      //   lazyload: true,
      //   size: true,
      // },

      // prismjs: false,
      // markdownMath: true,
      // // All features are enabled for demo, only preserve features you need here
      // mdEnhance: {
      //   align: true,
      //   attrs: true,
      //   // chart: true,
      //   component: true,
      //   demo: true,
      //   // echarts: true,
      //   // flowchart: true,
      //   gfm: true,
      //   include: true,
      //   kotlinPlayground: true,
      //   mark: true,
      //   // markmap: true,
      //   // mermaid: true,
      //   playground: {
      //     presets: ['ts', 'vue', 'unocss'],
      //   },
      //   sandpack: true,
      //   spoiler: true,
      //   stylize: [
      //     {
      //       matcher: 'Recommended',
      //       replacer: ({
      //         tag,
      //       }): {
      //         tag: string
      //         attrs: Record<string, string>
      //         content: string
      //       } | void => {
      //         if (tag === 'em')
      //           return {
      //             tag: 'Badge',
      //             attrs: { type: 'tip' },
      //             content: 'Recommended',
      //           }
      //       },
      //     },
      //   ],
      //   sub: true,
      //   sup: true,
      //   tasklist: true,
      //   vPre: true,
      //   vuePlayground: true,
      // },
    },
    markdown: {
      include: true,
      highlighter: { type: 'prismjs', themes: { light: 'one-light', dark: 'one-dark' } },
      codeTabs: true,
      tabs: true,
    },
  },
  { custom: true },
)
