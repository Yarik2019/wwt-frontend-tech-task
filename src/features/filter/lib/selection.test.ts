import { FilterType } from '@/shared/api/types/Filter'

import { toSearchRequestFilter, toSelection, toggleOption } from './selection'

describe('filter selection', () => {
	it('adds and removes an option', () => {
		const added = toggleOption({}, 'MEAL', 'breakfast')
		expect(added).toEqual({ MEAL: ['breakfast'] })

		const removed = toggleOption(added, 'MEAL', 'breakfast')
		expect(removed).toEqual({ MEAL: [] })
	})

	it('does not mutate the previous selection', () => {
		const prev = { MEAL: ['breakfast'] }
		toggleOption(prev, 'MEAL', 'lunch')
		expect(prev).toEqual({ MEAL: ['breakfast'] })
	})

	it('maps selection to SearchRequestFilter without empty filters', () => {
		expect(
			toSearchRequestFilter({ MEAL: ['breakfast', 'lunch'], BED: [] })
		).toEqual([
			{
				id: 'MEAL',
				type: FilterType.OPTION,
				optionsIds: ['breakfast', 'lunch']
			}
		])
	})

	it('maps SearchRequestFilter back to selection', () => {
		expect(
			toSelection([
				{ id: 'MEAL', type: FilterType.OPTION, optionsIds: ['breakfast'] }
			])
		).toEqual({ MEAL: ['breakfast'] })
	})
})
