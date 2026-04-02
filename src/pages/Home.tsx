import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  MessageCircle } from
'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../App';
const contactIcons = [
{
  icon: Github,
  label: 'GitHub',
  href: 'https://github.com/tarekelokl79/My-Portfolio.git'
},
{
  icon: Linkedin,
  label: 'LinkedIn',
  href: 'https://www.linkedin.com/in/tarek-elokl-772a8738b'
},
{
  icon: MessageCircle,
  label: 'WhatsApp',
  href: 'https://wa.me/qr/KHWSBP4CT65VP1'
},
{
  icon: Mail,
  label: 'Email',
  href: 'mailto:tarekelokl79@gmail.com'
},
{
  icon: Phone,
  label: 'Phone',
  href: 'tel:01116961748'
}];

export function Home() {
  const { isDark } = useTheme();
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 0.5
      }}
      className="min-h-[80vh] flex flex-col justify-center max-w-4xl mx-auto px-6 pt-20">
      
      <div className="space-y-6">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            delay: 0.2,
            duration: 0.5
          }}
          className="inline-flex items-center space-x-2 bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full text-sm font-medium border border-cyan-500/20">
          
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span>Available for new opportunities</span>
        </motion.div>

        <p className="text-sm font-semibold tracking-[0.2em] uppercase text-cyan-400">
          Welcome to my portfolio
        </p>

        <h1
          className={`text-5xl md:text-7xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-zinc-900'}`}>
          
          Hi 👋, I'm Tarek Elokl.
        </h1>

        <p
          className={`text-xl md:text-2xl max-w-2xl leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
          
          I'm a data analyst passionate about turning raw data into actionable
          insights and driving smarter business decisions.
        </p>

        {/* Contact Icons */}
        <motion.div
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.4,
            duration: 0.5
          }}
          className="flex items-center space-x-3 pt-2">
          
          {contactIcons.map((item, idx) =>
          <motion.a
            key={idx}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            title={item.label}
            whileHover={{
              scale: 1.15,
              y: -2
            }}
            whileTap={{
              scale: 0.95
            }}
            className={`p-3 rounded-full border transition-colors ${isDark ? 'bg-[#0d1520] border-cyan-500/20 text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/50' : 'bg-white border-zinc-200 text-zinc-500 hover:text-cyan-600 hover:border-cyan-400/50'}`}>
            
              <item.icon className="w-5 h-5" />
            </motion.a>
          )}
        </motion.div>

        <div className="pt-4 flex items-center space-x-4">
          <Link
            to="/projects"
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-cyan-600 rounded-full hover:bg-cyan-700 transition-colors">
            
            View My Work
          </Link>
          <Link
            to="/contact"
            className={`inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-full transition-colors group ${isDark ? 'text-zinc-300 bg-[#0d1520] border border-cyan-500/20 hover:border-cyan-500/40' : 'text-zinc-700 bg-zinc-200 hover:bg-zinc-300'}`}>
            
            Contact Me
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>);

}