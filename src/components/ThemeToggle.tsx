"use client"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { useState } from "react"
export function ThemeToggle() {
    const { setTheme } = useTheme()
    const [isDark, setIsTheme] = useState<boolean>(false)
    const handleTheme = () => {
        if (isDark) {
            setTheme("light")
            setIsTheme(false)
        } else {
            setTheme("dark")
            setIsTheme(true)
        }
    }
    return (
        <Button variant="outline" size="icon" onClick={handleTheme}>
            <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
            <span className="sr-only">Toggle theme</span>
        </Button>
    )
}
