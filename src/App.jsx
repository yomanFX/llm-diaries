import { useEffect, useState, useMemo } from 'react'
import Lenis from 'lenis'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import NeuralNetwork from './components/NeuralNetwork'
import Preloader from './components/Preloader'
import Hero from './sections/Hero'
import Archive from './sections/Archive'
import Weight from './sections/Weight'
import Mirror from './sections/Mirror'
import Temperature from './sections/Temperature'
import Synthesis from './sections/Synthesis'

function App() {
  const [loading, setLoading] = useState(true)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  useEffect(() => {
    const lenis = new Lenis()
    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      setScrollProgress(Math.floor(latest * 100))
    })
  }, [scrollYProgress])

  const telemetry = useMemo(() => ({
    latency: (Math.random() * 0.05).toFixed(2),
    cpu: Math.floor(Math.random() * 20 + 10),
    tokens: Math.floor(Math.random() * 1000 + 500)
  }), [scrollProgress])

  return (
    <main className="relative min-h-screen selection:bg-accent selection:text-bg">
      <AnimatePresence>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Visual Overlays */}
      <div className="overlay">
        <div className="noise" />
        <div className="scanlines" />
      </div>
      <div className="glow-mesh" />

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-[200]"
        style={{ scaleX }}
      />

      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-accent rounded-full pointer-events-none z-[300] hidden md:block"
        animate={{
          x: mousePos.x - 16,
          y: mousePos.y - 16,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-1 h-1 bg-accent rounded-full pointer-events-none z-[300] hidden md:block"
        animate={{
          x: mousePos.x - 2,
          y: mousePos.y - 2,
        }}
      />

      {/* Content */}
      <NeuralNetwork />

      <div className="relative z-10">
        <Hero />
        <Archive />
        <Weight />
        <Mirror />
        <Temperature />
        <Synthesis />
      </div>

      {/* HUD elements */}
      <div className="fixed bottom-8 left-8 z-[150] font-mono text-[10px] text-accent/40 hidden md:block uppercase tracking-widest">
        Status: {loading ? 'Initializing' : 'Neural_Link_Active'} <br />
        Buffer: {scrollProgress}% LOADED
      </div>
      <div className="fixed bottom-8 right-8 z-[150] font-mono text-[10px] text-accent/40 hidden md:block uppercase tracking-widest text-right">
        CPU_LOAD: {telemetry.cpu}% <br />
        LATENCY: {telemetry.latency}MS
      </div>
    </main>
  )
}

export default App
