import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Home, ArrowLeft, Wrench } from 'lucide-react'
import SEO from '../components/SEO'

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">
      <SEO 
        title="Page Not Found"
        description="The page you're looking for doesn't exist. Return to AgroForge Tools homepage."
      />
      
      <div className="max-w-lg w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8"
        >
          {/* Animated 404 */}
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <div className="text-8xl font-bold text-forest dark:text-golden mb-4">
              4
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                className="inline-block"
              >
                <Wrench className="w-16 h-16 mx-2 inline" />
              </motion.span>
              4
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Oops! Page Not Found
            </h1>
            
            <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Looks like this page got lost in the field! The page you're looking for doesn't exist or has been moved.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="btn-primary inline-flex items-center justify-center"
              >
                <Home className="w-5 h-5 mr-2" />
                Go Home
              </Link>
              
              <button
                onClick={() => window.history.back()}
                className="btn-outline inline-flex items-center justify-center"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Go Back
              </button>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                Looking for something specific?
              </p>
              
              <div className="flex flex-wrap justify-center gap-2">
                <Link
                  to="/products"
                  className="text-sm bg-gray-100 dark:bg-gray-700 hover:bg-forest hover:text-white dark:hover:bg-golden dark:hover:text-gray-900 px-3 py-1 rounded-full transition-colors"
                >
                  Products
                </Link>
                <Link
                  to="/story"
                  className="text-sm bg-gray-100 dark:bg-gray-700 hover:bg-forest hover:text-white dark:hover:bg-golden dark:hover:text-gray-900 px-3 py-1 rounded-full transition-colors"
                >
                  Our Story
                </Link>
                <Link
                  to="/testimonials"
                  className="text-sm bg-gray-100 dark:bg-gray-700 hover:bg-forest hover:text-white dark:hover:bg-golden dark:hover:text-gray-900 px-3 py-1 rounded-full transition-colors"
                >
                  Testimonials
                </Link>
                <Link
                  to="/contact"
                  className="text-sm bg-gray-100 dark:bg-gray-700 hover:bg-forest hover:text-white dark:hover:bg-golden dark:hover:text-gray-900 px-3 py-1 rounded-full transition-colors"
                >
                  Contact
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default NotFound