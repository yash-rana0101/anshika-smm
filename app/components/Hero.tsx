'use client';

import { motion } from 'framer-motion';
import { FaLinkedin, FaInstagram } from 'react-icons/fa';
import { FadeIn, Floating, GlassCard } from './AnimationWrappers';
import Link from 'next/link';

const socialLinks = [
  { icon: FaInstagram, href: 'https://www.instagram.com/clipswithanshii', label: 'Instagram - @clipswithanshii', featured: true },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/anshikanegi280/', label: 'LinkedIn', featured: false },
];

export default function Hero() {
  const words = ['Building Brands.', 'Creating Impact.', 'Driving Engagement.'];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Floating Glass Background Elements */}
      <Floating duration={8} delay={0} className="absolute top-20 left-10 opacity-30">
        <GlassCard hover={false} className="w-32 h-32" />
      </Floating>
      <Floating duration={10} delay={1} className="absolute bottom-32 right-20 opacity-20">
        <GlassCard hover={false} className="w-48 h-48 rounded-full" />
      </Floating>
      <Floating duration={7} delay={2} className="absolute top-1/3 right-10 opacity-25">
        <GlassCard hover={false} className="w-24 h-24" />
      </Floating>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Small intro text */}
          <FadeIn delay={0.2}>
            <motion.p
              className="text-primary font-medium tracking-wider uppercase text-sm mb-6"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Anshika Negi - Social Media Manager & Content Creator
            </motion.p>
          </FadeIn>

          {/* Main Headline with Staggered Animation */}
          <div className="mb-8 space-y-2">
            {words.map((word, index) => (
              <FadeIn key={index} delay={0.3 + index * 0.15} duration={0.8}>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold">
                  <motion.span
                    className={`
                      ${index === 0 ? 'text-white' : ''}
                      ${index === 1 ? 'text-primary' : ''}
                      ${index === 2 ? 'text-white' : ''}
                    `}
                    whileHover={{ scale: 1.05, display: 'inline-block' }}
                    transition={{ duration: 0.3 }}
                  >
                    {word}
                  </motion.span>
                </h1>
              </FadeIn>
            ))}
          </div>

          {/* Subtitle */}
          <FadeIn delay={0.9} duration={0.8}>
            <p className="text-accent-gray-dark text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
              Hi, I&apos;m Anshika! Crafting compelling narratives, building engaged communities on Instagram, and turning creative ideas into viral reels that drive real results.
            </p>
          </FadeIn>

          {/* CTA Buttons */}
          <FadeIn delay={1.2} duration={0.6}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link href="#projects">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 107, 53, 0.5)' }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-primary text-white rounded-xl font-semibold text-lg shadow-glow-strong hover:shadow-glow transition-all duration-300 w-full sm:w-auto"
                >
                  View My Work
                </motion.button>
              </Link>
              <Link href="#contact">
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    borderColor: 'rgba(255, 107, 53, 0.5)',
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white/5 border-2 border-white/20 text-white rounded-xl font-semibold text-lg backdrop-blur-glass transition-all duration-300 w-full sm:w-auto"
                >
                  Contact Me
                </motion.button>
              </Link>
            </div>
          </FadeIn>

          {/* Social Icons */}
          <FadeIn delay={1.4} duration={0.6}>
            <div className="flex gap-6 justify-center items-center">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 + index * 0.1 }}
                  whileHover={{
                    scale: social.featured ? 1.3 : 1.2,
                    rotate: 5,
                  }}
                  whileTap={{ scale: 0.9 }}
                  className={`text-3xl transition-all duration-300 ${social.featured
                      ? 'text-primary shadow-glow-strong'
                      : 'text-accent-gray-dark hover:text-primary'
                    }`}
                  aria-label={social.label}
                  title={social.label}
                >
                  <social.icon />
                </motion.a>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-primary rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
