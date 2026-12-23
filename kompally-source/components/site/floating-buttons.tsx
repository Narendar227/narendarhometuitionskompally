'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { WHATSAPP_URL } from './site-data'

export function FloatingButtons() {
  const pathname = usePathname()
  const [formInView, setFormInView] = useState(false)

  useEffect(() => {
    setFormInView(false)
    if (!window.matchMedia('(max-width: 639px)').matches) return

    const forms = Array.from(document.querySelectorAll('form'))
    if (forms.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => setFormInView(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0.01 },
    )
    forms.forEach((form) => observer.observe(form))
    return () => observer.disconnect()
  }, [pathname])

  if (formInView) return null

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-20 right-4 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 sm:bottom-6 sm:right-6"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-7 fill-current">
        <path d="M16 3a12.8 12.8 0 0 0-10.9 19.5L3.4 29l6.7-1.7A12.9 12.9 0 1 0 16 3Zm0 23.4c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-4 .9 1-3.9-.3-.4A10.6 10.6 0 1 1 16 26.4Zm5.8-7.9c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.6 8.6 0 0 1-2.5-1.6 9.2 9.2 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4 2.4 3.7 5.8 5.1c.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4s-.3-.2-.6-.4Z" />
      </svg>
    </a>
  )
}
