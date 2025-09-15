"use client"
import React, { useState } from 'react'

const SubscribeForm = () => {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'loading') return

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
    if (!emailRegex.test(email)) {
      setStatus('error')
      setMessage('Please enter a valid email.')
      return
    }

    setStatus('loading')
    setMessage('')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (!res.ok || !data.ok) throw new Error(data.error || 'Failed')
      setStatus('success')
      setMessage('Thanks! Please check your inbox.')
      setEmail('')
    } catch (err) {
      setStatus('error')
      setMessage('Something went wrong. Try again later.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="w-full sm:flex-1 rounded border border-white/15 bg-transparent px-4 py-3 outline-none focus:border-foreground/50"
        placeholder="Enter your work email"
        aria-label="Email"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="rounded bg-foreground text-background px-6 py-3 font-medium hover:opacity-90 disabled:opacity-60"
      >
        {status === 'loading' ? 'Submitting…' : 'Get started free'}
      </button>
      {message ? (
        <div className={`text-xs ${status === 'error' ? 'text-red-400' : 'text-foreground/70'} sm:self-center`}>
          {message}
        </div>
      ) : null}
    </form>
  )
}

export default SubscribeForm



