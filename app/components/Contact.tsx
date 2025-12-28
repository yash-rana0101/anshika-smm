'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { FadeIn, GlassCard } from './AnimationWrappers';
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaInstagram,
  FaPaperPlane,
} from 'react-icons/fa';

const contactInfo = [
  {
    icon: FaEnvelope,
    label: 'Email',
    value: 'negianshi5@gmail.com',
    href: 'mailto:negianshi5@gmail.com',
  },
  {
    icon: FaPhone,
    label: 'Phone',
    value: '+91 87551 55502',
    href: 'tel:+918755155502',
  },
  {
    icon: FaMapMarkerAlt,
    label: 'Location',
    value: 'Roorkee, India',
    href: '#',
  },
];

const socialLinks = [
  { icon: FaInstagram, href: 'https://www.instagram.com/clipswithanshii', label: 'Instagram - @clipswithanshii', color: '#E4405F', featured: true },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/anshikanegi280/', label: 'LinkedIn', color: '#0077B5', featured: false },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <FadeIn delay={0.2}>
          <div className="text-center mb-20">
            <motion.span
              className="text-primary font-semibold tracking-wider uppercase text-sm"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Let&apos;s connect
            </motion.span>
            <h2 className="text-5xl md:text-6xl font-bold text-white mt-4 mb-6">
              Get In Touch
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
            <p className="text-accent-gray-dark text-lg mt-6 max-w-2xl mx-auto">
              Have a project in mind or want to collaborate? I&apos;d love to hear from you!
            </p>
          </div>
        </FadeIn>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-12">
          {/* Left Side - Contact Info */}
          <FadeIn delay={0.4} direction="left" className="lg:col-span-2">
            <div className="space-y-6">
              {/* Contact Cards */}
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ x: 10, scale: 1.02 }}
                  className="block"
                >
                  <GlassCard className="p-6 group">
                    <div className="flex items-center gap-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="w-14 h-14 bg-primary/10 rounded-glass flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300"
                      >
                        <info.icon className="text-2xl text-primary" />
                      </motion.div>
                      <div>
                        <div className="text-accent-gray text-sm mb-1">{info.label}</div>
                        <div className="text-white font-semibold">{info.value}</div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.a>
              ))}

              {/* Social Links */}
              <FadeIn delay={0.8}>
                <GlassCard className="p-6">
                  <h3 className="text-white font-bold text-lg mb-4">Follow Me</h3>
                  <div className="flex gap-4">
                    {socialLinks.map((social, index) => (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.9 + index * 0.1 }}
                        whileHover={{
                          scale: social.featured ? 1.3 : 1.2,
                          rotate: 360,
                          backgroundColor: social.featured ? 'rgba(255, 107, 53, 0.2)' : 'rgba(255, 107, 53, 0.1)',
                        }}
                        className={`w-12 h-12 bg-white/5 rounded-glass flex items-center justify-center transition-colors duration-300 ${social.featured ? 'text-primary border-2 border-primary/30' : 'text-accent-gray-dark hover:text-primary'
                          }`}
                        aria-label={social.label}
                        title={social.label}
                      >
                        <social.icon className="text-xl" />
                      </motion.a>
                    ))}
                  </div>
                  {/* Instagram CTA */}
                  <motion.a
                    href="https://www.instagram.com/clipswithanshii"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    className="mt-4 block text-center text-sm text-primary hover:underline font-semibold"
                  >
                    @clipswithanshii
                  </motion.a>
                </GlassCard>
              </FadeIn>

              {/* Availability Badge */}
              <FadeIn delay={1}>
                <motion.div
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(255, 107, 53, 0.3)',
                      '0 0 40px rgba(255, 107, 53, 0.6)',
                      '0 0 20px rgba(255, 107, 53, 0.3)',
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="backdrop-blur-glass bg-primary/10 border border-primary/30 rounded-glass-lg p-4 text-center"
                >
                  <div className="flex items-center justify-center gap-2 text-primary font-semibold">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-3 h-3 bg-primary rounded-full"
                    />
                    Available for Projects
                  </div>
                </motion.div>
              </FadeIn>
            </div>
          </FadeIn>

          {/* Right Side - Contact Form */}
          <FadeIn delay={0.6} direction="right" className="lg:col-span-3">
            <GlassCard className="p-8 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 }}
                >
                  <label
                    htmlFor="name"
                    className={`block text-sm font-medium mb-2 transition-colors duration-300 ${focusedField === 'name' ? 'text-primary' : 'text-accent-gray'
                      }`}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-glass text-white placeholder-accent-gray-dark backdrop-blur-glass focus:border-primary focus:outline-none transition-all duration-300"
                    placeholder="John Doe"
                  />
                </motion.div>

                {/* Email Field */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                >
                  <label
                    htmlFor="email"
                    className={`block text-sm font-medium mb-2 transition-colors duration-300 ${focusedField === 'email' ? 'text-primary' : 'text-accent-gray'
                      }`}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-glass text-white placeholder-accent-gray-dark backdrop-blur-glass focus:border-primary focus:outline-none transition-all duration-300"
                    placeholder="john@example.com"
                  />
                </motion.div>

                {/* Subject Field */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9 }}
                >
                  <label
                    htmlFor="subject"
                    className={`block text-sm font-medium mb-2 transition-colors duration-300 ${focusedField === 'subject' ? 'text-primary' : 'text-accent-gray'
                      }`}
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('subject')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-glass text-white placeholder-accent-gray-dark backdrop-blur-glass focus:border-primary focus:outline-none transition-all duration-300"
                    placeholder="Project Inquiry"
                  />
                </motion.div>

                {/* Message Field */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1 }}
                >
                  <label
                    htmlFor="message"
                    className={`block text-sm font-medium mb-2 transition-colors duration-300 ${focusedField === 'message' ? 'text-primary' : 'text-accent-gray'
                      }`}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-glass text-white placeholder-accent-gray-dark backdrop-blur-glass focus:border-primary focus:outline-none transition-all duration-300 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.1 }}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: '0 0 40px rgba(255, 107, 53, 0.6)',
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-4 bg-primary text-white rounded-xl font-semibold text-lg shadow-glow-strong hover:shadow-glow transition-all duration-300 flex items-center justify-center gap-3 group"
                >
                  Send Message
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <FaPaperPlane className="group-hover:translate-x-1 transition-transform duration-300" />
                  </motion.div>
                </motion.button>
              </form>
            </GlassCard>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
