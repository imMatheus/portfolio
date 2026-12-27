import React from 'react'
import LinkWrapper from '../LinkWrapper'
import ProjectTitle from '../ProjectTitle'
import ProjectDescription from '../ProjectDescription'
import ProjectTag from '../ProjectTag'
import { ExternalLink } from 'react-feather'
import Link from '../Link'

export const Acasting: React.FC = ({}) => {
	return (
		<div id="acasting" className="relative text-white">
			<ProjectTitle>Acasting.se</ProjectTitle>
			<ProjectDescription>
				First software engineer, part-time consultant, November 2023 - March 2024 <ProjectTag isWork />
				<br />
				<br />
				<ul className="max-w-[80ch] list-disc space-y-3 pl-5">
					<li>
						Built out the entire app, end to end, together with another engineer, and launched the first version in a
						single month
					</li>
					<li>Scaled from 0 to +25k users</li>
					<li>Was involved in all technical decisions</li>
					<li>Handled billions of row reads, and millions of row writes</li>
					<li>Developed a custom in-house chat to reduce our monthly costs by over $500/month</li>
					<li>Worked on our recommendation engine</li>
					<li>Implemented mobile design and responsiveness</li>
					<li>
						Introduced our location feature, helping 100s of casters find amongst 1000+ locations (very similar to
						Airbnb)
					</li>
				</ul>
			</ProjectDescription>
			<LinkWrapper>
				<Link href="https://acasting.se/" Icon={ExternalLink} text="Live site" />
			</LinkWrapper>
		</div>
	)
}
