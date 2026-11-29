<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { TextVariants } from "."
import { computed } from "vue"
import { cn } from "@/lib/utils"
import { textVariants } from "."

type TextVariant = NonNullable<TextVariants["variant"]>

const ELEMENTS: Partial<Record<TextVariant, string>> = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  p: "p",
  lead: "p",
  muted: "p",
  code: "code",
  blockquote: "blockquote",
}

const props = withDefaults(
  defineProps<{
    variant?: TextVariant
    as?: string
    class?: HTMLAttributes["class"]
  }>(),
  { variant: "default" },
)

const element = computed(() => props.as ?? ELEMENTS[props.variant] ?? "span")
</script>

<template>
  <component
    :is="element"
    data-slot="text"
    :data-variant="props.variant"
    :class="cn(textVariants({ variant: props.variant }), props.class)"
  >
    <slot />
  </component>
</template>
