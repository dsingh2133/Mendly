import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { IndianRupee, TrendingUp, AlertTriangle, Calculator, Sparkles, Info, HelpCircle } from 'lucide-react';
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

  // Helper for sliders
  const formatCurrency = (val: number) => `₹${val.toLocaleString('en-IN')}`;

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-2">
          <IndianRupee className="w-6 h-6 text-indigo-600" />
          Financial Reality Check
        </h2>
        <p className="text-slate-600">
          The average Indian wedding costs significantly more than a couple's annual income. Plan interactively to ensure the "Big Day" doesn't lead to years of debt stress.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calculator */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-indigo-600" />
              Interactive Budget
            </h3>
            <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">Adjust sliders</span>
          </div>
          
          <div className="space-y-6">
            {/* Income Slider */}
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-xs font-semibold text-slate-700">Monthly Income (In-Hand)</label>
                <span className="text-sm font-bold text-indigo-700">{formatCurrency(inputs.income)}</span>
              </div>
              <input
                type="range"
                name="income"
                min="20000"
                max="500000"
                step="5000"
                value={inputs.income}
                onChange={handleInputChange}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>₹20k</span>
                <span>₹5L</span>
              </div>
            </div>

            {/* Savings Slider */}
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-xs font-semibold text-slate-700">Current Savings</label>
                <span className="text-sm font-bold text-emerald-700">{formatCurrency(inputs.savings)}</span>
              </div>
              <input
                type="range"
                name="savings"
                min="0"
                max="5000000"
                step="50000"
                value={inputs.savings}
                onChange={handleInputChange}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
               <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>₹0</span>
                <span>₹50L</span>
              </div>
            </div>

            {/* Wedding Cost Slider */}
            <div className="p-4 bg-indigo-50/50 rounded-lg border border-indigo-100">
              <div className="flex justify-between mb-1">
                <label className="text-xs font-semibold text-indigo-900 flex items-center gap-1">
                   Estimated Wedding Cost 
                   <span className="group relative">
                      <HelpCircle className="w-3 h-3 text-indigo-400 cursor-help" />
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 text-xs text-white bg-slate-800 rounded opacity-0 group-hover:opacity-100 pointer-events-none w-32 text-center transition-opacity">Includes venue, jewelry, gifts, etc.</span>
                   </span>
                </label>
                <span className="text-sm font-bold text-indigo-900">{formatCurrency(inputs.weddingCost)}</span>
              </div>
              <input
                type="range"
                name="weddingCost"
                min="100000"
                max="10000000"
                step="100000"
                value={inputs.weddingCost}
                onChange={handleInputChange}
                className="w-full h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
               <div className="flex justify-between text-[10px] text-indigo-400 mt-1">
                <span>₹1L</span>
                <span>₹1Cr</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 shadow-inner">
            <h4 className="font-semibold text-slate-700 mb-3 text-sm flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-slate-500" /> Projected Impact
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Loan Needed:</span>
                <span className={`font-mono font-semibold ${impact.loanAmount > 0 ? 'text-red-600 bg-red-50 px-2 py-0.5 rounded' : 'text-green-600 bg-green-50 px-2 py-0.5 rounded'}`}>
                  {formatCurrency(impact.loanAmount)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Est. Monthly EMI (3yrs):</span>
                <span className="font-mono font-semibold text-slate-800">{formatCurrency(impact.emi)}</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mt-2 flex">
                 {/* Visual Bar for EMI impact */}
                 <div className="bg-red-400 h-full" style={{ width: `${Math.min((impact.emi / inputs.income) * 100, 100)}%` }} title="EMI Portion"></div>
                 <div className="bg-emerald-400 h-full" style={{ width: `${Math.max(0, 100 - ((impact.emi / inputs.income) * 100))}%` }} title="Remaining Income"></div>
              </div>
              <div className="flex justify-between text-[10px] text-slate-400">
                 <span>EMI Impact on Salary</span>
                 <span>{Math.round((impact.emi / inputs.income) * 100)}%</span>
              </div>
            </div>
          </div>

          <button
            onClick={getAIAnalysis}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg transform active:scale-95"
          >
            {loading ? <Sparkles className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            Analyze My Financial Readiness
          </button>
        </div>

        {/* Visualization & Analysis */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col h-full">
           {analysis ? (
             <div className="flex-1 overflow-auto animate-in fade-in">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-indigo-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-600" /> Saathi AI Analysis
                  </h3>
                  <button onClick={() => setAnalysis(null)} className="text-xs text-slate-500 hover:text-indigo-600 underline">Close</button>
                </div>
                <div className="prose prose-sm text-slate-600 prose-indigo">
                  <div className="whitespace-pre-wrap">{analysis}</div>
                </div>
             </div>
           ) : (
             <div className="flex flex-col h-full">
              <h3 className="font-semibold text-slate-800 mb-6 text-center">Post-Wedding Monthly Cashflow</h3>
              <div className="flex-1 min-h-[250px] w-full relative">
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                       <p className="text-xs text-slate-400 uppercase tracking-wider">Remaining</p>
                       <p className={`text-xl font-bold ${chartData[2].value < 5000 ? 'text-red-500' : 'text-emerald-600'}`}>
                         {formatCurrency(Math.round(chartData[2].value))}
                       </p>
                    </div>
                 </div>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              {impact.loanAmount > 0 && (
                <div className="mt-6 p-4 bg-red-50 border border-red-100 text-red-700 text-sm rounded-lg flex gap-3 items-start animate-in slide-in-from-bottom-2">
                  <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <p>Starting marriage with <strong>{formatCurrency(impact.loanAmount)}</strong> debt is a major stressor. Consider reducing the wedding budget or extending the timeline.</p>
                </div>
              )}
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default FinancePlanner;