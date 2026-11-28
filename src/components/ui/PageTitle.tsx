import { useEffect } from 'react'

export function PageTitle({ text }: { text: string }) {
  useEffect(() => {
    document.title = `${text} — EVENTO.GE`
  }, [text])

  return null
}
