import type { Metadata } from "next"
import "./globals.css"
export const metadata: Metadata={title:"eve / playground",description:"A public eve agent and WebGPU-ready React Three Fiber playground."}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
