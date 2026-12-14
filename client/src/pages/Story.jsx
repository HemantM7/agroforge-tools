import { motion } from 'framer-motion'
import { Scrollama, Step } from 'react-scrollama'
import { useState } from 'react'
import StoryChapter from '../components/StoryChapter'
import SEO from '../components/SEO'

const Story = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)

  const chapters = [
    {
      id: 'beginning',
      title: 'The Beginning',
      year: '1949',
      content: 'In a small workshop in Rural Valley, our founder John Smith began forging tools with nothing but passion, skill, and a vision to help local farmers work more efficiently.',
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      details: [
        'Started with just a hammer and anvil',
        'First customer was a neighboring corn farmer',
        'Handcrafted every tool with meticulous attention to detail'
      ]
    },
    {
      id: 'growth',
      title: 'Growing Roots',
      year: '1960s',
      content: 'Word spread about our exceptional tools. Farmers from neighboring counties began visiting our workshop, and we expanded our team to meet growing demand.',
      image: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      details: [
        'Hired our first apprentice blacksmith',
        'Expanded workshop to accommodate more orders',
        'Developed our signature steel tempering process'
      ]
    },
    {
      id: 'innovation',
      title: 'Innovation Era',
      year: '1980s',
      content: 'We embraced new technologies while maintaining our commitment to quality. Computer-aided design helped us create more ergonomic and efficient tools.',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      details: [
        'Introduced CAD design for precision engineering',
        'Developed lightweight alloy compositions',
        'Launched our first power tool line'
      ]
    },
    {
      id: 'empowerment',
      title: 'Empowering Farmers',
      year: '2000s',
      content: 'Our tools began reaching farmers worldwide. We established partnerships with agricultural cooperatives and started our farmer education programs.',
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      details: [
        'Expanded to international markets',
        'Launched farmer training workshops',
        'Established quality certification programs'
      ]
    },
    {
      id: 'future',
      title: 'Future Vision',
      year: '2020s',
      content: 'Today, we\'re pioneering smart farming tools with IoT integration, sustainable materials, and AI-powered optimization to help farmers face tomorrow\'s challenges.',
      image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      details: [
        'Smart tools with IoT connectivity',
        'Sustainable manufacturing processes',
        'AI-powered farming optimization'
      ]
    }
  ]

  const onStepEnter = ({ data }) => {
    setCurrentStepIndex(data)
  }

  return (
    <div>
      <SEO 
        title="Our Story"
        description="Discover the journey of AgroForge Tools - A story of craftsmanship, innovation, and dedication spanning over seven decades."
        keywords="AgroForge Tools history, agricultural tools story, farming equipment heritage, tool manufacturing legacy"
      />
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: `linear-gradient(rgba(46, 125, 50, 0.8), rgba(46, 125, 50, 0.8)), url('https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`
          }}
        />
        
        <div className="relative z-10 text-center text-white container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              A journey of craftsmanship, innovation, and dedication spanning over seven decades
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-white rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Scrollytelling Section */}
      <div className="relative">
        <Scrollama onStepEnter={onStepEnter} offset={0.5}>
          {chapters.map((chapter, index) => (
            <Step data={index} key={chapter.id}>
              <StoryChapter 
                chapter={chapter} 
                isActive={currentStepIndex === index}
                index={index}
              />
            </Step>
          ))}
        </Scrollama>
      </div>

      {/* Timeline Summary */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Our Journey Timeline
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-forest dark:bg-golden"></div>
            
            {chapters.map((chapter, index) => (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-center mb-12 md:mb-16 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="w-full md:w-1/2 md:px-8">
                  <div className="card p-6 border border-gray-100 dark:border-gray-700">
                    <div className="text-forest dark:text-golden font-bold text-xl mb-2">
                      {chapter.year}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                      {chapter.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {chapter.content}
                    </p>
                  </div>
                </div>
                
                {/* Timeline Dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-forest dark:bg-golden rounded-full border-4 border-white dark:border-gray-900"></div>
                
                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Story