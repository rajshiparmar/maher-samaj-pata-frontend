import React from 'react';
import { Home, CalendarDays, Users, UserCircle } from 'lucide-react';

export default function BottomNav({ isLoggedIn, activeTab, setActiveTab }) {
  const navItems = isLoggedIn
    ? [
        { id: 'home', label: 'હોમ', icon: Home },
        { id: 'booking', label: 'બુકિંગ', icon: CalendarDays },
        { id: 'members', label: 'સભ્યો', icon: Users },
        { id: 'profile', label: 'પ્રોફાઇલ', icon: UserCircle }
      ]
    : [
        { id: 'home', label: 'હોમ', icon: Home },
        { id: 'profile', label: 'લૉગિન / પ્રોફાઇલ', icon: UserCircle }
      ];

  return (
    <nav className="fixed bottom-0 z-40 w-full max-w-md bg-white/95 backdrop-blur-md border-t border-[#E5D8C3] px-1 py-1.5">
      <div className={'grid ' + (isLoggedIn ? 'grid-cols-4' : 'grid-cols-2') + ' items-center'}>
        {navItems.map((nav) => {
          const Icon = nav.icon;
          const isActive = activeTab === nav.id;
          return (
            <button
              key={nav.id}
              onClick={() => setActiveTab(nav.id)}
              className={
                'flex flex-col items-center justify-center py-1 ' +
                (isActive ? 'text-[#B67F24] font-bold' : 'text-[#252D3A]/60 font-medium')
              }
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="text-[11px]">{nav.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}