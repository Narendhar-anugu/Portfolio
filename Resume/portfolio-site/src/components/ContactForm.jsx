export default function ContactForm(){
  const handleSubmit = (e)=>{
    e.preventDefault()
    alert('Thanks — message simulated locally. Replace with API integration when ready.')
    e.target.reset()
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-3 max-w-xl" role="form" aria-label="Contact form">
      <div>
        <label className="block text-sm" htmlFor="name">Name</label>
        <input id="name" name="name" required aria-required className="w-full border rounded px-3 py-2"/>
      </div>
      <div>
        <label className="block text-sm" htmlFor="email">Email</label>
        <input id="email" type="email" name="email" required aria-required className="w-full border rounded px-3 py-2"/>
      </div>
      <div>
        <label className="block text-sm" htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} required aria-required className="w-full border rounded px-3 py-2"></textarea>
      </div>
      <button type="submit" className="bg-primary text-white px-4 py-2 rounded" style={{backgroundColor:'var(--primary)'}}>Send message</button>
    </form>
  )
}