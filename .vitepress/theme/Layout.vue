<script setup lang="ts">
import { useRoute } from 'vitepress'
import { nextTick, onBeforeUnmount, watch } from 'vue'
import DefaultTheme from 'vitepress/theme-without-fonts'
import ProductContext from './ProductContext.vue'
import BrandFooter from './BrandFooter.vue'

const route = useRoute()
let pageAnimation: Animation | undefined

watch(() => route.path, async () => {
  await nextTick()
  pageAnimation?.cancel()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const content = document.querySelector<HTMLElement>('.VPDoc .content, .VPHome, .VPPage, .VPNotFound')
  pageAnimation = content?.animate([
    { opacity: 0, transform: 'translateY(4px)' },
    { opacity: 1, transform: 'translateY(0)' }
  ], { duration: 170, easing: 'ease-out' })
}, { flush: 'post' })

onBeforeUnmount(() => pageAnimation?.cancel())
</script>

<template>
  <DefaultTheme.Layout>
    <template #sidebar-nav-before><ProductContext /></template>
    <template #layout-bottom><BrandFooter /></template>
  </DefaultTheme.Layout>
</template>
