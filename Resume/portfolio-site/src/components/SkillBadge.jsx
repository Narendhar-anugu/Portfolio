export default function SkillBadge({ name, percent = 75, color = 'var(--primary)' }){
  const radius = 28
  const stroke = 6
  const normalizedRadius = radius - stroke
  const circumference = normalizedRadius * 2 * Math.PI
  const strokeDashoffset = circumference - (percent / 100) * circumference

  return (
    <div className="flex items-center gap-3">
      <svg height={radius * 2} width={radius * 2} className="block">
        <circle stroke="#e5e7eb" fill="transparent" strokeWidth={stroke} r={normalizedRadius} cx={radius} cy={radius} />
        <circle
          stroke={color}
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
        <text x="50%" y="54%" fontSize="10" textAnchor="middle" fill="#0F172A" className="dark:fill-white">{percent}%</text>
      </svg>
      <div>
        <div className="text-sm font-medium">{name}</div>
        <div className="text-xs text-gray-500 dark:text-gray-400">Proficiency</div>
      </div>
    </div>
  )
}