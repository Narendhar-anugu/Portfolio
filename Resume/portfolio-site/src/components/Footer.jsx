export default function Footer(){
  return (
    <footer className="border-t mt-20 py-8">
      <div className="container text-sm text-center">
        <div className="mb-2">© {new Date().getFullYear()} Narendhar Anugu — Power Platform Developer</div>
        <div className="space-x-4">
          <a href="mailto:narendharanugu7@gmail.com" className="hover:underline">narendharanugu7@gmail.com</a>
          <a href="https://www.linkedin.com/in/narendharanugu" target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
        </div>
      </div>
    </footer>
  )
}