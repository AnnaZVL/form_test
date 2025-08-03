<script setup lang="ts">
import { ref } from 'vue';
import ButtonBase from './components/Ui/Buttons/ButtonBase.vue';
import ModalBase from './components/Ui/Modals/ModalBase.vue';
import FormOne from './components/Forms/FormOne.vue';

const openModal = ref(false);

const onSubmit = () => {
    console.log('Open modal');
    openModal.value = !openModal.value;
};
</script>

<template>
    <ButtonBase :onClick="onSubmit" theme="light" />

    <ModalBase v-model="openModal">
        <FormOne />
    </ModalBase>
</template>

<style scoped lang="scss"></style>
