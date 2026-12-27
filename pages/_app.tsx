import '../styles/globals.scss'
import type { AppProps } from 'next/app'
import { Inter, Roboto, Space_Grotesk } from 'next/font/google'

const grotesk = Space_Grotesk({ subsets: ['latin'] })
// Only used further down the page, so don't compete with the hero for bandwidth
const inter = Inter({ subsets: ['latin'], preload: false })
const roboto = Roboto({ subsets: ['latin'], weight: ['400', '500', '700'], preload: false })

function MyApp({ Component, pageProps }: AppProps) {
	return (
		<>
			<style jsx global>{`
				:root {
					--font-grotesk: ${grotesk.style.fontFamily};
					--font-inter: ${inter.style.fontFamily};
					--font-roboto: ${roboto.style.fontFamily};
				}
			`}</style>
			<Component {...pageProps} />
		</>
	)
}

export default MyApp
