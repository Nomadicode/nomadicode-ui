<script setup lang="ts">
import type { ToasterProps } from "vue-sonner"
import { computed } from "vue"
import { CircleCheck, Info, Loader2, OctagonX, TriangleAlert, X } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { Toaster as Sonner } from "vue-sonner"
import { useColorScheme } from "@/composables/useColorScheme"
import { cn } from "@/lib/utils"
import "vue-sonner/style.css"

type ToasterPart = "toast" | "title" | "description" | "actionButton" | "cancelButton"

const props = defineProps<
  Omit<ToasterProps, "theme"> & {
    classes?: Partial<Record<ToasterPart, string>>
  }
>()

const { resolvedColorScheme } = useColorScheme()

const delegatedProps = reactiveOmit(props, "class", "classes", "toastOptions")

const toastOptions = computed(() => ({
  ...props.toastOptions,
  classes: {
    ...props.toastOptions?.classes,
    toast: cn("font-sans", props.classes?.toast),
    title: props.classes?.title,
    description: props.classes?.description,
    actionButton: props.classes?.actionButton,
    cancelButton: props.classes?.cancelButton,
  },
}))
</script>

<template>
  <Sonner
    data-slot="toaster"
    v-bind="delegatedProps"
    :theme="resolvedColorScheme"
    :toast-options="toastOptions"
    :class="cn('toaster group', props.class)"
    :style="{
      '--normal-bg': 'var(--popover)',
      '--normal-text': 'var(--popover-foreground)',
      '--normal-border': 'var(--border)',
      '--border-radius': 'var(--radius)',
    }"
  >
    <template #success-icon>
      <CircleCheck class="size-4" />
    </template>
    <template #info-icon>
      <Info class="size-4" />
    </template>
    <template #warning-icon>
      <TriangleAlert class="size-4" />
    </template>
    <template #error-icon>
      <OctagonX class="size-4" />
    </template>
    <template #loading-icon>
      <div>
        <Loader2 class="size-4 animate-spin motion-reduce:animate-none" />
      </div>
    </template>
    <template #close-icon>
      <X class="size-4" />
    </template>
  </Sonner>
</template>
