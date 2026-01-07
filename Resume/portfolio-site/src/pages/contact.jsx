import ContactForm from '../components/ContactForm'

export default function Contact(){
  return (
    <section>
      <h2 className="text-2xl font-semibold">Contact</h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Want to collaborate? Send me a message and I'll get back to you.</p>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <ContactForm />
        <div>
          <h4 className="font-semibold">Direct</h4>
          <p className="mt-2 text-sm">Email: <a className="underline" href="mailto:narendharanugu7@gmail.com">narendharanugu7@gmail.com</a></p>
          <p className="text-sm mt-1">Phone: +1 (216) 355-2279</p>
          <p className="text-sm mt-3">LinkedIn: <a className="underline" href="https://www.linkedin.com/in/narendharanugu">/narendharanugu</a></p>
        </div>
      </div>
    </section>
  )
}
