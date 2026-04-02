import React, { useState, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { SectionNav } from './components/SectionNav';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Projects } from './pages/Projects';
import { Contact } from './pages/Contact';
import { Services } from './pages/Services';
export const ThemeContext = createContext<{
  isDark: boolean;
  toggleTheme: () => void;
}>({
  isDark: true,
  toggleTheme: () => {}
});
export function useTheme() {
  return useContext(ThemeContext);
}
export function App() {
  const [isDark, setIsDark] = useState(true);
  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };
  return (
    <ThemeContext.Provider
      value={{
        isDark,
        toggleTheme
      }}>
      
      <Router>
        <div
          className={`min-h-screen font-sans transition-colors duration-300 flex flex-col ${isDark ? 'bg-[#0a0f1a] text-zinc-300 selection:bg-cyan-500/30 selection:text-cyan-200' : 'bg-[#f5f5f5] text-zinc-700 selection:bg-cyan-500/30 selection:text-cyan-800'}`}>
          
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <SectionNav />
        </div>
      </Router>
    </ThemeContext.Provider>);

}