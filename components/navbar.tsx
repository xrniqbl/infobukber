"use client";
import React from 'react';
import Link from 'next/link';
import { Menu, X, Search, User, Bell } from 'lucide-react';

interface NavbarProps {
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
}

export default function Navbar({ toggleSidebar, isSidebarOpen }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-3 md:left-64">
      <div className="glass-dark px-6 py-4 flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleSidebar}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
          >
            {isSidebarOpen ? <X size={24} className="text-white" /> : <Menu size={24} className="text-white" />}
          </button>
          
          <div className="hidden md:flex items-center gap-2">
            <span className="text-white/60 text-sm">Hi,</span>
            <span className="text-white font-semibold">Gen Z Bukber Hunters!</span>
          </div>
        </div>

        {/* Center - Search Bar (Desktop) */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" size={20} />
            <input 
              type="text" 
              placeholder="Cari tempat bukber impianmu..." 
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors relative">
            <Bell size={20} className="text-white" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-pink-500 rounded-full text-xs text-white flex items-center justify-center">3</span>
          </button>
          
          <button className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
            <User size={20} className="text-white" />
          </button>
          
          <Link 
            href="/admin"
            className="hidden md:inline-flex px-5 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            Admin Panel
          </Link>
        </div>
      </div>
    </nav>
  );
}