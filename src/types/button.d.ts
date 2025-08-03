export  interface ButtonProp {
    type?: ButtonType
    text?: string
    onClick?: (event: MouseEvent) => void
    theme?: ThemeValue
}

export type ThemeValue = 'dark' | 'light'
export type ButtonType = 'button' | 'submit'