import { useState } from 'react';
import { DollarSign, Percent, Calendar } from 'lucide-react';

interface LoanFormProps {
  onCalculate: (amount: number, rate: number, months: number) => void;
}

export default function LoanForm({ onCalculate }: LoanFormProps) {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [months, setMonths] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const loanAmount = parseFloat(amount);
    const interestRate = parseFloat(rate);
    const loanMonths = parseInt(months);

    if (loanAmount > 0 && interestRate >= 0 && loanMonths > 0) {
      onCalculate(loanAmount, interestRate, loanMonths);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-slate-800 mb-6">Loan Details</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-slate-700 mb-2">
            Loan Amount
          </label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none transition"
              placeholder="10000"
              step="0.01"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="rate" className="block text-sm font-medium text-slate-700 mb-2">
            Annual Interest Rate (%)
          </label>
          <div className="relative">
            <Percent className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="number"
              id="rate"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none transition"
              placeholder="5.5"
              step="0.01"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="months" className="block text-sm font-medium text-slate-700 mb-2">
            Loan Term (Months)
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="number"
              id="months"
              value={months}
              onChange={(e) => setMonths(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none transition"
              placeholder="36"
              step="1"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-slate-700 hover:bg-slate-800 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
        >
          Calculate Repayment Schedule
        </button>
      </form>
    </div>
  );
}
