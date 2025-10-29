'use client'
import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { initGA, logPageView } from "@/lib/ga"

interface GAProps {
    children?: React.ReactNode
}

export default function GoogleAnalytics({ children }: GAProps) {
    const pathname = usePathname()

    console.log('pathname : ', pathname)

    useEffect(() => {
        initGA()
    }, [])

    useEffect(() => {
        if (pathname) {
            logPageView(pathname)
        }
    }, [pathname])


    return (
        <>
            {children}
        </>
    )
}
