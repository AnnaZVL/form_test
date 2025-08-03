<script setup lang="ts">
import InputBase from '../Ui/Inputs/InputBase.vue';
import ButtonBase from '../Ui/Buttons/ButtonBase.vue';
import { useForm } from 'vee-validate';
import { formFields } from '../../constants/formFields';
import { createValidationSchema } from '../../utils/validationField';
import { ref } from 'vue';

const formSchema = createValidationSchema(formFields);
const showErrors = ref(false);

const initialValues = formFields.reduce((acc, field) => {
    acc[field.name] = field.type === 'number' ? 0 : '';
    return acc;
}, {} as Record<string, any>);

const { handleSubmit, values, errors, setFieldValue } = useForm({
    validationSchema: formSchema,
    initialValues,
    validateOnMount: false,
});
const updateField = (fieldName: string, value: any) => {
    showErrors.value = false;
    setFieldValue(fieldName, value); 
};

const onSubmit = handleSubmit(
    (values: any) => {
        console.log('Форма 1', values);
    },
    ({ errors: validationErrors }) => {
        showErrors.value = true;
        console.log('Ошибки валидации:', validationErrors);
    },
);

const resetSubmit = () => {
    console.log('Reset');
    showErrors.value = false;
};

</script>

<template>
    <div class="form-one">
        <h1 class="title">Создание промокода</h1>
        <div class="steps"></div>
        <form class="form" @submit.prevent="onSubmit" novalidate>
            <InputBase
                v-for="(field, index) in formFields"
                :key="field.id"
                :title="field.title"
                :type="field.type"
                :name="field.name"
                :placeholder="field.placeholder"
                :required="field.required"
                :model-value="values[field.name]"
                @update:model-value="(val) => updateField(field.name, val)"
                :is-error="showErrors && !!errors[field.name]"
                :error-message="showErrors ? errors[field.name] : ''"
            />

            <div class="actions">
                <ButtonBase text="Отмена" theme="light" :onClick="resetSubmit" />
                <ButtonBase text="Далее" type="submit" />
            </div>
        </form>
    </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/_variables.scss';

.form-one {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 16px;
    width: 100%;

    .title {
        font-size: 25px;
        font-weight: 600;
    }

    .steps {
        height: 34px;
        background-color: $color_blue;
    }

    .form {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: flex-start;
        gap: 16px;
        width: 100%;
    }

    .actions {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
        width: 100%;
    }
}
</style>
