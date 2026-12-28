import { InputHTMLAttributes, ReactNode } from 'react'

interface CheckboxProps
	extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
	label: ReactNode
}

export const Checkbox = ({
	label,
	className = '',
	...props
}: CheckboxProps) => (
	<label
		className={`flex cursor-pointer items-center gap-4 text-base leading-6 text-grey-500 ${className}`}
	>
		<span className="relative inline-flex size-6 shrink-0 items-center justify-center">
			<input
				type="checkbox"
				className="peer size-5 cursor-pointer appearance-none rounded-[3px] border-2 border-grey-500 bg-white transition-colors checked:bg-grey-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-grey-500"
				{...props}
			/>
			<svg
				aria-hidden="true"
				viewBox="0 0 24 24"
				className="pointer-events-none absolute size-4 fill-none stroke-white stroke-3 opacity-0 peer-checked:opacity-100"
			>
				<path
					d="M5 12.5l4.5 4.5L19 7.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		</span>
		<span>{label}</span>
	</label>
)
