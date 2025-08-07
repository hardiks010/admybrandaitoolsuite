"use client";

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Testimonials = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);
  const subtextRef = useRef(null);
  const mainContentRef = useRef(null);

  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const testimonialsData = [
    {
      quote: "ADmyBRAND AI Suite transformed our marketing efforts. The speed and quality of ad generation are unmatched!",
      author: "Jane Doe",
      title: "Marketing Director",
      company: "TechCorp",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop"
    },
    {
      quote: "We saw a 30% increase in conversions within the first month. The analytics dashboard is a game-changer.",
      author: "John Smith",
      title: "CEO",
      company: "Innovate Inc.",
      avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=1770&auto=format&fit-crop"
    },
    {
      quote: "The seamless integration with our existing tools made this an easy choice. A must-have for any marketing team.",
      author: "Sarah Lee",
      title: "Digital Strategist",
      company: "Global Brands",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop"
    },
    {
      quote: "This is a very great app, the this may help lives if they are scare something is bad going to happen. Great job and I hope this app gets notice quickly.",
      author: "Alex Teixeira",
      title: "Executive Engineer",
      avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=1780&auto=format&fit-crop"
    },
    {
      quote: "Incredible AI capabilities! Our ad campaigns are more effective and efficient than ever before. Highly recommend!",
      author: "Michael Brown",
      title: "Brand Manager",
      company: "Creative Solutions",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7260e83?q=80&w=1887&auto=format&fit-crop"
    },
    {
      quote: "The platform's ease of use combined with its powerful features makes it an indispensable tool for our team.",
      author: "Emily White",
      title: "Marketing Specialist",
      company: "Digital Innovations",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit-crop"
    }
  ];

  const totalTestimonials = testimonialsData.length;
  const visibleCards = 3;

  const goToTestimonial = useCallback((index) => {
    setCurrentTestimonialIndex((index + totalTestimonials) % totalTestimonials);
  }, [totalTestimonials]);

  const handlePrev = () => {
    goToTestimonial(currentTestimonialIndex - 1);
  };

  const handleNext = () => {
    goToTestimonial(currentTestimonialIndex + 1);
  };

  const visibleTestimonials = testimonialsData.slice(currentTestimonialIndex, currentTestimonialIndex + visibleCards);

  // Handle wrap-around for testimonials
  if (visibleTestimonials.length < visibleCards) {
    visibleTestimonials.push(...testimonialsData.slice(0, visibleCards - visibleTestimonials.length));
  }

  useEffect(() => {
    // Animate heading and subtext on scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: mainContentRef.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      }
    });

    if (headingRef.current) {
      tl.fromTo(headingRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' });
    }
    if (subtextRef.current) {
      tl.fromTo(subtextRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, '-=0.5');
    }

    // Animate cards on scroll
    cardsRef.current.forEach((el, i) => {
      if (el) {
        gsap.fromTo(el,
          { opacity: 0, y: 50, scale: 0.8 },
          { opacity: 1, y: 0, scale: 1, duration: 1, stagger: 0.2, ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none',
            }
          }
        );
      }
    });
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      // UPDATED: Changed the background back to a simple color
      className="relative py-20 bg-gray-100 text-gray-800 overflow-hidden min-h-screen flex items-center justify-center"
    >
      <div className="container mx-auto px-8 max-w-7xl relative z-10">
        {/* UPDATED: Applied the gradient to the main container and changed text colors for contrast */}
        <div ref={mainContentRef} className="bg-gradient-to-br from-[#5354FF] via-[#00C896] to-[#FF008A] rounded-3xl p-12 shadow-2xl h-auto min-h-[500px]">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8">
            <div className="text-center md:text-left md:w-1/2">
              <h4 className="text-xl font-semibold text-gray-200 uppercase mb-2">Testimonials</h4>
              <h2 ref={headingRef} className="text-5xl font-extrabold leading-tight text-white">What Our Customers Say</h2>
              <p ref={subtextRef} className="mt-4 text-lg text-gray-200 max-w-md">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum.
              </p>
            </div>
            {/* Navigation Arrows */}
            <div className="flex space-x-4 mt-8 md:mt-0">
              <button
                onClick={handlePrev}
                className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors z-20 shadow-md focus:outline-none"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={handleNext}
                className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors z-20 shadow-md focus:outline-none"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {visibleTestimonials.map((testimonial, index) => (
              <div
                key={testimonial.author}
                ref={el => { if (el) cardsRef.current[index] = el; }}
                // UPDATED: Added glassmorphism effect to the cards
                className="bg-white/20 p-6 rounded-xl shadow-lg border border-white/30 flex flex-col justify-between transform transition-transform duration-300 hover:scale-105 group backdrop-filter backdrop-blur-lg"
              >
                {/* Overlay for hover effect */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-[#00C896] via-[#5354FF] to-[#FF008A] z-0"></div>
                <p className="text-xl italic text-gray-100 mb-6 group-hover:text-white relative z-10">"{testimonial.quote}"</p>
                <div className="flex items-center mt-auto relative z-10">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="rounded-full mr-4 border-2 border-fuchsia-400 object-cover w-16 h-16"
                  />
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-white">{testimonial.author}</h3>
                    <p className="text-base text-gray-300 group-hover:text-gray-200">{testimonial.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
