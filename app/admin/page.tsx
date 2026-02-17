"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Trash2, Edit, Plus } from 'lucide-react';

export default function AdminPage() {
  const [venues, setVenues] = useState<any[]>([]);
  const [form, setForm] = useState({ name: '', price: '', rating: '', image_url: '', province_id: '', city_id: '' });
  const [isEditing, setIsEditing] = useState<number | null>(null);

  const fetchVenues = async () => {
    const { data } = await supabase.from('venues').select('*');
    if (data) setVenues(data);
  };

  useEffect(() => { fetchVenues(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price), rating: Number(form.rating) };

    if (isEditing) {
      await supabase.from('venues').update(payload).eq('id', isEditing);
    } else {
      await supabase.from('venues').insert([payload]);
    }
    
    setForm({ name: '', price: '', rating: '', image_url: '', province_id: '', city_id: '' });
    setIsEditing(null);
    fetchVenues();
  };

  const handleDelete = async (id: number) => {
    if(confirm('Yakin hapus?')) {
      await supabase.from('venues').delete().eq('id', id);
      fetchVenues();
    }
  };

  const handleEdit = (venue: any) => {
    setForm(venue);
    setIsEditing(venue.id);
  };

  return (
    <div className="min-h-screen bg-[#e0e5ec] p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-700">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="neu-flat p-6 h-fit">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Plus size={20} /> {isEditing ? 'Edit Venue' : 'Tambah Venue Baru'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input 
                className="w-full p-3 rounded-xl neu-pressed outline-none" 
                placeholder="Nama Tempat" 
                value={form.name} 
                onChange={e => setForm({...form, name: e.target.value})} 
                required 
              />
              <div className="flex gap-2">
                <input 
                  type="number"
                  className="w-1/2 p-3 rounded-xl neu-pressed outline-none" 
                  placeholder="Harga (Rp)" 
                  value={form.price} 
                  onChange={e => setForm({...form, price: e.target.value})} 
                  required 
                />
                <input 
                  type="number"
                  step="0.1"
                  max="5"
                  className="w-1/2 p-3 rounded-xl neu-pressed outline-none" 
                  placeholder="Rating (0-5)" 
                  value={form.rating} 
                  onChange={e => setForm({...form, rating: e.target.value})} 
                  required 
                />
              </div>
              <input 
                className="w-full p-3 rounded-xl neu-pressed outline-none" 
                placeholder="URL Gambar" 
                value={form.image_url} 
                onChange={e => setForm({...form, image_url: e.target.value})} 
                required 
              />
              <div className="flex gap-2">
                 <input 
                  className="w-1/2 p-3 rounded-xl neu-pressed outline-none" 
                  placeholder="ID Prov (contoh: 11)" 
                  value={form.province_id} 
                  onChange={e => setForm({...form, province_id: e.target.value})} 
                  required 
                />
                 <input 
                  className="w-1/2 p-3 rounded-xl neu-pressed outline-none" 
                  placeholder="ID Kota (contoh: 1101)" 
                  value={form.city_id} 
                  onChange={e => setForm({...form, city_id: e.target.value})} 
                  required 
                />
              </div>
              <button type="submit" className="w-full py-3 rounded-xl bg-blue-500 text-white font-bold shadow-lg hover:bg-blue-600 transition">
                {isEditing ? 'Update Data' : 'Simpan Data'}
              </button>
              {isEditing && (
                <button type="button" onClick={() => {setIsEditing(null); setForm({ name: '', price: '', rating: '', image_url: '', province_id: '', city_id: '' })}} className="w-full py-2 text-red-500 text-sm">
                  Batal Edit
                </button>
              )}
            </form>
          </div>

          {/* List Section */}
          <div className="lg:col-span-2 neu-flat p-6 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-300 text-gray-500">
                  <th className="p-3">Nama</th>
                  <th className="p-3">Harga</th>
                  <th className="p-3">Rating</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {venues.map(venue => (
                  <tr key={venue.id} className="border-b border-gray-200 hover:bg-white/20">
                    <td className="p-3 font-medium">{venue.name}</td>
                    <td className="p-3">Rp{venue.price.toLocaleString()}</td>
                    <td className="p-3">{venue.rating} ★</td>
                    <td className="p-3 text-right space-x-2">
                      <button onClick={() => handleEdit(venue)} className="p-2 rounded-lg text-blue-500 hover:bg-blue-100"><Edit size={18} /></button>
                      <button onClick={() => handleDelete(venue.id)} className="p-2 rounded-lg text-red-500 hover:bg-red-100"><Trash2 size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}