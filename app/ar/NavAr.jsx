import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const NavAr = () => {
  return (
    <nav className="flex items-center justify-between">
      <Link href="/ar" className="flex items-center gap-2 font-semibold">
        <Image src="/EARLY_LATE-removebg-preview.png" alt="Brand" width={32} height={32} className="rounded" />
        <span>W Brand</span>
      </Link>
      <div className="hidden md:flex items-center gap-8 text-sm">
        <Link href="#features" className="hover:opacity-80">المزايا</Link>
        <Link href="#how-it-works" className="hover:opacity-80">كيف نعمل</Link>
        <Link href="#pricing" className="hover:opacity-80">الباقات</Link>
        <Link href="#faq" className="hover:opacity-80">الأسئلة</Link>
      </div>
      <div className="flex items-center gap-3">
        <Link href="#cta" className="px-4 py-2 text-sm rounded bg-foreground text-background hover:opacity-90">ابدأ الآن</Link>
      </div>
    </nav>
  )
}

export default NavAr



