import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Star, Eye, ShoppingCart, Tag } from 'lucide-react'

const ProductCard = ({ product, viewMode, onViewDetails }) => {
  const navigate = useNavigate()
  const handleQuote = () => {
    navigate(`/contact?product=${encodeURIComponent(product.name)}`)
  }
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  }

  if (viewMode === 'list') {
    return (
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        layout
        className="card p-6 flex flex-col md:flex-row gap-6 group"
      >
        <div className="relative w-full md:w-48 h-48 flex-shrink-0 overflow-hidden rounded-lg">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {product.featured && (
            <div className="absolute top-2 left-2">
              <span className="bg-golden text-white px-2 py-1 rounded-full text-xs font-medium">
                Featured
              </span>
            </div>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between mb-2">
              <div>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-forest/10 text-forest dark:bg-forest/20 dark:text-forest-light mb-2">
                  <Tag className="w-3 h-3 mr-1" />
                  {product.category}
                </span>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {product.name}
                </h3>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-forest dark:text-golden">
                  ${product.price}
                </div>
                {product.rating > 0 && (
                  <div className="flex items-center mt-1">
                    <Star className="w-4 h-4 text-golden fill-current" />
                    <span className="text-sm text-gray-600 dark:text-gray-300 ml-1">
                      {product.rating} ({product.reviewCount})
                    </span>
                  </div>
                )}
              </div>
            </div>
            
            <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
              {product.description}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {product.features?.slice(0, 2).map((feature, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded"
                >
                  {feature}
                </span>
              ))}
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={onViewDetails}
                className="btn-outline text-sm px-4 py-2 flex items-center"
              >
                <Eye className="w-4 h-4 mr-2" />
                View Details
              </button>
              <button
                onClick={handleQuote}
                disabled={!product.inStock}
                className="btn-primary text-sm px-4 py-2 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Quote
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      layout
      className="card overflow-hidden group"
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.featured && (
            <span className="bg-golden text-white px-3 py-1 rounded-full text-sm font-medium">
              Featured
            </span>
          )}
          <span className="bg-forest text-white px-3 py-1 rounded-full text-sm font-medium">
            {product.category}
          </span>
        </div>

        {/* Rating */}
        {product.rating > 0 && (
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center">
            <Star className="w-4 h-4 text-golden fill-current" />
            <span className="text-sm font-medium ml-1">{product.rating}</span>
          </div>
        )}

        {/* Stock Status */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-red-600 text-white px-4 py-2 rounded-full font-medium">
              Out of Stock
            </span>
          </div>
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="flex space-x-2">
            <button
              onClick={onViewDetails}
              className="bg-white text-forest p-3 rounded-full hover:bg-gray-100 transition-colors transform hover:scale-110"
            >
              <Eye className="w-5 h-5" />
            </button>
            <button
              onClick={handleQuote}
              disabled={!product.inStock}
              aria-label="Request quote"
              className="bg-forest text-white p-3 rounded-full hover:bg-forest-light transition-colors transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 line-clamp-1">
          {product.name}
        </h3>
        
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-forest dark:text-golden">
            ${product.price}
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={onViewDetails}
              className="text-forest dark:text-golden hover:text-forest-light dark:hover:text-golden-light transition-colors"
            >
              <Eye className="w-5 h-5" />
            </button>
            <button
              onClick={handleQuote}
              disabled={!product.inStock}
              className="btn-primary text-sm px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Get Quote
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductCard