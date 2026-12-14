import { useInView } from 'react-intersection-observer'
import { motion, useReducedMotion } from 'framer-motion'

function useReveal() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.12 })
  return { ref, inView }
}

export function Reveal({ children, delay = 0, y = 24, className }) {
  const { ref, inView } = useReveal()
  const reduced = useReducedMotion()

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: reduced ? 0.01 : 0.75,
        delay: reduced ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
