<script setup lang="ts">
import { withBase } from 'vitepress'
</script>

<template>
  <footer class="brand-footer">
    <div class="footer-content">
      <span>© 2026 LIBARK 自由方舟 All rights reserved.</span>
      <div class="footer-links"><a :href="withBase('/robots.html')">产品文档</a><a href="https://libark.cn/" target="_blank" rel="noopener noreferrer">Libark 官网 ↗</a></div>
    </div>
  </footer>
</template>
