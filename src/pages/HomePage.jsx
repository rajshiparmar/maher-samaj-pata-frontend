// import React from "react";
// import {
//   Building2,
//   Snowflake,
//   BedDouble,
//   Utensils,
//   Car,
//   Megaphone,
//   Plus,
//   Trash2,
//   MapPin,
//   Eye, Target, Flag, CheckCircle2, ChevronRight
// } from "lucide-react";

// import heroBg from "../image/maher-samaj-bg.jpeg";

// export default function HomePage({
//   notices,
//   currentRole,
//   onOpenNoticeModal,
//   onDeleteNotice,
// }) {
//   const facilities = [
//     {
//       icon: Snowflake,
//       title: "વિશાળ એ.સી. હોલ",
//       desc: "૧૫૦૦+ મહેમાનોની બેઠક વ્યવસ્થા",
//     },
//     {
//       icon: BedDouble,
//       title: "અતિથિ રૂમ",
//       desc: "આધુનિક સુવિધાયુક્ત ઉતારા રૂમ",
//     },
//     {
//       icon: Utensils,
//       title: "ભોજનશાળા & રસોડું",
//       desc: "સ્વચ્છ અને વિશાળ રસોઈ ઘર",
//     },
//     {
//       icon: Car,
//       title: "વિશાળ પાર્કિંગ",
//       desc: "સુરક્ષિત વાહન પાર્કિંગ વ્યવસ્થા",
//     },
//   ];

//   return (
//     <div>
//       <div className="relative w-full border-b-4 border-[#D49A3A] overflow-hidden bg-[#13171E]">
//         <img
//           src={heroBg}
//           alt="મહેર સમાજ ભવન - પાતા"
//           className="w-full h-auto max-h-80 object-contain mx-auto block"
//         />
//       </div>

//       <div className="px-4 mt-5">
//         <div className="flex items-center justify-between mb-2.5">
//           <h3 className="text-sm font-extrabold flex items-center gap-1.5">
//             <Building2 className="w-4 h-4 text-[#B67F24]" />
//             ભવનની આધુનિક સુવિધાઓ
//           </h3>
//         </div>
//         <div className="grid grid-cols-2 gap-2.5">
//           {facilities.map((item, idx) => {
//             const Icon = item.icon;
//             return (
//               <div
//                 key={idx}
//                 className="bg-white/95 p-3 rounded-xl border border-[#E5D8C3] flex items-start gap-2.5 shadow-sm"
//               >
//                 <div className="w-8 h-8 rounded-lg bg-[#F3ECE0] text-[#8F6118] flex items-center justify-center shrink-0">
//                   <Icon className="w-4 h-4" />
//                 </div>
//                 <div>
//                   <h4 className="text-xs font-bold">{item.title}</h4>
//                   <p className="text-[11px] text-[#252D3A]/70 mt-0.5">
//                     {item.desc}
//                   </p>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       <div className="px-4 mt-6">
//         <div className="flex items-center justify-between mb-3">
//           <h3 className="text-sm font-extrabold flex items-center gap-1.5">
//             <Megaphone className="w-4 h-4 text-[#B67F24]" />
//             સમાજની અગત્યની સૂચનાઓ
//           </h3>
//           {(currentRole === "ADMIN" || currentRole === "COMMITTEE") && (
//             <button
//               onClick={onOpenNoticeModal}
//               className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1C222B] text-[#F3D299] text-xs font-bold"
//             >
//               <Plus className="w-3.5 h-3.5" />
//               નવી સૂચના
//             </button>
//           )}
//         </div>

