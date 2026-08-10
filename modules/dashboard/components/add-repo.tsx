import { ArrowDown } from "lucide-react"

const AddRepo = () => {
  return (
    <div
      aria-disabled="true"
      className="relative flex items-center gap-4 p-6 border border-border rounded-lg opacity-60 cursor-not-allowed"
    >
      <span className="absolute top-3 right-3 text-[10px] font-mono uppercase tracking-wide text-muted-foreground border border-border rounded-full px-2 py-0.5">
        Coming soon
      </span>
      <div className="flex items-center justify-center w-10 h-10 rounded-md border border-border">
        <ArrowDown size={18} className="text-muted-foreground" />
      </div>
      <div>
        <h2 className="font-mono font-medium text-foreground">open github repository</h2>
        <p className="text-sm text-muted-foreground">Work with your repositories in our editor</p>
      </div>
    </div>
  )
}

export default AddRepo
