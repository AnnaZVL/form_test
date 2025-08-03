import type { InputType } from '../components/Ui/Inputs/InputBase.vue';

export interface FormField {
    id: number;
    title: string;
    type: InputType;
    name: string;
    required: boolean;
    placeholder: string;
    validation?: {
        required?: string;
        min?: { value: number; message: string };
        max?: { value: number; message: string };
        pattern?: { value: RegExp; message: string };
    }
}