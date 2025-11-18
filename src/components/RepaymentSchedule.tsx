import { type LoanScheduleItem } from '../utils/loanCalculations';

interface RepaymentScheduleProps {
  schedule: LoanScheduleItem[];
  loanDetails: {
    amount: number;
    rate: number;
    months: number;
  } | null;
}

export default function RepaymentSchedule({ schedule, loanDetails }: RepaymentScheduleProps) {
  if (schedule.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 flex items-center justify-center min-h-[400px]">
        <div className="text-center text-slate-500">
          <p className="text-lg">Enter loan details to see your repayment schedule</p>
        </div>
      </div>
    );
  }

  const totalInterest = schedule.reduce((sum, item) => sum + item.interest, 0);
  const totalPayment = schedule.reduce((sum, item) => sum + item.payment, 0);
  const monthlyPayment = schedule[0].payment;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-slate-800 mb-4">Repayment Schedule</h2>

      <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-slate-50 rounded-lg">
        <div>
          <p className="text-sm text-slate-600">Monthly Payment</p>
          <p className="text-2xl font-bold text-slate-800">${monthlyPayment.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-sm text-slate-600">Total Interest</p>
          <p className="text-2xl font-bold text-slate-800">${totalInterest.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-sm text-slate-600">Total Paid</p>
          <p className="text-xl font-semibold text-slate-800">${totalPayment.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-sm text-slate-600">Loan Amount</p>
          <p className="text-xl font-semibold text-slate-800">${loanDetails?.amount.toFixed(2)}</p>
        </div>
      </div>

      <div className="overflow-auto max-h-[500px]">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 sticky top-0">
            <tr>
              <th className="px-3 py-2 text-left font-semibold text-slate-700">Month</th>
              <th className="px-3 py-2 text-right font-semibold text-slate-700">Payment</th>
              <th className="px-3 py-2 text-right font-semibold text-slate-700">Principal</th>
              <th className="px-3 py-2 text-right font-semibold text-slate-700">Interest</th>
              <th className="px-3 py-2 text-right font-semibold text-slate-700">Balance</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((item) => (
              <tr key={item.month} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="px-3 py-2 text-slate-700">{item.month}</td>
                <td className="px-3 py-2 text-right text-slate-700">${item.payment.toFixed(2)}</td>
                <td className="px-3 py-2 text-right text-slate-700">${item.principal.toFixed(2)}</td>
                <td className="px-3 py-2 text-right text-slate-700">${item.interest.toFixed(2)}</td>
                <td className="px-3 py-2 text-right font-medium text-slate-800">${item.balance.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
