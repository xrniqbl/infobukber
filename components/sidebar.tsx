"use client";
import React, { useState, useEffect } from 'react';
import { Search, MapPin, Home, Star, Heart, Settings, LogOut, ChevronDown } from 'lucide-react';
import Link from 'next/link';

interface SidebarProps {
  onSearch: (query: string) => void;
  onFilter: (provId: string, cityId: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

interface Province {
  id: string;
  name: string;
}

interface City {
  id: string;
  name: string;
}

export default function Sidebar({ onSearch, onFilter, isOpen, setIsOpen }: SidebarProps) {
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [selectedProv, setSelectedProv] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedProv, setExpandedProv] = useState<string | null>(null);

  useEffect(() => {
    fetch('https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json')
      .then(res => res.json())
      .then(data => setProvinces(data))
      .catch(err => console.error('Error fetching provinces:', err));
  }, []);

  useEffect(() => {
    if (selectedProv) {
      fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${selectedProv}.json`)
        .then(res => res.json())
        .then(data => setCities(data))
        .catch(err => console.error('Error fetching cities:', err));
      setSelectedCity('');
    }
  }, [selectedProv]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    onSearch(e.target.value);
  };

  const handleProvinceChange = (provId: string) => {
    setSelectedProv(provId);
    setExpandedProv(expandedProv === provId ? null : provId);
    onFilter(provId, '');
  };

  const handleCityChange = (cityId: string) => {
    setSelectedCity(cityId);
    onFilter(selectedProv, cityId);
  };

  const menuItems = [
    { icon: Home, label: 'Beranda', active: true },
    { icon: Star, label: 'Favorit', active: false },
    { icon: Heart, label: 'Wishlist', active: false },
    { icon: Settings, label: 'Pengaturan', active: false },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-50 w-72 bg-[#e8ecf4] flex flex-col
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        neu-card border-r-0 md:border-r border-white/40
      `}>
        {/* Logo Section */}
        <div className="p-6 border-b border-gray-200/50">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">IB</span>
            </div>
            <div>
              <h1 className="text-xl font-black gradient-text">InfoBukber</h1>
              <p className="text-xs text-gray-500">2026 Edition</p>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <div className="p-4">
          <div className="space-y-2">
            {menuItems.map((item, index) => (
              <button
                key={index}
                className={`
                  w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300
                  ${item.active 
                    ? 'bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-600 shadow-inner' 
                    : 'hover:bg-white/50 text-gray-600'}
                `}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
                {item.active && (
                  <div className="ml-auto w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Search Section */}
        <div className="px-4 pb-4">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 block">
            Pencarian
          </label>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Cari nama tempat..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full pl-12 pr-4 py-3 neu-input text-gray-700 placeholder-gray-400"
            />
          </div>
        </div>

        {/* Filter Section */}
        <div className="px-4 pb-4 flex-1 overflow-y-auto">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 block">
            Filter Lokasi
          </label>
          
          {/* Province Dropdown */}
          <div className="space-y-3">
            <div className="relative">
              <select
                className="w-full px-4 py-3 neu-input appearance-none cursor-pointer text-gray-700"
                onChange={(e) => handleProvinceChange(e.target.value)}
                value={selectedProv}
              >
                <option value="">🏝️ Semua Provinsi</option>
                {provinces.map((prov) => (
                  <option key={prov.id} value={prov.id}>{prov.name}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
            </div>

            {/* City Dropdown (shown when province selected) */}
            {selectedProv && (
              <div className="relative animate-slide-up">
                <select
                  className="w-full px-4 py-3 neu-input appearance-none cursor-pointer text-gray-700"
                  onChange={(e) => handleCityChange(e.target.value)}
                  value={selectedCity}
                >
                  <option value="">🏙️ Semua Kota</option>
                  {cities.map((city) => (
                    <option key={city.id} value={city.id}>{city.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                <MapPin size={16} className="text-white" />
              </div>
              <span className="font-semibold text-gray-700">Indonesia</span>
            </div>
            <p className="text-sm text-gray-500">
              Temukan rekomendasi tempat bukber terbaik di seluruh Indonesia!
            </p>
          </div>
        </div>

        {/* Logout Section */}
        <div className="p-4 border-t border-gray-200/50">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-500/10 transition-colors">
            <LogOut size={20} />
            <span className="font-medium">Keluar</span>
          </button>
        </div>
      </aside>
    </>
  );
}