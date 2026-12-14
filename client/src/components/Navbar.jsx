import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon, Hammer } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { isDark, toggleTheme } = useTheme()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Our Story', path: '/story' },
    { name: 'Products', path: '/products' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ]

  const isHeroPage = location.pathname === '/' || location.pathname === '/story'
  const isTransparent = isHeroPage && !scrolled

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? 'bg-gradient-to-b from-black/50 to-transparent'
          : 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg border-b border-gray-200/50 dark:border-gray-800'
      }`}
    >
      <div className="container-max px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2.5 group">
            <div className="bg-gradient-to-br from-forest to-forest-dark p-2 rounded-xl shadow-md group-hover:scale-105 transition-transform">
              <Hammer className="w-6 h-6 text-golden" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className={`text-xl font-bold tracking-tight transition-colors ${
                isTransparent ? 'text-white' : 'text-forest dark:text-white'
              }`}>
                AgroForge <span className="text-golden">Tools</span>
              </span>
              <span className={`text-[10px] uppercase tracking-widest font-medium ${
                isTransparent ? 'text-white/75' : 'text-gray-500 dark:text-gray-400'
              }`}>
                Forged Since 1949
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`font-medium transition-colors duration-300 relative py-1 ${
                  location.pathname === item.path
                    ? isTransparent
                      ? 'text-golden font-semibold'
                      : 'text-forest dark:text-golden font-semibold'
                    : isTransparent
                      ? 'text-white/90 hover:text-golden'
                      : 'text-gray-700 dark:text-gray-300 hover:text-forest dark:hover:text-golden'
                }`}
              >
                {item.name}
                {location.pathname === item.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-golden rounded-full"
                  />
                )}
              </Link>
            ))}
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className={`p-2 rounded-lg transition-colors duration-300 ${
                isTransparent
                  ? 'bg-white/15 hover:bg-white/25 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-golden" />
              ) : (
                <Moon className={`w-5 h-5 ${isTransparent ? 'text-white' : 'text-forest'}`} />
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className={`p-2 rounded-lg ${
                isTransparent ? 'bg-white/15 text-white' : 'bg-gray-100 dark:bg-gray-800'
              }`}
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-golden" />
              ) : (
                <Moon className={`w-5 h-5 ${isTransparent ? 'text-white' : 'text-forest'}`} />
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className={`p-2 rounded-lg ${
                isTransparent ? 'bg-white/15 text-white' : 'bg-gray-100 dark:bg-gray-800'
              }`}
            >
              {isOpen ? (
                <X className={`w-6 h-6 ${isTransparent ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`} />
              ) : (
                <Menu className={`w-6 h-6 ${isTransparent ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 py-4 px-4 rounded-xl bg-white dark:bg-gray-900 shadow-xl border border-gray-200 dark:border-gray-700"
            >
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`block py-2.5 font-medium transition-colors duration-300 ${
                      location.pathname === item.path
                        ? 'text-forest dark:text-golden font-semibold'
                        : 'text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

export default Navbar