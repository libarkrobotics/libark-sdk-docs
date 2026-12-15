<script setup lang="ts">
import { withBase } from 'vitepress'
</script>

<template>
  <section class="hw1-map" aria-label="HW1 SDK 组件">
    <div class="map-heading"><span class="map-dot" /><span>libark.robot.hw1</span><span class="map-label">PYTHON SDK</span></div>
    <a class="map-root" :href="withBase('/hw1/api/hw1.html')"><span>HW1</span><small>完整机器人</small><span aria-hidden="true">↗</span></a>
    <div class="map-branches">
      <a :href="withBase('/hw1/api/arms.html')"><span>dual_arm</span><small>双臂 · left / right</small><span aria-hidden="true">↗</span></a>
      <a class="map-child" :href="withBase('/hw1/api/gripper.html')"><span>└ 夹爪</span><small>两侧单臂接口</small><span aria-hidden="true">↗</span></a>
      <a :href="withBase('/hw1/api/chassis.html')"><span>chassis</span><small>移动底盘</small><span aria-hidden="true">↗</span></a>
      <a :href="withBase('/hw1/api/lift.html')"><span>lift</span><small>升降机构</small><span aria-hidden="true">↗</span></a>
      <a :href="withBase('/hw1/api/power.html')"><span>power</span><small>只读电量</small><span aria-hidden="true">↗</span></a>
    </div>
    <p class="map-note">选择组件，查看控制接口与状态。</p>
  </section>
</template>
