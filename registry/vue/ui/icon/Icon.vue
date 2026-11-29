<script setup lang="ts">
import type { Component, HTMLAttributes } from "vue"
import { cn } from "@/lib/utils"

const props = withDefaults(
  defineProps<{
    as: Component
    size?: number
    class?: HTMLAttributes["class"]
  }>(),
  { size: 16 },
)
</script>

<template>
  <component
    :is="props.as"
    data-slot="icon"
    aria-hidden="true"
    :size="props.size"
    :class="cn('shrink-0', props.class)"
  />
</template>
