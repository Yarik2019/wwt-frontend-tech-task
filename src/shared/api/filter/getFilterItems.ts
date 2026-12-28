import filterData from '@/shared/temp/filterData.json'

import { FilterItem } from '../types/Filter'

// Fake API request: returns data from filterData.json
export const getFilterItems = async (): Promise<FilterItem[]> => {
	return filterData.filterItems as FilterItem[]
}
