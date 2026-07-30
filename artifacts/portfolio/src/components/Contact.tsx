import React, { useState } from 'react';
import { Send, Github, Linkedin, Mail } from 'lucide-react';
import emailjs from '@emailjs/browser';

// ─── EmailJS Config ─────────────────────────────────────────────────────────
// Replace these with your actual IDs from https://www.emailjs.com/
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  || 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || 'YOUR_PUBLIC_KEY';
// ────────────────────────────────────────────────────────────────────────────

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [fields, setFields] = useState({ name: '', from_email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setErrorMsg('');

    // Build a formatted timestamp in the sender's locale
    const now = new Date();
    const sentTime = now.toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name:       fields.name,        // {{name}} in template body
          email:      fields.from_email,  // {{email}} in template body
          from_email: fields.from_email,  // {{from_email}} for Reply-To header
          message:    fields.message,     // {{message}} in template body
          time:       sentTime,           // {{time}} in template body
          title:      'New Portfolio Message', // {{title}} in subject line
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      setFormState('success');
      setFields({ name: '', from_email: '', message: '' });
    } catch (err: unknown) {
      console.error('EmailJS error:', err);
      setErrorMsg('Failed to send message. Please try emailing me directly.');
      setFormState('error');
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">

          {/* Left column */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">Get In Touch</h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg font-light leading-relaxed mb-10">
              I'm currently looking for internship opportunities and my inbox is always open.
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="flex flex-col gap-6">
              <a
                href="mailto:sriramtech2007@gmail.com"
                className="flex items-center gap-4 text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors w-fit group"
              >
                <div className="w-12 h-12 rounded-full bg-gray-50 dark:bg-gray-800 group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                  <Mail size={20} />
                </div>
                <span className="font-medium text-sm">sriramtech2007@gmail.com</span>
              </a>

              <div className="flex items-center gap-4 mt-4">
                <a
                  href="https://github.com/Sriram-Manikandan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-gray-50 dark:bg-gray-800 hover:bg-primary hover:text-white flex items-center justify-center text-gray-600 dark:text-gray-400 transition-all"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/srirammanikandan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-gray-50 dark:bg-gray-800 hover:bg-[#0A66C2] hover:text-white flex items-center justify-center text-gray-600 dark:text-gray-400 transition-all"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Right column — form */}
          <div className="bg-gray-50 dark:bg-gray-800 p-8 md:p-10 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
            {formState === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <Send size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Message Sent!</h3>
                <p className="text-gray-500 dark:text-gray-400">Thank you for reaching out. I'll get back to you soon.</p>
                <button
                  onClick={() => setFormState('idle')}
                  className="mt-6 text-sm text-primary hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={fields.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900 placeholder:text-gray-400"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="from_email" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="from_email"
                    name="from_email"
                    required
                    value={fields.from_email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900 placeholder:text-gray-400"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={fields.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900 resize-none placeholder:text-gray-400"
                    placeholder="Hello, I'd like to talk about..."
                  ></textarea>
                </div>


                {formState === 'error' && (
                  <p className="text-sm text-red-500 dark:text-red-400 -mt-2">
                    {errorMsg}{' '}
                    <a href="mailto:sriramtech2007@gmail.com" className="underline hover:text-red-600">
                      sriramtech2007@gmail.com
                    </a>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="w-full bg-primary text-white font-medium py-3.5 rounded-xl hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2 shadow-sm"
                >
                  {formState === 'submitting' ? (
                    <>
                      <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    <><Send size={18} /> Send Message</>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
