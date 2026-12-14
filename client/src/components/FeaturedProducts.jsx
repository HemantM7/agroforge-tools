import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Star } from 'lucide-react'
import ProductModal from './ProductModal'

const FeaturedProducts = () => {
  const [selectedProduct, setSelectedProduct] = useState(null)

  const products = [
    {
      id: 1,
      name: "Premium Steel Plow",
      category: "Heavy Equipment",
      price: 1299,
      rating: 4.9,
      reviewCount: 64,
      inStock: true,
      featured: true,
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Professional-grade steel plow designed for maximum efficiency and durability across heavy soil conditions.",
      features: ["Forged boron steel blade", "Adjustable depth gauge", "Universal tractor hitch"],
      specifications: { weight: "48 kg", dimensions: "120 x 65 x 75 cm", material: "High-Carbon Boron Steel", warranty: "5 Years" }
    },
    {
      id: 2,
      name: "Ergonomic Hand Hoe",
      category: "Hand Tools",
      price: 89,
      rating: 4.8,
      reviewCount: 112,
      inStock: true,
      featured: true,
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Lightweight, ergonomic design reduces strain while maximizing daily weeding and soil-turning productivity.",
      features: ["Shock-absorbing ash handle", "Self-sharpening edge", "Anti-rust coating"],
      specifications: { weight: "1.2 kg", dimensions: "145 x 16 x 8 cm", material: "Tempered Carbon Steel & Ash", warranty: "Lifetime" }
    },
    {
      id: 3,
      name: "Smart Irrigation Controller",
      category: "Smart Tools",
      price: 449,
      rating: 4.7,
      reviewCount: 38,
      inStock: true,
      featured: true,
      image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "IoT-enabled irrigation system with real-time weather monitoring, soil moisture sensing, and mobile app control.",
      features: ["Weather-adaptive scheduling", "8-zone valve control", "Solar backup compatible"],
      specifications: { weight: "1.8 kg", dimensions: "24 x 18 x 9 cm", material: "IP66 Weatherproof Polymer", warranty: "3 Years" }
    }
  ]

  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-golden/15 text-golden-dark dark:text-golden text-sm font-semibold mb-4">
            Best Sellers
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Featured Products
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover our most popular tools, trusted by farmers for their exceptional quality and performance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="card overflow-hidden group border border-gray-100 dark:border-gray-700"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-forest text-white px-3 py-1 rounded-full text-sm font-medium shadow">
                    {product.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-white/95 dark:bg-gray-900/90 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center shadow">
                  <Star className="w-4 h-4 text-golden fill-current" />
                  <span className="text-sm font-semibold ml-1 text-gray-900 dark:text-white">{product.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-700">
                  <span className="text-2xl font-bold text-forest dark:text-golden">
                    ${product.price.toLocaleString()}
                  </span>
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="btn-primary text-sm px-4 py-2"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            to="/products"
            className="btn-outline inline-flex items-center text-lg px-8 py-4"
          >
            View All Products
            <ArrowRight className="ml-2 w-6 h-6" />
          </Link>
        </motion.div>
      </div>

      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  )
}

export default FeaturedProducts