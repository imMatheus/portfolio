import React from 'react'
import WindowFrame from '@/components/WindowFrame'
import { Nav } from './components/Nav'
import { Sidebar } from './components/Sidebar'
import { Content } from './components/Content'

interface DemoProps {}

export const Demo: React.FC<DemoProps> = ({}) => {
	return (
		<WindowFrame>
			<div className="flex h-full flex-col">
				<Nav />
				<div className="flex">
					<div className="hidden md:block">
						<Sidebar />
					</div>
					<Content />
				</div>
			</div>
		</WindowFrame>
	)
}
