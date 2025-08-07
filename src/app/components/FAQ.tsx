"use client";

import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems = [
    {
      question: "What is ADmyBRAND AI Suite?",
      answer: "It is an AI-powered marketing platform that helps you generate, deploy, and analyze ad campaigns with unparalleled speed and precision."
    },
    {
      question: "How does the AI ad generation work?",
      answer: "Our AI uses your provided prompts to generate a variety of ad creatives, from copy to visuals, tailored for different platforms."
    },
    {
      question: "Is the platform easy to integrate?",
      answer: "Yes, our suite is designed for seamless integration with your existing marketing tools and platforms."
    },
    {
      question: "What kind of analytics does the platform provide?",
      answer: "The platform offers real-time performance analytics, audience targeting data, and customized reports to help you optimize your marketing spend."
    },
    {
      question: "Do you offer customer support?",
      answer: "Yes, all our plans include 24/7 email support, with dedicated support available for our Enterprise-tier customers."
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-gradient-to-br from-[#fbf6f6] via-[#ffffff] to-[#efefef] text-gray-800 min-h-screen flex items-center justify-center relative">
      <div className="container mx-auto px-8 max-w-7xl">
        <h2 className="text-4xl font-extrabold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-[#00C896] via-[#5354FF] to-[#FF008A]">Frequently Asked Questions</h2>
        
        <div className="space-y-4 max-w-3xl mx-auto">
          {faqItems.map((item, index) => (
            <div 
              key={index} 
              className="bg-white/50 backdrop-filter backdrop-blur-lg rounded-xl border border-gray-200 cursor-pointer shadow-lg transition-shadow duration-300 hover:shadow-xl overflow-hidden" 
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex justify-between items-center p-6">
                <h3 className={`text-xl font-bold ${openIndex === index ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#00C896] via-[#5354FF] to-[#FF008A]' : 'text-gray-900'}`}>
                  {item.question}
                </h3>
                <span className={`text-fuchsia-600 text-2xl font-bold transform transition-transform duration-300 ${openIndex === index ? 'rotate-45' : 'rotate-0'}`}>
                  {openIndex === index ? '−' : '+'}
                </span>
              </div>
              <div className={`grid transition-all duration-500 ease-in-out ${openIndex === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                  <p className="p-6 pt-0 text-gray-600">{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