//         {notices.length === 0 ? (
//           <div className="bg-white/95 rounded-2xl p-6 text-center text-xs text-[#252D3A]/60 border border-[#E5D8C3]">
//             હાલમાં કોઈ સૂચના ઉપલબ્ધ નથી.
//           </div>
//         ) : (
//           <div className="space-y-3">
//             {notices.map((n) => (
//               <article
//                 key={n.id}
//                 className="bg-white/95 rounded-2xl p-3.5 border border-[#E5D8C3] shadow-sm"
//               >
//                 <div className="flex items-center justify-between gap-2 mb-1.5">
//                   <span className="px-2 py-0.5 rounded-md bg-[#D49A3A]/15 text-[#8F6118] text-[10px] font-extrabold border border-[#D49A3A]/30">
//                     {n.category}
//                   </span>
//                   <div className="flex items-center gap-2">
//                     <span className="text-[10px] text-[#252D3A]/60 font-semibold">
//                       {n.dateStr}
//                     </span>
//                     {currentRole === "ADMIN" && (
//                       <button
//                         onClick={() => onDeleteNotice(n.id)}
//                         className="text-rose-600 p-1 rounded hover:bg-rose-50"
//                       >
//                         <Trash2 className="w-3.5 h-3.5" />
//                       </button>
//                     )}
//                   </div>
//                 </div>
//                 <h4 className="text-sm font-extrabold leading-snug">
//                   {n.title}
//                 </h4>
//                 <p className="text-xs text-[#252D3A]/85 mt-1 leading-relaxed">
//                   {n.body}
//                 </p>
//                 <div className="mt-2.5 pt-2 border-t border-[#F3ECE0] text-[11px] text-[#252D3A]/60">
//                   દ્વારા: <strong className="text-[#1C222B]">{n.author}</strong>
//                 </div>
//               </article>
//             ))}
//           </div>
//         )}
//       </div>

//       <div className="px-4 mt-6 mb-4">
//         <div className="bg-[#F3ECE0]/95 border border-[#E5D8C3] rounded-2xl p-4 space-y-3">
//           <div>
//             <div className="flex items-center gap-2 mb-1.5">
//               <MapPin className="w-4 h-4 text-[#8F6118]" />
//               <h4 className="text-xs font-extrabold">ભવનનું સરનામું</h4>
//             </div>
//             <p className="text-xs text-[#252D3A] leading-relaxed">
//               મહેર સમાજ ભવન, મુ. પાતા, તા. પોરબંદર, જિ. પોરબંદર, ગુજરાત.
//             </p>
//           </div>
//           <div className="w-full h-56 rounded-xl overflow-hidden border border-[#D49A3A]/40 shadow-sm">
//             <iframe
//               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3717.445593902077!2d69.93925426247863!3d21.293402304397713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bfd63004324aaf7%3A0x109d2cea8bb9c502!2sMaher%20Samaj%20Pata%20Ghed!5e0!3m2!1sen!2sin!4v1795688625404!5m2!1sen!2sin"
//               className="w-full h-full border-0"
//               allowFullScreen=""
//               loading="lazy"
//               referrerPolicy="strict-origin-when-cross-origin"
//               title="મહેર સમાજ ભવન - પાતા લોકેશન નકશો"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import {
  Building2,
  Snowflake,
  BedDouble,
  Utensils,
  Car,
  Megaphone,
  Plus,
  Trash2,
  MapPin,
  Eye,
  Target,
  Flag,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

import heroBg from "../image/maher-samaj-bg.jpeg";

const toGujaratiDigits = (num) => {
  const guj = ["૦", "૧", "૨", "૩", "૪", "૫", "૬", "૭", "૮", "૯"];
  return String(num).replace(/\d/g, (d) => guj[d]);
};

