export default function Timeline({ events = [] }){
  return (
    <ol className="border-l-2 border-gray-200 dark:border-gray-700 pl-4 space-y-8">
      {events.map((e, idx) => (
        <li key={idx} className="relative">
          <div className="absolute -left-4 top-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs" style={{backgroundColor:'var(--primary)'}}></div>
          <div className="ml-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">{e.title} <span className="text-sm text-gray-500 dark:text-gray-400">@ {e.org}</span></h4>
              <div className="text-sm text-gray-500 dark:text-gray-400">{e.from} — {e.to}</div>
            </div>
            <ul className="mt-2 list-disc list-inside text-sm text-gray-700 dark:text-gray-300">
              {e.bullets?.map((b,i)=> <li key={i}>{b}</li>)}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  )
}