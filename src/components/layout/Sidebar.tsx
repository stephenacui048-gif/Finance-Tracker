import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import {
  LayoutGrid,
  Receipt,
  PieChart,
  Target,
  CalendarDays,
  FileText,
  Sparkles,
  Settings,
  ShieldCheck,
  Wallet,
  CalendarClock,
  GraduationCap,
  Users,
  ShoppingBag,
} from 'lucide-react';
import { formatIDR } from '../../utils/formatters';
import { AppleIcon, AppleIconColor } from '../ui/AppleIcon';

export type NavTab =
  | 'dashboard'
  | 'transactions'
  | 'wallets'
  | 'campus'
  | 'splitbill'
  | 'pricesaver'
  | 'recurring'
  | 'budget'
  | 'goals'
  | 'calendar'
  | 'reports'
  | 'insights'
  | 'settings';

interface SidebarProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, onSelectTab }) => {
  const { settings, safeDailySpend, healthScore, accounts, recurringReminders, campusBills, splitBills } = useFinance();

  const urgentBillsCount = recurringReminders.filter(
    (r) =>
      r.recurring.type === 'expense' &&
      !r.isPaidThisMonth &&
      (r.status === 'due_today' || r.status === 'upcoming' || r.status === 'overdue')
  ).length;

  const unpaidCampusBills = campusBills.filter((b) => !b.isPaid).length;

  const navItems: {
    id: NavTab;
    label: string;
    icon: any;
    color: AppleIconColor;
    badge?: string;
    badgeAlert?: boolean;
  }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid, color: 'blue' },
    { id: 'transactions', label: 'Transaksi', icon: Receipt, color: 'indigo' },
    { id: 'wallets', label: 'Dompet & Rekening', icon: Wallet, color: 'green', badge: `${accounts.length}` },
    {
      id: 'campus',
      label: 'Keuangan Kampus',
      icon: GraduationCap,
      color: 'teal',
      badge: unpaidCampusBills > 0 ? `${unpaidCampusBills}` : undefined,
      badgeAlert: unpaidCampusBills > 0,
    },
    {
      id: 'splitbill',
      label: 'Split Bill & QR',
      icon: Users,
      color: 'purple',
      badge: splitBills.length > 0 ? `${splitBills.length}` : undefined,
    },
    { id: 'pricesaver', label: 'Katalog Hemat', icon: ShoppingBag, color: 'orange' },
    {
      id: 'recurring',
      label: 'Tagihan & Rutin',
      icon: CalendarClock,
      color: 'amber',
      badge: urgentBillsCount > 0 ? `${urgentBillsCount}` : undefined,
      badgeAlert: urgentBillsCount > 0,
    },
    { id: 'budget', label: 'Anggaran', icon: PieChart, color: 'green' },
    { id: 'goals', label: 'Target Tabungan', icon: Target, color: 'pink' },
    { id: 'calendar', label: 'Kalender Keuangan', icon: CalendarDays, color: 'red' },
    { id: 'reports', label: 'Laporan Bulanan', icon: FileText, color: 'blue' },
    { id: 'insights', label: 'Wawasan & AI', icon: Sparkles, color: 'purple', badge: `${healthScore.overallScore}` },
    { id: 'settings', label: 'Pengaturan', icon: Settings, color: 'slate' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 my-4 p-3.5 rounded-[28px] liquid-glass shrink-0 overflow-y-auto max-h-[calc(100vh-6.5rem)] sticky top-24">
      {/* Student user banner */}
      <div className="p-3 rounded-2xl bg-white/50 border border-white/70 backdrop-blur-md mb-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-[13px] bg-gradient-to-b from-[#34C759] to-[#248A3D] text-white font-bold text-sm apple-icon-squircle shrink-0">
            {settings.userName.slice(0, 2).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <h4 className="text-sm font-bold text-slate-900 truncate">
              {settings.userName || 'Mahasiswa'}
            </h4>
            <p className="text-[11px] text-slate-500 truncate">
              {settings.university || 'Perguruan Tinggi'}
            </p>
          </div>
        </div>

        {/* Safe Daily Spend mini card */}
        <div className="mt-3 p-2.5 bg-white/60 rounded-xl border border-white/80">
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span title={`Dihitung hingga kiriman ortu/gaji tgl ${safeDailySpend.paydayOrAllowanceDay}`}>
              Batas Harian Aman
            </span>
            <span className="font-bold text-[#248A3D] tabular-nums">
              {formatIDR(safeDailySpend.safeDaily)}/hr
            </span>
          </div>
          <div className="mt-1 flex items-center justify-between text-[10px] text-slate-400">
            <span title={`Kiriman ortu/gaji berikutnya: tgl ${safeDailySpend.paydayOrAllowanceDay}`}>
              Sisa {safeDailySpend.remainingDays} hari (tgl {safeDailySpend.paydayOrAllowanceDay})
            </span>
            <span>Skor: {healthScore.overallScore}/100</span>
          </div>
        </div>
      </div>

      {/* Nav items list */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-2xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-white/85 text-slate-950 shadow-sm ring-1 ring-white/90 backdrop-blur-md'
                  : 'text-slate-700 hover:bg-white/50 hover:text-slate-950'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <AppleIcon icon={item.icon} color={item.color} size="xs" active={isActive} />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold tabular-nums ${
                    item.badgeAlert
                      ? 'bg-[#FF9500] text-white'
                      : isActive
                      ? 'bg-[#007AFF]/15 text-[#007AFF]'
                      : 'bg-white/70 text-slate-600'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom helper card */}
      <div className="mt-3 p-3 rounded-2xl bg-white/50 border border-white/70 text-slate-800 text-xs">
        <div className="flex items-start gap-2.5">
          <AppleIcon icon={ShieldCheck} color="green" size="xs" />
          <div>
            <p className="font-bold text-slate-900">Prinsip Mahasiswa</p>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
              Sisihkan tabungan di awal bulan, bukan menyisakan sisa belanja di akhir bulan.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
