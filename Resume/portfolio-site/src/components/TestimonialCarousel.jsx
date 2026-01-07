import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function TestimonialCarousel({ items = [] }){
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()

  useEffect(()=>{
    if(items.length <= 1) return
    if(reduce) return // don't auto-advance when reduced-motion preferred
    const id = setInterval(()=> setIndex(i => (i + 1) % items.length), 5000)
    return () => clearInterval(id)
  },[items.length, reduce])

  if(!items.length) return null

  const current = items[index]
  return (
    <div className="relative bg-white dark:bg-gray-900 border rounded p-6" role="region" aria-label="Testimonials">
      <blockquote className="text-sm text-gray-700 dark:text-gray-300" aria-live="polite">“{current.quote}”</blockquote>
      <div className="mt-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center" aria-hidden>{current.initials || current.author?.[0]}</div>
        <div className="text-sm">
          <div className="font-semibold">{current.author}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">{current.role}</div>
        </div>
      </div>
      <div className="absolute right-3 top-3 flex gap-2">
        <button aria-label="Previous testimonial" onClick={()=> setIndex(i => (i -1 + items.length) % items.length)} className="px-2 py-1 border rounded">‹</button>
        <button aria-label="Next testimonial" onClick={()=> setIndex(i => (i +1) % items.length)} className="px-2 py-1 border rounded">›</button>
      </div>
    </div>
  )
}