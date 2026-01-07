import { motion } from 'framer-motion'

export default function ProjectCard({title, summary, tags, metrics}){
  return (
    <motion.article whileHover={{ scale: 1.02 }} className="border rounded-lg p-4 transition-shadow" tabIndex={0} aria-labelledby={`project-${title}`}>
      <h3 id={`project-${title}`} className="font-semibold">{title}</h3>
      <p className="text-sm mt-2">{summary}</p>
      <div className="mt-3 flex gap-2 flex-wrap">
        {tags?.map(t=> <span key={t} className="text-xs px-2 py-1 bg-gray-100 rounded">{t}</span>)}
      </div>
      <div className="mt-3 text-xs text-gray-600">
        {metrics?.map(m => <span key={m} className="inline-block mr-3">• {m}</span>)}
      </div>
    </motion.article>
  )
}