import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { ArrowRight, CheckCircle2, AlertCircle, Quote, Sparkles, IndianRupee, MessageSquare, Scale } from 'lucide-react';
import { AppSection } from '../types';

interface DashboardProps {
  onNavigate: (section: AppSection) => void;
}

const data = [
  { subject: 'Financial', A: 65, fullMark: 100 },
  { subject: 'Emotional', A: 40, fullMark: 100 },
  { subject: 'Legal', A: 30, fullMark: 100 },
  { subject: 'Comm.', A: 50, fullMark: 100 },
  { subject: 'Career', A: 80, fullMark: 100 },
  { subject: 'Family', A: 60, fullMark: 100 },
];

const QUOTES = [
  "A happy marriage is a long conversation which always seems too short.",
  "In a joint family, boundaries are the bridges that keep relationships healthy.",
  "Financial transparency is the highest form of intimacy.",
  "Marriage is not about finding the right person, but being the right person.",
  "The best apology is changed behavior."
];

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-900 to-indigo-800 text-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Welcome, Grihastha.</h1>
          <p className="text-indigo-200 max-w-xl mb-6">
            Building a stable foundation across all dimensions of your life for a fulfilling marriage.
          </p>
          <button 
            onClick={() => onNavigate(AppSection.MENTOR)}
            className="bg-white text-indigo-900 px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-indigo-50 transition-colors flex items-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Start Assessment <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-10 bg-white transform skew-x-12 translate-x-12"></div>
      </div>

      {/* Daily Wisdom */}
      <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex items-start gap-3 text-amber-900 shadow-sm">
        <Quote className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
        <div>
          <h4 className="font-semibold text-sm mb-1">Daily Wisdom</h4>
          <p className="text-sm italic opacity-90">"{quote}"</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Radar Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:col-span-1 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-800 mb-1 text-center">Readiness Balance</h3>
            <p className="text-xs text-center text-slate-400 mb-4">Current Assessment Score</p>
            <div className="h-[220px] w-full relative">
               <div className="absolute inset-0 bg-indigo-50 rounded-full scale-75 opacity-20 blur-xl"></div>
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11, fontWeight: 500 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Readiness"
                    dataKey="A"
                    stroke="#4f46e5"
                    strokeWidth={2}
                    fill="#6366f1"
                    fillOpacity={0.4}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <button className="w-full mt-4 text-xs font-medium text-indigo-600 hover:text-indigo-800 border border-indigo-100 hover:bg-indigo-50 py-2 rounded-lg transition-colors">
            Update Assessment
          </button>
        </div>

        {/* Action Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div 
            onClick={() => onNavigate(AppSection.FINANCE)}
            className="group relative p-6 bg-white border border-slate-200 rounded-xl hover:border-indigo-400 hover:shadow-md transition-all cursor-pointer overflow-hidden"
          >
            <div className="absolute right-0 top-0 w-24 h-24 bg-green-50 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2.5 bg-green-100 rounded-lg text-green-700">
                  <IndianRupee className="w-5 h-5" />
                </div>
                <span className="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold tracking-wider rounded uppercase">Module 1</span>
              </div>
              <h4 className="font-bold text-slate-800 mb-1 group-hover:text-indigo-700 transition-colors">Financial Planning</h4>
              <p className="text-sm text-slate-500 leading-relaxed">Simulate wedding costs, calculate loan impact, and plan your post-wedding cashflow.</p>
            </div>
          </div>

          <div 
            onClick={() => onNavigate(AppSection.COMMUNICATION)}
            className="group relative p-6 bg-white border border-slate-200 rounded-xl hover:border-indigo-400 hover:shadow-md transition-all cursor-pointer overflow-hidden"
          >
             <div className="absolute right-0 top-0 w-24 h-24 bg-amber-50 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2.5 bg-amber-100 rounded-lg text-amber-700">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <span className="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold tracking-wider rounded uppercase">Module 2</span>
              </div>
              <h4 className="font-bold text-slate-800 mb-1 group-hover:text-indigo-700 transition-colors">Difficult Conversations</h4>
              <p className="text-sm text-slate-500 leading-relaxed">Generate role-play scripts for discussing finances, boundaries, and intimacy.</p>
            </div>
          </div>

           <div 
            onClick={() => onNavigate(AppSection.LEGAL)}
            className="group relative p-6 bg-white border border-slate-200 rounded-xl hover:border-indigo-400 hover:shadow-md transition-all cursor-pointer overflow-hidden"
          >
            <div className="absolute right-0 top-0 w-24 h-24 bg-blue-50 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2.5 bg-blue-100 rounded-lg text-blue-700">
                  <Scale className="w-5 h-5" />
                </div>
                <span className="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold tracking-wider rounded uppercase">Module 3</span>
              </div>
              <h4 className="font-bold text-slate-800 mb-1 group-hover:text-indigo-700 transition-colors">Legal Rights</h4>
              <p className="text-sm text-slate-500 leading-relaxed">Understand marriage registration, 498A protections, and property rights.</p>
            </div>
          </div>

           <div 
            onClick={() => onNavigate(AppSection.MENTOR)}
            className="group relative p-6 bg-indigo-50 border border-indigo-200 rounded-xl hover:border-indigo-400 hover:shadow-md transition-all cursor-pointer overflow-hidden"
          >
            <div className="absolute right-0 top-0 w-24 h-24 bg-white opacity-40 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2.5 bg-indigo-600 rounded-lg text-white shadow-md">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="px-2 py-1 bg-white text-indigo-600 text-[10px] font-bold tracking-wider rounded uppercase shadow-sm">AI Coach</span>
              </div>
              <h4 className="font-bold text-indigo-900 mb-1">Talk to Saathi</h4>
              <p className="text-sm text-indigo-700 leading-relaxed">Get personalized, non-judgmental advice for your specific situation.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;