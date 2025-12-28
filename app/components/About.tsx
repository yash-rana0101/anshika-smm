'use client';

import { motion } from 'framer-motion';
import { FadeIn, GlassCard, StaggerContainer, StaggerItem } from './AnimationWrappers';

const timeline = [
  {
    year: '2024',
    title: 'Social Media Excellence',
    description: 'Leading comprehensive social media strategies and content creation',
  },
  {
    year: '2023',
    title: 'Content Creator',
    description: 'Building engaging communities through creative storytelling',
  },
  {
    year: '2022',
    title: 'Digital Journey Begins',
    description: 'Started crafting compelling digital narratives',
  },
];

const skills = [
  'Creative Storytelling',
  'Community Building',
  'Trend Analysis',
  'Visual Design',
  'Engagement Strategy',
  'Data-Driven Decisions',
];

export default function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <FadeIn delay={0.2}>
          <div className="text-center mb-20">
            <motion.span
              className="text-primary font-semibold tracking-wider uppercase text-sm"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Get to know me
            </motion.span>
            <h2 className="text-5xl md:text-6xl font-bold text-white mt-4 mb-6">
              My Story
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left Side - Main Content */}
          <FadeIn delay={0.4} direction="left">
            <GlassCard className="p-8 md:p-12">
              <h3 className="text-3xl font-bold text-white mb-6">
                Crafting Digital <span className="text-primary">Experiences</span>
              </h3>
              <div className="space-y-4 text-accent-gray-dark text-lg leading-relaxed">
                <p>
                  Hi! I&apos;m Anshika Negi, a passionate Social Media Manager and Content Creator specializing in Instagram content that drives real engagement. I transform creative ideas into viral reels that resonate with audiences.
                </p>
                <p>
                  With a focus on storytelling and authentic connections, I&apos;ve successfully built a growing presence on Instagram through{' '}
                  <a
                    href="https://www.instagram.com/clipswithanshii"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline font-semibold"
                  >
                    @clipswithanshii
                  </a>
                  , where I share creative content that captivates and inspires.
                </p>
                <p className="text-white font-semibold">
                  I believe in the power of visual storytelling to create impact and build communities that thrive on genuine engagement.
                </p>
              </div>

              {/* Floating Skill Tags */}
              <div className="mt-8 flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    whileHover={{
                      scale: 1.1,
                      backgroundColor: 'rgba(255, 107, 53, 0.2)',
                      borderColor: 'rgba(255, 107, 53, 0.5)',
                    }}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-accent-gray text-sm font-medium backdrop-blur-glass cursor-default"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </FadeIn>

          {/* Right Side - Timeline */}
          <FadeIn delay={0.6} direction="right">
            <StaggerContainer staggerDelay={0.15} className="space-y-6">
              {timeline.map((item, index) => (
                <StaggerItem key={index}>
                  <motion.div
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <GlassCard className="p-6 relative overflow-hidden group">
                      {/* Year Badge */}
                      <motion.div
                        className="absolute top-4 right-4 text-6xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors duration-300"
                        whileHover={{ scale: 1.1 }}
                      >
                        {item.year}
                      </motion.div>

                      <div className="relative z-10">
                        <span className="text-primary font-bold text-sm tracking-wider">
                          {item.year}
                        </span>
                        <h4 className="text-2xl font-bold text-white mt-2 mb-3">
                          {item.title}
                        </h4>
                        <p className="text-accent-gray-dark leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      {/* Hover Glow Effect */}
                      <motion.div
                        className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={false}
                      />
                    </GlassCard>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
