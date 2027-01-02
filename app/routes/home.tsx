
import {HammerIcon} from "lucide-react"
import Page from "./dashboard"

export default function Home() {
  return (
    <Page>
      <div className="flex flex-col min-h-svh p-6 items-center">
          <div className="flex gap-6 items-center">
            <HammerIcon/>
            <h1 className="font-medium">Work in Progress!</h1>
            <HammerIcon/> 
          </div>
          <span className="h-4"/>
          <p>Check back in a while for a more developed site.</p>
      </div>
    </Page>
  )
}
