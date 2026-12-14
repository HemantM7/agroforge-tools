import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, Check } from 'lucide-react'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import toast from 'react-hot-toast'

const Newsletter = () => {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors }, reset } = useForm()

  const onSubmit = async (data) => {
    try {
      await axios.post('/api/newsletter/subscribe', data)
      setIsSubmitted(true)
      reset()
      toast.success('Successfully subscribed to our newsletter!')
      
      // Reset success state after 3 seconds
      setTimeout(() => setIsSubmitted(false), 3000)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to subscribe. Please try again.')
    }
  }

  return (
    <section className="section-padding bg-gradient-to-r from-forest to-forest-light text-white">
      <div className="container-max">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 p-4 rounded-full">
                <Mail className="w-8 h-8" />
              </div>
            </div>
            
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Stay Updated with AgroForge Tools
            </h2>
            
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Get the latest updates on new products, farming tips, and exclusive offers delivered straight to your inbox.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
                        message: 'Enter a valid email address'
                      }
                    })}
                    placeholder="Enter your email address"
                    className="w-full px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-golden"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-200">{errors.email.message}</p>
                  )}
                </div>
                
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-golden hover:bg-golden-light text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center min-w-[120px]"
                >
                  {isSubmitted ? (
                    <>
                      <Check className="w-5 h-5 mr-2" />
                      Subscribed!
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Subscribe
                    </>
                  )}
                </motion.button>
              </div>
            </form>

            <p className="text-sm opacity-75 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Newsletter