import React from 'react';
import { motion } from 'framer-motion';
import { Database, Search, BarChart3, Server, PieChart } from 'lucide-react';
import { useTheme } from '../App';
const services = [
{
  icon: Database,
  title: 'Data Cleaning',
  description:
  'Ensuring data quality by handling missing values, duplicates, and inconsistencies.'
},
{
  icon: Search,
  title: 'Data Analysis',
  description:
  'Extracting meaningful patterns and insights from complex datasets.'
},
{
  icon: BarChart3,
  title: 'Dashboard Creation',
  description: 'Building interactive dashboards using Power BI and Excel.'
},
{
  icon: Server,
  title: 'SQL Database Queries',
  description: 'Writing efficient queries to extract and manipulate data.'
},
{
  icon: PieChart,
  title: 'Data Visualization',
  description: 'Creating compelling visual representations of data findings.'
}];

export function Services() {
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
          
          Services
        </h1>
        <div className="w-16 h-1 bg-cyan-500 mx-auto rounded-full mb-6" />
        <p
          className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
          
          Comprehensive data solutions to help you understand your business
          better and make informed decisions.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, idx) =>
        <motion.div
          key={idx}
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: idx * 0.1,
            duration: 0.4
          }}
          whileHover={{
            y: -4
          }}
          className={`rounded-2xl border p-6 transition-all duration-300 ${isDark ? 'bg-[#0d1520] border-cyan-500/20 hover:border-cyan-500/40 hover:shadow-[0_0_20px_-5px_rgba(6,182,212,0.1)]' : 'bg-white border-zinc-200 hover:border-cyan-400/50 hover:shadow-lg'}`}>
          
            <div className="p-3 rounded-xl bg-cyan-500/10 w-fit mb-5">
              <service.icon className="w-5 h-5 text-cyan-400" />
            </div>
            <h3
            className={`text-lg font-bold mb-3 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
            
              {service.title}
            </h3>
            <p
            className={`text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            
              {service.description}
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>);

}