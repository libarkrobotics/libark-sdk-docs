<script setup lang="ts">
import { useRoute, withBase } from 'vitepress'
import { computed } from 'vue'
import products from '../products.json'
defineProps<{ file: string }>()
const route = useRoute()
const product = computed(() => products.find(item => route.path.startsWith(withBase(`/${item.id}/`))))
</script>

<template>
  <a v-if="product" class="example-download" :href="withBase(`/${product.id}/examples/code/${file}`)" :download="file">下载 {{ file }} <span aria-hidden="true">↓</span></a>
</template>
