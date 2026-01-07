import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navbar(){
  const [mounted, setMounted] = useState(false)
  const [theme, setTheme] = useState('light')

  useEffect(()=>{
    setMounted(true)
    const saved = typeof window !== 'undefined' && localStorage.getItem('theme')
    if(saved === 'dark'){
      document.documentElement.classList.add('dark')
      setTheme('dark')
    } else if(saved === 'light'){
      document.documentElement.classList.remove('dark')
      setTheme('light')
    } else {
      // respect system preference
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      if(prefersDark){ document.documentElement.classList.add('dark'); setTheme('dark') }
    }
  },[])

  const toggleTheme = ()=>{
    const isDark = document.documentElement.classList.toggle('dark')
    const newTheme = isDark ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
  }

  return (
    <header className="py-4">
      <div className="container flex items-center justify-between">
        <Link href="/"><a className="font-semibold text-xl">Narendhar Anugu</a></Link>
        <nav className="hidden md:flex gap-6 text-sm items-center" aria-label="Main navigation">
          <Link href="/projects"><a>Projects</a></Link>
          <Link href="/experience"><a>Experience</a></Link>
          <Link href="/about"><a>About</a></Link>
          <Link href="/resume"><a className="px-3 py-2 border rounded">Resume</a></Link>
          <button aria-label="Toggle theme" onClick={toggleTheme} className="ml-2 px-3 py-2 rounded border">{theme==='dark' ? 'Light' : 'Dark'}</button>
        </nav>
        <div className="md:hidden">
          <Link href="/contact"><a className="px-3 py-2 rounded border">Contact</a></Link>
        </div>
      </div>
    </header>
  )
}