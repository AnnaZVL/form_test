<script setup lang="ts">
import type { ButtonProp } from '../../../types/button';

withDefaults(defineProps<ButtonProp>(), {
    type: 'button',
    text: 'Открыть',
    theme: 'dark',
    onClick: (() => {})
});
</script>

<template>
    <button class="btn" :type="type" :class="{ light: theme === 'light' }" @click="onClick">{{ text }}</button>
</template>

<style lang="scss" scoped></style>
