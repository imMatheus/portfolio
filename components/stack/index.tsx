import React from 'react'
import ContributionView from './ContributionView'
import { CSSBattles } from './CSSBattles'

interface Props {
	contributionsCollection: any
}

const Stack: React.FC<Props> = ({ contributionsCollection }) => {
	return (
		<section className="mx-auto w-screen max-w-7xl space-y-8 bg-white p-5 pb-8 sm:space-y-20 md:pb-32 md:pt-10">
			<CSSBattles />
			<ContributionView contributionsCollection={contributionsCollection} />
		</section>
	)
}

export default Stack
