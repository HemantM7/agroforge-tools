import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const StatsSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  
  const stats = [
    { number: 50000, suffix: '+', label: 'Happy Farmers', duration: 2 },
    { number: 75, suffix: '', label: 'Years of Excellence', duration: 2.5 },
    { number: 200, suffix: '+', label: 'Tool Varieties', duration: 2.2 },
    { number: 98, suffix: '%', label: 'Customer Satisfaction', duration: 2.8 }
  ]

  return (
    <section ref={ref} className="section-padding bg-white dark:bg-gray-900">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Trusted by Farmers Worldwide
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Our commitment to quality and innovation has earned the trust of farming communities across the globe.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl lg:text-6xl font-bold text-forest dark:text-golden mb-2">
                <AnimatedNumber 
                  value={stat.number} 
                  suffix={stat.suffix}
                  duration={stat.duration}
                  isInView={isInView}
                />
              </div>
              <p className="text-gray-600 dark:text-gray-300 font-medium text-lg">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const AnimatedNumber = ({ value, suffix, duration, isInView }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    let startTime
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
      
      setCount(Math.floor(progress * value))
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    
    requestAnimationFrame(animate)
  }, [value, duration, isInView])

  return <span>{count.toLocaleString()}{suffix}</span>
}

export default StatsSection