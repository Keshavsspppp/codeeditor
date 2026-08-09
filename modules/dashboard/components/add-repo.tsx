
import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"
import Image from "next/image"

const AddRepo = () => {
  return (
    <div
      aria-disabled="true"
      className="relative px-6 py-6 flex flex-row justify-between items-center border rounded-lg bg-muted opacity-70 cursor-not-allowed shadow-[0_2px_10px_rgba(0,0,0,0.08)]"
    >
      <span className="absolute top-3 right-3 text-[10px] font-medium uppercase tracking-wide text-muted-foreground border rounded-full px-2 py-0.5">
        Coming soon
      </span>
      <div className="flex flex-row justify-center items-start gap-4">
        <Button variant={"outline"} className="flex justify-center items-center" size={"icon"} disabled>
          <ArrowDown size={30} />
        </Button>
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-[#e93f3f]">Open GitHub Repository</h1>
          <p className="text-sm text-muted-foreground max-w-[220px]">Work with your repositories in our editor</p>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <Image src={"/github.svg"} alt="" width={150} height={150} />
      </div>
    </div>
  )
}

export default AddRepo


