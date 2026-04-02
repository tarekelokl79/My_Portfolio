import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../App';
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

export function SectionNav() {
  const { isDark } = useTheme();
  return (
    <div
      className={`w-full py-4 flex items-center justify-center gap-8 ${isDark ? 'bg-[#0d1520]/60' : 'bg-zinc-200/60'}`}>
      
      {navItems.map((item) =>
      <NavLink
        key={item.path}
        to={item.path}
        end={item.path === '/'}
        className={({ isActive }) =>
        `text-sm font-medium transition-colors ${isActive ? 'text-cyan-400' : isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-900'}`
        }>
        
          {item.label}
        </NavLink>
      )}
    </div>);

}