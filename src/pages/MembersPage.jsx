import React, { useState, useMemo } from 'react';
import { Search, Phone } from 'lucide-react';
import { ROLE_META } from '../constants/roles.js';

export default function MembersPage({
  members,
  currentRole,
  canViewSensitiveDetails,
  onRoleChange
}) {
  const [memberFilter, setMemberFilter] = useState('ALL');
  const [memberSearch, setMemberSearch] = useState('');

  const filteredMembers = useMemo(() => {
    return members.filter((m) => {
      if (memberFilter === 'COMMITTEE' && m.role !== 'ADMIN' && m.role !== 'COMMITTEE') return false;
      if (memberFilter === 'MEMBER' && m.role !== 'MEMBER') return false;
      if (memberFilter === 'NORMAL' && m.role !== 'NORMAL') return false;
      if (!memberSearch.trim()) return true;
      const q = memberSearch.toLowerCase();
      return (
        (m.name || '').toLowerCase().includes(q) ||
        (m.village || '').toLowerCase().includes(q)
      );
    });
  }, [members, memberFilter, memberSearch]);

  return (
    <div className="px-4 pt-4">
      <div className="mb-3">
        <h2 className="text-lg font-extrabold">સમાજ પરિવાર અને કમિટી</h2>
        <p className="text-xs text-[#252D3A]/70">મહેર સમાજ ભવન - પાતાના હોદ્દેદારો અને સભ્યો</p>
      </div>

      <div className="bg-white/95 p-2.5 rounded-2xl border border-[#E5D8C3] shadow-sm mb-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#252D3A]/50 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={memberSearch}
            onChange={(e) => setMemberSearch(e.target.value)}
            placeholder="સભ્યનું નામ અથવા ગામ શોધો..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FDFBF7] border border-[#F3ECE0] text-xs"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto mt-2.5">
          {[
            { key: 'ALL', label: 'બધા સભ્યો' },
            { key: 'COMMITTEE', label: 'કારોબારી કમિટી' },
            { key: 'MEMBER', label: 'સમાજ સભ્યો' },
            { key: 'NORMAL', label: 'સામાન્ય સભ્યો' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setMemberFilter(tab.key)}
              className={
                'px-3 py-1 rounded-full text-[11px] font-bold shrink-0 ' +
                (memberFilter === tab.key
                  ? 'bg-[#1C222B] text-[#F3D299]'
                  : 'bg-[#F3ECE0] text-[#252D3A]')
              }
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filteredMembers.length === 0 ? (
        <div className="bg-white/95 rounded-2xl p-6 text-center text-xs text-[#252D3A]/60 border border-[#E5D8C3]">
          કોઈ સભ્ય મળ્યા નથી.
        </div>
      ) : (
        <div className="space-y-2.5 pb-4">
          {filteredMembers.map((m) => {
            const isLeader = m.role === 'ADMIN' || m.role === 'COMMITTEE';
            const isSamajMember = m.role === 'MEMBER';
            const showAdminControls = currentRole === 'ADMIN' && m.role !== 'ADMIN';
            const showCommitteeControls =
              currentRole === 'COMMITTEE' && (m.role === 'NORMAL' || m.role === 'MEMBER');

            return (
              <div
                key={m.id}
                className={
                  'bg-white/95 rounded-2xl p-3.5 border ' +
                  (isLeader ? 'border-[#D49A3A]/50' : 'border-[#E5D8C3]') +
                  ' shadow-sm space-y-2.5'
                }
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={
                        'w-10 h-10 rounded-xl ' +
                        (isLeader
                          ? 'bg-[#1C222B] text-[#F3D299] border border-[#D49A3A]/40'
                          : isSamajMember
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-[#F3ECE0] text-[#1C222B]') +
                        ' font-extrabold text-sm flex items-center justify-center shrink-0'
                      }
                    >
                      {(m.name || 'સ').charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h4 className="text-xs font-extrabold truncate">{m.name}</h4>
                        <span
                          className={
                            'px-2 py-0.5 rounded-full text-[10px] font-bold ' +
                            (isLeader
                              ? 'bg-[#D49A3A]/15 text-[#8F6118]'
                              : isSamajMember
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-stone-200 text-stone-700')
                          }
                        >
                          {ROLE_META[m.role]?.label || m.designation}
                        </span>
                      </div>
                      {m.englishName && (
                        <p className="text-[10px] font-semibold text-[#8F6118]">{m.englishName}</p>
                      )}
                      <p className="text-[11px] text-[#252D3A]/70 mt-0.5">
                        ગામ: <strong>{m.village}</strong>
                      </p>
                      {canViewSensitiveDetails ? (
                        m.phone && (
                          <p className="text-[11px] font-semibold text-emerald-800 mt-0.5">
                            મોબાઈલ: {m.phone}
                          </p>
                        )
                      ) : (
                        <p className="text-[10px] font-semibold text-stone-500 mt-0.5">
                          મોબાઈલ નંબર: માત્ર સમાજ સભ્યો માટે
                        </p>
                      )}
                    </div>
                  </div>

                  {canViewSensitiveDetails && m.phone && (
                    <a
                      href={'tel:' + m.phone}
                      title="ફોન કરો"
                      className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                  )}
                </div>

                {showAdminControls && (
                  <div className="pt-2 border-t border-[#F3ECE0] flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-[10px] font-bold text-[#8F6118]">હોદ્દો આપો / દૂર કરો:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {m.role !== 'COMMITTEE' && (
                        <button
                          onClick={() => onRoleChange(m, 'COMMITTEE')}
                          className="px-2.5 py-1 rounded-lg bg-sky-600 text-white text-[10px] font-bold"
                        >
                          કમિટી સભ્ય બનાવો
                        </button>
                      )}
                      {m.role !== 'MEMBER' && (
                        <button
                          onClick={() => onRoleChange(m, 'MEMBER')}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-bold"
                        >
                          સમાજ સભ્ય બનાવો
                        </button>
                      )}
                      {m.role !== 'NORMAL' && (
                        <button
                          onClick={() => onRoleChange(m, 'NORMAL')}
                          className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[10px] font-bold"
                        >
                          હોદ્દો દૂર કરો (સામાન્ય)
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {showCommitteeControls && (
                  <div className="pt-2 border-t border-[#F3ECE0] flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold text-sky-800">કમિટી અધિકાર:</span>
                    {m.role === 'NORMAL' ? (
                      <button
                        onClick={() => onRoleChange(m, 'MEMBER')}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-bold"
                      >
                        સમાજ સભ્ય બનાવો
                      </button>
                    ) : (
                      <button
                        onClick={() => onRoleChange(m, 'NORMAL')}
                        className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[10px] font-bold"
                      >
                        સમાજ સભ્ય દૂર કરો
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}