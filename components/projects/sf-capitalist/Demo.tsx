import React from 'react'
import WindowFrame from '@/components/WindowFrame'
import Game from './Game'

const Demo: React.FC = () => {
	return (
		<WindowFrame className="mt-7 max-w-5xl">
			<Game />
		</WindowFrame>
	)
}

export default Demo
