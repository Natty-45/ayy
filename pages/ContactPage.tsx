import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { generateProjectScope } from '../services/geminiService';

const ContactPage = () => {
  const [formState, setFormState] = useState({ name: '', email: '', type: 'Marketing', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [aiProposal, setAiProposal] = useState<string | null>(null);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  const validateForm = () => {
    let isValid = true;
    const newErrors = { name: '', email: '', message: '' };

    if (!formState.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formState.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!emailRegex.test(formState.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    if (!formState.message.trim()) {
      newErrors.message = 'Please provide details about your project';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormState({ ...formState, [field]: value });
    // Clear error for specific field when user types
    if (errors[field as keyof typeof errors]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Message sent! We will get back to you shortly.");
      setFormState({ name: '', email: '', type: 'Marketing', message: '' });
      setErrors({ name: '', email: '', message: '' });
    }, 1500);
  };

  const handleAiConsult = async () => {
    // Basic validation for AI consult
    const newErrors = { ...errors };
    let isValid = true;

    if (!formState.name.trim()) {
        newErrors.name = 'Name is required for AI scope';
        isValid = false;
    }
    if (!formState.message.trim()) {
        newErrors.message = 'Project details are required for AI scope';
        isValid = false;
    }

    setErrors(newErrors);
    if (!isValid) return;

    setIsGeneratingAi(true);
    const proposal = await generateProjectScope(formState.name, formState.type, formState.message);
    setAiProposal(proposal);
    setIsGeneratingAi(false);
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-white text-brand-dark">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">Start Your Journey</h1>
          <p className="text-gray-600">Tell us about your project. Our AI can even help draft a scope for you instantly.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 bg-gray-50 p-8 rounded-2xl shadow-sm"
          >
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div>
                <label className="block text-sm font-bold mb-2">Name</label>
                <input 
                  type="text" 
                  className={`w-full p-4 rounded-lg border outline-none transition-all ${
                    errors.name 
                      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200' 
                      : 'border-gray-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-light'
                  }`}
                  placeholder="John Doe"
                  value={formState.name}
                  onChange={e => handleInputChange('name', e.target.value)}
                />
                {errors.name && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle size={12} /> {errors.name}
                    </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Email</label>
                <input 
                  type="email" 
                  className={`w-full p-4 rounded-lg border outline-none transition-all ${
                    errors.email 
                      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200' 
                      : 'border-gray-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-light'
                  }`}
                  placeholder="john@example.com"
                  value={formState.email}
                  onChange={e => handleInputChange('email', e.target.value)}
                />
                {errors.email && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle size={12} /> {errors.email}
                    </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Project Type</label>
                <select 
                  className="w-full p-4 rounded-lg border border-gray-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-light outline-none transition-all"
                  value={formState.type}
                  onChange={e => handleInputChange('type', e.target.value)}
                >
                  <option>Marketing Campaign</option>
                  <option>Web Development</option>
                  <option>Mobile App</option>
                  <option>SEO Optimization</option>
                  <option>Brand Identity</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Project Details</label>
                <textarea 
                  rows={4}
                  className={`w-full p-4 rounded-lg border outline-none transition-all ${
                    errors.message 
                      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200' 
                      : 'border-gray-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-light'
                  }`}
                  placeholder="I need a website that..."
                  value={formState.message}
                  onChange={e => handleInputChange('message', e.target.value)}
                />
                {errors.message && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle size={12} /> {errors.message}
                    </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-brand-dark text-white font-bold py-4 rounded-lg hover:bg-brand-primary transition-colors flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? <Loader2 className="animate-spin"/> : <Send size={20}/>}
                  Send Request
                </button>
                
                <button 
                  type="button"
                  onClick={handleAiConsult}
                  disabled={isGeneratingAi}
                  className="flex-1 bg-brand-light text-brand-dark font-bold py-4 rounded-lg hover:bg-brand-primary/20 transition-colors flex justify-center items-center gap-2 border border-brand-primary/20 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isGeneratingAi ? <Loader2 className="animate-spin"/> : <Sparkles size={20} className="text-brand-primary"/>}
                  Generate AI Scope
                </button>
              </div>
            </form>
          </motion.div>

          {/* Contact Info & AI Output */}
          <div className="space-y-8">
            <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.3 }}
               className="bg-brand-dark text-white p-8 rounded-2xl"
            >
              <h3 className="text-xl font-bold mb-4">Contact Info</h3>
              <div className="space-y-4 text-sm text-gray-300">
                <p>123 Digital Ave,<br/>Tech City, TC 90210</p>
                <p>+1 (555) 123-4567</p>
                <p>hello@ayaandigital.com</p>
              </div>
            </motion.div>

            <AnimatePresence>
              {aiProposal && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-brand-light border border-brand-primary p-6 rounded-2xl shadow-lg relative"
                >
                  <div className="absolute -top-3 -right-3 bg-brand-primary text-white p-2 rounded-full">
                    <Sparkles size={16} />
                  </div>
                  <h4 className="font-bold text-brand-dark mb-2 text-sm uppercase tracking-wide">AI Project Proposal</h4>
                  <p className="text-sm text-gray-700 leading-relaxed italic">
                    "{aiProposal}"
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;