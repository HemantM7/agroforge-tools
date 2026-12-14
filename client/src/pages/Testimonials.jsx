import { useQuery } from 'react-query'
import axios from 'axios'
import { motion } from 'framer-motion'
import Slider from 'react-slick'
import { MapPin, Quote, Star } from 'lucide-react'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import SEO from '../components/SEO'

const Testimonials = () => {
    // Fetch testimonials with error handling
    const { data, isLoading } = useQuery(
        'testimonials',
        async () => {
            try {
                const res = await axios.get('/api/testimonials')
                return res.data
            } catch (error) {
                console.log('API not available, using fallback data')
                return null
            }
        },
        {
            retry: false,
            refetchOnWindowFocus: false
        }
    )

    // Fallback testimonials data
    const fallbackTestimonials = [
        {
            name: 'Rajesh Patel',
            message: 'The new plough design increased my productivity by 30%! Great craftsmanship.',
            videoLink: '',
            location: 'Gujarat, India',
            rating: 5,
        },
        {
            name: 'Anita Devi',
            message: 'Their custom sickles are so efficient and durable. Highly recommended!',
            videoLink: '',
            location: 'Uttar Pradesh, India',
            rating: 5,
        },
        {
            name: 'John Miller',
            message: 'Excellent quality tools with real attention to detail. My favorite brand!',
            videoLink: '',
            location: 'California, USA',
            rating: 4,
        },
        {
            name: 'Maria Santos',
            message: 'These tools have revolutionized my farming operations. Outstanding quality!',
            videoLink: '',
            location: 'São Paulo, Brazil',
            rating: 5,
        },
    ]

    const testimonials = data || fallbackTestimonials

    const mapMarkers = [
        { name: 'Gujarat, India', coords: [22.3, 70.8] },
        { name: 'Uttar Pradesh, India', coords: [26.8, 80.9] },
        { name: 'California, USA', coords: [36.7, -119.4] },
        { name: 'São Paulo, Brazil', coords: [-23.5, -46.6] },
    ]

    const settings = {
        dots: true,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 4000,
        speed: 600,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    dots: true,
                    arrows: false
                }
            }
        ]
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <SEO
                title="Testimonials"
                description="Read success stories from farmers worldwide who trust AgroForge Tools. See how our agricultural equipment is transforming lives and fields across the globe."
                keywords="AgroForge Tools reviews, farmer testimonials, agricultural tool reviews, farming equipment feedback"
            />

            {/* Hero Section */}
            <section className="relative py-16 bg-gradient-to-r from-forest to-forest-light text-white">
                <div className="container-max text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl lg:text-6xl font-bold mb-4"
                    >
                        Farmer Success Stories
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl lg:text-2xl max-w-3xl mx-auto opacity-90"
                    >
                        See how our tools are transforming lives and fields across the world.
                    </motion.p>
                </div>
            </section>

            {/* Testimonials Carousel */}
            <div className="container-max section-padding">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8"
                >
                    {isLoading ? (
                        <div className="text-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-forest mx-auto mb-4"></div>
                            <p className="text-gray-600 dark:text-gray-300">Loading testimonials...</p>
                        </div>
                    ) : testimonials && testimonials.length > 0 ? (
                        <Slider {...settings}>
                            {testimonials.map((t, i) => (
                                <div key={i} className="px-6">
                                    <div className="flex flex-col items-center text-center">
                                        <Quote className="w-10 h-10 text-golden mb-4" />
                                        <p className="text-lg italic text-gray-700 dark:text-gray-200 max-w-2xl mb-6">
                                            "{t.message}"
                                        </p>

                                        <div className="flex items-center justify-center gap-1 text-golden mb-4">
                                            {[...Array(t.rating || 5)].map((_, starIndex) => (
                                                <Star key={starIndex} className="w-5 h-5 fill-current" />
                                            ))}
                                        </div>

                                        <h3 className="text-xl font-semibold text-forest dark:text-golden mb-2">
                                            {t.name}
                                        </h3>
                                        <div className="flex items-center justify-center gap-2 text-gray-600 dark:text-gray-400">
                                            <MapPin className="w-4 h-4" />
                                            <span>{t.location}</span>
                                        </div>

                                        {t.videoLink && t.videoLink.trim() !== '' && (
                                            <motion.video
                                                controls
                                                src={t.videoLink}
                                                className="rounded-xl shadow-md mt-6 w-full max-w-lg border border-gray-300 dark:border-gray-700"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: 0.3 }}
                                                onError={(e) => {
                                                    console.log('Video failed to load:', e)
                                                    e.target.style.display = 'none'
                                                }}
                                            />
                                        )}
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    ) : (
                        <div className="text-center py-12">
                            <Quote className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-600 dark:text-gray-300">No testimonials available at the moment.</p>
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Global Impact Section */}
            <div className="container-max section-padding">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10"
                >
                    Our Global Impact
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {mapMarkers.map((marker, index) => (
                        <div key={index} className="card p-6 text-center">
                            <MapPin className="w-8 h-8 text-forest mx-auto mb-3" />
                            <h3 className="font-semibold text-gray-900 dark:text-white">
                                {marker.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                                Trusted by local farmers
                            </p>
                        </div>
                    ))}
                </motion.div>

                {/* Stats Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    <div className="text-center">
                        <div className="text-4xl font-bold text-forest dark:text-golden mb-2">500+</div>
                        <div className="text-gray-600 dark:text-gray-400">Happy Farmers</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold text-forest dark:text-golden mb-2">25+</div>
                        <div className="text-gray-600 dark:text-gray-400">Countries Served</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold text-forest dark:text-golden mb-2">98%</div>
                        <div className="text-gray-600 dark:text-gray-400">Satisfaction Rate</div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default Testimonials