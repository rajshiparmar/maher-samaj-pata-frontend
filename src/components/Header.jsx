import React from "react";
import { ChevronRight, LogIn } from "lucide-react";
import logoImg from "../image/maher-samaj-logo.png";

export default function Header({
  isLoggedIn,
  roleMeta,
  onLogoClick,
  onProfileClick,
}) {
  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-[#1C222B]/95 via-[#27303E]/95 to-[#161B22]/95 text-[#FBF8F1] px-4 py-2.5 shadow-md border-b border-[#D49A3A]/40">
      <div className="flex items-center justify-between gap-2">
        <div
          onClick={onLogoClick}
          className="flex items-center gap-3 cursor-pointer min-w-0"
        >
          <div className="w-11 h-11 rounded-full bg-[#13171E] border-2 border-[#D49A3A] overflow-hidden flex items-center justify-center shrink-0 shadow-md">
            <img
              src={logoImg}
              alt="મહેર સમાજ ભવન - પાતા લોગો"
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-base font-extrabold tracking-wide leading-tight text-white truncate">
            મહેર સમાજ ભવન - પાતા
          </h1>
        </div>

        {isLoggedIn && roleMeta ? (
          <button
            onClick={onProfileClick}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#252D3A] border border-[#D49A3A]/50 text-xs font-bold text-[#F3D299] shrink-0"
          >
            <span className={"w-2 h-2 rounded-full " + roleMeta.dotClass} />
            <span>{roleMeta.label}</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#E5B45B]" />
          </button>
        ) : (
          <button
            onClick={onProfileClick}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#D49A3A] to-[#B67F24] text-[#13171E] text-xs font-extrabold shrink-0 shadow"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>લૉગિન</span>
          </button>
        )}
      </div>
    </header>
  );
}
