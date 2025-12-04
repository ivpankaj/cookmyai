"use client"
import React, { useState, useEffect } from 'react';
import { Zap, Bot, Sparkles, Clock, IndianRupee, Rocket, Brain, MessageSquare, Settings, Terminal, Cpu, Code } from 'lucide-react';

export default function CookMyAILanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [glitchText, setGlitchText] = useState('CookMyAI');

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchText(prev => prev === 'CookMyAI' ? 'C00kMyA1' : 'CookMyAI');
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Cyberpunk Grid Background */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'center top'
        }}></div>
      </div>

      {/* Animated Scan Lines */}
      <div className="fixed inset-0 pointer-events-none opacity-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500 to-transparent animate-pulse" style={{
          height: '200px',
          animation: 'scan 4s linear infinite'
        }}></div>
      </div>

      {/* Glitch Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-1 bg-cyan-400 opacity-50 animate-pulse"></div>
        <div className="absolute bottom-40 right-20 w-48 h-1 bg-purple-500 opacity-50 animate-pulse"></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 border border-cyan-500 opacity-20 animate-spin" style={{ animationDuration: '20s' }}></div>
      </div>

      <style jsx>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        @keyframes glitch {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
        }
      `}</style>

      {/* Navigation */}
      <nav className="relative z-50 container mx-auto px-4 py-6 border-b border-cyan-900/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-10 h-10 border-2 border-cyan-400 bg-black flex items-center justify-center clip-path-hexagon relative">
                <Bot className="w-5 h-5 text-cyan-400" strokeWidth={2} />
                <div className="absolute inset-0 bg-cyan-400 opacity-20 animate-pulse"></div>
              </div>
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-cyan-400 font-mono tracking-wider">{glitchText}</h1>
              <p className="text-xs text-gray-500 font-mono uppercase tracking-widest">CookMyTech System</p>
            </div>
          </div>
          
          <div className="hidden md:flex space-x-8 font-mono text-sm">
            <a href="#features" className="text-gray-400 hover:text-cyan-400 transition uppercase tracking-wider border-b border-transparent hover:border-cyan-400">Features</a>
            <a href="#pricing" className="text-gray-400 hover:text-cyan-400 transition uppercase tracking-wider border-b border-transparent hover:border-cyan-400">Pricing</a>
            <a href="#contact" className="text-gray-400 hover:text-cyan-400 transition uppercase tracking-wider border-b border-transparent hover:border-cyan-400">Contact</a>
          </div>
          
          <button className="md:hidden border border-cyan-400 p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Terminal className="w-5 h-5 text-cyan-400" />
          </button>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-gray-900 border border-cyan-400 p-4 space-y-3 font-mono">
            <a href="#features" className="block text-cyan-400 hover:text-white">{'>'} FEATURES</a>
            <a href="#pricing" className="block text-cyan-400 hover:text-white">{'>'} PRICING</a>
            <a href="#contact" className="block text-cyan-400 hover:text-white">{'>'} CONTACT</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative container mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 relative z-10">
            <div className="inline-block">
              <div className="px-4 py-2 border border-cyan-400 bg-cyan-400/10 font-mono text-cyan-400 text-xs tracking-widest uppercase">
                <span className="inline-block w-2 h-2 bg-cyan-400 rounded-full mr-2 animate-pulse"></span>
                AI NEURAL SYSTEM ACTIVE
              </div>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              <span className="text-white font-mono">BUILD YOUR</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 font-mono">
                AI EMPIRE
              </span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-400 font-mono leading-relaxed">
              Deploy autonomous AI agents and neural chatbots in 30 minutes. 
              <span className="text-cyan-400"> No coding required.</span> Pure automation.
            </p>
            
            <div className="flex flex-wrap gap-4 items-center">
              <div className="flex items-center space-x-3 border border-green-500 bg-green-500/10 px-4 py-2">
                <Clock className="w-5 h-5 text-green-400" />
                <div className="font-mono">
                  <div className="text-green-400 text-xs uppercase tracking-wider">Deploy Time</div>
                  <div className="text-green-400 font-bold">30:00 MIN</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 border border-yellow-500 bg-yellow-500/10 px-4 py-2">
                <IndianRupee className="w-5 h-5 text-yellow-400" />
                <div className="font-mono">
                  <div className="text-yellow-400 text-xs uppercase tracking-wider">Access Cost</div>
                  <div className="text-yellow-400 font-bold text-xl">₹9.00</div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 font-mono font-bold uppercase tracking-wider overflow-hidden">
                <span className="relative z-10 flex items-center space-x-2">
                  <Terminal className="w-5 h-5" />
                  <span>Initialize System</span>
                </span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition"></div>
              </button>
              
              <button className="px-8 py-4 border-2 border-cyan-400 font-mono font-bold uppercase tracking-wider hover:bg-cyan-400/10 transition">
                View Demo
              </button>
            </div>
          </div>
          
          {/* Futuristic Dystopian Robot */}
          <div className="relative">
            <div className="relative w-full max-w-md mx-auto">
              
              {/* Holographic Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/20 to-transparent blur-3xl"></div>
              
              {/* Robot Structure */}
              <div className="relative z-10">
                
                {/* Floating Data Particles */}
                <div className="absolute top-10 -left-10 w-20 h-20 border border-cyan-400 opacity-30 animate-spin" style={{ animationDuration: '3s' }}></div>
                <div className="absolute bottom-20 -right-10 w-16 h-16 border border-purple-500 opacity-30 animate-spin" style={{ animationDuration: '4s' }}></div>
                
                {/* Head Unit */}
                <div className="relative mx-auto w-48 h-48 border-2 border-cyan-400 bg-gradient-to-br from-gray-900 to-black">
                  {/* Top Scanner */}
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-1 h-8 bg-gradient-to-t from-cyan-400 to-transparent"></div>
                  <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
                    <div className="w-8 h-8 border-2 border-cyan-400 rotate-45 bg-cyan-400/20 animate-pulse"></div>
                  </div>
                  
                  {/* Visual Sensors */}
                  <div className="absolute top-12 left-8 w-12 h-12 border-2 border-red-500 bg-red-500/10 overflow-hidden">
                    <div className="w-full h-1 bg-red-500 absolute top-1/2 animate-pulse"></div>
                    <div className="w-1 h-full bg-red-500 absolute left-1/2 animate-pulse"></div>
                  </div>
                  <div className="absolute top-12 right-8 w-12 h-12 border-2 border-red-500 bg-red-500/10 overflow-hidden">
                    <div className="w-full h-1 bg-red-500 absolute top-1/2 animate-pulse"></div>
                    <div className="w-1 h-full bg-red-500 absolute left-1/2 animate-pulse"></div>
                  </div>
                  
                  {/* Central Processing Display */}
                  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-32 h-12 border border-cyan-400 bg-black overflow-hidden">
                    <div className="flex items-center justify-center h-full space-x-1">
                      {[...Array(8)].map((_, i) => (
                        <div key={i} className="w-1 bg-cyan-400 animate-pulse" style={{
                          height: `${Math.random() * 100}%`,
                          animationDelay: `${i * 0.1}s`
                        }}></div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Corner Details */}
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400"></div>
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-400"></div>
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-400"></div>
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400"></div>
                </div>
                
                {/* Neck Connector */}
                <div className="mx-auto w-16 h-4 border-x-2 border-cyan-400 bg-gray-900"></div>
                
                {/* Torso Unit */}
                <div className="relative mx-auto w-56 h-44 border-2 border-purple-500 bg-gradient-to-br from-gray-900 to-black mt-2">
                  {/* Power Core */}
                  <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-20 h-20">
                    <div className="absolute inset-0 border-2 border-cyan-400 bg-cyan-400/20 animate-pulse"></div>
                    <div className="absolute inset-2 border-2 border-purple-500 bg-purple-500/20 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                    <div className="absolute inset-4 border-2 border-pink-500 bg-pink-500/20 animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <Cpu className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-cyan-400" />
                  </div>
                  
                  {/* Status Indicators */}
                  <div className="absolute bottom-4 left-4 space-y-1">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 animate-pulse"></div>
                      <div className="text-xs text-green-500 font-mono">PWR: ONLINE</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-cyan-500 animate-pulse"></div>
                      <div className="text-xs text-cyan-500 font-mono">AI: ACTIVE</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 animate-pulse"></div>
                      <div className="text-xs text-yellow-500 font-mono">SYS: READY</div>
                    </div>
                  </div>
                  
                  {/* Corner Tech Details */}
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-purple-500"></div>
                  <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-purple-500"></div>
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-purple-500"></div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-purple-500"></div>
                </div>
                
                {/* Mechanical Arms */}
                <div className="absolute top-52 -left-20 w-24 h-3 bg-gradient-to-r from-gray-700 to-gray-900 border-y border-cyan-400 transform rotate-30"></div>
                <div className="absolute top-52 -right-20 w-24 h-3 bg-gradient-to-r from-gray-900 to-gray-700 border-y border-cyan-400 transform -rotate-30"></div>
                
                {/* Arm Joints */}
                <div className="absolute top-48 -left-24 w-6 h-6 border-2 border-cyan-400 bg-black rotate-45"></div>
                <div className="absolute top-48 -right-24 w-6 h-6 border-2 border-cyan-400 bg-black rotate-45"></div>
              </div>
              
              {/* Floating UI Elements */}
              <div className="absolute top-20 -right-16 border border-cyan-400 bg-black/80 p-3 text-xs font-mono">
                <div className="text-cyan-400">NEURAL_NET</div>
                <div className="text-green-400">STATUS: OPTIMAL</div>
              </div>
              
              <div className="absolute bottom-32 -left-16 border border-purple-500 bg-black/80 p-3 text-xs font-mono">
                <div className="text-purple-400">CORE_TEMP</div>
                <div className="text-yellow-400">42°C STABLE</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative container mx-auto px-4 py-16 border-t border-cyan-900/30">
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <div className="text-xs font-mono text-cyan-400 tracking-widest uppercase border border-cyan-400 px-4 py-1">
              System Capabilities
            </div>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold font-mono mb-4">
            NEURAL <span className="text-cyan-400">FEATURES</span>
          </h3>
          <p className="text-gray-400 font-mono">Advanced AI automation protocols</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: "RAPID DEPLOY", desc: "Instant 30-minute system initialization", color: "yellow" },
            { icon: Bot, title: "AI AGENTS", desc: "Autonomous neural chatbot architecture", color: "cyan" },
            { icon: Brain, title: "CUSTOM TOOLS", desc: "Specialized AI modules for any task", color: "purple" },
            { icon: MessageSquare, title: "ZERO CODE", desc: "Visual interface protocol system", color: "pink" },
            { icon: Settings, title: "AUTO CONFIG", desc: "Self-optimizing neural networks", color: "green" },
            { icon: Sparkles, title: "QUANTUM AI", desc: "Next-gen machine intelligence core", color: "blue" }
          ].map((feature, i) => (
            <div key={i} className="group relative border border-gray-800 bg-gradient-to-br from-gray-900 to-black p-6 hover:border-cyan-400 transition-all">
              <div className="absolute top-0 left-0 w-2 h-2 bg-cyan-400"></div>
              <div className="absolute top-0 right-0 w-2 h-2 bg-cyan-400"></div>
              <div className="absolute bottom-0 left-0 w-2 h-2 bg-cyan-400"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 bg-cyan-400"></div>
              
              <div className={`w-12 h-12 border-2 border-${feature.color}-500 bg-${feature.color}-500/10 flex items-center justify-center mb-4 group-hover:bg-${feature.color}-500/20 transition`}>
                <feature.icon className={`w-6 h-6 text-${feature.color}-400`} />
              </div>
              <h4 className="text-xl font-bold font-mono mb-2 text-cyan-400">{feature.title}</h4>
              <p className="text-gray-500 text-sm font-mono">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto">
          <div className="relative border-2 border-cyan-400 bg-gradient-to-br from-gray-900 to-black p-8">
            <div className="absolute top-0 right-0 border-b-2 border-l-2 border-red-500 bg-red-500/20 px-4 py-2">
              <div className="text-red-400 font-mono font-bold text-xs tracking-widest">LIMITED ACCESS</div>
            </div>
            
            <div className="mb-6 mt-8">
              <div className="text-xs font-mono text-gray-500 tracking-widest uppercase mb-2">Access Protocol</div>
              <h4 className="text-3xl font-bold font-mono text-cyan-400">SYSTEM ENTRY</h4>
            </div>
            
            <div className="mb-6 border-2 border-yellow-500 bg-yellow-500/5 p-6">
              <div className="flex items-baseline justify-center space-x-2">
                <IndianRupee className="w-8 h-8 text-yellow-400" />
                <span className="text-6xl font-bold font-mono text-yellow-400">9</span>
                <span className="text-xl text-yellow-400 font-mono">.00</span>
              </div>
              <div className="text-center text-yellow-400 font-mono text-xs mt-2 tracking-widest">ONE-TIME UNLOCK</div>
            </div>
            
            <ul className="space-y-3 mb-8">
              {[
                "30:00 MIN SETUP TIME",
                "CUSTOM AI BUILDER",
                "NEURAL CHATBOT CORE",
                "FULL SYSTEM ACCESS",
                "LIFETIME UPDATES",
                "24/7 SUPPORT LINK"
              ].map((item, i) => (
                <li key={i} className="flex items-center space-x-3 border-l-2 border-cyan-400 pl-3">
                  <div className="w-2 h-2 bg-green-500 animate-pulse"></div>
                  <span className="font-mono text-gray-400 text-sm">{item}</span>
                </li>
              ))}
            </ul>
            
            <button className="w-full py-4 bg-gradient-to-r from-cyan-500 to-purple-600 font-mono font-bold uppercase tracking-widest hover:from-cyan-400 hover:to-purple-500 transition">
              <span className="flex items-center justify-center space-x-2">
                <Code className="w-5 h-5" />
                <span>Access System Now</span>
              </span>
            </button>
            
            {/* Tech Corner Details */}
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-400"></div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative container mx-auto px-4 py-8 border-t border-cyan-900/30 mt-16">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 border border-cyan-400 bg-black flex items-center justify-center">
              <Bot className="w-4 h-4 text-cyan-400" />
            </div>
            <span className="text-xl font-bold font-mono text-cyan-400">CookMyAI</span>
          </div>
          <p className="text-gray-500 font-mono text-xs mb-2 tracking-widest">COOKMYTECH NEURAL SYSTEMS</p>
          <p className="text-gray-700 text-xs font-mono">© 2024 COOKMYTECH. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </div>
  );
}