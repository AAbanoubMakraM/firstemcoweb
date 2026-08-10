'use client'
import Heading from './sub/Heading'
import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'

// Marketing-focused experience data
const experienceData = [
  {
    id: 1,
    year: "2024",
    title: "Digital Marketing Director",
    company: "Creative Agency",
    description: "Leading a team of 15+ marketers delivering exceptional ROI for enterprise clients.",
    achievements: [
      "Increased client revenue by 247% YoY",
      "Managed $5M+ in ad spend",
      "Awarded 'Best Digital Campaign 2024'"
    ],
    icon: "🚀"
  },
  {
    id: 2,
    year: "2022",
    title: "Growth Marketing Manager",
    company: "Tech Startup",
    description: "Built and scaled marketing operations from the ground up.",
    achievements: [
      "Grew organic traffic by 340%",
      "Reduced CAC by 45%",
      "Launched 12 successful campaigns"
    ],
    icon: "📈"
  },
  {
    id: 3,
    year: "2020",
    title: "SEO & Content Strategist",
    company: "Digital Agency",
    description: "Developed comprehensive content strategies for 50+ clients.",
    achievements: [
      "Ranked 500+ keywords on page 1",
      "Increased organic leads by 180%",
      "Won 'Content Marketing Award 2021'"
    ],
    icon: "🎯"
  },
  {
    id: 4,
    year: "2018",
    title: "Marketing Analyst",
    company: "Fortune 500 Company",
    description: "Data-driven marketing decisions using advanced analytics.",
    achievements: [
      "Analyzed 10M+ data points monthly",
      "Improved campaign ROI by 35%",
      "Implemented predictive modeling"
    ],
    icon: "📊"
  }
]

const Experience = () => {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 95%', 'end end'],
  })

  const scrollY = useSpring(scrollYProgress, { stiffness: 200, damping: 20 })

  return (
    <section 
      id="experience" 
      className="relative py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-200/20 dark:bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-200/20 dark:bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Heading text="Our Journey & Experience" />

        <div ref={containerRef} className="relative w-full flex flex-col items-center py-10">
          
          {/* Timeline Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            style={{ scaleY: scrollY }}
            className="absolute w-[2px] h-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 origin-top"
          />

          {/* Experience Items */}
          {experienceData.map((data, i) => (
              <div
            key={`id-${i}`}
            className={`w-[600px] xl:w-[480px] sm:w-full px-12 sm:px-0 relative -left-[300p ${
              i % 2 === 0
                ? '-left-[500px] xl:-left-[240px] lg:-left-0'
                : 'left-[500px] xl:left-[240px] lg:left-0'
            }`}
          >
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative mb-12 lg:mb-16"
              >
                {/* Card */}
                <div className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 hover:border-blue-500/30 dark:hover:border-blue-400/30">
                  
                  {/* Gradient Top Bar */}
                  <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
                  
                  <div className="p-6 sm:p-8">
                    {/* Header with Icon and Year */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{data.icon}</span>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                            {data.title}
                          </h3>
                          <p className="text-blue-600 dark:text-blue-400 font-medium">
                            {data.company}
                          </p>
                        </div>
                      </div>
                      <span className="flex-shrink-0 px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold rounded-full">
                        {data.year}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                      {data.description}
                    </p>

                    {/* Achievements */}
                    <div className="space-y-2">
                      {data.achievements.map((achievement, j) => (
                        <div key={j} className="flex items-start gap-2 text-sm">
                          <span className="text-emerald-500 mt-1">✓</span>
                          <span className="text-gray-700 dark:text-gray-300">
                            {achievement}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div 
                  className={`absolute top-8 w-5 h-5 border-[3px] border-blue-500 bg-white dark:bg-gray-900 rounded-full shadow-md ${
                    i % 2 === 0 
                      ? 'lg:right-0 lg:translate-x-1/2' 
                      : 'lg:left-0 lg:-translate-x-1/2'
                  }`}
                >
                  <div className="absolute inset-1 bg-blue-500 rounded-full animate-pulse"></div>
                </div>

                

                {/* Arrow Icon */}
                {/* <div className="absolute top-8 text-blue-500/50 hidden lg:block">
                  {i % 2 === 0 ? (
                    <svg className="w-6 h-6 -ml-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6 -mr-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                  )}
                </div> */}
              </motion.div>
            </div>
          ))}


   <motion.div
          initial={{ scaleY: 0 }}
          style={{ scaleY: scrollY }}
          className="absolute w-1 h-full rounded-full bg-gray-300 origin-top"
        ></motion.div>


          {/* Bottom "Current" Dot */}
          {/* <div className="relative z-20 mt-4">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full shadow-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 text-center">
              Continuing our journey...
            </p>
          </div> */}
        </div>
      </div>
    </section>
  )
}

export default Experience

