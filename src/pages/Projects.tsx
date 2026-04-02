import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useTheme } from '../App';
const projects = [
{
  id: 1,
  title: 'Sales Performance Dashboard',
  description:
  'An interactive Power BI dashboard tracking revenue, conversion rates, and regional sales trends with drill-down capabilities.',
  image:
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  link: 'https://github.com'
},
{
  id: 2,
  title: 'Customer Segmentation Analysis',
  description:
  'K-means clustering analysis in Python to segment customers by purchasing behavior, enabling targeted marketing strategies.',
  image:
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  link: 'https://github.com'
},
{
  id: 3,
  title: 'HR Attrition Report',
  description:
  'A Tableau visualization exploring employee attrition patterns, identifying key factors driving turnover across departments.',
  image:
  'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  link: 'https://github.com'
},
{
  id: 4,
  title: 'COVID-19 Data Exploration',
  description:
  'SQL-based exploratory analysis of global COVID-19 data, with Python visualizations tracking infection rates and vaccination progress.',
  image:
  'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  link: 'https://github.com'
}];

export function Projects() {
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
      
      <div className="mb-12">
        <h1
          className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
          
          Projects
        </h1>
        <p
          className={`text-lg max-w-2xl ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
          
          A selection of my data analysis work. I transform complex datasets
          into clear insights using Python, SQL, Power BI, and Tableau.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) =>
        <motion.div
          key={project.id}
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: index * 0.1,
            duration: 0.5
          }}
          className={`group relative flex flex-col rounded-2xl overflow-hidden border transition-all duration-300 hover:border-cyan-500/50 hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.15)] ${isDark ? 'bg-[#0d1520]/50 border-cyan-500/20' : 'bg-white border-zinc-200'}`}>
          
            <div className="relative h-64 overflow-hidden">
              <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            
              <div
              className={`absolute inset-0 bg-gradient-to-t via-transparent to-transparent opacity-80 ${isDark ? 'from-[#0d1520]' : 'from-white'}`} />
            
            </div>

            <div className="p-6 flex flex-col flex-grow">
              <h3
              className={`text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors ${isDark ? 'text-white' : 'text-zinc-900'}`}>
              
                {project.title}
              </h3>
              <p
              className={`mb-6 flex-grow ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              
                {project.description}
              </p>

              <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors">
              
                View Source
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>);

}