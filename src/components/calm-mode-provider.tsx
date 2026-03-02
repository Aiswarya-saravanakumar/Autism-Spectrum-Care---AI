
"use client"

import * as React from "react"

type CalmModeContextType = {
  isCalmMode: boolean
  toggleCalmMode: () => void
}

const CalmModeContext = React.createContext<CalmModeContextType | undefined>(undefined)

export function CalmModeProvider({ children }: { children: React.ReactNode }) {
  const [isCalmMode, setIsCalmMode] = React.useState(false)

  React.useEffect(() => {
    if (isCalmMode) {
      document.documentElement.classList.add("calm-mode")
    } else {
      document.documentElement.classList.remove("calm-mode")
    }
  }, [isCalmMode])

  const toggleCalmMode = () => setIsCalmMode((prev) => !prev)

  return (
    <CalmModeContext.Provider value={{ isCalmMode, toggleCalmMode }}>
      {children}
    </CalmModeContext.Provider>
  )
}

export const useCalmMode = () => {
  const context = React.useContext(CalmModeContext)
  if (!context) {
    throw new Error("useCalmMode must be used within a CalmModeProvider")
  }
  return context
}
