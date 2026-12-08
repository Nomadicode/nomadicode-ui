<script setup lang="ts">
import { onUnmounted, watchEffect } from "vue"

import {
  applyTheme,
  PLAYGROUND_THEME_ORDER,
  PLAYGROUND_THEME_STYLE_ID,
  removeTheme,
} from "@nomadicode/storybook-shared"
import type { NeutralBase } from "@nomadicode/ui-tokens"

import ThemeSample from "./ThemeSample.vue"

const props = defineProps<{
  primary: string
  secondary?: string
  accent?: string
  neutral: NeutralBase
  radius: number
  sans: string
}>()

watchEffect(() => {
  applyTheme(
    {
      colors: {
        primary: props.primary,
        neutral: props.neutral,
        ...(props.secondary && { secondary: props.secondary }),
        ...(props.accent && { accent: props.accent }),
      },
      radius: props.radius,
      fonts: { sans: props.sans },
    },
    PLAYGROUND_THEME_STYLE_ID,
    PLAYGROUND_THEME_ORDER,
  )
})

onUnmounted(() => removeTheme(PLAYGROUND_THEME_STYLE_ID))
</script>

<template>
  <ThemeSample />
</template>
