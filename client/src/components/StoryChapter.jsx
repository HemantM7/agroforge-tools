import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

const StoryChapter = ({ chapter, isActive, index }) => {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed transition-all duration-1000"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, ${isActive ? '0.6' : '0.8'})), url('${chapter.image}')`,
          transform: isActive ? 'scale(1)' : 'scale(1.1)',
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 container-max section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ 
              opacity: isActive ? 1 : 0.3, 
              x: isActive ? 0 : -50,
              scale: isActive ? 1 : 0.95
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-white"
          >
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-golden rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                {index + 1}
              </div>
              <span className="text-golden text-xl font-semibold">
                {chapter.year}
              </span>
            </div>
            
            <h2 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              {chapter.title}
            </h2>
            
            <p className="text-xl lg:text-2xl mb-8 leading-relaxed opacity-90">
              {chapter.content}
            </p>
            
            <div className="space-y-3">
              {chapter.details.map((detail, detailIndex) => (
                <motion.div
                  key={detailIndex}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ 
                    opacity: isActive ? 1 : 0,
                    x: isActive ? 0 : -20
                  }}
                  transition={{ 
                    duration: 0.6, 
                    delay: isActive ? 0.3 + (detailIndex * 0.1) : 0 
                  }}
                  className="flex items-center"
                >
                  <CheckCircle className="w-6 h-6 text-golden mr-3 flex-shrink-0" />
                  <span className="text-lg">{detail}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ 
              opacity: isActive ? 1 : 0.3,
              x: isActive ? 0 : 50,
              scale: isActive ? 1 : 0.95
            }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-center">
                <div className="text-6xl lg:text-8xl font-bold text-golden mb-4">
                  {chapter.year}
                </div>
                <div className="w-full h-1 bg-gradient-to-r from-transparent via-golden to-transparent mb-6"></div>
                <div className="text-white/80 text-lg">
                  Chapter {index + 1} of our journey
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div
              animate={{ 
                y: isActive ? [0, -20, 0] : [0, -10, 0],
                opacity: isActive ? [0.6, 1, 0.6] : [0.3, 0.5, 0.3]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute -top-4 -right-4 w-8 h-8 bg-golden rounded-full"
            />
            <motion.div
              animate={{ 
                y: isActive ? [0, 15, 0] : [0, 8, 0],
                opacity: isActive ? [0.4, 0.8, 0.4] : [0.2, 0.4, 0.2]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute -bottom-6 -left-6 w-6 h-6 bg-golden rounded-full"
            />
          </motion.div>
        </div>
      </div>
      
      {/* Progress Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex space-x-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === index 
                  ? 'bg-golden scale-125' 
                  : i < index 
                    ? 'bg-golden/60' 
                    : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default StoryChapter