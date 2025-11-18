import { useState } from 'react';
import { Calculator } from 'lucide-react';
import LoanForm from './components/LoanForm';
import RepaymentSchedule from './components/RepaymentSchedule';
import { calculateLoanSchedule, type LoanScheduleItem } from './utils/loanCalculations';

function App() {
  const [schedule, setSchedule] = useState<LoanScheduleItem[]>([]);
  const [loanDetails, setLoanDetails] = useState<{
    amount: number;
    rate: number;
    months: number;
  } | null>(null);

  const handleCalculate = (amount: number, rate: number, months: number) => {
    const scheduleData = calculateLoanSchedule(amount, rate, months);
    setSchedule(scheduleData);
    setLoanDetails({ amount, rate, months });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Calculator className="w-10 h-10 text-slate-700" />
              <h1 className="text-4xl font-bold text-slate-800">Loan Calculator</h1>
            </div>
            <p className="text-slate-600">Calculate your monthly payments and view your repayment schedule</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <LoanForm onCalculate={handleCalculate} />
            <RepaymentSchedule schedule={schedule} loanDetails={loanDetails} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
