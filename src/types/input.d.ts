export interface InputProp {
    name: string
    type: InputType
    placeholder: string    
    title: string
    required?: boolean
    modelValue: string | number
    isError?: boolean
    errorMessage?: string
}

export type InputType = 'text' | 'number'
