import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF6B35',
          light: '#FF8C5A',
          dark: '#E55A2B',
        },
        dark: {
          DEFAULT: '#0A0A0A',
          lighter: '#1A1A1A',
          charcoal: '#2D2D2D',
        },
        accent: {
          white: '#FFFFFF',
          gray: '#E0E0E0',
          'gray-dark': '#A0A0A0',
        },
      },
      backdropBlur: {
        glass: '16px',
        'glass-heavy': '24px',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(255, 107, 53, 0.1)',
        'glass-hover': '0 12px 48px 0 rgba(255, 107, 53, 0.2)',
        glow: '0 0 20px rgba(255, 107, 53, 0.3)',
        'glow-strong': '0 0 40px rgba(255, 107, 53, 0.5)',
      },
      borderRadius: {
        glass: '16px',
        'glass-lg': '24px',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'slide-up': 'slide-up 0.8s ease-out',
        'slide-down': 'slide-down 0.8s ease-out',
        'fade-in': 'fade-in 0.6s ease-out',
        'scale-in': 'scale-in 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.5', boxShadow: '0 0 20px rgba(255, 107, 53, 0.3)' },
          '50%': { opacity: '1', boxShadow: '0 0 40px rgba(255, 107, 53, 0.6)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(100px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-100px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
