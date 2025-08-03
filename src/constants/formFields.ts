import type { FormField } from '../types/form';

export const formFields: FormField[] = [
    {
        id: 0,
        title: 'Название промокода',
        type: 'text',
        name: 'title',
        required: true,
        placeholder: "Введите заголовок",
        validation: {
            required: 'Обязательное поле'
        }
    },
    {
        id: 1,
        title: 'Укажи количество баллов',
        type: 'number',
        name: 'point',
        required: false,
        placeholder: "0",
        validation: {
            min: { value: 0, message: 'Минимум 0 баллов' },
            max: { value: 1000, message: 'Максимум 1000 баллов' }
        }
    }
]