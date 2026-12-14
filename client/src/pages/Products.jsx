import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, Grid, List } from 'lucide-react'
import { useQuery } from 'react-query'
import axios from 'axios'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import LoadingSpinner from '../components/LoadingSpinner'
import SEO from '../components/SEO'

const FALLBACK_TOOLS = [
  {
    _id: 'fallback-1',
    name: 'Premium Steel Plow',
    category: 'Heavy Equipment',
    price: 1299,
    rating: 4.9,
    reviewCount: 64,
    inStock: true,
    featured: true,
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Professional-grade steel plow designed for maximum efficiency and durability across heavy soil conditions.',
    features: ['Forged boron steel blade', 'Adjustable depth gauge', 'Universal tractor hitch'],
    specifications: { weight: '48 kg', dimensions: '120 x 65 x 75 cm', material: 'High-Carbon Boron Steel', warranty: '5 Years' }
  },
  {
    _id: 'fallback-2',
    name: 'Ergonomic Hand Hoe',
    category: 'Hand Tools',
    price: 89,
    rating: 4.8,
    reviewCount: 112,
    inStock: true,
    featured: true,
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Lightweight, ergonomic design reduces strain while maximizing daily weeding and soil-turning productivity.',
    features: ['Shock-absorbing ash handle', 'Self-sharpening edge', 'Anti-rust coating'],
    specifications: { weight: '1.2 kg', dimensions: '145 x 16 x 8 cm', material: 'Tempered Carbon Steel & Ash', warranty: 'Lifetime' }
  },
  {
    _id: 'fallback-3',
    name: 'Smart Irrigation Controller',
    category: 'Smart Tools',
    price: 449,
    rating: 4.7,
    reviewCount: 38,
    inStock: true,
    featured: true,
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'IoT-enabled irrigation system with weather monitoring, soil moisture sensing, and mobile app control.',
    features: ['Weather-adaptive scheduling', '8-zone valve control', 'Solar backup compatible'],
    specifications: { weight: '1.8 kg', dimensions: '24 x 18 x 9 cm', material: 'IP66 Weatherproof Polymer', warranty: '3 Years' }
  },
  {
    _id: 'fallback-4',
    name: 'Precision Pruning Shears',
    category: 'Garden Equipment',
    price: 49,
    rating: 4.8,
    reviewCount: 95,
    inStock: true,
    featured: false,
    image: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'High-carbon bypass blades with non-slip comfort grips for clean orchard and vineyard pruning.',
    features: ['Titanium-coated blade', 'Sap groove', 'One-hand safety lock'],
    specifications: { weight: '0.32 kg', dimensions: '21 x 6 x 2.5 cm', material: 'SK5 Carbon Steel', warranty: 'Lifetime' }
  },
  {
    _id: 'fallback-5',
    name: 'Cordless Brush Cutter',
    category: 'Power Tools',
    price: 349,
    rating: 4.6,
    reviewCount: 51,
    inStock: true,
    featured: false,
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'High-torque brushless motor clears dense undergrowth quietly with zero emissions and dual-battery support.',
    features: ['Brushless 60V motor', 'Includes 3-tooth steel blade', 'Padded shoulder harness'],
    specifications: { weight: '4.6 kg', dimensions: '175 x 32 x 24 cm', material: 'Aircraft Aluminum & Steel', warranty: '3 Years' }
  },
  {
    _id: 'fallback-6',
    name: 'Custom Multi-Row Seeder',
    category: 'Custom Solutions',
    price: 899,
    rating: 4.9,
    reviewCount: 27,
    inStock: true,
    featured: true,
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Tailored precision seed drill configurable for 2 to 6 rows with interchangeable seed metering plates.',
    features: ['Precision seed spacing', 'Adjustable row width', 'Powder-coated frame'],
    specifications: { weight: '32 kg', dimensions: '110 x 85 x 90 cm', material: 'Galvanized & Carbon Steel', warranty: '5 Years' }
  }
]

const FALLBACK_CATEGORIES = [
  'Hand Tools',
  'Power Tools',
  'Garden Equipment',
  'Smart Tools',
  'Heavy Equipment',
  'Custom Solutions'
]

