"use client";

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [submissionStatus, setSubmissionStatus] = useState('');

  useEffect(() => {
    // Animation for the contact section on scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      }
    });

    if (headingRef.current) {
      tl.fromTo(headingRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
      );
    }
    if (leftContentRef.current) {
        tl.fromTo(leftContentRef.current.children,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power2.out' },
          '-=0.5'
        );
    }
    if (formRef.current) {
        tl.fromTo(formRef.current,
          { opacity: 0, x: 50 },
          { opacity: 1, x: 0, duration: 1.2, ease: 'back.out(1.5)' },
          '-=0.8'
        );
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const validateForm = () => {
    const newErrors = { name: '', email: '', message: '' };
    let isValid = true;

    if (!formState.name) {
      newErrors.name = 'Name is required.';
      isValid = false;
    }
    if (!formState.email) {
      newErrors.email = 'Email is required.';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      newErrors.email = 'Email address is invalid.';
      isValid = false;
    }
    if (!formState.message) {
      newErrors.message = 'Message is required.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmissionStatus('success');
      // Here you would typically send the form data to a server
      console.log('Form Submitted', formState);
    } else {
      setSubmissionStatus('error');
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="py-20 bg-gradient-to-br from-[#fbf6f6] via-[#ffffff] to-[#efefef] text-gray-800 min-h-screen flex items-center justify-center relative">
      <div className="container mx-auto px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side: Contact Information */}
          <div ref={leftContentRef as React.RefObject<HTMLDivElement>} className="text-center md:text-left">
            <h2 ref={headingRef} className="text-4xl font-extrabold leading-tight text-gray-900 mb-4">
              Get In Touch With Us
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="bg-[#4a47e7] p-3 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11.25a9.75 9.75 0 00-7.85 4.88c0 3.33 2.12 6.12 5.08 7.04M12 11.25a9.75 9.75 0 017.85 4.88c0 3.33-2.12 6.12-5.08 7.04" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 12a4.5 4.5 0 100-9 4.5 4.5 0 000 9z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900">Our Location</h4>
                  <p className="text-gray-600">95 S. Jondro Park Pekanbaru 28292, Indonesia</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-[#4a47e7] p-3 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.25a2 2 0 012 2v2.4a2 2 0 01-.81 1.62l-1.57 1.25a2 2 0 00-.5.66l-.54 1.08a2 2 0 00.5 1.66l2.36 2.36a2 2 0 001.66.5l1.08-.54a2 2 0 001.62-.5v-1.57a2 2 0 011.62-.81h2.4a2 2 0 012 2v3.25a2 2 0 01-2 2h-4.75a4.25 4.25 0 01-4.25-4.25V7.25a2 2 0 012-2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900">Phone Number</h4>
                  <p className="text-gray-600">(+62) 812 345 6789</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-[#4a47e7] p-3 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900">Email Address</h4>
                  <p className="text-gray-600">info@admybrand.com</p>
                </div>
              </div>
            </div>
          </div>
          {/* Right Side: Contact Form */}
          <div className="relative">
            <div className="absolute -top-10 -right-10 w-20 h-20 bg-[#f472b6] rounded-full blur-xl opacity-50"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#5354FF] rounded-full blur-xl opacity-50"></div>
            <div className="bg-white/50 backdrop-filter backdrop-blur-lg rounded-3xl p-8 shadow-2xl">
              <form ref={formRef as React.RefObject<HTMLFormElement>} onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 sr-only">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={handleChange}
                    className="mt-1 block w-full px-4 py-3 rounded-lg bg-gray-100 border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 sr-only">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Your Email"
                    value={formState.email}
                    onChange={handleChange}
                    className="mt-1 block w-full px-4 py-3 rounded-lg bg-gray-100 border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 sr-only">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Your Message"
                    value={formState.message}
                    onChange={handleChange}
                    className="mt-1 block w-full px-4 py-3 rounded-lg bg-gray-100 border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                  ></textarea>
                  {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-[#00C896] via-[#5354FF] to-[#FF008A] text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  Send Message
                </button>
                {submissionStatus === 'success' && <p className="mt-4 text-green-600 text-center">Thank you for your message! We'll get back to you soon.</p>}
                {submissionStatus === 'error' && <p className="mt-4 text-red-600 text-center">Please fill out all the required fields.</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
