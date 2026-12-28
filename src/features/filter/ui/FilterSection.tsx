import { FilterChooseOption, FilterItem } from '@/shared/api/types/Filter'
import { Checkbox } from '@/shared/ui'

interface FilterSectionProps {
	item: FilterItem
	selectedIds: string[]
	onToggle: (optionId: string) => void
}

// Split options into columns like in the design:
// 2 options -> 1 column, 4 options -> 2 columns, otherwise -> 3 columns
const splitIntoColumns = (options: FilterChooseOption[]) => {
	let columnCount = 3
	if (options.length <= 2) {
		columnCount = 1
	} else if (options.length === 4) {
		columnCount = 2
	}

	const perColumn = Math.ceil(options.length / columnCount)
	const columns: FilterChooseOption[][] = []

	for (let i = 0; i < options.length; i += perColumn) {
		columns.push(options.slice(i, i + perColumn))
	}

	return columns
}

export const FilterSection = ({
	item,
	selectedIds,
	onToggle
}: FilterSectionProps) => {
	const columns = splitIntoColumns(item.options)

	return (
		<fieldset className="border-b-2 border-grey-200 py-8">
			<legend className="float-left mb-6 flex w-full items-start gap-1 text-2xl leading-none font-medium">
				{item.name}
				{item.description && (
					<span
						title={item.description}
						className="cursor-help"
					>
						<svg
							aria-hidden="true"
							viewBox="0 0 16 16"
							className="size-4 fill-none stroke-current"
						>
							<circle
								cx="8"
								cy="8"
								r="7"
								strokeWidth="1.5"
							/>
							<path
								d="M8 7v4.5M8 4.5v.01"
								strokeWidth="1.5"
								strokeLinecap="round"
							/>
						</svg>
					</span>
				)}
			</legend>

			<div className="clear-left flex flex-col gap-4 lg:flex-row">
				{columns.map((column, index) => (
					<ul
						key={index}
						className="flex flex-1 flex-col gap-4"
					>
						{column.map(option => (
							<li key={option.id}>
								<Checkbox
									name={item.id}
									value={option.id}
									label={option.name}
									checked={selectedIds.includes(option.id)}
									onChange={() => onToggle(option.id)}
								/>
							</li>
						))}
					</ul>
				))}
			</div>
		</fieldset>
	)
}
