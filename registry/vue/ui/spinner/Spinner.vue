<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { Loader2 } from "@lucide/vue"
import { cn } from "@/lib/utils"

const props = withDefaults(
  defineProps<{
    class?: HTMLAttributes["class"]
    ariaLabel?: string
  }>(),
  { ariaLabel: "Loading" },
)
</script>

<template>
  <Loader2
    data-slot="spinner"
    role="status"
    :aria-label="props.ariaLabel"
    :class="cn('size-4 animate-spin motion-reduce:animate-none', props.class)"
  />
</template>
