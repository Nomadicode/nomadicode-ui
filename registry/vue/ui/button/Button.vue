<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { ButtonVariants } from "."
import { Primitive } from "reka-ui"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import { buttonVariants } from "."

interface Props extends PrimitiveProps {
  variant?: ButtonVariants["variant"]
  size?: ButtonVariants["size"]
  loading?: boolean
  disabled?: boolean
  loadingLabel?: string
  class?: HTMLAttributes["class"]
  classes?: Partial<Record<"spinner", string>>
}

const props = withDefaults(defineProps<Props>(), {
  as: "button",
  loadingLabel: "Loading",
})
</script>

<template>
  <Primitive
    data-slot="button"
    :data-variant="props.variant"
    :data-size="props.size"
    :data-loading="props.loading || undefined"
    :as="props.as"
    :as-child="props.asChild"
    :disabled="props.disabled || props.loading || undefined"
    :aria-busy="props.loading || undefined"
    :class="cn(buttonVariants({ variant: props.variant, size: props.size }), props.class)"
  >
    <Spinner
      v-if="props.loading && !props.asChild"
      :aria-label="props.loadingLabel"
      :class="props.classes?.spinner"
    />
    <slot />
  </Primitive>
</template>
