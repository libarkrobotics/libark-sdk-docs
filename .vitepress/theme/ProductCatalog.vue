<script setup lang="ts">
import { withBase } from 'vitepress'
import products from '../products.json'
</script>
<template>
  <div class="product-catalog">
    <article v-for="product in products" :key="product.id" class="product-card">
      <div class="product-card-heading"><h3>{{ product.name }}</h3><span>{{ product.sdk }} · v{{ product.version }}</span></div>
      <p>{{ product.description }}</p>
      <nav :aria-label="`${product.name} 文档入口`"><a :href="withBase(`${product.guide}.html`)">开始使用 →</a><a :href="withBase(`${product.api}.html`)">API 参考</a><a :href="withBase(product.examples)">示例程序</a></nav>
    </article>
  </div>
</template>
