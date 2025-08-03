<script setup lang="ts">
import { watch } from 'vue';
import IconClose from '@/components/Ui/Icons/IconClose.vue';

const props = defineProps<{ 
  modelValue: boolean 
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>();

const closeModal = () => {
  emit('update:modelValue', false);
};

const handleEscapeKey = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    closeModal();
  }
};

watch(() => props.modelValue, (newVal) => {
  if (newVal) {
    window.addEventListener('keydown', handleEscapeKey);
  } else {
    window.removeEventListener('keydown', handleEscapeKey);
  }
});
</script>

<template>
    <transition name="modal">
        <div class="modal" v-if="modelValue" ref="modalRef" @keydown="handleEscapeKey">
            <div class="modal__wrapper" @click="closeModal"></div>
            <div class="modal__container">
                <div class="modal__body">
                    <div class="modal__close">
                        <IconClose @click="closeModal"></IconClose>
                    </div>
                    <slot></slot>
                </div>
            </div>
        </div>
    </transition>
</template>

<style lang="scss" scoped>
.modal-enter-active,
.modal-leave-active {
    transition: opacity 0.3s ease-in-out;
}

.modal-enter,
.modal-leave-to {
    opacity: 0;
}

.modal {
    position: absolute;
    width: 100%;
    height: 100vh;
    top: 0;
    left: 0;
    z-index: 10000;

    &__wrapper {
        height: 100%;
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: rgba(255, 255, 255, 0.5);
        backdrop-filter: blur(1.5px);
        transition: opacity 0.8s ease;
    }
    &__container {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate3d(-50%, -50%, 0);
    }

    &__body {
        padding: 24px;
        display: flex;
        flex-direction: column;
        gap: 20px;
        position: relative;
        max-width: 516px;
        width: 100%;
        border-radius: 16px;
        background: $color_white;
        transform: translate(0, 0);
        transition: all 0.5s ease;
    }

    &__close {
        position: absolute;
        top: 10px;
        right: 10px;
        width: 24px;
        height: 24px;
        cursor: pointer;
        transition: transform 0.3s ease-in-out;
    }
}
</style>
