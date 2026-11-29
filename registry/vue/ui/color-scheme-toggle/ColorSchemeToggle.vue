<script setup lang="ts">
import type { AcceptableValue } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { Moon, Sun } from "@lucide/vue"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Icon } from "@/components/ui/icon"
import { isColorScheme, useColorScheme } from "@/composables/useColorScheme"
import { cn } from "@/lib/utils"

const props = defineProps<{
  labels: { toggle: string; light: string; dark: string; system: string }
  class?: HTMLAttributes["class"]
}>()

const { colorScheme, setColorScheme } = useColorScheme()

function handleSelect(value: AcceptableValue) {
  if (isColorScheme(value)) setColorScheme(value)
}
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button
        data-slot="color-scheme-toggle"
        variant="ghost"
        size="icon"
        :aria-label="props.labels.toggle"
        :class="cn('relative', props.class)"
      >
        <Icon
          :as="Sun"
          class="scale-100 rotate-0 transition-transform motion-reduce:transition-none dark:scale-0 dark:-rotate-90"
        />
        <Icon
          :as="Moon"
          class="absolute scale-0 rotate-90 transition-transform motion-reduce:transition-none dark:scale-100 dark:rotate-0"
        />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuRadioGroup :model-value="colorScheme" @update:model-value="handleSelect">
        <DropdownMenuRadioItem value="light">{{ props.labels.light }}</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="dark">{{ props.labels.dark }}</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="system">{{ props.labels.system }}</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
