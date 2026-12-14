import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Hammer, Users, Award, Leaf } from 'lucide-react'
import Hero from '../components/Hero'
import StatsSection from '../components/StatsSection'
import FeaturedProducts from '../components/FeaturedProducts'
import Newsletter from '../components/Newsletter'
import SEO from '../components/SEO'

const Home = () => {
  const features = [
    {
      icon: <Hammer className="w-8 h-8" />,
      title: "Premium Quality",
      description: "Handcrafted tools built to last generations with superior materials and craftsmanship."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Farmer-Focused",
      description: "Designed by farmers, for farmers. Every tool addresses real farming challenges."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Award Winning",
      description: "Recognized globally for innovation and excellence in agricultural tool manufacturing."
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Sustainable",
      description: "Eco-friendly manufacturing processes that respect our planet and future generations."
    }
  ]

  return (
    <div className="overflow-hidden">
      <SEO 
        title="Home"
        description="Discover premium farming tools by AgroForge Tools designed to enhance productivity and efficiency. Three generations of expertise in agricultural tool manufacturing."
        keywords="AgroForge Tools, farming tools, agriculture equipment, premium tools, farmer tools, agricultural machinery"
      />
      <Hero />
      
      {/* Features Section */}
      <section className="section-padding bg-emerald-50/60 dark:bg-gray-800/80">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-forest/10 text-forest dark:bg-golden/15 dark:text-golden text-sm font-semibold mb-4">
              The AgroForge Advantage
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Why Choose Our Tools?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Three generations of expertise, innovation, and dedication to empowering farmers with the finest tools.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="card p-8 text-center group hover:bg-forest hover:text-white border border-gray-100 dark:border-gray-700 transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-forest/10 dark:bg-forest/25 group-hover:bg-white/15 text-forest dark:text-golden group-hover:text-golden flex items-center justify-center transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white group-hover:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-100 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />
      <FeaturedProducts />
      <Newsletter />

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-forest to-forest-light text-white">
        <div className="container-max text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Ready to Transform Your Farm?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Join thousands of farmers who trust our tools to increase productivity and reduce effort.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/story"
                className="btn-secondary inline-flex items-center justify-center"
              >
                Discover Our Story
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/products"
                className="bg-white text-forest hover:bg-gray-100 px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-flex items-center justify-center"
              >
                Explore Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home