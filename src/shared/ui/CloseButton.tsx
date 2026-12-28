import { ButtonHTMLAttributes } from 'react'

export const CloseButton = ({
	className = '',
	...props
}: ButtonHTMLAttributes<HTMLButtonElement>) => (
	<button
		type="button"
		className={`inline-flex size-6 cursor-pointer items-center justify-center rounded text-grey-500 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-grey-500 ${className}`}
		{...props}
	>
		<svg
			aria-hidden="true"
			viewBox="0 0 24 24"
			className="size-6 fill-none stroke-current stroke-2"
		>
			<path
				d="M6 6l12 12M18 6L6 18"
				strokeLinecap="round"
			/>
		</svg>
	</button>
)
