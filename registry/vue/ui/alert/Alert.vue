<script setup lang="ts">
import type { Component, HTMLAttributes } from "vue"
import type { AlertVariants } from "."
import { cn } from "@/lib/utils"
import { alertVariants } from "."

const props = defineProps<{
  variant?: AlertVariants["variant"]
  icon?: Component
  class?: HTMLAttributes["class"]
  classes?: Partial<Record<"icon", string>>
}>()
</script>

<template>
  <div
    data-slot="alert"
    :data-variant="props.variant"
    role="alert"
    :class="cn(alertVariants({ variant: props.variant }), props.class)"
  >
    <component
      :is="props.icon"
      v-if="props.icon"
      data-slot="alert-icon"
      aria-hidden="true"
      :class="props.classes?.icon"
    />
    <slot />
  </div>
</template>
