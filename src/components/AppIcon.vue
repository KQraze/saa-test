<template>
  <component :is="SvgComponent" />
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

interface Props {
  name: string;
}

const props = defineProps<Props>()

const SvgComponent = props.name && defineAsyncComponent(() => import(`@/assets/icons/${props.name}.svg`)) || ''
</script>