"use client";
import React, { useState } from 'react';
import { Star, MapPin, Heart, Share2, Eye } from 'lucide-react';

interface VenueCardProps {
  id: number;
  name: string;
  price: number;
  rating: number;
  imageUrl: string;
  location: string;
  onDetail: (id: number) => void;
}

export default function VenueCard({ id, name, price, rating, imageUrl, location, onDetail }: VenueCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<Star key={i} size={14} className="fill-yellow-400/50 text-yellow-400" />);
      } else {
        stars.push(<Star key={i} size={14} className="text-gray-300" />);
      }
    }
    return stars;
  };

  return (
    <div 
      className="group relative neu-card p-4 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20"
      style={{ animationDelay: `${id * 0.1}s` }}
    >
      {/* Image Container */}
      <div className="relative h-48 -mx-4 -mt-4 mb-4 overflow-hidden rounded-t-2xl">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-t-2xl" />
        )}
        <img
          src={imageUrl || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800'}
          alt={name}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-bold text-gray-700 shadow-lg flex items-center gap-1">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            {rating}
          </span>
          {rating >= 4.5 && (
            <span className="px-3 py-1 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 text-xs font-bold text-white shadow-lg animate-pulse">
              Best Pick
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className={`p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${isLiked ? 'bg-pink-500 text-white' : 'bg-white/90 text-gray-600 hover:bg-pink-500 hover:text-white'}`}
          >
            <Heart size={16} className={isLiked ? 'fill-current' : ''} />
          </button>
          <button className="p-2 rounded-full bg-white/90 text-gray-600 hover:bg-blue-500 hover:text-white transition-all duration-300">
            <Share2 size={16} />
          </button>
        </div>

        {/* Location Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-gray-600">
          <MapPin size={12} />
          {location}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-bold text-gray-800 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {name}
          </h3>
          <div className="flex items-center gap-1 mt-1">
            {renderStars(rating)}
            <span className="text-xs text-gray-400 ml-1">({rating})</span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex items-end justify-between pt-2 border-t border-gray-200/50">
          <div>
            <p className="text-xs text-gray-400">Mulai dari</p>
            <p className="text-xl font-black gradient-text">
              Rp{price.toLocaleString('id-ID')}
            </p>
          </div>
          
          <button
            onClick={() => onDetail(id)}
            className="group/btn flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold text-sm shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105"
          >
            <span>Lihat</span>
            <Eye size={16} />
          </button>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
    </div>
  );
}