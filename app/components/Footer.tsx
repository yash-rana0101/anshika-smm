'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaLinkedin, FaInstagram, FaHeart } from 'react-icons/fa';

const footerLinks = {
  quickLinks: [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
  ],
  connect: [
    { name: 'Contact', href: '#contact' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/anshikanegi280/' },
    { name: 'Instagram @clipswithanshii', href: 'https://www.instagram.com/clipswithanshii' },
  ],
};

const socialLinks = [
  { icon: FaInstagram, href: 'https://www.instagram.com/clipswithanshii', label: 'Instagram' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/anshikanegi280/', label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-dark-lighter/50 backdrop-blur-glass border-t border-white/5">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-3xl font-bold text-white"
              >
                <span className="text-primary">Anshika</span>
                <span className="opacity-90"> Negi</span>
              </motion.div>
            </Link>
            <p className="text-accent-gray-dark leading-relaxed mb-6 max-w-md">
              Social Media Manager & Content Creator. Transforming brands through creative storytelling on Instagram. Let&apos;s build something amazing together!
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    scale: 1.2,
                    color: '#FF6B35',
                  }}
                  className="w-10 h-10 bg-white/5 border border-white/10 rounded-glass flex items-center justify-center text-accent-gray-dark hover:text-primary hover:border-primary/30 transition-all duration-300 backdrop-blur-glass"
                  aria-label={social.label}
                >
                  <social.icon className="text-lg" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}>
                    <motion.span
                      whileHover={{ x: 5, color: '#FF6B35' }}
                      className="text-accent-gray-dark hover:text-primary transition-colors duration-300 inline-block"
                    >
                      {link.name}
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Connect</h3>
            <ul className="space-y-3">
              {footerLinks.connect.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}>
                    <motion.span
                      whileHover={{ x: 5, color: '#FF6B35' }}
                      className="text-accent-gray-dark hover:text-primary transition-colors duration-300 inline-block"
                    >
                      {link.name}
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-accent-gray-dark text-sm">
          <p className="flex items-center gap-2">
            Made with <FaHeart className="text-primary animate-pulse" /> by{' '}
            <span className="text-white font-semibold">Anshika Negi</span>
          </p>
          <p>© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>

      {/* Background Decoration */}
      <motion.div
        animate={{
          opacity: [0.03, 0.08, 0.03],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 20% 50%, rgba(255, 107, 53, 0.1), transparent 50%)',
        }}
      />
    </footer>
  );
}
