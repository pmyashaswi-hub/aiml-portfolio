'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaCheckCircle, FaSpinner } from 'react-icons/fa';

export function ContactForm() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setStatus('error');
      return;
    }

    setStatus('sending');

    // Simulate server action
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus('success');
      setFormState({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (status === 'error') setStatus('idle');
  };

  return (
    <div className="glass-effect p-8 rounded-3xl shadow-xl w-full max-w-xl mx-auto relative overflow-hidden">
      {status === 'success' ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="py-12 flex flex-col items-center justify-center text-center space-y-4"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <FaCheckCircle className="w-16 h-16 text-emerald-500" />
          </motion.div>
          <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Message Sent!
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm max-w-xs">
            Thank you for reaching out. I'll get back to you as soon as possible!
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="mt-6 px-6 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors font-medium text-sm cursor-pointer"
          >
            Send Another Message
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-2">
            Send a Direct Message
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col space-y-1">
              <label htmlFor="name" className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formState.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 rounded-xl bg-slate-100/50 dark:bg-slate-900/35 border border-slate-200/50 dark:border-slate-800/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-cyan/35 text-sm transition-all"
                placeholder="John Doe"
              />
            </div>
            
            <div className="flex flex-col space-y-1">
              <label htmlFor="email" className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 rounded-xl bg-slate-100/50 dark:bg-slate-900/35 border border-slate-200/50 dark:border-slate-800/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-cyan/35 text-sm transition-all"
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div className="flex flex-col space-y-1">
            <label htmlFor="subject" className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formState.subject}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-100/50 dark:bg-slate-900/35 border border-slate-200/50 dark:border-slate-800/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-cyan/35 text-sm transition-all"
              placeholder="Internship Inquiry / Project Collaboration"
            />
          </div>

          <div className="flex flex-col space-y-1">
            <label htmlFor="message" className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formState.message}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-100/50 dark:bg-slate-900/35 border border-slate-200/50 dark:border-slate-800/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-cyan/35 text-sm transition-all resize-none"
              placeholder="Hi! I saw your portfolio and would love to discuss..."
            />
          </div>

          {status === 'error' && (
            <p className="text-xs text-rose-500 font-medium">
              Please fill out all required fields before submitting.
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-violet hover:from-accent-cyan/90 hover:to-accent-violet/90 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'sending' ? (
              <>
                Sending Message...
                <FaSpinner className="w-4 h-4 animate-spin" />
              </>
            ) : (
              <>
                Send Message
                <FaPaperPlane className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
