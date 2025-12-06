import React, { useState } from 'react';
import { generateCommunicationScript } from '../services/geminiService';
import { MessageSquare, Users, Briefcase, ChevronRight, Loader2, Home, Heart, IndianRupee, Copy, Check } from 'lucide-react';
import { ScriptScenario } from '../types';

const SCENARIOS: ScriptScenario[] = [
  { title: "Financial Transparency", description: "Discussing debt and salary with your partner.", category: "finance" },
  { title: "Living Arrangements", description: "Discussing moving out vs. living with parents.", category: "family" },
  { title: "Career Ambitions", description: "Balancing work hours with new marital duties.", category: "career" },
  { title: "Intimacy Expectations", description: "Open conversation about physical and emotional needs.", category: "intimacy" },
  { title: "Wedding Budget Boundaries", description: "Telling parents the wedding budget is fixed.", category: "family" },
];

const CategoryIcon = ({ category }: { category: string }) => {
  switch (category) {
    case 'finance': return <IndianRupee className="w-4 h-4 text-green-600" />;
    case 'family': return <Home className="w-4 h-4 text-orange-500" />;
    case 'career': return <Briefcase className="w-4 h-4 text-blue-500" />;
    case 'intimacy': return <Heart className="w-4 h-4 text-pink-500" />;
    default: return <MessageSquare className="w-4 h-4 text-slate-500" />;
  }
};

const CommunicationHub: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<ScriptScenario | null>(null);
  const [customTopic, setCustomTopic] = useState('');
  const [generatedScript, setGeneratedScript] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [partnerType, setPartnerType] = useState('partner');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    const topic = selectedScenario ? selectedScenario.description : customTopic;
    if (!topic) return;

    setLoading(true);
    setGeneratedScript(null);
    setCopied(false);
    
    // Simulating a minimum loading time for UX perceive value
    const start = Date.now();
    const script = await generateCommunicationScript(topic, partnerType);
    const elapsed = Date.now() - start;
    
    if (elapsed < 1000) await new Promise(r => setTimeout(r, 1000 - elapsed));
    
    setGeneratedScript(script);
    setLoading(false);
  };

  const handleCopy = () => {
    if (generatedScript) {
      navigator.clipboard.writeText(generatedScript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-indigo-600" />
          Communication Dojo
        </h2>
        <p className="text-slate-600">
          Many conflicts arise from silence or poor phrasing. Select a common Indian marriage scenario or type your own to get a culturally sensitive script.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full flex flex-col">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xs">1</span>
              Choose a Scenario
            </h3>
            
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
              {SCENARIOS.map((scenario, idx) => (
                <button
                  key={idx}
                  onClick={() => { setSelectedScenario(scenario); setCustomTopic(''); setGeneratedScript(null); }}
                  className={`w-full text-left p-3 rounded-lg border transition-all flex justify-between items-center group ${
                    selectedScenario === scenario
                      ? 'border-indigo-500 bg-indigo-50 shadow-sm'
                      : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`mt-1 p-1.5 rounded-md ${selectedScenario === scenario ? 'bg-white' : 'bg-slate-100 group-hover:bg-white'}`}>
                      <CategoryIcon category={scenario.category} />
                    </div>
                    <div>
                      <span className={`font-medium block text-sm ${selectedScenario === scenario ? 'text-indigo-900' : 'text-slate-700'}`}>{scenario.title}</span>
                      <span className={`text-xs ${selectedScenario === scenario ? 'text-indigo-700' : 'text-slate-500'}`}>{scenario.description}</span>
                    </div>
                  </div>
                  {selectedScenario === scenario && <Check className="w-4 h-4 text-indigo-600" />}
                </button>
              ))}
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">Or describe a specific situation:</label>
              <textarea
                value={customTopic}
                onChange={(e) => { setCustomTopic(e.target.value); setSelectedScenario(null); }}
                placeholder="E.g., My wife wants to visit her parents every weekend, but I need rest..."
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm resize-none"
                rows={3}
              />
            </div>

            <div className="mt-6 mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-3">2. Who are you talking to?</label>
              <div className="flex gap-2">
                {['partner', 'parents', 'in-laws'].map((p) => (
                  <button
                    key={p}
                    onClick={() => setPartnerType(p)}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-all border ${
                      partnerType === p
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || (!selectedScenario && !customTopic)}
              className="mt-auto w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md active:scale-95"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Users className="w-5 h-5" />}
              Generate Guide Script
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 min-h-[500px] flex flex-col relative overflow-hidden">
          <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-4">
             <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                <span className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xs">3</span>
                Your Script & Strategy
             </h3>
             {generatedScript && (
               <button 
                 onClick={handleCopy}
                 className="text-xs flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 transition-colors"
               >
                 {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                 {copied ? "Copied" : "Copy"}
               </button>
             )}
          </div>
          
          {loading ? (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 animate-pulse">
              <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
                 <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
              </div>
              <p className="font-medium text-slate-600">Consulting Saathi AI...</p>
              <p className="text-sm">Crafting a diplomatic response</p>
            </div>
          ) : generatedScript ? (
            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar animate-in fade-in slide-in-from-bottom-2">
              <div className="prose prose-indigo prose-sm max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap">
                {generatedScript}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 bg-slate-50/50 rounded-lg border-2 border-dashed border-slate-200 m-2">
              <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
                 <MessageSquare className="w-8 h-8 text-indigo-200" />
              </div>
              <h4 className="text-slate-600 font-medium mb-1">Ready to help</h4>
              <p className="text-center px-8 text-sm max-w-xs">Select a scenario on the left to receive a tailored conversation guide, preparation tips and exact words to use.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommunicationHub;