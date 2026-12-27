import React, { PropsWithChildren } from 'react'
import { cn } from 'lib/utils'

export const Title: React.FC<PropsWithChildren<{ className?: string }>> = ({ children, className }) => {
	return <h2 className={cn('mb-3 text-3xl font-bold', className)}>{children}</h2>
}
