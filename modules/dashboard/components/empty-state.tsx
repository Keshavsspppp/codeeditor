import Image from "next/image"
import React from 'react'

const EmptyState = () => {
  return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
    <Image src="/empty-state.svg" alt="" width={128} height={128} className="w-32 h-32 mb-4" />
    <h2 className="font-mono text-lg font-medium text-foreground">No playgrounds yet</h2>
    <p className="text-muted-foreground mt-1 text-sm">Use "Add New" above to create your first one.</p>
  </div>
  )
}

export default EmptyState