export function VisionMissionGoalsSection() {
  const [pillarTab, setPillarTab] = useState("vision");
  const [isPillarPaused, setIsPillarPaused] = useState(false);

  const pillarKeys = ["vision", "mission", "goals"];

  useEffect(() => {
    if (isPillarPaused) return;
    const pillarTimer = setInterval(() => {
      setPillarTab((prev) => {
        const nextIndex = (pillarKeys.indexOf(prev) + 1) % pillarKeys.length;
        return pillarKeys[nextIndex];
      });
    }, 5000);
    return () => clearInterval(pillarTimer);
  }, [isPillarPaused]);

  const samajPillars = {
    vision: {
      key: "vision",
      tabLabel: "વિઝન (Vision)",
      badge: "અમારું વિઝન • દીર્ઘદ્રષ્ટિ",
      title: "સંગઠિત, શિક્ષિત અને આત્મનિર્ભર મહેર સમાજનું નિર્માણ",
      icon: Eye,
      accent: "from-amber-400 to-amber-600",
      description:
        "ઘેડ પંથકના પાતા ગામ અને આસપાસના વિસ્તારના તમામ મહેર પરિવારોને એક સૂત્રે બાંધી, પરંપરાગત સંસ્કારોની જાળવણી સાથે આધુનિક સુવિધાયુક્ત સામાજિક, શૈક્ષણિક અને સાંસ્કૃતિક કેન્દ્ર તરીકે મહેર સમાજ ભવનને પ્રસ્થાપિત કરવું.",
      highlights: [
        "સમાજના દરેક વર્ગ માટે સમાન, ગૌરવપૂર્ણ અને સુલભ સામાજિક મંચ",
        "ભાવી પેઢી માટે સંસ્કાર, શિક્ષણ અને સામાજિક એકતાનો મજબૂત પાયો",
      ],
    },
    mission: {
      key: "mission",
      tabLabel: "મિશન (Mission)",
      badge: "અમારું મિશન • કાર્યપ્રણાલી",
      title: "પારદર્શક ડિજિટલ વ્યવસ્થા અને સુવિધાયુક્ત ભવન સેવા",
      icon: Target,
      accent: "from-sky-400 to-blue-600",
      description:
        "લગ્ન, સગાઈ, સમૂહ ભોજન અને સામાજિક પ્રસંગો માટે પરવડે તેવા દરે વિશાળ એ.સી. હોલ, અતિથિ રૂમ અને રસોડાની શ્રેષ્ઠ સુવિધા પૂરી પાડવી તથા ઓનલાઇન બુકિંગ અને લાઇવ સૂચનાઓ દ્વારા ૧૦૦% પારદર્શક વહીવટ ચલાવવો.",
      highlights: [
        "સરળ ઓનલાઇન હોલ બુકિંગ અને ત્વરિત કમિટી મંજૂરી પ્રક્રિયા",
        "સમાજના દરેક પરિવાર સુધી અગત્યની માહિતી અને સંપર્ક સેતુ પહોંચાડવો",
      ],
    },
    goals: {
      key: "goals",
      tabLabel: "ધ્યેય (Goals)",
      badge: "અમારા મુખ્ય ધ્યેય • લક્ષ્યાંકો",
      title: "સામાજિક ઉત્કર્ષ, યુવા પ્રોત્સાહન અને સમૂહ વિકાસ",
      icon: Flag,
      accent: "from-emerald-400 to-teal-600",
      description:
        "મહેર સમાજ ભવનના માધ્યમથી સામાજિક કુરિવાજો નિવારવા, સમૂહ લગ્ન અને શૈક્ષણિક સન્માન સમારોહ યોજવા, તેમજ યુવાનો અને મહિલાઓના સર્વાંગી વિકાસ માટે નિયમિત માર્ગદર્શન શિબિરોનું આયોજન કરવું.",
      highlights: [
        "તેજસ્વી વિદ્યાર્થી સન્માન, કારકિર્દી માર્ગદર્શન અને શૈક્ષણિક સહાય",
        "સમૂહ લગ્ન, રક્તદાન કેમ્પ અને સામાજિક સમરસતાના કાર્યક્રમોનું આયોજન",
      ],
    },
  };

  const activePillar = samajPillars[pillarTab];
  const PillarIcon = activePillar.icon;
  const currentIdx = pillarKeys.indexOf(pillarTab);

  return (
    <div
      className="px-4 mt-5"
      onMouseEnter={() => setIsPillarPaused(true)}
      onMouseLeave={() => setIsPillarPaused(false)}
      onTouchStart={() => setIsPillarPaused(true)}
    >
      {/* Pill Switcher */}
      <div className="bg-white p-1.5 rounded-2xl border border-slate-200/80 grid grid-cols-3 gap-1 shadow-sm mb-3">
        {Object.values(samajPillars).map((item) => {
          const TabIcon = item.icon;
          const isSelected = pillarTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setPillarTab(item.key);
                setIsPillarPaused(true);
              }}
              className={`py-2 px-2 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1 transition-all ${
                isSelected
                  ? "bg-slate-900 text-amber-300 shadow-sm scale-[1.02]"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <TabIcon
                className={`w-3.5 h-3.5 ${
                  isSelected ? "text-amber-400" : "text-slate-400"
                }`}
              />
              <span>{item.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Active Vision / Mission / Goal Content Card */}
      <div
        key={activePillar.key}
        className="relative overflow-hidden bg-white rounded-3xl p-4 border border-slate-200/80 shadow-[0_6px_24px_-8px_rgba(15,23,42,0.09)] space-y-3 animate-caption"
      >
        {/* Animated Top Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-slate-100">
          <div
            key={`${activePillar.key}-${isPillarPaused}`}
            className={`h-full bg-gradient-to-r ${activePillar.accent} ${
              isPillarPaused ? "w-full" : "animate-pillar-bar"
            }`}
          />
        </div>

        <div className="flex items-start justify-between gap-2 pt-0.5">
          <div className="flex items-start gap-3">
            <div
              className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${activePillar.accent} text-white flex items-center justify-center shrink-0 shadow-md`}
            >
              <PillarIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="inline-block text-[10px] font-extrabold text-amber-700 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full mb-1">
                {activePillar.badge}
              </span>
              <h4 className="text-sm font-black text-slate-900 leading-snug">
                {activePillar.title}
              </h4>
            </div>
          </div>

          <span className="text-[10px] font-black text-slate-400 shrink-0">
            {toGujaratiDigits(currentIdx + 1)}/
            {toGujaratiDigits(pillarKeys.length)}
          </span>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          {activePillar.description}
        </p>

        <div className="pt-2.5 border-t border-slate-100 space-y-1.5">
          {activePillar.highlights.map((point, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2 text-[11px] font-semibold text-slate-700 bg-slate-50/90 px-3 py-2 rounded-xl border border-slate-200/60"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span>{point}</span>
            </div>
          ))}
        </div>

        {/* Bottom Step Dots & Next Button */}
        <div className="pt-1 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {pillarKeys.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setPillarTab(key);
                  setIsPillarPaused(true);
                }}
                aria-label={key}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  pillarTab === key ? "w-6 bg-slate-900" : "w-1.5 bg-slate-300"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              const nextKey = pillarKeys[(currentIdx + 1) % pillarKeys.length];
              setPillarTab(nextKey);
              setIsPillarPaused(true);
            }}
            className="inline-flex items-center gap-1 text-[11px] font-extrabold text-amber-700 hover:text-amber-800"
          >
            <span>આગળ જુઓ</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function HomePage({
  notices = [],
  currentRole = "NORMAL",
  onOpenNoticeModal = () => {},
  onDeleteNotice = () => {},
}) {
  const facilities = [
    {
      icon: Snowflake,
      title: "વિશાળ એ.સી. હોલ",
      desc: "૧૫૦૦+ મહેમાનોની બેઠક વ્યવસ્થા",
    },
    {
      icon: BedDouble,
      title: "અતિથિ રૂમ",
      desc: "આધુનિક સુવિધાયુક્ત ઉતારા રૂમ",
    },
    {
      icon: Utensils,
      title: "ભોજનશાળા & રસોડું",
      desc: "સ્વચ્છ અને વિશાળ રસોઈ ઘર",
    },
    {
      icon: Car,
      title: "વિશાળ પાર્કિંગ",
      desc: "સુરક્ષિત વાહન પાર્કિંગ વ્યવસ્થા",
    },
  ];

  return (
    <div>
      {/* Hero Image Banner */}
      <div className="relative w-full border-b-4 border-[#D49A3A] overflow-hidden bg-[#13171E]">
        <img
          src={heroBg}
          alt="મહેર સમાજ ભવન - પાતા"
          className="w-full h-auto max-h-80 object-contain mx-auto block"
        />
      </div>

      {/* Dynamic Vision, Mission & Goals Section */}
      <VisionMissionGoalsSection />

      {/* Modern Facilities */}
      <div className="px-4 mt-5">
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-sm font-extrabold flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-[#B67F24]" />
            ભવનની આધુનિક સુવિધાઓ
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {facilities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white/95 p-3 rounded-xl border border-[#E5D8C3] flex items-start gap-2.5 shadow-sm"
              >
                <div className="w-8 h-8 rounded-lg bg-[#F3ECE0] text-[#8F6118] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold">{item.title}</h4>
                  <p className="text-[11px] text-[#252D3A]/70 mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Important Notices */}
      <div className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-extrabold flex items-center gap-1.5">
            <Megaphone className="w-4 h-4 text-[#B67F24]" />
            સમાજની અગત્યની સૂચનાઓ
          </h3>
          {(currentRole === "ADMIN" || currentRole === "COMMITTEE") && (
            <button
              onClick={onOpenNoticeModal}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1C222B] text-[#F3D299] text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5" />
              નવી સૂચના
            </button>
          )}
        </div>

        {notices.length === 0 ? (
          <div className="bg-white/95 rounded-2xl p-6 text-center text-xs text-[#252D3A]/60 border border-[#E5D8C3]">
            હાલમાં કોઈ સૂચના ઉપલબ્ધ નથી.
          </div>
        ) : (
          <div className="space-y-3">
            {notices.map((n) => (
              <article
                key={n.id}
                className="bg-white/95 rounded-2xl p-3.5 border border-[#E5D8C3] shadow-sm"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="px-2 py-0.5 rounded-md bg-[#D49A3A]/15 text-[#8F6118] text-[10px] font-extrabold border border-[#D49A3A]/30">
                    {n.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-[#252D3A]/60 font-semibold">
                      {n.dateStr}
                    </span>
                    {currentRole === "ADMIN" && (
                      <button
                        onClick={() => onDeleteNotice(n.id)}
                        className="text-rose-600 p-1 rounded hover:bg-rose-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                <h4 className="text-sm font-extrabold leading-snug">
                  {n.title}
                </h4>
                <p className="text-xs text-[#252D3A]/85 mt-1 leading-relaxed">
                  {n.body}
                </p>
                <div className="mt-2.5 pt-2 border-t border-[#F3ECE0] text-[11px] text-[#252D3A]/60">
                  દ્વારા: <strong className="text-[#1C222B]">{n.author}</strong>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Bhavan Address & Map */}
      <div className="px-4 mt-6 mb-4">
        <div className="bg-[#F3ECE0]/95 border border-[#E5D8C3] rounded-2xl p-4 space-y-3">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <MapPin className="w-4 h-4 text-[#8F6118]" />
              <h4 className="text-xs font-extrabold">ભવનનું સરનામું</h4>
            </div>
            <p className="text-xs text-[#252D3A] leading-relaxed">
              મહેર સમાજ ભવન, મુ. પાતા, તા. પોરબંદર, જિ. પોરબંદર, ગુજરાત.
            </p>
          </div>
          <div className="w-full h-56 rounded-xl overflow-hidden border border-[#D49A3A]/40 shadow-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3717.445593902077!2d69.93925426247863!3d21.293402304397713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bfd63004324aaf7%3A0x109d2cea8bb9c502!2sMaher%20Samaj%20Pata%20Ghed!5e0!3m2!1sen!2sin!4v1795688625404!5m2!1sen!2sin"
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="મહેર સમાજ ભવન - પાતા લોકેશન નકશો"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
