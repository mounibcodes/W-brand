"use client"
import React from 'react'
import Image from 'next/image'

const testimonials = [
  {
    quote: 'Grâce à leur équipe, nous avons lancé un site moderne qui attire beaucoup plus de clients chaque semaine.',
    name: 'Amine b.',
    title: 'Gérant, Restaurant El Bahdja (Alger)',
  },
  {
    quote: 'Notre boutique en ligne est devenue simple à gérer et les ventes ont augmenté dès le premier mois.',
    name: 'Mounib M.',
    title: 'Fondatrice, Mode Dz',
  },
  {
    quote: 'Avec leur accompagnement SEO, notre entreprise est passée en première page de Google en Algérie.',
    name: 'Yacine T.',
    title: 'Directeur, Société de Services Numériques',
  },
]


// Local avatars placed in /public. Repeats are fine.
const localAvatars = [
  '/WIN_20250614_15_58_15_Pro.jpg',
  '/Screenshot%202025-07-23%20185548.png',
  '/images.jpg',
]

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold">Loved by fast‑moving teams</h2>
          <p className="mt-3 text-foreground/75">Real results from SaaS founders and marketers.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <div key={t.name} className="rounded-lg border border-white/10 p-6 bg-white/[0.02]">
              <p className="text-sm">“{t.quote}”</p>
              <div className="mt-4 flex items-center gap-3">
                <Image
                  src={localAvatars[idx % localAvatars.length]}
                  alt={t.name}
                  width={32}
                  height={32}
                  className="rounded-full object-cover"
                />
                <div className="text-sm">
                  <div className="font-medium">{t.name}</div>
                  <div className="text-foreground/70">{t.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials


