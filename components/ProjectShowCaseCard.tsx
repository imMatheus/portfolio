import React from 'react'
import WindowFrame from './WindowFrame'

interface ProjectShowCaseCardProps {
	title: string
	description: string
	link: string
	isWork?: boolean
	className?: string
}

const ProjectShowCaseCard: React.FC<ProjectShowCaseCardProps> = ({ title, link, description, isWork, className }) => {
	return (
		<a href={`#${link}`} className={className}>
			<WindowFrame className="transition-transform hover:rotate-2 even:hover:-rotate-2">
				<div className="flex h-full flex-col p-2">
					<div className="flex items-center gap-2">
						<h2 className="text-lg font-medium">{title}</h2>
						{isWork ? (
							<p className="border border-dotted border-amber-600 bg-amber-200 px-2 py-0.5 text-[9px] leading-none text-amber-900">
								Work
							</p>
						) : (
							<p className="border border-dotted border-blue-600 bg-blue-200 px-2 py-0.5 text-[9px] leading-none text-blue-900">
								Sideproject
							</p>
						)}
					</div>
					<p className="text-sm font-light">{description}</p>
				</div>
			</WindowFrame>
		</a>
	)
}

export default ProjectShowCaseCard
