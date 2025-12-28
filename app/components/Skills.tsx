'use client';

import { motion } from 'framer-motion';
import { FadeIn, GlassCard, StaggerContainer, StaggerItem } from './AnimationWrappers';
import {
  FaBullhorn,
  FaPenFancy,
  FaPalette,
  FaChartLine,
  FaUsers,
  FaLightbulb,
  FaVideo,
  FaHashtag,
} from 'react-icons/fa';

const skillCategories = [
  {
    title: 'Social Media Strategy',
    icon: FaBullhorn,
    skills: [
      { name: 'Platform Management', level: 95 },
      { name: 'Campaign Planning', level: 90 },
      { name: 'Brand Voice Development', level: 88 },
    ],
  },
  {
    title: 'Content Writing',
    icon: FaPenFancy,
    skills: [
      { name: 'Copywriting', level: 92 },
      { name: 'Storytelling', level: 95 },
      { name: 'SEO Optimization', level: 85 },
    ],
  },
  {
    title: 'Creative Design',
    icon: FaPalette,
    skills: [
      { name: 'Graphic Design', level: 87 },
      { name: 'Visual Branding', level: 90 },
      { name: 'Video Editing', level: 82 },
    ],
  },
  {
    title: 'Analytics & Trends',
    icon: FaChartLine,
    skills: [
      { name: 'Data Analysis', level: 88 },
      { name: 'Trend Forecasting', level: 93 },
      { name: 'Performance Tracking', level: 90 },
    ],
  },
];

const tools = [
  { name: 'Canva', icon: FaPalette },
  { name: 'Adobe Creative Suite', icon: FaVideo },
  { name: 'Meta Business Suite', icon: FaBullhorn },
  { name: 'Analytics Tools', icon: FaChartLine },
  { name: 'Community Management', icon: FaUsers },
  { name: 'Content Strategy', icon: FaLightbulb },
  { name: 'Hashtag Research', icon: FaHashtag },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <FadeIn delay={0.2}>
          <div className="text-center mb-20">
            <motion.span
              className="text-primary font-semibold tracking-wider uppercase text-sm"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              What I do best
            </motion.span>
            <h2 className="text-5xl md:text-6xl font-bold text-white mt-4 mb-6">
              Skills & Expertise
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </div>
        </FadeIn>

        {/* Skills Grid */}
        <StaggerContainer staggerDelay={0.15} className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
          {skillCategories.map((category) => (
            <StaggerItem key={category.title}>
              <GlassCard className="p-8 group">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 bg-primary/10 rounded-glass flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300"
                >
                  <category.icon className="text-3xl text-primary" />
                </motion.div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-6">{category.title}</h3>

                {/* Skills with Progress Bars */}
                <div className="space-y-5">
                  {category.skills.map((skill, idx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-accent-gray text-sm font-medium">{skill.name}</span>
                        <span className="text-primary text-sm font-bold">{skill.level}%</span>
                      </div>

                      {/* Progress Bar */}
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden backdrop-blur-glass">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.4 + idx * 0.1, ease: 'easeOut' }}
                          className="h-full bg-primary rounded-full relative"
                        >
                          <motion.div
                            animate={{
                              boxShadow: [
                                '0 0 10px rgba(255, 107, 53, 0.3)',
                                '0 0 20px rgba(255, 107, 53, 0.6)',
                                '0 0 10px rgba(255, 107, 53, 0.3)',
                              ],
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute inset-0"
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Tools & Technologies */}
        <FadeIn delay={0.4}>
          <div className="max-w-5xl mx-auto">
            <h3 className="text-3xl font-bold text-white text-center mb-12">
              Tools & <span className="text-primary">Platforms</span>
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{
                    scale: 1.1,
                    rotate: [0, -5, 5, 0],
                    transition: { duration: 0.3 },
                  }}
                >
                  <GlassCard className="p-6 text-center">
                    <tool.icon className="text-3xl text-primary mx-auto mb-3" />
                    <p className="text-accent-gray text-xs font-medium">{tool.name}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
