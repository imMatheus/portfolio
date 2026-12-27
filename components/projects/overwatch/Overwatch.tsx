import Image from 'next/image'
import React from 'react'
import ProjectTitle from '../ProjectTitle'
import ProjectDescription from '../ProjectDescription'
import ProjectTag from '../ProjectTag'
import OverwatchImage from './overwatch-logo.png'

export const Overwatch: React.FC = () => {
	return (
		<div id="overwatch" className="pb-5 font-sans">
			<div className="relative">
				<ProjectTitle>
					<p className="gap-4">
						Professional Overwatch Player{' '}
						<Image src={OverwatchImage} alt="Overwatch" className="inline h-14 w-14 object-contain" />
					</p>
				</ProjectTitle>
				<ProjectDescription>
					2017 - 2020 <ProjectTag isWork={false} />
					<br />
					<br />
					<ul className="list-disc space-y-2 pl-5">
						<li>
							I was consistently in the top #500 rankings for europe on playstation with multiple different accounts,
							peaking at top #30 at points.
						</li>
						<li>Competed for the scandinavian team in the world cups for Playstation</li>
						<li>For certain heroes I was in the top #100 for and peaked #7 for Winston at a certain point.</li>
						<li>I was 13-16 years old btw</li>
					</ul>
				</ProjectDescription>
			</div>
		</div>
	)
}
