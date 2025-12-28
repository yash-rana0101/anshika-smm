'use client';

import { motion } from 'framer-motion';
import { FadeIn, GlassCard, StaggerContainer, StaggerItem } from './AnimationWrappers';
import { FaArrowUp, FaEye, FaHeart, FaUsers, FaInstagram, FaExternalLinkAlt } from 'react-icons/fa';

const instagramPosts = [
  {
    title: 'Viral Wedding Reel',
    url: 'https://www.instagram.com/reel/DI8f3j4p_Xq/',
    thumbnail: '🎥',
    description: 'Creative wedding content that resonated with the audience',
    metrics: [
      { label: 'Engagement', value: 'High', icon: FaHeart },
      { label: 'Reach', value: 'Viral', icon: FaEye },
    ],
  },
  {
    title: 'Trending Content',
    url: 'https://www.instagram.com/reel/DR7X0gEib6S/',
    thumbnail: '✨',
    description: 'Engaging reel that captured current trends',
    metrics: [
      { label: 'Likes', value: 'Growing', icon: FaHeart },
      { label: 'Shares', value: 'Active', icon: FaUsers },
    ],
  },
  {
    title: 'Creative Showcase',
    url: 'https://www.instagram.com/reel/DSXjUWCCeXV/',
    thumbnail: '🎬',
    description: 'Innovative storytelling through visual content',
    metrics: [
      { label: 'Views', value: 'Rising', icon: FaEye },
      { label: 'Growth', value: '+High', icon: FaArrowUp },
    ],
  },
  {
    title: 'Audience Favorite',
    url: 'https://www.instagram.com/reel/DI5SR4ypMFu/',
    thumbnail: '💫',
    description: 'Popular content that drove audience engagement',
    metrics: [
      { label: 'Comments', value: 'Active', icon: FaUsers },
      { label: 'Saves', value: 'High', icon: FaHeart },
    ],
  },
];

const projects = [
  {
    title: 'Instagram Content Creation',
    category: 'Social Media Strategy',
    description: 'Building a strong presence on Instagram through creative reels and engaging content that resonates with audiences.',
    metrics: [
      { label: 'Engagement', value: '+250%', icon: FaHeart },
      { label: 'Reach', value: '50K+', icon: FaEye },
      { label: 'Followers', value: 'Growing', icon: FaUsers },
    ],
    tags: ['Instagram', 'Reels', 'Content Creation'],
    instagram: true,
  },
  {
    title: 'Vlog Content Strategy',
    category: 'Content Creation',
    description: 'Developed and executed a vlog content series that captured authentic student experiences, building a loyal community of followers.',
    metrics: [
      { label: 'Views', value: '100K+', icon: FaEye },
      { label: 'Growth', value: '+180%', icon: FaArrowUp },
      { label: 'Engagement', value: '15%', icon: FaHeart },
    ],
    tags: ['YouTube', 'Video Editing', 'Storytelling'],
  },
  {
    title: 'Personal Brand Growth',
    category: 'Brand Development',
    description: 'Built a cohesive personal brand across multiple platforms, establishing authority in social media management and content creation.',
    metrics: [
      { label: 'Followers', value: '10K+', icon: FaUsers },
      { label: 'Growth', value: '+320%', icon: FaArrowUp },
      { label: 'Engagement', value: '12%', icon: FaHeart },
    ],
    tags: ['Personal Branding', 'Multi-Platform', 'Community'],
  },
  {
    title: 'Campus Community Building',
    category: 'Community Management',
    description: 'Created and managed an engaging online community for campus students, fostering connections and facilitating meaningful interactions.',
    metrics: [
      { label: 'Members', value: '5K+', icon: FaUsers },
      { label: 'Engagement', value: '+200%', icon: FaHeart },
      { label: 'Active Rate', value: '45%', icon: FaArrowUp },
    ],
    tags: ['Community', 'Engagement', 'Moderation'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <FadeIn delay={0.2}>
          <div className="text-center mb-20">
            <motion.span
              className="text-primary font-semibold tracking-wider uppercase text-sm"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              My work in action
            </motion.span>
            <h2 className="text-5xl md:text-6xl font-bold text-white mt-4 mb-6">
              Featured Content
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </div>
        </FadeIn>

        {/* Instagram Posts Highlight */}
        <FadeIn delay={0.3}>
          <div className="mb-16">
            <div className="flex items-center justify-center gap-3 mb-8">
              <FaInstagram className="text-4xl text-primary" />
              <h3 className="text-3xl font-bold text-white">
                Instagram <span className="text-primary">Highlights</span>
              </h3>
            </div>
            <p className="text-center text-accent-gray-dark mb-10 max-w-2xl mx-auto">
              Check out my latest viral reels and creative content on{' '}
              <a
                href="https://www.instagram.com/clipswithanshii"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-semibold"
              >
                @clipswithanshii
              </a>
            </p>

            <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {instagramPosts.map((post) => (
                <StaggerItem key={post.url}>
                  <motion.a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -10, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <GlassCard className="p-6 h-full group cursor-pointer border-primary/20 hover:border-primary/50">
                      {/* Thumbnail Emoji */}
                      <div className="text-6xl mb-4 text-center">{post.thumbnail}</div>

                      {/* Title */}
                      <h4 className="text-lg font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300 flex items-center gap-2">
                        {post.title}
                        <FaExternalLinkAlt className="text-sm opacity-0 group-hover:opacity-100 transition-opacity" />
                      </h4>

                      {/* Description */}
                      <p className="text-accent-gray-dark text-sm leading-relaxed mb-4">
                        {post.description}
                      </p>

                      {/* Mini Metrics */}
                      <div className="flex gap-2 flex-wrap">
                        {post.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="flex items-center gap-1 text-xs bg-white/5 px-3 py-1.5 rounded-full"
                          >
                            <metric.icon className="text-primary" />
                            <span className="text-accent-gray">{metric.value}</span>
                          </div>
                        ))}
                      </div>

                      {/* Instagram Icon Overlay */}
                      <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-30 transition-opacity">
                        <FaInstagram className="text-4xl text-primary" />
                      </div>
                    </GlassCard>
                  </motion.a>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </FadeIn>

        {/* Projects Grid */}
        <StaggerContainer staggerDelay={0.2} className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <GlassCard className="p-8 h-full group cursor-pointer">
                  {/* Category Badge */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/30 rounded-full text-primary text-xs font-semibold tracking-wider mb-4"
                  >
                    {project.category}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-accent-gray-dark leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {project.metrics.map((metric, idx) => (
                      <motion.div
                        key={metric.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + idx * 0.1 }}
                        whileHover={{ scale: 1.1 }}
                        className="text-center p-3 bg-white/5 rounded-glass backdrop-blur-glass border border-white/5"
                      >
                        <metric.icon className="text-primary text-xl mx-auto mb-2" />
                        <div className="text-white font-bold text-lg">{metric.value}</div>
                        <div className="text-accent-gray-dark text-xs">{metric.label}</div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <motion.span
                        key={tag}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + idx * 0.05 }}
                        className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-accent-gray text-xs font-medium backdrop-blur-glass"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  {/* Hover Glow Effect */}
                  <motion.div
                    className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-glass-lg pointer-events-none"
                    initial={false}
                  />
                </GlassCard>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
