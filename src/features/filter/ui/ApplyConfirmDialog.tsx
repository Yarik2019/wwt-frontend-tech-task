import { useTranslation } from 'react-i18next'

import { Button, CloseButton, Modal } from '@/shared/ui'

interface ApplyConfirmDialogProps {
	open: boolean
	onConfirm: () => void
	onCancel: () => void
	onClose: () => void
}

export const ApplyConfirmDialog = ({
	open,
	onConfirm,
	onCancel,
	onClose
}: ApplyConfirmDialogProps) => {
	const { t } = useTranslation('filter')

	return (
		<Modal
			open={open}
			onClose={onClose}
			labelledBy="confirm-title"
		>
			<section className="p-8">
				<header className="relative flex justify-center px-10">
					<h2
						id="confirm-title"
						className="text-center text-[2.5rem] leading-12 font-medium"
					>
						{t('confirm.title')}
					</h2>
					<CloseButton
						aria-label={t('close')}
						onClick={onClose}
						className="absolute top-3 right-0"
					/>
				</header>
				<footer className="mt-30 flex flex-col-reverse items-center justify-center gap-4 sm:flex-row sm:gap-8">
					<Button
						variant="outline"
						className="w-full sm:w-70"
						onClick={onCancel}
					>
						{t('confirm.cancel')}
					</Button>
					<Button
						className="w-full sm:w-70"
						onClick={onConfirm}
					>
						{t('confirm.apply')}
					</Button>
				</footer>
			</section>
		</Modal>
	)
}
