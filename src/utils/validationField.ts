import { object, string, number } from 'yup';
import type { FormField } from '../types/form';

export function createValidationSchema(fields: FormField[]) {
    const schemaObject: Record<string, any> = {};
    
    fields.forEach(field => {
        let fieldSchema: any;
        
        if (field.type === 'text') {
            fieldSchema = string();
        } else if (field.type === 'number') {
            fieldSchema = number().typeError('Должно быть числом');
        }
        
        if (field.validation) {
            if (field.validation.required) {
                fieldSchema = fieldSchema.required(field.validation.required);
            }
            if (field.validation.min) {
                fieldSchema = fieldSchema.min(field.validation.min.value, field.validation.min.message);
            }
            if (field.validation.max) {
                fieldSchema = fieldSchema.max(field.validation.max.value, field.validation.max.message);
            }
            if (field.validation.pattern) {
                fieldSchema = fieldSchema.matches(field.validation.pattern.value, field.validation.pattern.message);
            }
        }
        
        schemaObject[field.name] = fieldSchema;
    });
    
    return object(schemaObject);
}