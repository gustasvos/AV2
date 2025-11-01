import { createPortal } from "react-dom"
import { type ReactNode, useEffect, useState } from "react"

interface PortalRootProps {
  children: ReactNode
}

export default function PortalRoot({ children }: PortalRootProps) {
  const [container, setContainer] = useState<HTMLElement | null>(null)

  useEffect(() => {
    let el = document.getElementById("portal-root")
    if (!el) {
      el = document.createElement("div")
      el.id = "portal-root"
      document.body.appendChild(el)
    }
    setContainer(el)
  }, [])

  if (!container) return null
  return createPortal(children, container)
}
