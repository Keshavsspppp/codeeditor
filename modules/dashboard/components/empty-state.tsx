import Image from "next/image"
import React from 'react'

const EmptyState = () => {
  return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
    <Image src="/empty-state.svg" alt="" width={192} height={192} className="w-48 h-48 mb-4" />
    <h2 className="text-xl font-semibold text-foreground">No playgrounds yet</h2>
    <p className="text-muted-foreground mt-1">Use "Add New" above to create your first one.</p>
  </div>
  )
}

export default EmptyState