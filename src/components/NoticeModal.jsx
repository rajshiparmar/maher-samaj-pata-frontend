import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function NoticeModal({ isOpen, onClose, onSubmit }) {
  const [form, setForm] = useState({
    title: '',
    category: 'અગત્યની સૂચના',
    body: ''
  });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSubmit(form);
    if (ok) {
      setForm({ title: '', category: 'અગત્યની સૂચના', body: '' });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center p-3">
      <div className="bg-white w-full max-w-md rounded-2xl p-4 border border-[#E5D8C3] shadow-2xl">
        <div className="flex items-center justify-between pb-2.5 border-b border-[#F3ECE0]">
          <h3 className="text-sm font-extrabold">નવી સમાજ સૂચના પ્રકાશિત કરો</h3>
          <button onClick={onClose}>
            <X className="w-4 h-4" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3 mt-3">
          <input
            type="text"
            required
            placeholder="સૂચનાનું શીર્ષક *"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-semibold"
          >
            <option value="અગત્યની સૂચના">અગત્યની સૂચના</option>
            <option value="સામાજિક કાર્યક્રમ">સામાજિક કાર્યક્રમ</option>
            <option value="બાંધકામ અપડેટ">બાંધકામ અપડેટ</option>
          </select>
          <textarea
            required
            rows={3}
            placeholder="સંપૂર્ણ વિગત *"
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs"
          />
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#1C222B] text-[#F3D299] font-extrabold text-xs"
          >
            સૂચના મૂકો
          </button>
        </form>
      </div>
    </div>
  );
}