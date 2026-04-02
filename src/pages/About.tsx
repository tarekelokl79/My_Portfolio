import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Wrench } from 'lucide-react';
import { useTheme } from '../App';
export function About() {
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
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Left Column: Bio */}
        <div className="lg:col-span-7 space-y-8">
          <h1
            className={`text-4xl md:text-5xl font-bold leading-tight ${isDark ? 'text-white' : 'text-zinc-900'}`}>
            
            I'm Tarek Elokl. I'm a data analyst passionate about transforming
            data into meaningful insights.
          </h1>

          <div
            className={`space-y-6 leading-relaxed text-lg ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            
            <p>
              I specialize in data analysis and visualization, working with
              tools like Python, SQL, Power BI, Tableau, and Excel to uncover
              trends and deliver actionable business intelligence. My expertise
              spans data cleaning, statistical analysis, and building
              interactive dashboards.
            </p>
            <p>
              I thrive in collaborative environments, where brainstorming ideas
              and open communication lead to data-driven solutions. My work
              spans exploratory data analysis, reporting automation, and
              predictive modeling, ensuring every project delivers clear,
              impactful results.
            </p>
            <p>
              Outside of data, I enjoy traveling, maintaining a healthy
              lifestyle, and advocating for financial independence. My goal is
              to empower individuals and organizations through data literacy and
              knowledge sharing.
            </p>
            <p className="pt-4">
              Let's connect! Visit my website at{' '}
              <a href="/" className="text-cyan-400 hover:underline">
                tarekelokl.com
              </a>{' '}
              or reach out via email at{' '}
              <a
                href="mailto:tarekelokl79@gmail.com"
                className="text-cyan-400 hover:underline">
                
                tarekelokl79@gmail.com
              </a>
              .
            </p>
          </div>
        </div>

        {/* Right Column: Image & Education */}
        <div className="lg:col-span-5 space-y-10">
          {/* Tilted Image */}
          <motion.div
            whileHover={{
              rotate: 0,
              scale: 1.02
            }}
            className={`relative rounded-2xl overflow-hidden rotate-2 transition-all duration-300 shadow-2xl border ${isDark ? 'border-cyan-500/20 bg-[#0d1520]' : 'border-zinc-200 bg-white'}`}>
            
            <img
              src="/WhatsApp_Image_2026-04-02_at_3.58.14_AM.jpg"
              alt="Tarek Elokl"
              className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity" />
            
          </motion.div>

          {/* Education Section */}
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
              delay: 0.3,
              duration: 0.5
            }}
            className={`rounded-2xl border p-6 transition-colors ${isDark ? 'bg-[#0d1520]/50 border-cyan-500/20' : 'bg-white border-zinc-200'}`}>
            
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 rounded-lg bg-cyan-500/10">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
              </div>
              <h3
                className={`text-lg font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                
                Education
              </h3>
            </div>
            <div className={isDark ? 'text-zinc-400' : 'text-zinc-600'}>
              <p className="font-medium">Business Information Systems (BIS)</p>
              <p className="text-cyan-400 text-sm mt-1">Level 3</p>
            </div>
          </motion.div>

          {/* Tools Section */}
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
              delay: 0.45,
              duration: 0.5
            }}
            className={`rounded-2xl border p-6 transition-colors ${isDark ? 'bg-[#0d1520]/50 border-cyan-500/20' : 'bg-white border-zinc-200'}`}>
            
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 rounded-lg bg-cyan-500/10">
                <Wrench className="w-5 h-5 text-cyan-400" />
              </div>
              <h3
                className={`text-lg font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                
                Tools
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Excel', 'SQL', 'Python', 'Power BI'].map((tool) =>
              <span
                key={tool}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${isDark ? 'bg-[#0d1520] border-cyan-500/20 text-zinc-300' : 'bg-zinc-100 border-zinc-200 text-zinc-700'}`}>
                
                  {tool}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>);

}