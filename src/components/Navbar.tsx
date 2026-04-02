import React from 'react';
import { NavLink } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../App';
export function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const navItems = [
  {
    path: '/',
    label: 'Home'
  },
  {
    path: '/about',
    label: 'About'
  },
  {
    path: '/services',
    label: 'Services'
  },
  {
    path: '/projects',
    label: 'Projects'
  },
  {
    path: '/contact',
    label: 'Contact'
  }];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 max-w-6xl mx-auto w-full">
      {/* Profile Photo */}
      <div className="flex-shrink-0">
        <NavLink to="/">
          <img
            src="/WhatsApp_Image_2026-04-02_at_3.58.14_AM.jpg"
            alt="Tarek Elokl"
            className="w-10 h-10 rounded-full border border-zinc-700 object-cover" />
          
        </NavLink>
      </div>

      {/* Centered Pill Navigation */}
      <nav
        className={`hidden md:flex items-center backdrop-blur-md border rounded-full px-2 py-1.5 shadow-lg transition-colors duration-300 ${isDark ? 'bg-[#0d1520]/80 border-cyan-500/10' : 'bg-white/80 border-zinc-200'}`}>
        
        {navItems.map((item) =>
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === '/'}
          className={({ isActive }) =>
          `relative px-4 py-1.5 text-sm font-medium transition-colors rounded-full ${isActive ? 'text-cyan-400' : isDark ? 'text-zinc-400 hover:text-zinc-200' : 'text-zinc-500 hover:text-zinc-800'}`
          }>
          
            {({ isActive }) =>
          <>
                <span className="relative z-10">{item.label}</span>
                {isActive &&
            <motion.div
              layoutId="navbar-indicator"
              className={`absolute inset-0 rounded-full z-0 ${isDark ? 'bg-cyan-500/10' : 'bg-zinc-100'}`}
              transition={{
                type: 'spring',
                bounce: 0.2,
                duration: 0.6
              }} />

            }
              </>
          }
          </NavLink>
        )}
      </nav>

      {/* Dark Mode Toggle */}
      <button
        onClick={toggleTheme}
        className={`flex-shrink-0 p-2.5 backdrop-blur-md border rounded-full transition-colors shadow-lg ${isDark ? 'bg-[#0d1520]/80 border-cyan-500/10 text-zinc-400 hover:text-zinc-200' : 'bg-white/80 border-zinc-200 text-zinc-500 hover:text-zinc-800'}`}>
        
        <AnimatePresence mode="wait" initial={false}>
          {isDark ?
          <motion.div
            key="moon"
            initial={{
              rotate: -90,
              opacity: 0
            }}
            animate={{
              rotate: 0,
              opacity: 1
            }}
            exit={{
              rotate: 90,
              opacity: 0
            }}
            transition={{
              duration: 0.2
            }}>
            
              <Moon className="w-4 h-4" />
            </motion.div> :

          <motion.div
            key="sun"
            initial={{
              rotate: 90,
              opacity: 0
            }}
            animate={{
              rotate: 0,
              opacity: 1
            }}
            exit={{
              rotate: -90,
              opacity: 0
            }}
            transition={{
              duration: 0.2
            }}>
            
              <Sun className="w-4 h-4" />
            </motion.div>
          }
        </AnimatePresence>
      </button>
    </header>);

}