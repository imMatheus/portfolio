import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
	return (
		<Html lang="en">
			<Head>
				<script defer src="https://cloud.umami.is/script.js" data-website-id="ea7908f0-4fda-4d58-979d-60a7e8406419" />
			</Head>
			<body>
				<Main />
				<NextScript />
			</body>
		</Html>
	)
}
