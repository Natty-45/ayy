import React, { useState } from 'react';
import { Division } from '../types';
import { motion } from 'framer-motion';
import { Check, HelpCircle, ArrowRight, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';

interface PricingPageProps {
  division: Division;
}

const PricingPage: React.FC<PricingPageProps> = ({ division }) => {
  const isSoftware = division === Division.SOFTWARE;
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: "Starter",
      description: isSoftware ? "Perfect for MVPs & prototypes." : "For small businesses starting out.",
      price: isSoftware ? 2500 : 950,
      period: isSoftware ? "project" : "mo",
      features: isSoftware 
        ? ["Single Page Application", "Basic SEO", "Contact Form", "1 Month Support", "Mobile Responsive"]
        : ["2 Social Platforms", "4 Blog Posts/mo", "Basic Analytics", "Email Support", "Monthly Strategy Call"],
    },
    {
      name: "Growth",
      description: isSoftware ? "For scaling products." : "Accelerate your market presence.",
      price: isSoftware ? 5000 : 1800,
      period: isSoftware ? "project" : "mo",
      popular: true,
      features: isSoftware 
        ? ["Full Web App / CMS", "User Authentication", "Database Integration", "3 Months Support", "Admin Dashboard", "Payment Integration"]
        : ["4 Social Platforms", "8 Blog Posts/mo", "SEO & Backlinking", "PPC Management", "Video Content (1/mo)", "Weekly Reporting"],
    },
    {
      name: "Enterprise",
      description: isSoftware ? "Complex ecosystems." : "Total market domination.",
      price: "Custom",
      period: "quote",
      features: isSoftware 
        ? ["Microservices Architecture", "Native Mobile Apps", "High-Load Scaling", "Dedicated Team", "24/7 SLA", "Custom Security"]
        : ["Full Creative Team", "PR & Crisis Mgmt", "Global Ad Strategy", "24/7 Dedicated Manager", "Daily Content", "Event Coverage"],
    },
  ];

  const faqs = [
    {
      q: "What happens after I purchase?",
      a: "We kick off with a discovery call within 24 hours to align on your vision, followed by a dedicated roadmap tailored to your goals.",
    },
    {
      q: "Can I upgrade my plan later?",
      a: "Absolutely. Our solutions are designed to scale. You can move to a higher tier at any time with zero downtime.",
    },
    {
      q: "Do you offer refunds?",
      a: "We work in milestones. If you're not satisfied with the initial strategy phase, we offer a partial refund guarantee.",
    },
    {
      q: "How long does a typical project take?",
      a: isSoftware ? "MVPs take 2-4 weeks. Full scale apps take 2-4 months." : "Marketing results typically ramp up within the first 30-60 days.",
    },
  ];

  const bgColor = isSoftware ? 'bg-[#050505]' : 'bg-white';
  const textColor = isSoftware ? 'text-white' : 'text-brand-dark';
  const cardBg = isSoftware ? 'bg-white/5 border-white/10' : 'bg-white border-gray-100 shadow-xl';

  return (
    <div className={`min-h-screen ${bgColor} ${textColor} pt-32 pb-20`}>
      {isSoftware && <div className="fixed inset-0 software-grid opacity-20 pointer-events-none"></div>}
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <ScrollReveal width="100%">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h6 className={`text-sm font-bold tracking-widest uppercase mb-4 ${isSoftware ? 'text-brand-accent' : 'text-brand-primary'}`}>
              Invest in your future
            </h6>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Transparent Pricing.<br/>No Hidden Fees.
            </h1>
            <p className={`text-xl ${isSoftware ? 'text-gray-400' : 'text-gray-500'}`}>
              Whether you need a quick launch or a long-term partner, we have a plan that fits your ambition.
            </p>

            {/* Toggle (Visual only for this demo as logic differs per division) */}
            {!isSoftware && (
              <div className="flex items-center justify-center gap-4 mt-8">
                <span className={`text-sm font-bold ${!isAnnual ? 'opacity-100' : 'opacity-50'}`}>Monthly</span>
                <button 
                  onClick={() => setIsAnnual(!isAnnual)}
                  className={`w-14 h-8 rounded-full p-1 transition-colors ${isAnnual ? 'bg-brand-primary' : 'bg-gray-300'}`}
                >
                  <div className={`w-6 h-6 rounded-full bg-white shadow-sm transition-transform ${isAnnual ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
                <span className={`text-sm font-bold ${isAnnual ? 'opacity-100' : 'opacity-50'}`}>
                  Yearly <span className="text-brand-primary text-xs ml-1">(Save 20%)</span>
                </span>
              </div>
            )}
          </div>
        </ScrollReveal>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-32">
          {plans.map((plan, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className={`relative p-8 rounded-3xl h-full flex flex-col border transition-all duration-300 hover:-translate-y-2 ${cardBg} ${plan.popular ? (isSoftware ? 'border-brand-primary/50' : 'border-brand-primary ring-4 ring-brand-primary/5') : ''}`}>
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-primary text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
                    Most Popular
                  </div>
                )}
                
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={`text-sm mb-6 min-h-[40px] ${isSoftware ? 'text-gray-400' : 'text-gray-500'}`}>{plan.description}</p>
                
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{typeof plan.price === 'number' ? `$${plan.price.toLocaleString()}` : plan.price}</span>
                    {typeof plan.price === 'number' && <span className="text-sm opacity-60">/{plan.period}</span>}
                  </div>
                  {isAnnual && !isSoftware && typeof plan.price === 'number' && (
                    <div className="text-xs text-brand-primary font-bold mt-1">Billed ${plan.price * 10} yearly</div>
                  )}
                </div>

                <div className="flex-1 space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className={`p-1 rounded-full shrink-0 ${isSoftware ? 'bg-brand-primary/20 text-brand-primary' : 'bg-brand-light text-brand-dark'}`}>
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className={`text-sm ${isSoftware ? 'text-gray-300' : 'text-gray-600'}`}>{feature}</span>
                    </div>
                  ))}
                </div>

                <Link to="/contact" className="mt-auto">
                  <button className={`w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                    plan.popular 
                      ? (isSoftware ? 'bg-brand-primary text-black hover:bg-white' : 'bg-brand-dark text-white hover:bg-brand-primary')
                      : (isSoftware ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-gray-100 text-brand-dark hover:bg-gray-200')
                  }`}>
                    Get Started <ArrowRight size={18}/>
                  </button>
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Comparison Table (Simplified) */}
        <ScrollReveal width="100%">
          <div className={`rounded-3xl p-8 md:p-12 mb-32 ${isSoftware ? 'bg-[#111] border border-white/10' : 'bg-gray-50'}`}>
             <h2 className="text-3xl font-bold mb-12 text-center">Feature Breakdown</h2>
             <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                    <thead>
                        <tr className={`border-b ${isSoftware ? 'border-white/10' : 'border-gray-200'}`}>
                            <th className="text-left py-4 px-4 w-1/3">Features</th>
                            <th className="py-4 px-4">Starter</th>
                            <th className="py-4 px-4 text-brand-primary">Growth</th>
                            <th className="py-4 px-4">Enterprise</th>
                        </tr>
                    </thead>
                    <tbody className={isSoftware ? 'text-gray-400' : 'text-gray-600'}>
                        {[
                            "Strategy & Consulting", 
                            "Dedicated Project Manager", 
                            "Custom Analytics Dashboard", 
                            "Priority 24/7 Support",
                            "Source Code Access"
                        ].map((feature, i) => (
                            <tr key={i} className={`border-b ${isSoftware ? 'border-white/5' : 'border-gray-200/50'}`}>
                                <td className={`py-4 px-4 font-medium ${isSoftware ? 'text-white' : 'text-brand-dark'}`}>{feature}</td>
                                <td className="py-4 px-4 text-center">{i < 1 ? <Check size={18} className="mx-auto text-brand-primary"/> : <Minus size={18} className="mx-auto opacity-20"/>}</td>
                                <td className="py-4 px-4 text-center">{i < 3 ? <Check size={18} className="mx-auto text-brand-primary"/> : <Minus size={18} className="mx-auto opacity-20"/>}</td>
                                <td className="py-4 px-4 text-center"><Check size={18} className="mx-auto text-brand-primary"/></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
          </div>
        </ScrollReveal>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <h2 className="text-3xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <div key={i} className={`p-6 rounded-2xl ${isSoftware ? 'bg-white/5 hover:bg-white/10' : 'bg-gray-50 hover:bg-white hover:shadow-lg'} transition-all`}>
                  <div className="flex gap-4">
                    <HelpCircle className={`shrink-0 ${isSoftware ? 'text-brand-accent' : 'text-brand-primary'}`} />
                    <div>
                      <h3 className="font-bold mb-2">{faq.q}</h3>
                      <p className={`text-sm leading-relaxed ${isSoftware ? 'text-gray-400' : 'text-gray-600'}`}>{faq.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Final CTA */}
        <ScrollReveal width="100%">
            <div className="mt-24 text-center">
                <h2 className="text-3xl font-bold mb-6">Still have questions?</h2>
                <Link to="/contact">
                    <button className="underline text-lg font-bold hover:text-brand-primary transition-colors">Contact our sales team</button>
                </Link>
            </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default PricingPage;