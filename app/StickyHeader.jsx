"use client"
import React, { useEffect, useState } from 'react'
import Nav from './Nav'

const StickyHeader = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-2 z-50">
      <div className="container mx-auto px-4">
        <div
          className={`transition-all duration-300 ease-out mx-auto ${
            scrolled ? 'max-w-3xl' : 'max-w-5xl'
          } ${
            scrolled ? 'rounded-full bg-white/5 border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.15)]' : 'rounded-2xl bg-white/5 border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.15)]'
          } supports-[backdrop-filter]:bg-white/5 backdrop-blur ${
            scrolled ? 'py-1 px-3' : 'py-2 px-4'
          }`}
        >
          <Nav />
        </div>
      </div>
    </header>
  )
}

export default StickyHeader



