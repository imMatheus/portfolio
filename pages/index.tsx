import type { GetStaticProps, NextPage } from 'next'
import Head from 'next/head'
import About from '@/components/About'
import Hero from '@/components/Hero'
import { Projects } from '@/components/projects'
import Stack from '@/components/stack'
import Footer from '@/components/Footer'

interface Data {
	pinnedItems: any
	contributionsCollection: any
}

const GITHUB_QUERY = `
	{
		user(login: "imMatheus") {
			pinnedItems(first: 6) {
				edges {
					node {
						... on Repository {
							name
							description
						}
					}
				}
			}
			contributionsCollection {
				contributionCalendar {
					totalContributions
					weeks {
						contributionDays {
							date
							color
							contributionCount
							weekday
						}
					}
				}
			}
		}
	}
`

export const getStaticProps: GetStaticProps<Data> = async () => {
	const res = await fetch('https://api.github.com/graphql', {
		method: 'POST',
		headers: {
			authorization: `Bearer ${process.env.GITHUB_ACCESS_TOKEN}`,
			'content-type': 'application/json'
		},
		body: JSON.stringify({ query: GITHUB_QUERY })
	})

	// Throwing keeps the last good page when revalidation fails
	if (!res.ok) throw new Error(`GitHub API responded with ${res.status}`)

	const { data, errors } = await res.json()
	if (errors) throw new Error(`GitHub API returned errors: ${JSON.stringify(errors)}`)

	const { user } = data

	const pinnedItems = user.pinnedItems.edges.map(({ node }: any) => node)
	const contributionsCollection = user.contributionsCollection.contributionCalendar

	return {
		props: {
			pinnedItems,
			contributionsCollection
		},
		revalidate: 60 * 60 * 12 // 12 hours
	}
}

const Home: NextPage<Data> = ({ pinnedItems, contributionsCollection }) => {
	const title = 'Matheus Mendes — Software Engineer'
	const description =
		'Software engineer building polished web products, interactive experiences, and full-stack applications.'
	const siteUrl = 'https://www.immatheus.com/'
	const imageUrl = `${siteUrl}profile.jpeg`
	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: 'Matheus Mendes',
		url: siteUrl,
		image: imageUrl,
		jobTitle: 'Software Engineer',
		sameAs: [
			'https://github.com/imMatheus',
			'https://x.com/whosmatu',
			'https://www.linkedin.com/in/matheus-mendes-dev/'
		]
	}

	return (
		<div className="h-auto border-black text-black">
			<Head>
				<title>{title}</title>
				<meta name="description" content={description} />
				<meta name="robots" content="index,follow" />
				<link rel="canonical" href={siteUrl} />
				<meta property="og:type" content="website" />
				<meta property="og:site_name" content="Matheus Mendes" />
				<meta property="og:title" content={title} />
				<meta property="og:description" content={description} />
				<meta property="og:url" content={siteUrl} />
				<meta property="og:image" content={imageUrl} />
				<meta property="og:image:width" content="399" />
				<meta property="og:image:height" content="400" />
				<meta property="og:image:alt" content="Portrait of Matheus Mendes" />
				<meta name="twitter:card" content="summary" />
				<meta name="twitter:title" content={title} />
				<meta name="twitter:description" content={description} />
				<meta name="twitter:image" content={imageUrl} />
				<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
				<link
					rel="icon"
					href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>👨🏻‍💻</text></svg>"
				/>
			</Head>
			<Hero pinnedItems={pinnedItems} />
			<About />
			<Stack contributionsCollection={contributionsCollection} />

			<Projects />
			<Footer />
		</div>
	)
}

export default Home
