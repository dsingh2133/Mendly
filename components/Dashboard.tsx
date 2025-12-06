import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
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

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-900 to-indigo-800 text-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Welcome, Grihastha.</h1>
          <p className="text-indigo-200 max-w-xl mb-6">
            Marriage is a major transition. Many enter it unprepared. We help you build a stable foundation across all dimensions of your life.
          </p>
          <button 
            onClick={() => onNavigate(AppSection.MENTOR)}
            className="bg-white text-indigo-900 px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-indigo-50 transition-colors flex items-center gap-2"
          >
            Start Assessment <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-10 bg-white transform skew-x-12 translate-x-12"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Radar Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:col-span-1">
          <h3 className="font-bold text-slate-800 mb-4 text-center">Your Readiness Balance</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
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
          <p className="text-xs text-center text-slate-500 mt-2">
            Based on your initial inputs. Complete modules to improve.
          </p>
        </div>

        {/* Action Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div 
            onClick={() => onNavigate(AppSection.FINANCE)}
            className="group p-5 bg-white border border-slate-200 rounded-xl hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="p-2 bg-green-100 rounded-lg text-green-700">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-400">MODULE 1</span>
            </div>
            <h4 className="font-bold text-slate-800 mb-1 group-hover:text-indigo-600">Financial Planning</h4>
            <p className="text-sm text-slate-500">Calculate wedding costs, debt impact, and manage joint finances.</p>
          </div>

          <div 
            onClick={() => onNavigate(AppSection.COMMUNICATION)}
            className="group p-5 bg-white border border-slate-200 rounded-xl hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="p-2 bg-amber-100 rounded-lg text-amber-700">
                <AlertCircle className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-400">MODULE 2</span>
            </div>
            <h4 className="font-bold text-slate-800 mb-1 group-hover:text-indigo-600">Difficult Conversations</h4>
            <p className="text-sm text-slate-500">Scripts for talking to parents and partners about sensitive topics.</p>
          </div>

           <div 
            onClick={() => onNavigate(AppSection.LEGAL)}
            className="group p-5 bg-white border border-slate-200 rounded-xl hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="p-2 bg-blue-100 rounded-lg text-blue-700">
                <AlertCircle className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-400">MODULE 3</span>
            </div>
            <h4 className="font-bold text-slate-800 mb-1 group-hover:text-indigo-600">Legal Rights</h4>
            <p className="text-sm text-slate-500">Understand marriage registration, 498A, and property rights.</p>
          </div>

           <div 
            onClick={() => onNavigate(AppSection.MENTOR)}
            className="group p-5 bg-indigo-50 border border-indigo-100 rounded-xl hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="p-2 bg-indigo-200 rounded-lg text-indigo-700">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-indigo-400">AI ASSIST</span>
            </div>
            <h4 className="font-bold text-indigo-900 mb-1">Talk to Saathi</h4>
            <p className="text-sm text-indigo-600">Get personalized, non-judgmental advice for your specific situation.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;