import { FormEvent, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useFilterItemsQuery } from '@/shared/api/filter'
import { useFilterStore } from '@/shared/store/filterStore'
import { Button } from '@/shared/ui'

import {
	FilterSelection,
	toSearchRequestFilter,
	toSelection,
	toggleOption
} from '../lib/selection'
import { ApplyConfirmDialog } from './ApplyConfirmDialog'
import { FilterSection } from './FilterSection'

interface FilterFormProps {
	onDone: () => void
}

// Rendered only when the modal is open, so the draft starts from the saved filter
export const FilterForm = ({ onDone }: FilterFormProps) => {
	const { t } = useTranslation('filter')
	const { data: items, isPending, isError } = useFilterItemsQuery()
	const savedFilter = useFilterStore(state => state.filter)
	const setFilter = useFilterStore(state => state.setFilter)

	const [draft, setDraft] = useState<FilterSelection>(() =>
		toSelection(savedFilter)
	)
	const [isConfirmOpen, setIsConfirmOpen] = useState(false)

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		setIsConfirmOpen(true)
	}

	const handleConfirm = () => {
		setFilter(toSearchRequestFilter(draft))
		setIsConfirmOpen(false)
		onDone()
	}

	const handleCancel = () => {
		setIsConfirmOpen(false)
		onDone()
	}

	if (isPending) {
		return (
			<p
				role="status"
				className="px-8 py-16 text-center"
			>
				{t('loading')}
			</p>
		)
	}

	if (isError) {
		return (
			<p
				role="alert"
				className="px-8 py-16 text-center"
			>
				{t('error')}
			</p>
		)
	}

	return (
		<>
			<form onSubmit={handleSubmit}>
				<div className="px-8">
					{items.map(item => (
						<FilterSection
							key={item.id}
							item={item}
							selectedIds={draft[item.id] ?? []}
							onToggle={optionId =>
								setDraft(prev => toggleOption(prev, item.id, optionId))
							}
						/>
					))}
				</div>
				<footer className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-8 pt-8 pb-10">
					<Button
						type="submit"
						className="col-start-2 w-46"
					>
						{t('apply')}
					</Button>
					<button
						type="button"
						onClick={() => setDraft({})}
						className="cursor-pointer justify-self-end text-base text-grey-500 underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-grey-500"
					>
						{t('clearAll')}
					</button>
				</footer>
			</form>
			<ApplyConfirmDialog
				open={isConfirmOpen}
				onConfirm={handleConfirm}
				onCancel={handleCancel}
				onClose={() => setIsConfirmOpen(false)}
			/>
		</>
	)
}
