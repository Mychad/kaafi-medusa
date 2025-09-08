"use client"

import { Github } from "@medusajs/icons"
import { Button, Heading } from "@medusajs/ui"
import { useState, useEffect } from "react"
import axios from 'axios'

/**
 * Hero with integrated ElegantGallery (no text inside slides, no progress bar)
 */
const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  // Gallery images - replace with your actual images
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:9000/store/products", {
          params: {
            limit: 12,
            offset: 0,
            region_id: "your-region-id",
            fields: "*variants.calculated_price,+variants.inventory_quantity,+metadata,+tags",
          },
          headers: {
            Authorization: "Bearer YOUR_TOKEN_IF_REQUIRED",
          },
        })
        console.log(res.data)
      } catch (error) {
        console.error("Error fetching products:", error)
      }
    }

    fetchProducts()
  }, [])

  const galleryImages = [
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=700&fit=crop",
    "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&h=700&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=700&fit=crop",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&h=700&fit=crop"
  ]

  // Product images (unchanged)
  const productImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      title: "Premium Headphones"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
      title: "Smart Watch"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
      title: "Sunglasses"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
      title: "Sneakers"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
      title: "Backpack"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop",
      title: "Coffee Mug"
    }
  ]

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryImages.length)
    }, 5000) // 5s
    return () => clearInterval(timer)
  }, [galleryImages.length])

  const goToSlide = (index: number) => setCurrentSlide(index)
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % galleryImages.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)

  return (
    <div className="min-h-screen w-full border-b border-ui-border-base relative" style={{ backgroundColor: '#fcefbd' }}>
      {/* Hero Section */}
      <div className="relative h-[75vh] w-full overflow-hidden mb-3">
        {/* ElegantGallery: slides */}
        
        <div className="absolute inset-0 w-full h-full">
          {galleryImages.map((src, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
              }`}
            >
              <img src={src} alt="" className="w-full h-full object-cover" />
              {/* Gradient overlay for contrast */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/60"></div>
            </div>
          ))}
        </div>
        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm z-20"
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm z-20"
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots Navigation */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
          {galleryImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`transition-all duration-300 ${
                idx === currentSlide ? 'w-12 h-3 bg-white rounded-full' : 'w-3 h-3 bg-white/50 hover:bg-white/70 rounded-full'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#fcefbd' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Heading level="h2" className="text-3xl font-bold text-gray-800 mb-4">
              Featured Products
            </Heading>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our curated selection of premium products
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {productImages.map((product) => (
              <div
                key={product.id}
                onClick={() => (window.location.href = `/cart/${product.id}`)}
                className="group cursor-pointer bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.src}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-medium text-gray-800 text-center group-hover:text-gray-600 transition-colors duration-300">
                    {product.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero


