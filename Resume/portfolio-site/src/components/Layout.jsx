import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout({children}){
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container py-12">{children}</main>
      <Footer />
    </div>
  )
}