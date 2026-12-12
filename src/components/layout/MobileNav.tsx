import React from 'react';
import { NavTab } from './Sidebar';
import { LayoutGrid, Receipt, PieChart, Target, Sparkles, MoreHorizontal } from 'lucide-react';
import { AppleIcon, AppleIconColor } from '../ui/AppleIcon';

interface MobileNavProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenMoreMenu: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ currentTab, onSelectTab, onOpenMoreMenu }) => {
  const primaryTabs: { id: NavTab; label: string; icon: any; color: AppleIconColor }[] = [
    { id: 'dashboard', label: 'Ringkasan', icon: LayoutGrid, color: 'blue' },
    { id: 'transactions', label: 'Transaksi', icon: Receipt, color: 'indigo' },
    { id: 'budget', label: 'Anggaran', icon: PieChart, color: 'green' },
    { id: 'goals', label: 'Target', icon: Target, color: 'pink' },
    { id: 'insights', label: 'Wawasan', icon: Sparkles, color: 'purple' },
  ];

  const isMoreActive = ['calendar', 'reports', 'settings', 'wallets', 'recurring', 'campus', 'splitbill', 'pricesaver'].includes(currentTab);

  return (
    <nav className="md:hidden fixed bottom-3 left-3 right-3 z-30 rounded-[28px] liquid-glass-pill px-2 py-1.5 flex items-center justify-around">
      {primaryTabs.map((item) => {
        const isActive = currentTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onSelectTab(item.id)}
            className={`flex flex-col items-center justify-center py-1 px-2 rounded-2xl transition min-w-[54px] ${
              isActive ? 'bg-white/85 text-[#007AFF] font-bold shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <AppleIcon icon={item.icon} color={item.color} size="xs" active={isActive} className="mb-0.5" />
            <span className="text-[10px] tracking-tight">{item.label}</span>
          </button>
        );
      })}

      {/* More button */}
      <button
        onClick={onOpenMoreMenu}
        className={`flex flex-col items-center justify-center py-1 px-2 rounded-2xl transition min-w-[54px] ${
          isMoreActive ? 'bg-white/85 text-[#007AFF] font-bold shadow-xs' : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        <AppleIcon icon={MoreHorizontal} color="slate" size="xs" active={isMoreActive} className="mb-0.5" />
        <span className="text-[10px] tracking-tight">Lainnya</span>
      </button>
    </nav>
  );
};
