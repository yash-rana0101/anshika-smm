'use client';

import { motion } from 'framer-motion';
import { FadeIn, GlassCard, StaggerContainer, StaggerItem } from './AnimationWrappers';
import {
  FaTrophy,
  FaUsers,
  FaMicrophone,
  FaHandsHelping,
  FaGraduationCap,
  FaAward,
} from 'react-icons/fa';

const activities = [
  {
    icon: FaTrophy,
    title: 'Event Management',
    description: 'Led organizing committees for major college events with 1000+ attendees',
    year: '2023-2024',
  },
  {
    icon: FaUsers,
    title: 'Campus Community Leader',
    description: 'Built and managed student communities focused on creativity and collaboration',
    year: '2023',
  },
  {
    icon: FaMicrophone,
    title: 'Public Speaking',
    description: 'Delivered workshops on social media strategy and personal branding',
    year: '2024',
  },
  {
    icon: FaHandsHelping,
    title: 'Volunteer Work',
    description: 'Contributed to social causes through awareness campaigns and fundraising',
    year: '2022-2024',
  },
  {
    icon: FaGraduationCap,
    title: 'Student Mentor',
    description: 'Guided freshers in adapting to college life and developing soft skills',
    year: '2023-2024',
  },
  {
    icon: FaAward,
    title: 'Awards & Recognition',
    description: 'Recognized for outstanding contributions to campus culture and engagement',
    year: '2024',
  },
];

export default function ExtraCurricular() {
  return (
    <section id="extracurricular" className="py-32 relative overflow-hidden bg-dark-lighter/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <FadeIn delay={0.2}>
          <div className="text-center mb-20">
            <motion.span
              className="text-primary font-semibold tracking-wider uppercase text-sm"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Beyond the screen
            </motion.span>
            <h2 className="text-5xl md:text-6xl font-bold text-white mt-4 mb-6">
              Community & Leadership
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </div>
        </FadeIn>

        {/* Timeline Grid */}
        <StaggerContainer staggerDelay={0.15} className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activities.map((activity) => (
              <StaggerItem key={activity.title}>
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <GlassCard className="p-6 h-full group relative overflow-hidden">
                    {/* Year Badge - Top Right */}
                    <div className="absolute top-4 right-4 px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-primary text-xs font-bold">
                      {activity.year}
                    </div>

                    {/* Icon with Animation */}
                    <motion.div
                      whileHover={{
                        rotate: [0, -15, 15, 0],
                        scale: 1.1,
                      }}
                      transition={{ duration: 0.6 }}
                      className="w-14 h-14 bg-primary/10 rounded-glass flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300"
                    >
                      <activity.icon className="text-2xl text-primary" />
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-3 pr-16 group-hover:text-primary transition-colors duration-300">
                      {activity.title}
                    </h3>

                    {/* Description */}
                    <p className="text-accent-gray-dark text-sm leading-relaxed">
                      {activity.description}
                    </p>

                    {/* Hover Glow */}
                    <motion.div
                      className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-glass-lg pointer-events-none"
                      initial={false}
                    />
                  </GlassCard>
                </motion.div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>

        {/* Bottom Stats */}
        <FadeIn delay={0.6}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-20">
            {[
              { value: '15+', label: 'Events Organized' },
              { value: '5K+', label: 'Community Members' },
              { value: '20+', label: 'Workshops Delivered' },
              { value: '3', label: 'Awards Received' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <GlassCard className="p-6 text-center">
                  <motion.div
                    className="text-4xl font-bold text-primary mb-2"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-accent-gray text-sm">{stat.label}</div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
