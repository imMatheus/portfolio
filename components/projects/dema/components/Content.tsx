import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import { RightPanel } from './RightPanel'
import { TableView } from './TableView'
import { useInView } from 'lib/useInView'

const ChartPlaceholder = () => <div className="h-[282px]" />

// recharts is by far the heaviest dependency on the page, so only load it when scrolled near
const ChartView = dynamic(() => import('./ChartView').then((mod) => mod.ChartView), {
	ssr: false,
	loading: () => <ChartPlaceholder />
})

interface ContentProps {}

export const Content: React.FC<ContentProps> = ({}) => {
	const [chartGraph, setChartGraph] = useState<'line' | 'column' | 'area'>('line')
	const { ref, inView } = useInView<HTMLDivElement>()

	return (
		<div className="h-full w-full">
			<div className="flex w-full items-center justify-between border-b border-b-neutral-200 px-3 py-2 md:px-6">
				<div className="flex items-center">
					<p className="text-base font-medium text-neutral-800">Starting view</p>
				</div>

				<div className="flex gap-2">
					<button className="h-8 border px-4 text-sm">Export</button>
					<button className="h-8 bg-dema-blue px-4 text-sm text-white">Save</button>
				</div>
			</div>
			<div className="flex h-full">
				<div className=" flex-1">
					<div ref={ref} className="border-b pb-3 pt-3">
						{inView ? <ChartView chartGraph={chartGraph} /> : <ChartPlaceholder />}
					</div>
					<TableView />
				</div>
				<RightPanel chartGraph={chartGraph} setChartGraph={setChartGraph} />
			</div>
		</div>
	)
}
