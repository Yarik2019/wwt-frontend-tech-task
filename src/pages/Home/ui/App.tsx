import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { FilterModal } from '@/features/filter'
import { useFilterStore } from '@/shared/store/filterStore'
import { Button } from '@/shared/ui'

export const App = () => {
	const { t } = useTranslation('filter')
	const filter = useFilterStore(state => state.filter)
	const [isFilterOpen, setIsFilterOpen] = useState(false)

	return (
		<main className="mx-auto flex min-h-dvh max-w-320 flex-col items-center gap-10 px-4 py-16">
			{/* eslint-disable-next-line i18next/no-literal-string */}
			<h1 className="text-center text-6xl text-gray-600">
				WinWinTravel frontend test task
			</h1>

			<Button onClick={() => setIsFilterOpen(true)}>{t('open')}</Button>

			<section
				aria-labelledby="selected-filters"
				className="w-full"
			>
				<h2
					id="selected-filters"
					className="mb-3 text-xl font-medium"
				>
					{t('selected')}
				</h2>
				<pre className="overflow-auto rounded-lg bg-gray-100 p-4 text-sm">
					{JSON.stringify(filter, null, 2)}
				</pre>
			</section>

			<FilterModal
				open={isFilterOpen}
				onClose={() => setIsFilterOpen(false)}
			/>
		</main>
	)
}
