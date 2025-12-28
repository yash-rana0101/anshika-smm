'use client';

import { motion } from 'framer-motion';
import { FadeIn, Floating, GlassCard, StaggerContainer, StaggerItem } from './AnimationWrappers';
import {
  FaLightbulb,
  FaRocket,
  FaClock,
  FaChartLine,
  FaUsers,
  FaBrain,
} from 'react-icons/fa';

const strengths = [
  {
    icon: FaLightbulb,
    title: 'Creative Thinking',
    description: 'Transforming abstract ideas into compelling visual narratives that capture attention and drive engagement.',
  },
  {
    icon: FaChartLine,
    title: 'Trend Adaptation',
    description: 'Staying ahead of the curve by identifying and leveraging emerging trends to maximize content reach.',
  },
  {
    icon: FaRocket,
    title: 'Campaign Execution',
    description: 'Delivering end-to-end social media campaigns with precision, from strategy to analysis.',
  },
  {
    icon: FaClock,
    title: 'Time Management',
    description: 'Balancing multiple projects and deadlines while maintaining high-quality content standards.',
  },
  {
    icon: FaUsers,
    title: 'Community Engagement',
    description: 'Building authentic relationships with audiences through meaningful interactions and responsive communication.',
  },
  {
    icon: FaBrain,
    title: 'Strategic Planning',
    description: 'Developing data-driven strategies that align with brand goals and audience preferences.',
  },
];

export default function Strengths() {
  return (
    <section id="strengths" className="py-32 relative overflow-hidden">
      {/* Background Floating Elements */}
      <Floating duration={10} delay={0} className="absolute top-20 right-10 opacity-10">
        <div className="w-64 h-64 bg-primary rounded-full blur-3xl" />
      </Floating>
      <Floating duration={12} delay={2} className="absolute bottom-32 left-10 opacity-10">
        <div className="w-96 h-96 bg-primary rounded-full blur-3xl" />
      </Floating>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <FadeIn delay={0.2}>
          <div className="text-center mb-20">
            <motion.span
              className="text-primary font-semibold tracking-wider uppercase text-sm"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              What sets me apart
            </motion.span>
            <h2 className="text-5xl md:text-6xl font-bold text-white mt-4 mb-6">
              Core Strengths
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </div>
        </FadeIn>

        {/* Strengths Grid */}
        <StaggerContainer staggerDelay={0.12} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {strengths.map((strength, index) => (
            <StaggerItem key={strength.title}>
              <Floating duration={6 + index * 0.5} delay={index * 0.3}>
                <motion.div
                  whileHover={{
                    scale: 1.05,
                    transition: { duration: 0.3 },
                  }}
                >
                  <GlassCard className="p-8 h-full group cursor-pointer">
                    {/* Animated Icon Container */}
                    <motion.div
                      whileHover={{
                        rotate: [0, -10, 10, -10, 0],
                        scale: 1.1,
                      }}
                      transition={{ duration: 0.5 }}
                      className="w-16 h-16 bg-primary/10 rounded-glass-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300 relative"
                    >
                      <strength.icon className="text-3xl text-primary relative z-10" />

                      {/* Glow Effect */}
                      <motion.div
                        className="absolute inset-0 bg-primary rounded-glass-lg opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-300"
                        animate={{
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                      />
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                      {strength.title}
                    </h3>

                    {/* Description */}
                    <p className="text-accent-gray-dark text-sm leading-relaxed">
                      {strength.description}
                    </p>

                    {/* Bottom Accent Line */}
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                      className="h-0.5 bg-primary/30 mt-6 rounded-full"
                    />
                  </GlassCard>
                </motion.div>
              </Floating>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom CTA */}
        <FadeIn delay={0.8}>
          <div className="text-center mt-20">
            <motion.p
              className="text-accent-gray text-lg mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Ready to elevate your brand&apos;s social media presence?
            </motion.p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 107, 53, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-4 bg-primary text-white rounded-xl font-semibold text-lg shadow-glow-strong hover:shadow-glow transition-all duration-300"
            >
              Let&apos;s Collaborate
            </motion.a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
