import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function SplashScreen({ onComplete }) {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400)
    const t2 = setTimeout(() => setPhase(2), 1700)
    const t3 = setTimeout(() => onComplete?.(), 2600)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center nova-grid"
      initial={{ opacity: 0 }}
      animate={{ opacity: phase >= 2 ? 0 : 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-center"
      >
        <div className="font-display text-6xl font-bold tracking-tight text-nova-text sm:text-7xl">
          NO<span className="text-nova-cyan">VA</span>
        </div>
        <div className="mt-3 text-xs uppercase tracking-[0.4em] text-nova-muted">
          Market Intelligence
        </div>
      </motion.div>

      <motion.div
        className="mt-10 h-1 w-56 overflow-hidden rounded-full bg-nova-border"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase >= 1 ? 1 : 0 }}
      >
        <motion.div
          className="h-full bg-gradient-to-r from-nova-cyan to-nova-violet"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        />
      </motion.div>

      <motion.p
        className="mt-6 text-sm text-nova-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase >= 1 ? 1 : 0 }}
      >
        Initializing live data streams…
      </motion.p>
    </motion.div>
  )
}
