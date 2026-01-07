import '../styles/globals.css'
import Layout from '../components/Layout'
import SEO from '../components/SEO'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useRouter } from 'next/router'

export default function App({ Component, pageProps }){
  const router = useRouter()
  const reduceMotion = useReducedMotion()

  return (
    <Layout>
      <SEO />
      <AnimatePresence mode="wait">
        <motion.div
          key={router.asPath}
          initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
          transition={{ duration: 0.25 }}
        >
          <Component {...pageProps} />
        </motion.div>
      </AnimatePresence>
    </Layout>
  )
}