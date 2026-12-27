import { useEffect, useRef, useState } from 'react'

/** True from the first time the element gets close to the viewport. */
export function useInView<T extends Element>(rootMargin = '800px') {
	const ref = useRef<T>(null)
	const [inView, setInView] = useState(false)

	useEffect(() => {
		if (!ref.current) return

		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return
				setInView(true)
				observer.disconnect()
			},
			{ rootMargin }
		)
		observer.observe(ref.current)

		return () => observer.disconnect()
	}, [rootMargin])

	return { ref, inView }
}
