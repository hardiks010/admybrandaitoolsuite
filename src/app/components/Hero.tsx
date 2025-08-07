"use client";
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useMediaQuery } from 'react-responsive';

const Hero = () => {
const heroRef = useRef<HTMLDivElement>(null);
const backgroundRef = useRef<HTMLDivElement>(null);
const titleRef = useRef<HTMLHeadingElement>(null);
const subtitleRef = useRef<HTMLParagraphElement>(null);
const ctaContainerRef = useRef<HTMLDivElement>(null);
const isMobile = useMediaQuery({ maxWidth: 768 });

useEffect(() => {
const tl = gsap.timeline();
if (titleRef.current) {
tl.fromTo(titleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' });
}
if (subtitleRef.current) {
tl.fromTo(subtitleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, '-=0.5');
}
if (ctaContainerRef.current) {
tl.fromTo(ctaContainerRef.current.children, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'back.out(1.5)' }, '-=0.5');
}
}, []);

useEffect(() => {
if (backgroundRef.current && !isMobile) {
const handleMouseMove = (e: MouseEvent) => {
const { clientX, clientY } = e;
const xPos = (clientX / window.innerWidth - 0.5) * 50;
const yPos = (clientY / window.innerHeight - 0.5) * 50;
gsap.to(backgroundRef.current, {
x: xPos,
y: yPos,
ease: 'power2.out',
duration: 1,
});
};
window.addEventListener('mousemove', handleMouseMove);
return () => {
window.removeEventListener('mousemove', handleMouseMove);
};
}
}, [isMobile]);

return (
<section ref={heroRef} className="relative h-screen flex flex-col items-center justify-center text-white overflow-hidden bg-gradient-to-br from-[#fbf6f6] via-[#ffffff] to-[#efefef] p-8">
{/* Starry Background */}
<div ref={backgroundRef} className="absolute inset-0 z-0 will-change-transform">
<svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="grad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
<stop offset="0%" stopColor="rgba(128, 90, 213, 0.4)" />
<stop offset="100%" stopColor="rgba(0,0,0,0)" />
</radialGradient>
<circle id="star" cx="0" cy="0" r="0.1" fill="blue" filter="url(#glow)" />
<filter id="glow">
<feGaussianBlur in="SourceGraphic" stdDeviation="0.1" result="blur" />
<feMerge>
<feMergeNode in="blur" />
<feMergeNode in="SourceGraphic" />
</feMerge>
</filter>
</defs>
<rect width="100" height="100" fill="url(#grad)" />
{Array.from({ length: 300 }).map((_, i) => (
<use key={i} href="#star" x={Math.random() * 100} y={Math.random() * 100} className={`animate-star-${i % 3}`} />
))}
</svg>
</div>
{/* Content */}
<div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
<h1 ref={titleRef} className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#00C896] via-[#5354FF] to-[#FF008A]">
Supercharge Your Marketing with <span className="font-bold">ADmyBRAND</span>
</h1>
<p ref={subtitleRef} className="text-lg md:text-xl font-light text-gray-700 max-w-2xl text-center mb-12">
Harness the power of AI to generate compelling ad creatives, optimize campaigns, and drive growth with data-driven insights.
</p>
{/* CTA Buttons */}
<div ref={ctaContainerRef} className="mt-8 flex justify-center space-x-4">
{/* First Button */}
<button className="button-content-admybrand">Start Free Trial</button>
{/* Second Button */}
<button className="button-content-admybrand">Watch a Demo</button>
</div>
</div>
{/* Styles */}
<style jsx>{`
@keyframes star-1 {
0%, 100% { transform: scale(1); opacity: 0.5; }
50% { transform: scale(1.5); opacity: 1; }
}
@keyframes star-2 {
0%, 100% { transform: scale(1.2); opacity: 0.3; }
50% { transform: scale(1.8); opacity: 0.8; }
}
@keyframes star-3 {
0%, 100% { transform: scale(0.8); opacity: 0.7; }
50% { transform: scale(1.2); opacity: 0.9; }
}
.animate-star-0 { animation: star-1 8s infinite ease-in-out alternate; }
.animate-star-1 { animation: star-2 10s infinite ease-in-out alternate; }
.animate-star-2 { animation: star-3 12s infinite ease-in-out alternate; }

.button-content-admybrand {
background: linear-gradient(to right, #00C896, #00B1A7, #5354FF, #C756D0, #FF008A);
color: white;
font-weight: bold;
border-radius: 9999px;
padding: 0.75rem 2rem;
display: inline-block;
transition: transform 0.3s ease;
background-size: 400% 400%;
animation: gradientShift 6s ease infinite;
border: none;
}

.button-content-admybrand:hover {
transform: scale(1.05);
box-shadow: 0 0 10px #fff, 0 0 20px #a3b8ff, 0 0 30px #f472b6;
}

@keyframes borderAnimation {
0% { background-position: 0% 50%; }
50% { background-position: 100% 50%; }
100% { background-position: 0% 50%; }
}

@keyframes gradientShift {
0% { background-position: 0% 50%; }
50% { background-position: 100% 50%; }
100% { background-position: 0% 50%; }
}
`}</style>
</section>
);
};

export default Hero;