import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme-without-fonts'
import HW1Hierarchy from './HW1Hierarchy.vue'
import ProductCatalog from './ProductCatalog.vue'
import Layout from './Layout.vue'
import ExampleDownload from './ExampleDownload.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) { app.component('ExampleDownload', ExampleDownload); app.component('HW1Hierarchy', HW1Hierarchy); app.component('ProductCatalog', ProductCatalog) }
} satisfies Theme
