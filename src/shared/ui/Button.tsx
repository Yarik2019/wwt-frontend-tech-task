import { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'outline'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant
}

const variantClassNames: Record<ButtonVariant, string> = {
	primary:
		'bg-accent text-white hover:bg-accent-hover focus-visible:outline-accent',
	outline:
		'border border-grey-200 bg-white text-grey-500 hover:border-grey-500 focus-visible:outline-grey-500'
}

export const Button = ({
	variant = 'primary',
	className = '',
	type = 'button',
	...props
}: ButtonProps) => (
	<button
		type={type}
		className={`inline-flex h-16 items-center justify-center rounded-lg px-8 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${variantClassNames[variant]} ${className}`}
		{...props}
	/>
)
