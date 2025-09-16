import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const Nav = () => {
  return (
    <nav className="flex items-center justify-between">
      <Link href="/" className="flex items-center gap-2 font-semibold">
      brandw
      </Link>
      <div className="hidden md:flex items-center gap-8 text-sm">
        <Link href="#features" className="hover:opacity-80">Features</Link>
        <Link href="#how-it-works" className="hover:opacity-80">How it works</Link>
        <Link href="#pricing" className="hover:opacity-80">Pricing</Link>
        <Link href="#faq" className="hover:opacity-80">FAQ</Link>
      </div>
      <div className="flex items-center gap-3">
        <Link href="#cta" className="px-4 py-2 text-sm rounded bg-foreground text-background hover:opacity-90">Get started</Link>
      </div>
    </nav>
  )
}

export default Nav