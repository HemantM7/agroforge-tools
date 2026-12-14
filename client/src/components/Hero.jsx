import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Play, X, Sparkles, ShieldCheck, Award } from 'lucide-react'

const Hero = () => {
  const [showStoryModal, setShowStoryModal] = useState(false)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video/Image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-fixed scale-105"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(16, 48, 22, 0.85), rgba(46, 125, 50, 0.72)), url('https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
          }}
        />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-28 left-10 w-4 h-4 bg-golden rounded-full opacity-60"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-40 right-20 w-6 h-6 bg-golden rounded-full opacity-40"
        />
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-40 left-20 w-3 h-3 bg-golden rounded-full opacity-50"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container-max section-padding text-center text-white pt-28">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-golden text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4" />
            <span>AgroForge Tools • Crafted for Generations Since 1949</span>
          </motion.div>

          <motion.h1 
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Forging the Future of{' '}
            <span className="bg-gradient-to-r from-golden via-yellow-300 to-golden-light bg-clip-text text-transparent">
              Farming
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-white/90 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Precision-forged agricultural tools and smart field equipment built to empower farmers 
            to cultivate success and feed the world.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <Link
              to="/products"
              className="btn-secondary inline-flex items-center text-lg px-8 py-4 shadow-xl"
            >
              Explore Tools
              <ArrowRight className="ml-2 w-6 h-6" />
            </Link>
            
            <Link
              to="/story"
              className="border-2 border-white/80 text-white hover:bg-white hover:text-forest rounded-lg font-medium transition-all duration-300 inline-flex items-center text-lg px-8 py-4 backdrop-blur-sm"
            >
              Our Story
              <ArrowRight className="ml-2 w-6 h-6" />
            </Link>
            
            <button
              type="button"
              onClick={() => setShowStoryModal(true)}
              className="flex items-center text-white hover:text-golden transition-colors duration-300 text-lg group"
            >
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-3 group-hover:bg-golden group-hover:text-white transition-colors duration-300">
                <Play className="w-5 h-5 ml-0.5" />
              </div>
              Watch Craftsmanship
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-16 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/70 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-white rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Craftsmanship Showcase Modal */}
      <AnimatePresence>
        {showStoryModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowStoryModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-900 rounded-2xl max-w-2xl w-full p-6 md:p-8 shadow-2xl border border-gray-200 dark:border-gray-700 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Inside the AgroForge Workshop
                </h3>
                <button
                  onClick={() => setShowStoryModal(false)}
                  aria-label="Close modal"
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="relative rounded-xl overflow-hidden mb-5">
                <img
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="AgroForge Tools Blacksmith Workshop"
                  className="w-full h-56 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                  <p className="text-white text-sm font-medium">
                    75+ years of heat-treated high-carbon steel forging & modern agricultural engineering
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                  <ShieldCheck className="w-6 h-6 text-forest dark:text-golden flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Lifetime Forged Warranty</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Every hand-forged blade is stress-tested for extreme field durability.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                  <Award className="w-6 h-6 text-forest dark:text-golden flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Ergonomic Precision</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Balanced weight distribution reduces farmer fatigue by up to 35%.</p>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowStoryModal(false)}
                  className="px-4 py-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium"
                >
                  Close
                </button>
                <Link
                  to="/story"
                  onClick={() => setShowStoryModal(false)}
                  className="btn-primary inline-flex items-center"
                >
                  Read Full Heritage Story
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Hero