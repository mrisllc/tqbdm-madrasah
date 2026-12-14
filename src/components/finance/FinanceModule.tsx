import React, { useState } from 'react';
import { DollarSign, Receipt, PlusCircle, CheckCircle, Printer, X, ShieldAlert } from 'lucide-react';
import { Language, UserRole, Invoice, PaymentReceipt, ExpenseRecord } from '../../types';
import { translations, formatNumber } from '../../i18n/translations';

interface FinanceModuleProps {
  lang: Language;
  activeRole: UserRole;
  invoices: Invoice[];
  receipts: PaymentReceipt[];
  expenses: ExpenseRecord[];
  onCollectPayment: (receipt: PaymentReceipt) => void;
  onApproveExpense: (expenseId: string) => void;
}

export const FinanceModule: React.FC<FinanceModuleProps> = ({
  lang,
  activeRole,
  invoices,
  receipts,
  expenses,
  onCollectPayment,
  onApproveExpense
}) => {
  const t = translations[lang];
  const [activeTab, setActiveTab] = useState<'INVOICES' | 'EXPENSES'>('INVOICES');
  const [collectModalOpen, setCollectModalOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [paymentAmount, setPaymentAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'BKASH' | 'NAGAD' | 'BANK'>('BKASH');
  const [viewReceipt, setViewReceipt] = useState<PaymentReceipt | null>(null);
  const [permissionError, setPermissionError] = useState<string | null>(null);

  // Financial Metrics
  const totalIncome = receipts.reduce((acc, r) => acc + r.amount, 0);
  const totalExpense = expenses
    .filter((e) => e.status === 'APPROVED')
    .reduce((acc, e) => acc + e.amount, 0);
  const totalDues = invoices
    .filter((i) => i.status === 'DUE' || i.status === 'PARTIAL')
    .reduce((acc, i) => acc + Math.max(0, i.totalAmount - i.paidAmount), 0);
  const netBalance = totalIncome - totalExpense;

  const handleCollectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvoice) return;

    const remainingDue = Math.max(0, selectedInvoice.totalAmount - selectedInvoice.paidAmount);
    const parsedAmount = Number(paymentAmount);
    const finalAmount =
      Number.isFinite(parsedAmount) && parsedAmount > 0
        ? Math.min(parsedAmount, remainingDue)
        : remainingDue;

    if (finalAmount <= 0) return;

    const newReceiptNo = `REC-2026-${String(receipts.length + 893).padStart(5, '0')}`;
    const newReceipt: PaymentReceipt = {
      id: `rec_${Date.now()}`,
      receiptNo: newReceiptNo,
      invoiceId: selectedInvoice.id,
      studentId: selectedInvoice.studentId,
      studentNameBn: selectedInvoice.studentNameBn,
      studentNameEn: selectedInvoice.studentNameEn,
      amount: finalAmount,
      paymentMethod: paymentMethod,
      paymentDate: new Date().toISOString().split('T')[0],
      collectedBy: lang === 'bn' ? 'মোহাম্মদ তরিকুল ইসলাম (হিসাবরক্ষক)' : 'Mohammad Tariqul Islam (Accountant)',
      verifiedBy: lang === 'bn' ? 'মাওলানা রফিকুল ইসলাম (প্রধান শিক্ষক)' : 'Maulana Rafiqul Islam (Principal)'
    };

    onCollectPayment(newReceipt);
    setCollectModalOpen(false);
    setViewReceipt(newReceipt);
  };

  const handleApproveExpense = (id: string) => {
    // Only PRINCIPAL or COMMITTEE or SYS_ADMIN can approve expenses!
    if (activeRole !== 'PRINCIPAL' && activeRole !== 'COMMITTEE' && activeRole !== 'SYS_ADMIN') {
      setPermissionError(
        lang === 'bn'
          ? 'অনুমতি নেই: শুধুমাত্র প্রধান শিক্ষক বা পরিচালনা কমিটি ব্যয় অনুমোদন করতে পারেন।'
          : 'Permission Denied: Only Principal or Managing Committee can approve expenses.'
      );
      setTimeout(() => setPermissionError(null), 3500);
      return;
    }

    onApproveExpense(id);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{t.financeTitle}</h2>
        <p className="text-xs text-slate-500 font-mono mt-0.5">
          {lang === 'bn' ? 'অডিটযোগ্য দ্বৈত অনুমোদন ও স্বয়ংক্রিয় রসিদ ব্যবস্থা' : 'Dual-approval ledger and traceable sequential receipt system'}
        </p>
      </div>

      {/* Permission alert toast */}
      {permissionError && (
        <div className="p-3 bg-rose-50 border border-rose-300 rounded-lg flex items-center gap-2 text-xs font-semibold text-rose-800 animate-fadeIn">
          <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{permissionError}</span>
        </div>
      )}

      {/* 4 Quantitative Metric Cards */}
      <div className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-xs">
          <span className="text-xs text-slate-500 font-medium block">{t.totalIncome}</span>
          <span className="text-xl sm:text-2xl font-bold font-mono text-emerald-700 tabular-nums block mt-1">
            {formatNumber(totalIncome, lang)} ৳
          </span>
        </div>

        <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-xs">
          <span className="text-xs text-slate-500 font-medium block">{t.totalExpense}</span>
          <span className="text-xl sm:text-2xl font-bold font-mono text-slate-800 tabular-nums block mt-1">
            {formatNumber(totalExpense, lang)} ৳
          </span>
        </div>

        <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-xs">
          <span className="text-xs text-slate-500 font-medium block">{t.totalDues}</span>
          <span className="text-xl sm:text-2xl font-bold font-mono text-amber-700 tabular-nums block mt-1">
            {formatNumber(totalDues, lang)} ৳
          </span>
        </div>

        <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-xs">
          <span className="text-xs text-slate-500 font-medium block">{t.netBalance}</span>
          <span className="text-xl sm:text-2xl font-bold font-mono text-emerald-900 tabular-nums block mt-1">
            {formatNumber(netBalance, lang)} ৳
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-4">
        <button
          onClick={() => setActiveTab('INVOICES')}
          className={`pb-3 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'INVOICES'
              ? 'text-emerald-800 border-b-2 border-emerald-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {t.feeInvoicesTab}
        </button>
        <button
          onClick={() => setActiveTab('EXPENSES')}
          className={`pb-3 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'EXPENSES'
              ? 'text-emerald-800 border-b-2 border-emerald-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {t.expensesTab}
        </button>
      </div>

      {/* Tab 1: Invoices & Fee Receipts */}
      {activeTab === 'INVOICES' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto min-w-full">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3 font-mono">{t.invoiceNoCol}</th>
                  <th className="px-4 py-3 font-mono">{t.studentIdCol}</th>
                  <th className="px-4 py-3">{t.nameCol}</th>
                  <th className="px-4 py-3">{lang === 'bn' ? 'মাস' : 'Billing Month'}</th>
                  <th className="px-4 py-3 text-right">{t.feeAmountCol}</th>
                  <th className="px-4 py-3 text-center">{t.statusCol}</th>
                  <th className="px-4 py-3 text-right">{t.actionsCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {invoices.map((inv) => {
                  const name = lang === 'bn' ? inv.studentNameBn : inv.studentNameEn;
                  const month = lang === 'bn' ? inv.monthBn : inv.monthEn;

                  return (
                    <tr key={inv.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-4 py-3 font-mono font-medium text-slate-800 whitespace-nowrap">
                        {inv.invoiceNo}
                      </td>
                      <td className="px-4 py-3 font-mono text-emerald-800 whitespace-nowrap">
                        {inv.studentId}
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                        {name}
                      </td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{month}</td>
                      <td className="px-4 py-3 text-right font-mono font-bold text-slate-900 tabular-nums whitespace-nowrap">
                        {formatNumber(inv.paidAmount, lang)} / {formatNumber(inv.totalAmount, lang)} ৳
                      </td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold ${
                          inv.status === 'PAID'
                            ? 'bg-emerald-50 text-emerald-700'
                            : inv.status === 'PARTIAL'
                            ? 'bg-amber-50 text-amber-800'
                            : 'bg-rose-50 text-rose-700'
                        }`}>
                          {t[`status_${inv.status}` as keyof typeof t] || inv.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        {inv.status !== 'PAID' ? (
                          <button
                            onClick={() => {
                              setSelectedInvoice(inv);
                              setPaymentAmount(String(inv.totalAmount - inv.paidAmount));
                              setCollectModalOpen(true);
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1 text-[11px] font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded transition-colors cursor-pointer"
                          >
                            <DollarSign className="w-3 h-3" />
                            <span>{t.collectFeeBtn}</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              const rec = receipts.find((r) => r.invoiceId === inv.id);
                              if (rec) setViewReceipt(rec);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded transition-colors cursor-pointer"
                          >
                            <Receipt className="w-3 h-3 text-slate-500" />
                            <span>{lang === 'bn' ? 'রসিদ দেখুন' : 'View Receipt'}</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Expenses & Vouchers */}
      {activeTab === 'EXPENSES' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto min-w-full">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3 font-mono">{lang === 'bn' ? 'ভাউচার নং' : 'Voucher No'}</th>
                  <th className="px-4 py-3">{lang === 'bn' ? 'ব্যয়ের বিবরণ' : 'Description'}</th>
                  <th className="px-4 py-3">{lang === 'bn' ? 'বিভাগ / খাত' : 'Category'}</th>
                  <th className="px-4 py-3">{lang === 'bn' ? 'তারিখ' : 'Date'}</th>
                  <th className="px-4 py-3 text-right">{t.feeAmountCol}</th>
                  <th className="px-4 py-3 text-center">{t.statusCol}</th>
                  <th className="px-4 py-3 text-right">{t.actionsCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {expenses.map((exp) => {
                  const title = lang === 'bn' ? exp.titleBn : exp.titleEn;
                  const cat = lang === 'bn' ? exp.categoryBn : exp.categoryEn;

                  return (
                    <tr key={exp.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-4 py-3 font-mono font-medium text-slate-800 whitespace-nowrap">
                        {exp.voucherNo}
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                        {title}
                      </td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{cat}</td>
                      <td className="px-4 py-3 font-mono text-slate-500 whitespace-nowrap">{exp.date}</td>
                      <td className="px-4 py-3 text-right font-mono font-bold text-slate-900 tabular-nums whitespace-nowrap">
                        {formatNumber(exp.amount, lang)} ৳
                      </td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold ${
                          exp.status === 'APPROVED'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}>
                          {exp.status === 'APPROVED' ? (lang === 'bn' ? 'অনুমোদিত' : 'Approved') : (lang === 'bn' ? 'অপেক্ষমাণ' : 'Pending')}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        {exp.status === 'PENDING' ? (
                          <button
                            onClick={() => handleApproveExpense(exp.id)}
                            className="inline-flex items-center gap-1 px-3 py-1 text-[11px] font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded transition-colors cursor-pointer"
                          >
                            <CheckCircle className="w-3 h-3 text-emerald-400" />
                            <span>{t.approveExpenseBtn}</span>
                          </button>
                        ) : (
                          <span className="text-[11px] text-slate-400 font-mono">
                            {exp.approvedBy}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Collect Payment Modal */}
      {collectModalOpen && selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col" role="dialog">
            <div className="flex items-center justify-between px-6 py-4 bg-emerald-900 text-white shrink-0">
              <h3 className="text-base font-semibold">{t.collectFeeBtn}</h3>
              <button onClick={() => setCollectModalOpen(false)} className="p-1 text-emerald-200 hover:text-white rounded">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCollectSubmit} className="p-5 sm:p-6 space-y-4 overflow-y-auto">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">{t.nameCol}:</span>
                  <span className="font-semibold text-slate-900">
                    {lang === 'bn' ? selectedInvoice.studentNameBn : selectedInvoice.studentNameEn}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{t.studentIdCol}:</span>
                  <span className="font-mono text-emerald-800 font-bold">{selectedInvoice.studentId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{lang === 'bn' ? 'বকেয়া পরিমাণ:' : 'Remaining Due:'}</span>
                  <span className="font-mono text-slate-900 font-bold">
                    {formatNumber(selectedInvoice.totalAmount - selectedInvoice.paidAmount, lang)} ৳
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {lang === 'bn' ? 'জমার পরিমাণ (টাকা)' : 'Payment Amount (BDT)'}
                </label>
                <input
                  type="number"
                  min={1}
                  max={selectedInvoice.totalAmount - selectedInvoice.paidAmount}
                  required
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">{t.paymentMethod}</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['BKASH', 'NAGAD', 'CASH', 'BANK'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2 text-xs font-semibold rounded-lg border transition-colors ${
                        paymentMethod === method
                          ? 'bg-emerald-50 border-emerald-600 text-emerald-800'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setCollectModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg"
                >
                  {t.closeBtn}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-sm"
                >
                  {lang === 'bn' ? 'রসিদ ইস্যু ও জমা নিন' : 'Issue Receipt & Collect'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Official Receipt Modal */}
      {viewReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-slate-300 overflow-hidden max-h-[90vh] flex flex-col" role="dialog">
            <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-3 bg-slate-900 text-white shrink-0 print:hidden">
              <h3 className="text-sm font-semibold">{t.receiptModalTitle}</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{t.printReceiptBtn}</span>
                </button>
                <button onClick={() => setViewReceipt(null)} className="p-1 text-slate-400 hover:text-white rounded">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-4 bg-white text-slate-900 overflow-y-auto print:p-0">
              <div className="text-center border-b border-slate-200 pb-3">
                <h2 className="text-lg font-bold text-slate-900">
                  {lang === 'bn' ? 'তালীমুল কুরআন বালিকা মাদ্রাসা' : "Talimul Quran Girls' Madrasa"}
                </h2>
                <p className="text-xs text-slate-500 font-mono">
                  {t.receiptNo} {viewReceipt.receiptNo}
                </p>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">{t.nameCol}:</span>
                  <span className="font-semibold text-slate-900">
                    {lang === 'bn' ? viewReceipt.studentNameBn : viewReceipt.studentNameEn}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">{t.studentIdCol}:</span>
                  <span className="font-mono font-bold text-emerald-800">{viewReceipt.studentId}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">{t.paymentMethod}:</span>
                  <span className="font-semibold text-slate-800">{viewReceipt.paymentMethod}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">{lang === 'bn' ? 'পরিশোধের তারিখ:' : 'Payment Date:'}</span>
                  <span className="font-mono text-slate-700">{viewReceipt.paymentDate}</span>
                </div>
                <div className="flex justify-between py-2 font-bold text-sm bg-slate-50 px-2 rounded">
                  <span>{lang === 'bn' ? 'মোট প্রাপ্ত টাকা:' : 'Total Amount Paid:'}</span>
                  <span className="font-mono text-emerald-800">{formatNumber(viewReceipt.amount, lang)} ৳</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap justify-between gap-3 text-[11px] text-slate-500">
                <div>
                  <p>{t.collectedBy}</p>
                  <p className="font-semibold text-slate-700">{viewReceipt.collectedBy}</p>
                </div>
                <div className="text-right">
                  <p>{lang === 'bn' ? 'ভেরিফায়ার:' : 'Verified by:'}</p>
                  <p className="font-semibold text-slate-700">{viewReceipt.verifiedBy || 'Principal'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
