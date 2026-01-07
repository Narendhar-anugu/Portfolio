export default function CTA({children, href}){
  return (
    <a href={href} className="inline-block bg-primary text-white px-5 py-2 rounded-md shadow hover:scale-102 transition-transform" style={{backgroundColor:'var(--primary)'}}>{children}</a>
  )
}