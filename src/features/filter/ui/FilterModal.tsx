import { useTranslation } from 'react-i18next'

import { CloseButton, Modal } from '@/shared/ui'

import { FilterForm } from './FilterForm'

interface FilterModalProps {
	open: boolean
	onClose: () => void
}

export const FilterModal = ({ open, onClose }: FilterModalProps) => {
	const { t } = useTranslation('filter')

	return (
		<Modal
			open={open}
			onClose={onClose}
			labelledBy="filter-title"
			className="my-10"
		>
			<header className="relative mx-8 flex justify-center border-b-2 border-grey-200 pt-10 pb-6">
				<h2
					id="filter-title"
					className="text-[2.5rem] leading-12 font-medium"
				>
					{t('title')}
				</h2>
				<CloseButton
					aria-label={t('close')}
					onClick={onClose}
					className="absolute top-13 right-0"
				/>
			</header>
			{open && <FilterForm onDone={onClose} />}
		</Modal>
	)
}
