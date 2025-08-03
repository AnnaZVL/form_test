<script setup lang="ts">
import type { InputProp } from '../../../types/input';

defineProps<InputProp>();

const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void;
    (e: 'blur'): void;
}>();

</script>

<template>
    <div class="inner">
        <span class="title":class="{required: required}">{{ title }}</span>
        <label class="label" :for="name">
            <input
                class="input"
                :class="{ error: isError }"
                :type="type"
                :value="modelValue"
                :id="name"
                :placeholder="placeholder"
                autocomplete="off"
                :name="name"
                :required="required"
                @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
                @blur="$emit('blur')"
            />
        </label>
        <span class="error-text" v-if="isError">{{ errorMessage }}</span>
    </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/_variables.scss';

.inner {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    min-width: 150px;
    width: 100%;
   
    color: $color_text;

    .title {
        font-size: 14px;
        font-weight: 500;

        &.required {
            position: relative;

            &::after {
                content: '*';
                position: absolute;
                top: 0;
                right: -7px;
                width: 7px;
                height: 7px;
                color: $color_error;
            }
        }
    }

    .label {
        width: 100%;
    

    .input {
        padding: 13px 12px;
        width: 100%;
        background-color: $color_light;
        border: 1px solid transparent;
        border-radius: 12px;
        outline: none;
        transition: border 0.3s ease-in-out;

        &.error {
            border-color: $color_error;
        }

        &::placeholder {
            opacity: 0.7;
        }
    }
    }
    .error-text {
        position: absolute;
        bottom: -13px;
        left: 0;
        color: $color_error;
        font-size: 12px;
    }
}
</style>
