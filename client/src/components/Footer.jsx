import { Link } from 'react-router-dom'
import { Hammer, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-forest p-2 rounded-lg">
                <Hammer className="w-6 h-6 text-golden" />
              </div>
              <span className="text-xl font-bold">AgroForge <span className="text-golden">Tools</span></span>
            </div>
            <p className="text-gray-400 mb-4">
              Forging the future of farming with innovative, durable tools that empower farmers worldwide.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-golden transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-golden transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-golden transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-golden transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-golden transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/story" className="text-gray-400 hover:text-golden transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-golden transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="text-gray-400 hover:text-golden transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-golden transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Products</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products?category=Hand%20Tools" className="text-gray-400 hover:text-golden transition-colors">
                  Hand Tools
                </Link>
              </li>
              <li>
                <Link to="/products?category=Power%20Tools" className="text-gray-400 hover:text-golden transition-colors">
                  Power Tools
                </Link>
              </li>
              <li>
                <Link to="/products?category=Garden%20Equipment" className="text-gray-400 hover:text-golden transition-colors">
                  Garden Equipment
                </Link>
              </li>
              <li>
                <Link to="/products?category=Smart%20Tools" className="text-gray-400 hover:text-golden transition-colors">
                  Smart Tools
                </Link>
              </li>
              <li>
                <Link to="/products?category=Custom%20Solutions" className="text-gray-400 hover:text-golden transition-colors">
                  Custom Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-golden" />
                <span className="text-gray-400">123 Farm Road, Rural Valley, RV 12345</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-golden" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-golden" />
                <span className="text-gray-400">info@agroforgetools.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} AgroForge Tools. All rights reserved. Built with passion for farming.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer