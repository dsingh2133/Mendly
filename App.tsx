import React, { useState } from 'react';
import { Home, IndianRupee, MessageSquare, Scale, Bot, Menu, X } from 'lucide-react';
import Dashboard from './components/Dashboard';
import FinancePlanner from './components/FinancePlanner';
import CommunicationHub from './components/CommunicationHub';
import LegalGuide from './components/LegalGuide';
import ChatMentor from './components/ChatMentor';
import { AppSection } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.DASHBOARD);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: AppSection.DASHBOARD, label: 'Dashboard', icon: <Home className="w-5 h-5" /> },
    { id: AppSection.FINANCE, label: 'Finance', icon: <IndianRupee className="w-5 h-5" /> },
    { id: AppSection.COMMUNICATION, label: 'Communication', icon: <MessageSquare className="w-5 h-5" /> },
    { id: AppSection.LEGAL, label: 'Legal Guide', icon: <Scale className="w-5 h-5" /> },
    { id: AppSection.MENTOR, label: 'AI Saathi', icon: <Bot className="w-5 h-5" /> },
  ];

  const handleNavClick = (section: AppSection) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 fixed h-full z-20">
        <div className="p-6 border-b border-slate-100">
          <h1 className="text-2xl font-bold text-indigo-800 tracking-tight">Grihastha<span className="text-indigo-600">Guide</span></h1>
          <p className="text-xs text-slate-500 mt-1">Holistic Prep for Grooms</p>
        </div>
        <nav className="flex-1 py-6 px-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeSection === item.id
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-100">
          <div className="bg-indigo-900 rounded-lg p-4 text-white">
            <p className="text-xs opacity-70 mb-1">Status</p>
            <p className="text-sm font-semibold">Pre-Wedding Phase</p>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-white border-b border-slate-200 z-30 px-4 py-3 flex justify-between items-center shadow-sm">
        <h1 className="text-xl font-bold text-indigo-800">Grihastha<span className="text-indigo-600">Guide</span></h1>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-600">
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-20 bg-white pt-16">
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-4 rounded-lg text-base font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8 max-w-7xl mx-auto w-full">
        <div className="max-w-5xl mx-auto">
          {activeSection === AppSection.DASHBOARD && <Dashboard onNavigate={handleNavClick} />}
          {activeSection === AppSection.FINANCE && <FinancePlanner />}
          {activeSection === AppSection.COMMUNICATION && <CommunicationHub />}
          {activeSection === AppSection.LEGAL && <LegalGuide />}
          {activeSection === AppSection.MENTOR && <ChatMentor />}
        </div>
      </main>
    </div>
  );
};

export default App;