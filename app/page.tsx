"use client";

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import Sidebar from '@/components/sidebar';
import Navbar from '@/components/navbar';
import Footer from '@/components/Footer';
import VenueCard from '@/components/venuecard';
import { Filter, Grid, List, SlidersHorizontal } from 'lucide-react';

interface Venue {
  id: number;
  name: string;
  price: number;
  rating: number;
  image_url: string;
  province_id: string;
  city_id: string;
  created_at?: string;
}

interface Province {
  id: string;
  name: string;
}

export default function Home() {
  const [venues, setVenues] = useState<Venue[]>([]);
  const [filteredVenues, setFilteredVenues] = useState<Venue[]>([]);
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState({ province: '', city: '' });

  // Fetch Provinces (for location display)
  useEffect(() => {
    fetch('https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json')
      .then(res => res.json())
      .then(data => setProvinces(data))
      .catch(err => console.error('Error fetching provinces:', err));
  }, []);

  // Fetch Data Venues
  const fetchVenues = async () => {
    const { data, error } = await supabase
      .from('venues')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching venues:', error);
    } else if (data) {
      setVenues(data);
      setFilteredVenues(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchVenues();

    // Realtime Subscription
    const channel = supabase
      .channel('realtime venues')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'venues' }, (payload) => {
        console.log('Change received!', payload);
        fetchVenues();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Get Province Name by ID
  const getProvinceName = (provinceId: string): string => {
    const province = provinces.find(p => p.id === provinceId);
    return province?.name || 'Indonesia';
  };

  // Filter Logic
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    applyFilters(query, activeFilters.province, activeFilters.city);
  };

  const handleFilter = (provId: string, cityId: string) => {
    setActiveFilters({ province: provId, city: cityId });
    applyFilters(searchQuery, provId, cityId);
  };

  const applyFilters = (query: string, provId: string, cityId: string) => {
    let filtered = venues;

    // Search filter
    if (query.trim()) {
      filtered = filtered.filter(v => 
        v.name.toLowerCase().includes(query.toLowerCase())
      );
    }

    // Province filter
    if (provId) {
      filtered = filtered.filter(v => v.province_id === provId);
    }

    // City filter (if needed in future)
    if (cityId) {
      filtered = filtered.filter(v => v.city_id === cityId);
    }

    setFilteredVenues(filtered);
  };

  const handleDetail = (id: number) => {
    console.log('Navigate to detail:', id);
    // Add navigation logic here
  };

  const clearFilters = () => {
    setSearchQuery('');
    setActiveFilters({ province: '', city: '' });
    setFilteredVenues(venues);
  };

  return (
    <div className="min-h-screen bg-[#e8ecf4]">
      {/* Sidebar */}
      <Sidebar 
        onSearch={handleSearch} 
        onFilter={handleFilter}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      {/* Main Content */}
      <div className="md:ml-72 min-h-screen flex flex-col">
        {/* Navbar */}
        <Navbar 
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          isSidebarOpen={isSidebarOpen}
        />

        {/* Hero Section */}
        <section className="px-6 py-8 md:px-10">
          <div className="neu-card p-8 relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-pink-500/10 to-orange-500/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h1 className="text-3xl md:text-4xl font-black mb-3">
                Rekomendasi <span className="gradient-text">Buka Bersama</span>
                <br />
                <span className="text-gray-600">Terbaik 2026</span>
              </h1>
              <p className="text-gray-500 max-w-xl mb-6">
                Temukan lokasi bukber impianmu dengan harga terjangkau, 
                rating tertinggi, dan suasana yang cozy untuk beribadah bersama.
              </p>
              
              {/* Stats */}
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20">
                  <span className="text-2xl font-bold text-blue-600">{filteredVenues.length}</span>
                  <span className="text-sm text-gray-600">Tersedia</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/20">
                  <span className="text-2xl font-bold text-purple-600">
                    {venues.length > 0 ? Math.round(venues.reduce((acc, v) => acc + v.rating, 0) / venues.length * 10) / 10 : 0}
                  </span>
                  <span className="text-sm text-gray-600">Rata Rating</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-pink-500/10 border border-pink-500/20">
                  <span className="text-2xl font-bold text-pink-600">34</span>
                  <span className="text-sm text-gray-600">Kota</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Bar */}
        <section className="px-6 md:px-10 pb-4">
          <div className="neu-out p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Filter size={20} className="text-blue-500" />
              <span className="font-semibold text-gray-700">
                {filteredVenues.length} Tempat Ditemukan
              </span>
              {(searchQuery || activeFilters.province) && (
                <button 
                  onClick={clearFilters}
                  className="text-sm text-red-500 hover:text-red-600 underline"
                >
                  Hapus Filter
                </button>
              )}
            </div>
            
            <div className="flex items-center gap-3">
              {/* Active Filters Display */}
              {activeFilters.province && (
                <span className="px-3 py-1 rounded-lg bg-blue-100 text-blue-600 text-sm font-medium">
                  {getProvinceName(activeFilters.province)}
                  <button 
                    onClick={() => handleFilter('', '')}
                    className="ml-2 hover:text-red-500"
                  >
                    ×
                  </button>
                </span>
              )}
              
              {/* View Toggle */}
              <div className="flex items-center gap-1 p-1 rounded-xl bg-gray-200/50">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-md text-blue-500' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <Grid size={18} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-md text-blue-500' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <List size={18} />
                </button>
              </div>
              
              {/* Sort Dropdown */}
              <select className="px-4 py-2 rounded-xl neu-in text-sm text-gray-600 cursor-pointer outline-none">
                <option value="newest">Terbaru</option>
                <option value="rating">Rating Tertinggi</option>
                <option value="price-low">Harga: Rendah ke Tinggi</option>
                <option value="price-high">Harga: Tinggi ke Rendah</option>
              </select>
            </div>
          </div>
        </section>

        {/* Venues Grid/List */}
        <section className="flex-1 px-6 md:px-10 pb-10">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-gray-500">Memuat data...</p>
              </div>
            </div>
          ) : filteredVenues.length === 0 ? (
            <div className="neu-out p-12 text-center">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                <SlidersHorizontal size={40} className="text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-700 mb-2">Tidak Ada Tempat Ditemukan</h3>
              <p className="text-gray-500 mb-4">Coba ubah filter atau kata pencarian Anda</p>
              <button 
                onClick={clearFilters}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className={`
              grid gap-6
              ${viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1'
              }
            `}>
              {filteredVenues.map((venue, index) => (
                <div
                  key={venue.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <VenueCard
                    id={venue.id}
                    name={venue.name}
                    price={venue.price}
                    rating={venue.rating}
                    imageUrl={venue.image_url || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800'}
                    location={getProvinceName(venue.province_id)}
                    onDetail={handleDetail}
                  />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}