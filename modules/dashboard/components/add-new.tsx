"use client";

import { Button } from "@/components/ui/button"
import { Plus } from 'lucide-react'
import { useRouter } from "next/navigation";
import { useState } from "react"
import { toast } from "sonner";
import TemplateSelectingModal from "./template-selecting-modal";
import { createPlayground } from "../actions";

const AddNewButton = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter()

  const handleSubmit = async (data:{
      title: string;
    template: "REACT" | "NEXTJS" | "EXPRESS" | "VUE" | "HONO" | "ANGULAR";
    description?: string;
  })=>{
    const res = await createPlayground(data);
    toast.success("Playground Created successfully")
    setIsModalOpen(false)
    router.push(`/playground/${res?.id}`)
  }

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="w-full flex items-center gap-4 p-6 border border-border rounded-lg text-left hover:border-brand transition-colors"
      >
        <div className="flex items-center justify-center w-10 h-10 rounded-md border border-border">
          <Plus size={18} className="text-brand" />
        </div>
        <div>
          <h2 className="font-mono font-medium text-foreground">add new</h2>
          <p className="text-sm text-muted-foreground">Create a new playground</p>
        </div>
      </button>
      <TemplateSelectingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </>
  )
}

export default AddNewButton
