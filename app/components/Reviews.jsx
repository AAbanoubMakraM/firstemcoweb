'use client'



import Heading from './sub/Heading'
import Image from 'next/image'
import { useState, useRef, useEffect } from 'react'
import { animate, motion } from 'framer-motion'

// Marketing-focused review data
const reviewsData = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc.",
    image: "https://i.pravatar.cc/150?img=1",
    comment: "Working with this team transformed our digital presence. Our organic traffic increased by 340% in just 6 months. Their strategic approach to SEO and content marketing is unmatched.",
    rating: 5,
    company: "TechStart Inc.",
    achievement: "340% traffic growth"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Marketing Director, GrowthCo",
    image: "https://i.pravatar.cc/150?img=2",
    comment: "The ROI we've seen from their campaigns is incredible. They helped us reduce our customer acquisition cost by 45% while doubling our conversion rates. Absolutely phenomenal team.",
    rating: 5,
    company: "GrowthCo",
    achievement: "45% CAC reduction"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Founder, Creative Agency",
    image: "https://i.pravatar.cc/150?img=3",
    comment: "I've worked with many agencies, but this team stands out. Their data-driven approach and creative execution helped us rank for 500+ keywords on page one. Highly recommend!",
    rating: 4,
    company: "Creative Agency",
    achievement: "500+ keywords ranked"
  },
  {
    id: 4,
    name: "David Kim",
    role: "VP of Marketing, GlobalBrand",
    image: "https://i.pravatar.cc/150?img=4",
    comment: "Their social media campaigns generated 2.5M impressions and 80K engagements in Q1 alone. The team's dedication to understanding our brand voice made all the difference.",
    rating: 5,
    company: "GlobalBrand",
    achievement: "2.5M impressions"
  },
  {
    id: 5,
    name: "Lisa Thompson",
    role: "COO, ScaleUp Partners",
    image: "https://i.pravatar.cc/150?img=5",
    comment: "The email marketing strategy they developed has a 35% open rate and 8% conversion rate - well above industry standards. They truly understand how to nurture leads effectively.",
    rating: 4,
    company: "ScaleUp Partners",
    achievement: "35% email open rate"
  }
]

const Reviews = () => {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(false)
  const prevIndex = useRef(0)
  const slides = useRef([])

  const rightClickHandler = () => {
    animate(slides.current[index], { x: 0 }, { delay: 0.3 })
    animate(slides.current[prevIndex.current], {
      scale: index === 0 ? 1 : 0.4,
      rotate: index === 0 ? 0 : index % 2 === 0 ? 10 : -10,
    })
  }

  const leftClickHandler = () => {
    animate(slides.current[index], { scale: 1, rotate: 0 }, { delay: 0.2 })
    animate(slides.current[prevIndex.current], { x: '100%' })
  }

  useEffect(() => {
    direction ? leftClickHandler() : rightClickHandler()
    prevIndex.current = index
  }, [index])

  // Auto-play (optional)
  useEffect(() => {
    const timer = setInterval(() => {
      if (index < reviewsData.length - 1) {
        setDirection(false)
        setIndex(index + 1)
      } else {
        setDirection(true)
        setIndex(0)
      }
    }, 5000)
    return () => clearInterval(timer)
  }, [index])

  // Star rendering
  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}>
        ★
      </span>
    ))
  }

  return (
    <section id="reviews" className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Heading text="Client Reviews" subtitle="What our clients say about us" />

        <div className="flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, x: -200 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="relative w-full max-w-3xl h-[450px] sm:h-[500px] flex items-center justify-center overflow-hidden"
          >
            {reviewsData.map((review, i) => (
              <motion.div
                initial={{ x: '100%' }}
                key={review.id}
                className="absolute inset-0 flex flex-col items-center justify-center gap-y-4 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 sm:p-10 border border-gray-100 dark:border-gray-700"
                ref={(el) => slides.current.push(el)}
              >
                {/* Company Badge */}
                <div className="absolute top-4 right-4 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-semibold px-3 py-1 rounded-full">
                  {review.company}
                </div>

                {/* Avatar and Name */}
                <div className="flex flex-col items-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur opacity-30"></div>
                    <Image
                      src={review.image}
                      alt={review.name}
                      width={100}
                      height={100}
                      className="relative w-24 h-24 rounded-full border-2 border-blue-500 object-cover"
                    />
                  </div>
                  <h3 className="mt-3 text-xl font-semibold text-gray-900 dark:text-white">
                    {review.name}
                  </h3>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                    {review.role}
                  </p>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex text-2xl">
                    {renderStars(review.rating)}
                  </div>
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {review.rating}.0
                  </span>
                </div>

                {/* Comment */}
                <p className="text-center text-gray-700 dark:text-gray-300 leading-relaxed max-w-lg px-2">
                  "{review.comment}"
                </p>

                {/* Achievement Badge */}
                <div className="mt-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-full">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    🏆 {review.achievement}
                  </span>
                </div>

                {/* Progress Dots (show which review) */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {reviewsData.map((_, dotIndex) => (
                    <button
                      key={dotIndex}
                      onClick={() => {
                        setDirection(dotIndex < index)
                        setIndex(dotIndex)
                      }}
                      className={`w-2 h-2 rounded-full transition-all ${
                        dotIndex === index
                          ? 'w-6 bg-blue-500'
                          : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-6 mt-8">
            <button
              className={`group w-12 h-12 rounded-full border-2 border-gray-300 dark:border-gray-600 flex items-center justify-center transition-all ${
                index === 0
                  ? 'opacity-30 cursor-not-allowed'
                  : 'hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20'
              }`}
              onClick={() => {
                setDirection(true)
                setIndex(index - 1)
              }}
              disabled={index === 0}
            >
              <svg className="w-6 h-6 text-gray-600 dark:text-gray-400 group-hover:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 min-w-[60px] text-center">
              {index + 1} / {reviewsData.length}
            </span>

            <button
              className={`group w-12 h-12 rounded-full border-2 border-gray-300 dark:border-gray-600 flex items-center justify-center transition-all ${
                index === reviewsData.length - 1
                  ? 'opacity-30 cursor-not-allowed'
                  : 'hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20'
              }`}
              onClick={() => {
                setDirection(false)
                setIndex(index + 1)
              }}
              disabled={index === reviewsData.length - 1}
            >
              <svg className="w-6 h-6 text-gray-600 dark:text-gray-400 group-hover:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Reviews