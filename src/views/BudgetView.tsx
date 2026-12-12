import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { ExpenseCategory } from '../types/finance';
import {
  PieChart,
  Edit2,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Layers,
  Settings2,
} from 'lucide-react';
import { formatIDR } from '../utils/formatters';
import { BudgetEditModal } from '../components/modals/BudgetEditModal';
import { BudgetingMethodsModal } from '../components/budget/BudgetingMethodsModal';
import { BUDGETING_METHODS } from '../data/budgetingMethods';
import { AppleIcon } from '../components/ui/AppleIcon';

export const BudgetView: React.FC = () => {
  const { budgetSummary, activeMonth, selectedBudgetingMethod, applyBudgetingMethod } = useFinance();

  const [selectedCategory, setSelectedCategory] = useState<ExpenseCategory | null>(null);
  const [selectedLimit, setSelectedLimit] = useState<number>(0);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isMethodsModalOpen, setIsMethodsModalOpen] = useState(false);

  const activeMethodDef =
    BUDGETING_METHODS.find((m) => m.id === selectedBudgetingMethod) || BUDGETING_METHODS[0];

  const handleEditBudget = (category: ExpenseCategory, currentLimit: number) => {
    setSelectedCategory(category);
    setSelectedLimit(currentLimit);
    setIsEditModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-5 rounded-3xl border border-neutral-200 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3">
          <AppleIcon icon={PieChart} color="green" size="md" />
          <div>
            <h2 className="text-base md:text-lg font-bold text-slate-900 tracking-tight">
              Anggaran Bulanan Mahasiswa
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Pilih metode penganggaran — pembagian per budget langsung tampil di bawah
            </p>
          </div>
        </div>

        {/* Status badges indicator explanation */}
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#34C759]" />
            <span className="text-slate-600">&lt; 70%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF9500]" />
            <span className="text-slate-600">70–90%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF3B30]" />
            <span className="text-slate-600">&gt; 90%</span>
          </div>
        </div>
      </div>

      {/* Simplified One-Tap Method Selector (Instant Per-Budget Breakdown, No Notification) */}
      <div className="bg-white p-4 sm:p-5 rounded-3xl border border-neutral-200 space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Pilih Metode Penganggaran
          </span>
          <span className="text-xs font-semibold text-slate-600">
            Aktif: <strong className="text-[#007AFF]">{activeMethodDef.name}</strong>
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {BUDGETING_METHODS.map((m) => {
            const isSelected = selectedBudgetingMethod === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => applyBudgetingMethod(m.id)}
                className={`p-3 rounded-2xl text-left transition-all cursor-pointer active:scale-[0.98] ${
                  isSelected
                    ? 'bg-white/95 ring-2 ring-[#007AFF] shadow-sm'
                    : 'apple-glass-control'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-bold text-slate-900 truncate">{m.shortName}</span>
                  {isSelected && <span className="w-2 h-2 rounded-full bg-[#007AFF] shrink-0" />}
                </div>
                <p className="text-[10px] text-slate-500 mt-1 line-clamp-1">{m.tagline}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-neutral-200">
          <span className="text-xs text-neutral-500">Total Anggaran Dialokasikan</span>
          <p className="text-lg font-bold text-neutral-900 tabular-nums mt-1">
            {formatIDR(budgetSummary.totalBudget)}
          </p>
          <span className="text-[11px] text-neutral-400">Plafon maksimal belanja</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-neutral-200">
          <span className="text-xs text-neutral-500">Total Terpakai Bulan Ini</span>
          <p className="text-lg font-bold text-rose-700 tabular-nums mt-1">
            {formatIDR(budgetSummary.totalSpent)}
          </p>
          <span className="text-[11px] text-neutral-400">
            {Math.round(budgetSummary.overallPercentage)}% dari total limit
          </span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-neutral-200">
          <span className="text-xs text-neutral-500">Sisa Anggaran Tersedia</span>
          <p
            className={`text-lg font-bold tabular-nums mt-1 ${
              budgetSummary.totalRemaining >= 0 ? 'text-emerald-700' : 'text-rose-600'
            }`}
          >
            {formatIDR(budgetSummary.totalRemaining)}
          </p>
          <span className="text-[11px] text-neutral-400">
            {budgetSummary.totalRemaining >= 0 ? 'Masih dalam batas aman' : 'Melebihi anggaran total!'}
          </span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-neutral-200">
          <span className="text-xs text-neutral-500">Kategori Over-Budget</span>
          <p
            className={`text-lg font-bold tabular-nums mt-1 ${
              budgetSummary.overBudgetCount > 0 ? 'text-rose-600' : 'text-emerald-700'
            }`}
          >
            {budgetSummary.overBudgetCount} Kategori
          </p>
          <span className="text-[11px] text-neutral-400">
            {budgetSummary.overBudgetCount === 0 ? 'Semua pos terkendali' : 'Perlu evaluasi pengeluaran'}
          </span>
        </div>
      </div>

      {/* Category Budgets Grid - Immediate Per-Budget Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {budgetSummary.items.map((item) => {
          const isOver = item.remaining < 0;
          return (
            <div
              key={item.category}
              className={`bg-white rounded-3xl border p-4.5 shadow-xs flex flex-col justify-between transition-all ${
                item.status === 'red'
                  ? 'border-rose-300 bg-rose-50/20'
                  : item.status === 'yellow'
                  ? 'border-amber-300 bg-amber-50/20'
                  : 'border-neutral-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-900">{item.category}</h4>
                  <button
                    onClick={() => handleEditBudget(item.category, item.monthlyLimit)}
                    className="p-1.5 text-slate-400 hover:text-slate-700 apple-glass-control rounded-full transition-colors"
                    title="Ubah batas anggaran"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="mt-3 flex items-baseline justify-between text-xs">
                  <span className="text-slate-500">Terpakai:</span>
                  <span className="font-bold text-slate-900 tabular-nums">
                    {formatIDR(item.spent)}
                  </span>
                </div>

                <div className="flex items-baseline justify-between text-xs mt-1">
                  <span className="text-slate-500">Batas (Plafon):</span>
                  <span className="font-semibold text-slate-700 tabular-nums">
                    {formatIDR(item.monthlyLimit)}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="mt-2.5 w-full h-2 bg-slate-200/70 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      item.status === 'red'
                        ? 'bg-[#FF3B30]'
                        : item.status === 'yellow'
                        ? 'bg-[#FF9500]'
                        : 'bg-[#34C759]'
                    }`}
                    style={{ width: `${Math.min(100, item.percentageUsed)}%` }}
                  />
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/60 flex items-center justify-between text-xs">
                <span className="text-slate-500">
                  {isOver ? 'Melebihi Anggaran:' : 'Sisa Kuota:'}
                </span>
                <span
                  className={`font-bold tabular-nums ${
                    isOver
                      ? 'text-[#FF3B30]'
                      : item.status === 'yellow'
                      ? 'text-[#FF9500]'
                      : 'text-[#34C759]'
                  }`}
                >
                  {formatIDR(item.remaining)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Modal */}
      <BudgetEditModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        category={selectedCategory}
        currentLimit={selectedLimit}
      />

      {/* Budgeting Methods & Recommendation Modal */}
      <BudgetingMethodsModal
        isOpen={isMethodsModalOpen}
        onClose={() => setIsMethodsModalOpen(false)}
      />
    </div>
  );
};
