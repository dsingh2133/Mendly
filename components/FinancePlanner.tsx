import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { IndianRupee, TrendingUp, AlertTriangle, Calculator, Sparkles } from 'lucide-react';
import { analyzeFinancialHealth } from '../services/geminiService';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444'];

const FinancePlanner: React.FC = () => {
  const [inputs, setInputs] = useState({
    income: 80000,
    savings: 500000,
    weddingCost: 1500000,
    monthlyContribution: 25000,
  });

  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputs({
      ...inputs,
      [e.target.name]: parseInt(e.target.value) || 0,
    });
  };

  const weddingImpact = () => {
    // Simple calculation: how many months of savings/income does the wedding cost?
    // Assuming loan if cost > savings
    const deficit = inputs.weddingCost - inputs.savings;
    const loanAmount = deficit > 0 ? deficit : 0;
    // Estimated EMI for 3 years @ 11% (Rough calc)
    const emi = loanAmount > 0 ? Math.round((loanAmount * 1.11 * 1.11 * 1.11) / 36) : 0;
    
    return { deficit, loanAmount, emi };
  };

  const impact = weddingImpact();

  const chartData = [
    { name: 'Monthly Needs', value: inputs.income * 0.4 }, // Assumption
    { name: 'Post-Wedding EMI', value: impact.emi },
    { name: 'Savings/Invest', value: Math.max(0, inputs.income - (inputs.income * 0.4) - impact.emi) },
  ];

  const getAIAnalysis = async () => {
    setLoading(true);
    const dataString = `Monthly Income: ${inputs.income}, Savings: ${inputs.savings}, Wedding Cost: ${inputs.weddingCost}, Expected Wedding Loan EMI: ${impact.emi}`;
    const result = await analyzeFinancialHealth(dataString);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-2">
          <IndianRupee className="w-6 h-6 text-indigo-600" />
          Financial Reality Check
        </h2>
        <p className="text-slate-600">
          The average Indian wedding costs significantly more than a couple's annual income. Plan to ensure the "Big Day" doesn't lead to years of debt stress.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calculator */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-6">
          <h3 className="font-semibold text-slate-800 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-slate-500" />
            Input Your Numbers (INR)
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Monthly Income (In-Hand)</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400">₹</span>
                <input
                  type="number"
                  name="income"
                  value={inputs.income}
                  onChange={handleInputChange}
                  className="w-full pl-7 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Total Current Savings</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400">₹</span>
                <input
                  type="number"
                  name="savings"
                  value={inputs.savings}
                  onChange={handleInputChange}
                  className="w-full pl-7 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-slate-500 mb-1">Estimated Wedding Cost</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400">₹</span>
                <input
                  type="number"
                  name="weddingCost"
                  value={inputs.weddingCost}
                  onChange={handleInputChange}
                  className="w-full pl-7 pr-3 py-2 border border-indigo-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 bg-indigo-50"
                />
              </div>
              <p className="text-xs text-slate-400 mt-1">Includes venue, jewelry, clothes, gifts.</p>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <h4 className="font-medium text-slate-700 mb-2 text-sm">Projected Impact</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Deficit (Loan Needed):</span>
                <span className={`font-semibold ${impact.loanAmount > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  ₹{impact.loanAmount.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Est. Monthly EMI (3yrs):</span>
                <span className="font-semibold text-slate-800">₹{impact.emi.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2">
                <span className="text-slate-500">Salary Left After EMI & Needs:</span>
                <span className={`font-bold ${chartData[2].value < 5000 ? 'text-red-600' : 'text-green-600'}`}>
                  ₹{Math.round(chartData[2].value).toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={getAIAnalysis}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors"
          >
            {loading ? <Sparkles className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            Analyze My Financial Readiness
          </button>
        </div>

        {/* Visualization & Analysis */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col">
           {analysis ? (
             <div className="flex-1 overflow-auto">
                <h3 className="font-semibold text-indigo-900 mb-3 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" /> Saathi AI Analysis
                </h3>
                <div className="prose prose-sm text-slate-600">
                  <div className="whitespace-pre-wrap">{analysis}</div>
                </div>
                <button onClick={() => setAnalysis(null)} className="mt-4 text-xs text-indigo-600 underline">View Chart</button>
             </div>
           ) : (
             <>
              <h3 className="font-semibold text-slate-800 mb-4 text-center">Post-Wedding Monthly Cashflow</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`} />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              {impact.loanAmount > 0 && (
                <div className="mt-4 p-3 bg-red-50 text-red-700 text-xs rounded-lg flex gap-2 items-start">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <p>Starting marriage with significant debt is a major stressor. Consider reducing the wedding budget or extending the timeline to save more.</p>
                </div>
              )}
             </>
           )}
        </div>
      </div>
    </div>
  );
};

export default FinancePlanner;