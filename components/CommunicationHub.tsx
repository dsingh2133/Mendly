import React, { useState } from 'react';
import { generateCommunicationScript } from '../services/geminiService';
import { MessageSquare, Users, Heart, Briefcase, ChevronRight, Loader2 } from 'lucide-react';
import { ScriptScenario } from '../types';

const SCENARIOS: ScriptScenario[] = [
  { title: "Financial Transparency", description: "Discussing debt and salary with your partner.", category: "finance" },
  { title: "Living Arrangements", description: "Discussing moving out vs. living with parents.", category: "family" },
  { title: "Career Ambitions", description: "Balancing work hours with new marital duties.", category: "career" },
  { title: "Intimacy Expectations", description: "Open conversation about physical and emotional needs.", category: "intimacy" },
  { title: "Wedding Budget Boundaries", description: "Telling parents the wedding budget is fixed.", category: "family" },
];

const CommunicationHub: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<ScriptScenario | null>(null);
  const [customTopic, setCustomTopic] = useState('');
  const [generatedScript, setGeneratedScript] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [partnerType, setPartnerType] = useState('partner'); // partner, parents, in-laws

  const handleGenerate = async () => {
    const topic = selectedScenario ? selectedScenario.description : customTopic;
    if (!topic) return;

    setLoading(true);
    const script = await generateCommunicationScript(topic, partnerType);
    setGeneratedScript(script);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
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
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="font-semibold text-slate-800 mb-4">1. Choose a Scenario</h3>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
              {SCENARIOS.map((scenario, idx) => (
                <button
                  key={idx}
                  onClick={() => { setSelectedScenario(scenario); setCustomTopic(''); setGeneratedScript(null); }}
                  className={`w-full text-left p-3 rounded-lg border transition-all flex justify-between items-center ${
                    selectedScenario === scenario
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-900'
                      : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <span className="font-medium block">{scenario.title}</span>
                    <span className="text-xs text-slate-500">{scenario.description}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${selectedScenario === scenario ? 'text-indigo-600' : 'text-slate-400'}`} />
                </button>
              ))}
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-slate-700 mb-1">Or describe a specific situation:</label>
              <textarea
                value={customTopic}
                onChange={(e) => { setCustomTopic(e.target.value); setSelectedScenario(null); }}
                placeholder="E.g., My wife wants to visit her parents every weekend, but I need rest..."
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm"
                rows={3}
              />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">2. Who are you talking to?</label>
              <div className="flex gap-2">
                {['partner', 'parents', 'in-laws'].map((p) => (
                  <button
                    key={p}
                    onClick={() => setPartnerType(p)}
                    className={`px-4 py-2 rounded-full text-sm font-medium capitalize ${
                      partnerType === p
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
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
              className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Users className="w-5 h-5" />}
              Generate Guide Script
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 min-h-[400px]">
          <h3 className="font-semibold text-slate-800 mb-4">Your Guide</h3>
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400">
              <Loader2 className="w-8 h-8 animate-spin mb-2" />
              <p>Consulting the experts...</p>
            </div>
          ) : generatedScript ? (
            <div className="prose prose-indigo prose-sm max-w-none overflow-y-auto max-h-[500px] p-2">
              <div className="whitespace-pre-wrap leading-relaxed text-slate-700">
                {generatedScript}
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-100 rounded-lg">
              <MessageSquare className="w-12 h-12 mb-2 opacity-20" />
              <p className="text-center px-8">Select a scenario to receive a tailored conversation guide, including preparation tips and script ideas.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommunicationHub;