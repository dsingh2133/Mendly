import React, { useState } from 'react';
import { Scale, FileText, ShieldAlert, BookOpen, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';

const LEGAL_TOPICS = [
  {
    title: "Marriage Registration",
    icon: <FileText className="w-5 h-5" />,
    content: "In India, marriage registration is mandatory. You can register under the Hindu Marriage Act (1955) or the Special Marriage Act (1954). The Hindu Marriage Act applies if both partners are Hindu, Buddhist, Jain, or Sikh. The Special Marriage Act is for inter-faith marriages or those preferring a civil contract. Registration provides legal proof of marriage, crucial for visas, joint loans, and insurance."
  },
  {
    title: "Understanding Section 498A",
    icon: <ShieldAlert className="w-5 h-5" />,
    content: "Section 498A of the IPC is designed to protect women from cruelty and dowry harassment. While essential for protection, there is fear among men regarding its misuse. Legal awareness is key: Maintain transparency in financial exchanges, document communications if conflicts arise, and seek mediation early. A holistic approach to conflict resolution often prevents legal escalation."
  },
  {
    title: "Prenuptial Agreements",
    icon: <BookOpen className="w-5 h-5" />,
    content: "Currently, prenuptial agreements are not legally binding in Indian courts under most personal laws, as marriage is often viewed as a sacrament. However, they can be considered by courts as a 'memorandum of understanding' to gauge the intent of parties. Discussing assets clearly before marriage is still recommended for trust-building, even if a formal prenup isn't fully enforceable."
  },
  {
    title: "Rights & Duties",
    icon: <Scale className="w-5 h-5" />,
    content: "Both spouses have rights to residency in the shared household. Maintenance laws (Section 125 CrPC) ensure financial support for a dependent spouse. Understanding that marriage is a partnership of equals in the eyes of the law helps in setting respectful boundaries with extended family regarding interference in your marital home."
  }
];

const LegalGuide: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-2">
          <Scale className="w-6 h-6 text-indigo-600" />
          Legal Awareness
        </h2>
        <p className="text-slate-600">
          Knowledge is your best defense against anxiety. Understanding the legal framework of Indian marriages helps you make informed decisions and protects your future.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          {LEGAL_TOPICS.map((topic, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-xl shadow-sm border transition-all ${
                openIndex === index ? 'border-indigo-300 ring-1 ring-indigo-50' : 'border-slate-200'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-4 bg-white hover:bg-slate-50 transition-colors rounded-xl"
              >
                <div className="flex items-center gap-4 font-semibold text-slate-800">
                  <div className={`p-2 rounded-lg ${openIndex === index ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'}`}>
                    {topic.icon}
                  </div>
                  {topic.title}
                </div>
                {openIndex === index ? <ChevronUp className="w-5 h-5 text-indigo-500" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
              </button>
              {openIndex === index && (
                <div className="px-4 pb-4 pt-0">
                  <div className="pt-4 border-t border-slate-100 text-slate-600 text-sm leading-7">
                    {topic.content}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-indigo-900 rounded-xl p-8 text-white flex flex-col justify-between shadow-lg relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-16 -mt-16 pointer-events-none"></div>
             <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-500 opacity-20 rounded-full -ml-12 -mb-12 pointer-events-none"></div>
            
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-indigo-300" />
                Quick Protection Tips
              </h3>
              <ul className="space-y-5 text-indigo-100">
                <li className="flex gap-4">
                  <span className="bg-indigo-700 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 border border-indigo-600">1</span>
                  <p className="text-sm leading-snug">Keep digital copies of all major purchases made for the wedding or household in a personal cloud drive.</p>
                </li>
                <li className="flex gap-4">
                  <span className="bg-indigo-700 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 border border-indigo-600">2</span>
                  <p className="text-sm leading-snug">Discuss whether you will have a joint bank account or separate accounts <span className="underline decoration-indigo-400">before</span> the wedding.</p>
                </li>
                <li className="flex gap-4">
                  <span className="bg-indigo-700 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 border border-indigo-600">3</span>
                  <p className="text-sm leading-snug">If buying property jointly, understand the implications of co-ownership and loan liability clearly.</p>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl text-amber-900 flex gap-3 text-xs leading-relaxed">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-amber-600" />
            <p>
              <span className="font-semibold block mb-1">Disclaimer</span>
              This information is for educational purposes only and does not constitute legal advice. Laws change and vary by location. Always consult a qualified advocate for specific legal issues.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalGuide;