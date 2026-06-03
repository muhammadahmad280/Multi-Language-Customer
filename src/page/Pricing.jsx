import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Sparkles, Zap, Shield, HelpCircle } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: '$49',
      period: '/month',
      desc: 'Ideal for startups exploring AI-driven support.',
      features: ['1,000 AI Conversations', 'Standard Response Time', '3 Team Members', 'Custom API Access'],
      buttonText: 'Get Started',
      isPopular: false,
    },
    {
      name: 'Professional',
      price: '$149',
      period: '/month',
      desc: 'Comprehensive power for growing teams.',
      features: ['10,000 AI Conversations', 'Priority GPU Processing', 'Unlimited Team Members', 'Advanced API Integration', 'Custom Sentiment Analysis'],
      buttonText: 'Upgrade Now',
      isPopular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      desc: 'Bespoke solutions for global scale.',
      features: ['Unlimited AI Conversations', 'Dedicated Node Instance', 'On-Premise Deployment', '24/7 Priority Concierge'],
      buttonText: 'Contact Sales',
      isPopular: false,
    },
  ];

  const comparisons = [
    { feature: 'Monthly AI Credits', starter: '100k Tokens', pro: '1M Tokens', enterprise: 'Unlimited' },
    { feature: 'API Rate Limits', starter: '60 req/min', pro: '300 req/min', enterprise: 'Custom Bursting' },
    { feature: 'Collaboration Tools', starter: 'Basic Shared Inbox', pro: 'Advanced RBAC', enterprise: 'Full SSO/SAML' },
    { feature: 'Custom LLM Training', starter: '—', pro: 'Fine-tuning Included', enterprise: 'Bespoke Architecture' },
    { feature: 'Analytics Dashboard', starter: 'Standard', pro: 'Real-time Advanced', enterprise: 'BI Integration' },
  ];

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white font-sans selection:bg-blue-500/30">
      
      {/* Hero Section */}
      <div className="max-w-5xl mx-auto pt-20 pb-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Precision Pricing for <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Next-Gen Intelligence</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
          Scale your customer operations with AI that thinks, learns, and delivers results. Choose the plan that aligns with your enterprise vision.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4 mb-24">
        {plans.map((plan, idx) => (
          <div 
            key={idx}
            className={`relative rounded-2xl p-6 bg-[#131926]/60 border transition-all duration-300 hover:translate-y-[-4px] ${
              plan.isPopular 
                ? 'border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.15)] before:absolute before:top-0 before:left-1/2 before:-translate-x-1/2 before:w-32 before:h-[2px] before:bg-gradient-to-r before:from-blue-500 before:to-purple-500' 
                : 'border-gray-800 hover:border-gray-700'
            }`}
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 px-2.5 py-1 bg-blue-950/40 rounded-full border border-blue-900/30">
              {plan.name}
            </span>
            
            <div className="mt-4 mb-2 flex items-baseline">
              <span className="text-4xl font-extrabold tracking-tight">{plan.price}</span>
              <span className="text-gray-500 ml-1 text-sm">{plan.period}</span>
            </div>
            <p className="text-gray-400 text-sm mb-6 min-h-[40px]">{plan.desc}</p>

            <ul className="space-y-3.5 mb-8 text-sm text-gray-300">
              {plan.features.map((feat, fIdx) => (
                <li key={fIdx} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <Link to="/contact" className="block w-full">
              <button 
                className={`w-full py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  plan.isPopular 
                    ? 'bg-gradient-to-r from-blue-550 to-purple-500 text-white hover:opacity-90 shadow-[0_4px_12px_rgba(59,130,246,0.25)]' 
                    : 'bg-transparent border border-gray-700 hover:bg-gray-800 text-gray-300'
                }`}
              >
                {plan.buttonText}
              </button>
            </Link>
          </div>
        ))}
      </div>

      {/* Comparison Table Section */}
      <div className="max-w-5xl mx-auto px-4 mb-24">
        <h2 className="text-2xl font-bold text-center mb-10">Compare Capabilities</h2>
        <div className="overflow-x-auto rounded-xl border border-gray-800/60 bg-[#131926]/30 backdrop-blur-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-800/80 text-xs font-semibold uppercase tracking-wider text-gray-400 bg-[#131926]/80">
                <th className="py-4 px-6">Feature Set</th>
                <th className="py-4 px-6">Starter</th>
                <th className="py-4 px-6 text-blue-400">Professional</th>
                <th className="py-4 px-6">Enterprise</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-gray-800/40 text-gray-300">
              {comparisons.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-gray-800/10 transition-colors">
                  <td className="py-4 px-6 font-medium text-gray-200">{row.feature}</td>
                  <td className="py-4 px-6 text-gray-400">{row.starter}</td>
                  <td className="py-4 px-6 text-gray-200 font-medium">{row.pro}</td>
                  <td className="py-4 px-6 text-gray-400">{row.enterprise}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer Banner CTA */}
      <div className="max-w-4xl mx-auto px-4 pb-20">
        <div className="rounded-2xl p-8 bg-gradient-to-b from-[#131926] to-[#0E1320] border border-gray-800 text-center relative overflow-hidden">
          <h3 className="text-2xl font-bold mb-2">Need a custom AI ecosystem?</h3>
          <p className="text-gray-400 text-sm max-w-lg mx-auto mb-6">
            Our solution architects are ready to help you design an AI support system that integrates perfectly with your existing tech stack.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <button className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-xl text-sm font-medium shadow-lg transition-colors cursor-pointer">
                Schedule Strategy Call
              </button>
            </Link>
            <button className="bg-gray-800 hover:bg-gray-700 border border-gray-700 px-5 py-2 rounded-xl text-sm font-medium transition-colors">
              View Tech Specs
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Pricing