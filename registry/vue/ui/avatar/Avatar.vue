<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { AvatarVariants } from "."
import { AvatarRoot } from "reka-ui"
import { cn } from "@/lib/utils"
import { avatarVariants } from "."

const props = defineProps<{
  size?: AvatarVariants["size"]
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <AvatarRoot
    data-slot="avatar"
    :data-size="props.size ?? 'default'"
    :class="cn(avatarVariants({ size: props.size }), props.class)"
  >
    <slot />
  </AvatarRoot>
</template>