const Products = () => {
  const [searchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '')
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortOrder, setSortOrder] = useState('desc')
  const [viewMode, setViewMode] = useState('grid')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [showFilters, setShowFilters] = useState(false)

  // Fetch products with graceful fallback
  const { data: productsData, isLoading } = useQuery(
    ['products', currentPage, selectedCategory, searchTerm, sortBy, sortOrder],
    async () => {
      try {
        const params = new URLSearchParams({
          page: currentPage,
          limit: 12,
          sortBy,
          sortOrder
        })
        
        if (selectedCategory) params.append('category', selectedCategory)
        if (searchTerm) params.append('search', searchTerm)
        
        const response = await axios.get(`/api/tools?${params}`)
        if (response.data && Array.isArray(response.data.tools) && response.data.tools.length > 0) {
          return response.data
        }
        throw new Error('Empty API response')
      } catch {
        let filtered = [...FALLBACK_TOOLS]
        if (selectedCategory) {
          filtered = filtered.filter((t) => t.category === selectedCategory)
        }
        if (searchTerm) {
          const q = searchTerm.toLowerCase()
          filtered = filtered.filter(
            (t) =>
              t.name.toLowerCase().includes(q) ||
              t.description.toLowerCase().includes(q) ||
              t.category.toLowerCase().includes(q)
          )
        }
        filtered.sort((a, b) => {
          const dir = sortOrder === 'asc' ? 1 : -1
          if (sortBy === 'name') return a.name.localeCompare(b.name) * dir
          if (sortBy === 'price') return (a.price - b.price) * dir
          if (sortBy === 'rating') return (a.rating - b.rating) * dir
          return 0
        })
        return {
          tools: filtered,
          total: filtered.length,
          totalPages: 1,
          currentPage: 1
        }
      }
    },
    {
      keepPreviousData: true,
      retry: false
    }
  )

  // Fetch categories with fallback
  const { data: categories } = useQuery(
    'categories',
    async () => {
      try {
        const response = await axios.get('/api/tools/categories')
        return response.data?.length ? response.data : FALLBACK_CATEGORIES
      } catch {
        return FALLBACK_CATEGORIES
      }
    },
    { retry: false }
  )

  const handleSearch = (e) => {
    e.preventDefault()
    setCurrentPage(1)
  }

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy)
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <SEO 
        title="Products"
        description="Explore AgroForge Tools' comprehensive range of premium farming tools designed to enhance productivity and efficiency."
        keywords="AgroForge Tools, farming tools, agricultural equipment, hand tools, power tools, smart farming, garden equipment"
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
              Our Products
            </h1>
            <p className="text-xl lg:text-2xl max-w-3xl mx-auto opacity-90">
              Discover our comprehensive range of premium farming tools designed to enhance productivity and efficiency.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container-max section-padding">
        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-6">
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search tools..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-forest focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
            </form>

            {/* View Toggle and Filter Button */}
            <div className="flex items-center gap-4">
              <div className="flex bg-white dark:bg-gray-800 rounded-lg p-1 border border-gray-300 dark:border-gray-600">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-forest text-white' : 'text-gray-600 dark:text-gray-300'}`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-forest text-white' : 'text-gray-600 dark:text-gray-300'}`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="btn-outline flex items-center gap-2"
              >
                <Filter className="w-5 h-5" />
                Filters
              </button>
            </div>
          </div>

          {/* Filters Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 mb-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Category Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Category
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => handleCategoryChange(e.target.value)}
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-forest focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="">All Categories</option>
                      {categories?.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Sort By */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Sort By
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => handleSortChange(e.target.value)}
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-forest focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="createdAt">Newest First</option>
                      <option value="name">Name</option>
                      <option value="price">Price</option>
                      <option value="rating">Rating</option>
                    </select>
                  </div>

                  {/* Sort Order */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Order
                    </label>
                    <select
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value)}
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-forest focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="desc">Descending</option>
                      <option value="asc">Ascending</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Results Info */}
        {productsData && (
          <div className="flex items-center justify-between mb-6">
            <p className="text-gray-600 dark:text-gray-300">
              Showing {productsData.tools.length} of {productsData.total} products
              {selectedCategory && ` in "${selectedCategory}"`}
              {searchTerm && ` for "${searchTerm}"`}
            </p>
          </div>
        )}

        {/* Products Grid/List */}
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <>
            <motion.div
              layout
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                  : 'space-y-4'
              }
            >
              <AnimatePresence>
                {productsData?.tools.map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    viewMode={viewMode}
                    onViewDetails={() => setSelectedProduct(product)}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Pagination */}
            {productsData && productsData.totalPages > 1 && (
              <div className="flex justify-center mt-12">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    Previous
                  </button>
                  
                  {Array.from({ length: productsData.totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        currentPage === page
                          ? 'bg-forest text-white'
                          : 'border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  
                  <button
                    onClick={() => setCurrentPage(Math.min(productsData.totalPages, currentPage + 1))}
                    disabled={currentPage === productsData.totalPages}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* No Results */}
        {productsData && productsData.tools.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              No products found
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Try adjusting your search criteria or browse all categories.
            </p>
            <button
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('')
                setCurrentPage(1)
              }}
              className="btn-primary"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  )
}

export default Products