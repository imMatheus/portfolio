import React from 'react'
import WindowFrame from '@/components/WindowFrame'
import { useInView } from 'lib/useInView'

const Demo: React.FC = () => {
	const { ref, inView } = useInView<HTMLVideoElement>()

	return (
		<WindowFrame className="mt-12 max-w-4xl">
			<video
				ref={ref}
				autoPlay
				loop
				muted
				playsInline
				width={1868}
				height={1080}
				src={inView ? '/spidey-demo.mp4' : undefined}
				aria-label="Spidey Sense demo"
				className="w-full"
			/>
		</WindowFrame>
	)
}

export default Demo
