import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageCircle, Linkedin, Github } from 'lucide-react';
import { useTheme } from '../App';
const contactCards = [
{
  icon: Mail,
  title: 'Email',
  subtitle: 'tarekelokl79@gmail.com',
  href: 'mailto:tarekelokl79@gmail.com',
  accent: 'bg-cyan-500/10',
  border: 'border-cyan-500/20'
},
{
  icon: Phone,
  title: 'Phone',
  subtitle: '01116961748',
  href: 'tel:01116961748',
  accent: 'bg-cyan-500/10',
  border: 'border-cyan-500/20'
},
{
  icon: Linkedin,
  title: 'LinkedIn',
  subtitle: 'Connect with me',
  href: 'https://www.linkedin.com/in/tarek-elokl-772a8738b',
  accent: 'bg-blue-500/10',
  border: 'border-blue-500/20'
},
{
  icon: MessageCircle,
  title: 'WhatsApp',
  subtitle: 'Chat with me directly',
  href: 'https://wa.me/qr/KHWSBP4CT65VP1',
  accent: 'bg-green-500/10',
  border: 'border-green-500/20'
},
{
  icon: Github,
  title: 'GitHub',
  subtitle: 'View my projects',
  href: 'https://github.com/tarekelokl79/My-Portfolio.git',
  accent: 'bg-purple-500/10',
  border: 'border-purple-500/20'
}];

export function Contact() {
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
      className="max-w-6xl mx-auto px-6 pt-32 pb-20">
      
      {/* Header */}
      <div className="text-center mb-14">
        <h1
          className={`text-4xl md:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
          
          Get In Touch
        </h1>
        <div className="w-16 h-1 bg-cyan-500 mx-auto rounded-full mb-6" />
        <p
          className={`text-lg max-w-xl mx-auto ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
          
          Have a project in mind or want to discuss data opportunities? I'd love
          to hear from you.
        </p>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Form */}
        <div
          className={`border rounded-2xl p-6 md:p-8 transition-colors ${isDark ? 'bg-[#0d1520]/50 border-cyan-500/20' : 'bg-white border-zinc-200'}`}>
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label
                className={`block text-sm font-semibold mb-2 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                
                Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className={`w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all ${isDark ? 'bg-[#0a0f1a] border-cyan-500/10 text-white placeholder-zinc-600' : 'bg-zinc-50 border-zinc-200 text-zinc-900 placeholder-zinc-400'}`} />
              
            </div>

            <div>
              <label
                className={`block text-sm font-semibold mb-2 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                
                Email
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                className={`w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all ${isDark ? 'bg-[#0a0f1a] border-cyan-500/10 text-white placeholder-zinc-600' : 'bg-zinc-50 border-zinc-200 text-zinc-900 placeholder-zinc-400'}`} />
              
            </div>

            <div>
              <label
                className={`block text-sm font-semibold mb-2 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                
                Message
              </label>
              <textarea
                placeholder="How can I help you?"
                rows={5}
                className={`w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all resize-y ${isDark ? 'bg-[#0a0f1a] border-cyan-500/10 text-white placeholder-zinc-600' : 'bg-zinc-50 border-zinc-200 text-zinc-900 placeholder-zinc-400'}`}>
              </textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 rounded-lg transition-colors">
              
              Send Message
            </button>
          </form>
        </div>

        {/* Right: Contact Info Cards */}
        <div className="flex flex-col gap-4">
          {contactCards.map((card, idx) =>
          <motion.a
            key={idx}
            href={card.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{
              opacity: 0,
              x: 20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              delay: idx * 0.1,
              duration: 0.4
            }}
            whileHover={{
              scale: 1.02,
              x: 4
            }}
            className={`flex items-center space-x-4 p-5 rounded-xl border transition-all cursor-pointer ${isDark ? `bg-[#0d1520]/50 ${card.border} hover:border-cyan-500/40` : 'bg-white border-zinc-200 hover:border-cyan-400/50'}`}>
            
              <div className={`p-3 rounded-xl ${card.accent}`}>
                <card.icon className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h3
                className={`font-bold text-sm ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                
                  {card.title}
                </h3>
                <p
                className={`text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                
                  {card.subtitle}
                </p>
              </div>
            </motion.a>
          )}
        </div>
      </div>

      <footer
        className={`text-center pt-16 pb-4 text-sm ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
        
        © 2025 Tarek Elokl. All rights reserved.
      </footer>
    </motion.div>);

}