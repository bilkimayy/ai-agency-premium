'use client';

import React, { useState, useEffect } from 'react';

export default function Home() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'automation',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Load theme preference on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      // Default to dark mode for AI theme agency
      setTheme('dark');
    }
  }, []);

  // Update localStorage when theme changes
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      // Reset form
      setFormData({
        name: '',
        email: '',
        projectType: 'automation',
        message: '',
      });
      // Clear success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    }, 1500);
  };

  return (
    <div className={theme === 'dark' ? 'dark' : 'light'}>
      <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen transition-colors duration-500 bg-grid relative overflow-x-hidden">
        
        {/* Animated Background Glow Nodes */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-brand-cyan/15 dark:bg-brand-cyan/10 rounded-full blur-[120px] pointer-events-none animate-float-slow transition-opacity duration-500"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[45vw] h-[45vw] bg-brand-purple/15 dark:bg-brand-purple/10 rounded-full blur-[120px] pointer-events-none animate-float-medium transition-opacity duration-500"></div>
        <div className="absolute top-[40%] left-[30%] w-[35vw] h-[35vw] bg-brand-blue/10 dark:bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none animate-pulse-slow transition-opacity duration-500"></div>

        {/* Header / Navbar */}
        <header className="sticky top-0 z-50 glass-card transition-all duration-300 border-b border-slate-200/50 dark:border-slate-800/40">
          <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2 group cursor-pointer" id="nav-logo">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-cyan via-brand-blue to-brand-purple flex items-center justify-center shadow-lg shadow-brand-blue/20">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-5 h-5 text-white">
                  <path stroke-linecap="round" stroke-linejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
                </svg>
              </span>
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
                AetherAI
              </span>
            </div>

            {/* Menu Links */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium">
              <a href="#services" className="text-slate-600 hover:text-brand-cyan dark:text-slate-300 dark:hover:text-brand-cyan transition-colors">Services</a>
              <a href="#about" className="text-slate-600 hover:text-brand-cyan dark:text-slate-300 dark:hover:text-brand-cyan transition-colors">Capabilities</a>
              <a href="#contact" className="text-slate-600 hover:text-brand-cyan dark:text-slate-300 dark:hover:text-brand-cyan transition-colors">Contact</a>
            </div>

            {/* Theme Toggle & CTA */}
            <div className="flex items-center gap-4">
              <button 
                id="theme-toggler"
                onClick={toggleTheme}
                className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-700 hover:text-brand-cyan dark:text-slate-300 dark:hover:text-brand-cyan transition-all duration-300 active:scale-95 border border-slate-200 dark:border-slate-800"
                aria-label="Toggle light/dark mode"
              >
                {theme === 'dark' ? (
                  // Sun Icon
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5 transition-transform duration-500 hover:rotate-45">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m0 13.5V21M4.929 4.929l1.591 1.591m10.97 10.97l1.59 1.59M3 12h2.25m13.5 0H21M4.929 19.071l1.591-1.59m10.97-10.97l1.59-1.59M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z" />
                  </svg>
                ) : (
                  // Moon Icon
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5 transition-transform duration-500 hover:-rotate-12">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
                  </svg>
                )}
              </button>
              
              <a 
                href="#contact" 
                className="hidden sm:inline-flex px-5 py-2 text-xs font-semibold rounded-xl text-white bg-gradient-to-r from-brand-blue to-brand-purple hover:from-brand-cyan hover:to-brand-blue transition-all duration-300 shadow-md shadow-brand-blue/20 hover:shadow-brand-blue/30 active:scale-[0.98]"
              >
                Hire Us
              </a>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="relative max-w-7xl mx-auto px-6 pt-16 pb-20 sm:pt-24 sm:pb-32 flex flex-col items-center text-center">
          {/* Animated Glow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand-cyan/30 bg-brand-cyan/5 text-xs font-semibold tracking-wide text-brand-cyan dark:text-brand-cyan/90 mb-8 animate-pulse-slow">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan"></span>
            AetherAI System is Live
          </div>

          {/* Headline */}
          <h1 className="max-w-4xl text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-8">
            Architecting the Future of{' '}
            <span className="bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple bg-clip-text text-transparent select-all">
              Autonomous Intelligence
            </span>
          </h1>

          {/* Subheading */}
          <p className="max-w-2xl text-base sm:text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed">
            We design, build, and deploy premium cognitive AI systems and autonomous agents that automate complex workflows, transform operations, and multiply productivity.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md">
            <a 
              href="#contact" 
              className="w-full sm:w-auto px-8 py-4 text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple hover:opacity-90 shadow-xl shadow-brand-blue/20 transition-all duration-300 text-center active:scale-[0.98] focus:ring-2 focus:ring-brand-cyan/50 outline-none"
            >
              Get Started
            </a>
            <a 
              href="#services" 
              className="w-full sm:w-auto px-8 py-4 text-sm font-semibold rounded-xl border border-slate-300 dark:border-slate-800 bg-white/20 dark:bg-slate-900/30 hover:bg-slate-100 dark:hover:bg-slate-900/80 transition-all duration-300 text-center glass-card active:scale-[0.98]"
            >
              Explore Solutions
            </a>
          </div>

          {/* Decorative Visual Element */}
          <div className="mt-16 sm:mt-24 w-full max-w-5xl rounded-2xl border border-slate-200/50 dark:border-slate-800/60 p-2 sm:p-4 glass-card shadow-2xl relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-cyan/10 via-transparent to-brand-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="relative rounded-xl border border-slate-200/40 dark:border-slate-800/40 bg-slate-900/5 dark:bg-slate-950/80 overflow-hidden aspect-[16/9] flex items-center justify-center">
              {/* Fake Dashboard Layout */}
              <div className="absolute inset-0 flex flex-col p-4 sm:p-6 text-left">
                <div className="flex items-center justify-between border-b border-slate-200/20 dark:border-slate-800/50 pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                    <span className="text-xs text-slate-400 font-semibold ml-2">agent_system_dashboard.py</span>
                  </div>
                  <span className="text-[10px] text-brand-cyan uppercase bg-brand-cyan/10 px-2 py-0.5 rounded border border-brand-cyan/20">Agent Live</span>
                </div>
                
                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 overflow-hidden">
                  <div className="border border-slate-200/10 dark:border-slate-800/50 rounded-xl p-4 bg-slate-900/20 dark:bg-slate-950/50 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Neural Agent Activity</p>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 mt-1">99.84%</h3>
                    </div>
                    <div className="h-10 w-full bg-brand-cyan/10 rounded-lg flex items-end overflow-hidden p-1 gap-0.5">
                      <div className="h-[60%] w-full bg-brand-cyan rounded-sm"></div>
                      <div className="h-[75%] w-full bg-brand-cyan rounded-sm"></div>
                      <div className="h-[40%] w-full bg-brand-cyan rounded-sm"></div>
                      <div className="h-[90%] w-full bg-brand-cyan rounded-sm"></div>
                      <div className="h-[80%] w-full bg-brand-cyan rounded-sm"></div>
                      <div className="h-[95%] w-full bg-brand-cyan rounded-sm"></div>
                    </div>
                  </div>

                  <div className="border border-slate-200/10 dark:border-slate-800/50 rounded-xl p-4 bg-slate-900/20 dark:bg-slate-950/50 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Cognitive Load</p>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 mt-1">12.5 TFLOPS</h3>
                    </div>
                    <div className="h-10 w-full bg-brand-purple/10 rounded-lg flex items-end overflow-hidden p-1 gap-0.5">
                      <div className="h-[30%] w-full bg-brand-purple rounded-sm"></div>
                      <div className="h-[45%] w-full bg-brand-purple rounded-sm"></div>
                      <div className="h-[55%] w-full bg-brand-purple rounded-sm"></div>
                      <div className="h-[20%] w-full bg-brand-purple rounded-sm"></div>
                      <div className="h-[60%] w-full bg-brand-purple rounded-sm"></div>
                      <div className="h-[45%] w-full bg-brand-purple rounded-sm"></div>
                    </div>
                  </div>

                  <div className="border border-slate-200/10 dark:border-slate-800/50 rounded-xl p-4 bg-slate-900/20 dark:bg-slate-950/50 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Task Success Rate</p>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 mt-1">99.98%</h3>
                    </div>
                    <div className="h-10 w-full bg-brand-blue/10 rounded-lg flex items-end overflow-hidden p-1 gap-0.5">
                      <div className="h-[80%] w-full bg-brand-blue rounded-sm"></div>
                      <div className="h-[85%] w-full bg-brand-blue rounded-sm"></div>
                      <div className="h-[90%] w-full bg-brand-blue rounded-sm"></div>
                      <div className="h-[92%] w-full bg-brand-blue rounded-sm"></div>
                      <div className="h-[95%] w-full bg-brand-blue rounded-sm"></div>
                      <div className="h-[99%] w-full bg-brand-blue rounded-sm"></div>
                    </div>
                  </div>
                </div>
                
                {/* Simulated code output */}
                <div className="mt-4 border border-slate-200/10 dark:border-slate-800/50 rounded-xl p-4 bg-slate-950 text-[10px] sm:text-xs font-mono text-slate-400 overflow-hidden">
                  <p className="text-brand-cyan">&gt; initialized agent node "AetherCore"... success</p>
                  <p className="text-brand-purple">&gt; parsing semantic instructions... done [32.4ms]</p>
                  <p className="text-emerald-400">&gt; agent status: idling, waiting for input query...</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="relative max-w-7xl mx-auto px-6 py-20 sm:py-32 border-t border-slate-200/50 dark:border-slate-900">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
            <h2 className="text-xs font-bold text-brand-purple uppercase tracking-widest mb-3">Our Core Offerings</h2>
            <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">Cognitive Solutions That Scale</h3>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
              We engineer highly robust, scalable AI integrations tailored to resolve performance bottlenecks and automate core business operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Service Card 1 */}
            <div className="glass-card rounded-2xl p-8 hover:border-brand-cyan/50 hover:shadow-2xl hover:shadow-brand-cyan/5 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan mb-8 transition-transform duration-300 group-hover:scale-110">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" className="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.467 5.99 5.99 0 0 0-1.925 3.546 5.974 5.974 0 0 1-2.133-1A3.75 3.75 0 0 0 12 18Z" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364.364l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold tracking-tight mb-4 text-slate-800 dark:text-slate-100">Agentic Workflows</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  Design complex self-correcting logic chains. Our autonomous agent systems collaborate seamlessly to handle operations, customer success, and logistics with minimum latency.
                </p>
              </div>
              <a href="#contact" className="text-xs font-semibold text-brand-cyan flex items-center gap-1 hover:gap-2 transition-all">
                Learn more 
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-3.5 h-3.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </a>
            </div>

            {/* Service Card 2 */}
            <div className="glass-card rounded-2xl p-8 hover:border-brand-blue/50 hover:shadow-2xl hover:shadow-brand-blue/5 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue mb-8 transition-transform duration-300 group-hover:scale-110">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" className="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold tracking-tight mb-4 text-slate-800 dark:text-slate-100">Deep Predictive Analytics</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  Transform massive text and numeric databases into real-time business opportunities. Build and fine-tune transformer models to unlock forecasts, sentiment analysis, and risk monitoring.
                </p>
              </div>
              <a href="#contact" className="text-xs font-semibold text-brand-blue flex items-center gap-1 hover:gap-2 transition-all">
                Learn more 
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-3.5 h-3.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </a>
            </div>

            {/* Service Card 3 */}
            <div className="glass-card rounded-2xl p-8 hover:border-brand-purple/50 hover:shadow-2xl hover:shadow-brand-purple/5 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple mb-8 transition-transform duration-300 group-hover:scale-110">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" className="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-3.658C3.03 15.625 2 13.925 2 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold tracking-tight mb-4 text-slate-800 dark:text-slate-100">Collaborative Interface</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  Build conversational bridges between human decision-makers and system nodes. Construct clean UI applications powered by state-of-the-art Large Language Models.
                </p>
              </div>
              <a href="#contact" className="text-xs font-semibold text-brand-purple flex items-center gap-1 hover:gap-2 transition-all">
                Learn more 
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-3.5 h-3.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </a>
            </div>

          </div>
        </section>

        {/* Contact Form Section */}
        <section id="contact" className="relative max-w-5xl mx-auto px-6 py-20 sm:py-32 border-t border-slate-200/50 dark:border-slate-900">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-brand-cyan uppercase tracking-widest mb-3">Partner With Us</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">Start Your AI Integration</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              Ready to automate operations and maximize efficiency? Let us build customized agent solutions for your enterprise.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 sm:p-12 shadow-2xl relative">
            <form onSubmit={handleSubmit} className="space-y-6" id="consultation-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div>
                  <label htmlFor="name-input" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name-input"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    required
                    className="w-full px-4 py-3 text-sm rounded-xl bg-white dark:bg-slate-950/40 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/20 dark:focus:ring-brand-cyan/10 outline-none transition-all duration-300"
                  />
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="email-input" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email-input"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    required
                    className="w-full px-4 py-3 text-sm rounded-xl bg-white dark:bg-slate-950/40 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/20 dark:focus:ring-brand-cyan/10 outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* Project Type */}
              <div>
                <label htmlFor="project-select" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  What are you building?
                </label>
                <select
                  id="project-select"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 text-sm rounded-xl bg-white dark:bg-slate-950/40 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/20 dark:focus:ring-brand-cyan/10 outline-none transition-all duration-300"
                >
                  <option value="automation" className="bg-white dark:bg-slate-900">Workflow Automation Agents</option>
                  <option value="predictive" className="bg-white dark:bg-slate-900">Predictive Neural Analytics</option>
                  <option value="chat" className="bg-white dark:bg-slate-900">Conversational System Integrations</option>
                  <option value="other" className="bg-white dark:bg-slate-900">Other Custom AI Project</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message-textarea" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Project Details
                </label>
                <textarea
                  id="message-textarea"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about the processes you wish to automate or improve..."
                  required
                  className="w-full px-4 py-3 text-sm rounded-xl bg-white dark:bg-slate-950/40 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/20 dark:focus:ring-brand-cyan/10 outline-none transition-all duration-300 resize-none"
                ></textarea>
              </div>

              {/* Feedback messages */}
              {submitStatus === 'success' && (
                <div id="submit-success-msg" className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-sm font-semibold flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                  Consultation request submitted! Our system architect will email you within 24 hours.
                </div>
              )}

              {submitStatus === 'error' && (
                <div id="submit-error-msg" className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/10 text-rose-600 dark:text-rose-400 text-sm font-semibold flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                  </svg>
                  Please fill in all the required input fields correctly.
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                id="submit-btn"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple hover:opacity-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-brand-blue/15 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Transmitting Data...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Consultation Request</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-200/50 dark:border-slate-900 bg-white/40 dark:bg-slate-950/60 py-12 transition-colors duration-500">
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded bg-gradient-to-tr from-brand-cyan to-brand-purple flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-3.5 h-3.5 text-white">
                  <path stroke-linecap="round" stroke-linejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
                </svg>
              </span>
              <span className="font-bold text-sm tracking-tight text-slate-700 dark:text-slate-300">AetherAI Agency</span>
            </div>
            
            <p className="text-xs text-slate-400 dark:text-slate-500 text-center sm:text-left">
              &copy; {new Date().getFullYear()} AetherAI Agency. All systems operational.
            </p>

            <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <a href="#" className="hover:text-brand-cyan transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-brand-cyan transition-colors">Terms of Service</a>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
