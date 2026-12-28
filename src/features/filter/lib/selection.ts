import { FilterType } from '@/shared/api/types/Filter'
import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'

/** Selected option ids, grouped by filter id */
export type FilterSelection = Record<string, string[]>

export const toSelection = (filter: SearchRequestFilter): FilterSelection =>
	Object.fromEntries(filter.map(item => [item.id, [...item.optionsIds]]))

export const toSearchRequestFilter = (
	selection: FilterSelection
): SearchRequestFilter =>
	Object.entries(selection)
		.filter(([, optionsIds]) => optionsIds.length > 0)
		.map(([id, optionsIds]) => ({
			id,
			type: FilterType.OPTION,
			optionsIds
		}))

export const toggleOption = (
	selection: FilterSelection,
	filterId: string,
	optionId: string
): FilterSelection => {
	const current = selection[filterId] ?? []
	const next = current.includes(optionId)
		? current.filter(id => id !== optionId)
		: [...current, optionId]

	return { ...selection, [filterId]: next }
}
