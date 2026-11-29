<script setup lang="ts">
import type { DialogContentEmits, DialogContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { SheetVariants } from "."
import { X } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { DialogClose, DialogContent, DialogPortal, useForwardPropsEmits } from "reka-ui"
import { cn } from "@/lib/utils"
import { sheetVariants } from "."
import SheetOverlay from "./SheetOverlay.vue"

interface SheetContentProps extends DialogContentProps {
  side?: SheetVariants["side"]
  class?: HTMLAttributes["class"]
  classes?: Partial<Record<"overlay" | "close", string>>
  closeLabel?: string
}

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<SheetContentProps>(), {
  side: "right",
  closeLabel: "Close",
})
const emits = defineEmits<DialogContentEmits>()

const delegatedProps = reactiveOmit(props, "class", "classes", "side", "closeLabel")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <DialogPortal>
    <SheetOverlay :class="props.classes?.overlay" />
    <DialogContent
      data-slot="sheet-content"
      :data-side="props.side"
      :class="cn(sheetVariants({ side: props.side }), props.class)"
      v-bind="{ ...$attrs, ...forwarded }"
    >
      <slot />

      <DialogClose
        data-slot="sheet-close"
        :class="
          cn(
            'ring-offset-background focus-visible:ring-ring/50 data-[state=open]:bg-secondary absolute top-4 right-4 rounded-sm opacity-70 transition-opacity motion-reduce:transition-none hover:opacity-100 focus-visible:ring-3 focus-visible:outline-hidden disabled:pointer-events-none',
            props.classes?.close,
          )
        "
      >
        <X class="size-4" aria-hidden="true" />
        <span class="sr-only">{{ props.closeLabel }}</span>
      </DialogClose>
    </DialogContent>
  </DialogPortal>
</template>
