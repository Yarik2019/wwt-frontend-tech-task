import { ReactNode, useEffect, useRef } from 'react'

interface ModalProps {
	open: boolean
	onClose: () => void
	labelledBy: string
	children: ReactNode
	className?: string
}

// Modal based on the native <dialog> element (it handles Esc and focus for us)
export const Modal = ({
	open,
	onClose,
	labelledBy,
	children,
	className = ''
}: ModalProps) => {
	const dialogRef = useRef<HTMLDialogElement>(null)

	useEffect(() => {
		const dialog = dialogRef.current

		if (open && !dialog?.open) {
			dialog?.showModal()
		}
		if (!open && dialog?.open) {
			dialog.close()
		}
	}, [open])

	return (
		<dialog
			ref={dialogRef}
			aria-labelledby={labelledBy}
			onCancel={event => {
				event.preventDefault()
				onClose()
			}}
			onClick={event => {
				if (event.target === event.currentTarget) {
					onClose()
				}
			}}
			className={`m-auto w-[calc(100%-2rem)] max-w-320 rounded-2xl bg-white p-0 text-grey-500 backdrop:bg-black/50 ${className}`}
		>
			{children}
		</dialog>
	)
}
