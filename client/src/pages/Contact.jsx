import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'
import { useMutation } from 'react-query'
import axios from 'axios'
import toast from 'react-hot-toast'
import SEO from '../components/SEO'

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [searchParams] = useSearchParams()
  const productParam = searchParams.get('product')
  const qtyParam = searchParams.get('qty') || '1'

  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm({
    defaultValues: {
      inquiryType: productParam ? 'Quote Request' : 'General',
      subject: productParam ? `Quote Request: ${productParam}` : '',
      message: productParam ? `Hello AgroForge Tools team,\n\nI would like to request a quote for ${qtyParam}x ${productParam}. Please share pricing and availability details.` : ''
    }
  })

  useEffect(() => {
    if (productParam) {
      setValue('inquiryType', 'Quote Request')
      setValue('subject', `Quote Request: ${productParam}`)
      setValue('message', `Hello AgroForge Tools team,\n\nI would like to request a quote for ${qtyParam}x ${productParam}. Please share pricing and availability details.`)
    }
  }, [productParam, qtyParam, setValue])

  const contactMutation = useMutation(
    async (data) => {
      const response = await axios.post('/api/contact', data)
      return response.data
    },
    {
      onSuccess: (data) => {
        toast.success(data.message || 'Message sent — thank you!')
        reset()
        setIsSubmitting(false)
      },
      onError: (error) => {
        const msg = error.response?.data?.message || error.response?.data?.errors?.[0]?.msg || 'Failed to send message'
        toast.error(msg)
        setIsSubmitting(false)
      }
    }
  )

  const onSubmit = (data) => {
    setIsSubmitting(true)
    contactMutation.mutate(data)
  }

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Visit Our Workshop",
      details: ["123 Farm Road", "Rural Valley, RV 12345", "United States"],
      color: "text-forest dark:text-golden"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us",
      details: ["+1 (555) 123-4567", "+1 (555) 123-4568", "Toll-free: 1-800-FARMER"],
      color: "text-forest dark:text-golden"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Us",
      details: ["info@agroforgetools.com", "sales@agroforgetools.com", "support@agroforgetools.com"],
      color: "text-forest dark:text-golden"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Business Hours",
      details: ["Monday - Friday: 8:00 AM - 6:00 PM", "Saturday: 9:00 AM - 4:00 PM", "Sunday: Closed"],
      color: "text-forest dark:text-golden"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <SEO
        title="Contact Us"
        description="Get in touch with AgroForge Tools for product inquiries, custom solutions, or technical support. We're here to help you grow your farming success."
        keywords="contact AgroForge Tools, agricultural equipment support, farming tool inquiries, custom farming solutions"
      />
      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-r from-forest to-forest-light text-white">
        <div className="container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Get In Touch
            </h1>
            <p className="text-xl lg:text-2xl max-w-3xl mx-auto opacity-90">
              Have questions about our tools? Need a custom solution? We're here to help you grow your farming success.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container-max section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="card p-8"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    {...register('name', {
                      required: 'Name is required',
                      maxLength: { value: 100, message: 'Name must be less than 100 characters' }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-forest focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="John Smith"
                    aria-invalid={errors.name ? 'true' : 'false'}
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600" role="alert">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
                        message: 'Enter a valid email address'
                      }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-forest focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="you@example.com"
                    aria-invalid={errors.email ? 'true' : 'false'}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600" role="alert">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone (optional)
                  </label>
                  <input
                    type="tel"
                    {...register('phone', {
                      pattern: {
                        value: /^[0-9+\-\s()]{7,20}$/,
                        message: 'Enter a valid phone number'
                      }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-forest focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="+1 (555) 123-4567"
                    aria-invalid={errors.phone ? 'true' : 'false'}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-600" role="alert">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Inquiry Type
                  </label>
                  <select
                    {...register('inquiryType')}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-forest focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="General">General Inquiry</option>
                    <option value="Product Info">Product Information</option>
                    <option value="Quote Request">Quote Request</option>
                    <option value="Support">Technical Support</option>
                    <option value="Partnership">Partnership Opportunity</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  {...register('subject', {
                    maxLength: { value: 150, message: 'Subject must be less than 150 characters' }
                  })}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-forest focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Brief description of your inquiry"
                  aria-invalid={errors.subject ? 'true' : 'false'}
                />
                {errors.subject && (
                  <p className="mt-1 text-sm text-red-600" role="alert">{errors.subject.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Message *
                </label>
                <textarea
                  rows={6}
                  {...register('message', {
                    required: 'Message is required',
                    minLength: { value: 10, message: 'Message must be at least 10 characters' },
                    maxLength: { value: 2000, message: 'Message must be less than 2000 characters' }
                  })}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-forest focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Tell us how we can help — include model, quantity, deadlines, or any other details."
                  aria-invalid={errors.message ? 'true' : 'false'}
                />
                {errors.message && (
                  <p className="mt-1 text-sm text-red-600" role="alert">{errors.message.message}</p>
                )}
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`inline-flex items-center gap-3 px-6 py-3 rounded-lg shadow-md text-white bg-forest hover:bg-forest-dark focus:outline-none focus:ring-2 focus:ring-forest/50 disabled:opacity-60`}
                  aria-busy={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25"></circle>
                        <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="4" className="opacity-75"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => { reset() }}
                  className="px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white text-sm"
                >
                  Reset
                </button>
              </div>
            </form>
          </motion.div>

          {/* Contact Info / Map */}
          <motion.aside
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                  <div className={`p-3 rounded-md bg-forest/10 ${item.color}`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                    <ul className="text-sm text-gray-600 dark:text-gray-300 mt-1 leading-5">
                      {item.details.map((d, i) => <li key={i}>{d}</li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Our Location</h3>
              {/* Small responsive map embed — replace src with your Google Maps embed link */}
              <div className="w-full h-64 rounded-md overflow-hidden border border-gray-200 dark:border-gray-700">
                <iframe
                  title="Workshop Location"
                  src="https://www.google.com/maps"
                  width="100%"
                  height="100%"
                  loading="lazy"
                  className="border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                Prefer to call? Use the phone numbers above. For visits, please call ahead to schedule.
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </div>
  )
}

export default Contact
