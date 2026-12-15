<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, withBase } from 'vitepress'
import products from '../products.json'
const route = useRoute()
const product = computed(() => products.find(item => route.path.startsWith(withBase(`/${item.id}/`))))
</script>
<template>
  <div v-if="product" class="product-context">
    <a class="product-switch" :href="withBase('/robots.html')">产品文档 <span aria-hidden="true">↗</span></a>
    <div class="product-name">{{ product.name }} <span>{{ product.sdk }}</span></div>
  </div>
</template>
