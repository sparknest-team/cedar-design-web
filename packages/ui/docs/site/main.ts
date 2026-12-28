import { createApp, defineAsyncComponent } from 'vue'
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { installScrollHash } from '@sparknest/ui-doc-preview-vue'
import { loaders, pages } from 'virtual:docs-site'
import '@sparknest/ui-doc-preview-vue/style.css'
import './configs/styles/index.scss'
import '../../src/style/index.less'
import '../../src/loading/style'
import '../../src/tooltip/style'
import { vLoading } from '../../src/loading'
import { vTooltip } from '../../src/tooltip'
import { connectComponentLanguage } from './i18n/client'
import { themeConfig } from './theme-config'
import App from './App.vue'

if (typeof window !== 'undefined') {
  ;(window as unknown as { global: Window }).global = window
}

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/zh-CN/' },
  { path: '/en/', redirect: '/en-US/' },
  { path: '/zh-CN/guide/design-token-reference/', redirect: '/zh-CN/guide/design-tokens/' },
  { path: '/en-US/guide/design-token-reference/', redirect: '/en-US/guide/design-tokens/' },
  { path: '/guide/design-token-reference/', redirect: '/zh-CN/guide/design-tokens/' },
  { path: '/zh-CN/practices/utility-spec/', redirect: '/zh-CN/guide/style/utilities/' },
  { path: '/en-US/practices/utility-spec/', redirect: '/en-US/guide/style/utilities/' },
  { path: '/practices/utility-spec/', redirect: '/zh-CN/guide/style/utilities/' },
]

for (const page of pages) {
  if (typeof page.frontmatter?.redirectTo === 'string') {
    routes.push({ path: page.path, redirect: page.frontmatter.redirectTo })
    continue
  }
  const loader = loaders[page.path]
  if (!loader) continue
  routes.push({
    path: page.path,
    component: defineAsyncComponent(loader),
  })
}

routes.push({ path: '/:pathMatch(.*)*', name: 'not-found', component: { template: '<div />' } })

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'auto' }
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  if (to.path.endsWith('.html') && !to.path.endsWith('-iframe.html')) {
    const clean = to.path.replace(/\.html$/, '/')
    if (router.resolve(clean).name !== 'not-found') {
      return { path: clean, query: to.query, hash: to.hash }
    }
  }
})

const app = createApp(App)
app.component('ShowcaseOverview', defineAsyncComponent(() => import('./components/ShowcaseOverview.vue')))
app.component('PlatformComparison', defineAsyncComponent(() => import('./components/PlatformComparison.vue')))
app.component('ComponentComparison', defineAsyncComponent(() => import('./components/ComponentComparison.vue')))
app.directive('loading', vLoading)
app.directive('tooltip', vTooltip)
app.use(router)

connectComponentLanguage(router)

router.isReady().then(() => {
  themeConfig()
  installScrollHash(router, '.ds-md-doc')
  app.mount('#app')
})
