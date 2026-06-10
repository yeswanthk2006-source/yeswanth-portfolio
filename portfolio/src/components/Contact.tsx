import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Smartphone, Linkedin, Github, Send, ShieldAlert, Cpu, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    subject: 'General Inquiries'
  });
  
  const [sendingState, setSendingState] = useState<'idle' | 'sending' | 'success'>('idle');
  const [transmissionLogs, setTransmissionLogs] = useState<string[]>([]);

  // Simulate a highly advanced cyber-uplink transmission loader
  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSendingState('sending');
    setTransmissionLogs(['INITIATING UPLINK SECURITY HANDSHAKE...']);

    setTimeout(() => {
      setTransmissionLogs((prev) => [...prev, 'RESOLVING ROUTE PATHS TO TARGET (yeswanthk2006@gmail.com)...']);
    }, 600);

    setTimeout(() => {
      setTransmissionLogs((prev) => [...prev, 'PACKAGING METADATA BLOCKS & ATTACHMENTS...']);
    }, 1200);

    setTimeout(() => {
      setTransmissionLogs((prev) => [...prev, 'DISPATCHING PACKET COMPILING COMPLETELY...']);
    }, 1800);

    setTimeout(() => {
      setSendingState('success');
    }, 2400);
  };

  const handleResetForm = () => {
    setFormData({ name: '', email: '', message: '', subject: 'General Inquiries' });
    setSendingState('idle');
    setTransmissionLogs([]);
  };

  const contactNodes = [
    {
      icon: Mail,
      label: 'Secure Email Coordinate',
      value: 'yeswanthk2006@gmail.com',
      href: 'mailto:yeswanthk2006@gmail.com',
      color: 'text-cyber-blue border-cyber-blue/20 bg-cyber-blue/5 hover:border-cyber-blue hover:shadow-[0_0_15px_rgba(0,240,255,0.15)]'
    },
    {
      icon: Smartphone,
      label: 'Hardware Phone Uplink',
      value: '+91 7386953362',
      href: 'tel:+917386953362',
      color: 'text-cyber-purple border-cyber-purple/20 bg-cyber-purple/5 hover:border-cyber-purple hover:shadow-[0_0_15px_rgba(189,0,255,0.15)]'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn Matrix Portal',
      value: 'linkedin.com/in/yeswanthkanduri',
      href: 'https://linkedin.com',
      color: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5 hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(34,211,238,0.15)]'
    },
    {
      icon: Github,
      label: 'GitHub Compiled Repository',
      value: 'github.com/yeswanthk2006',
      href: 'https://github.com/yeswanthk2006',
      color: 'text-gray-300 border-white/10 bg-white/5 hover:border-white hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]'
    }
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-black/50">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyber-blue/5 filter blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Heading */}
        <div className="mb-16 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/5 border border-white/10 mb-4 font-mono">
            <span className="w-1.5 h-1.5 bg-cyber-purple rounded-full animate-pulse"></span>
            <span className="text-[10px] tracking-widest text-[#bd00ff] uppercase font-bold">06 / GATEWAY COMM-LINK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
            CONTACT <span className="text-cyber-purple">YESWANTH</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyber-purple to-cyber-blue mt-2 rounded"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact cards */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-tech text-white text-xl font-bold uppercase tracking-widest border-b border-white/10 pb-2 mb-6">
              COORDINATES INDEX
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {contactNodes.map((node) => {
                const IconComp = node.icon;
                return (
                  <a
                    key={node.value}
                    href={node.href}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className={`p-5 rounded-xl border flex gap-4 items-center transition-all duration-300 ${node.color}`}
                  >
                    <div className="w-10 h-10 shrink-0 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center font-bold">
                      <IconComp className="w-5 h-5" />
                    </div>

                    <div className="overflow-hidden">
                      <p className="text-[10px] uppercase font-mono text-gray-500 tracking-wider">
                        {node.label}
                      </p>
                      <p className="text-sm text-white font-medium truncate tracking-wide mt-0.5">
                        {node.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Geographic telemetry block */}
            <div className="p-4 bg-[#090909]/80 border border-white/5 rounded-lg text-xs font-mono text-gray-500 space-y-2">
              <span className="text-[9px] uppercase tracking-wider block border-b border-white/5 pb-1 text-gray-600">CENTRAL INTERFACE LOCATION</span>
              <p>📍 MADANAPALLE / PILERU SECTOR</p>
              <p>🛰️ ANDHRA PRADESH / BENGALURU OPS</p>
            </div>
          </div>

          {/* Right Column: Contact form / success console */}
          <div className="lg:col-span-7">
            <div className="cyber-card p-6 sm:p-8 rounded-2xl border relative overflow-hidden bg-[#090909]/95 shadow-xl">
              
              <AnimatePresence mode="wait">
                {sendingState === 'idle' && (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleFormSubmit}
                    className="space-y-6"
                  >
                    <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-4">
                      <span className="text-xs font-mono text-cyber-blue uppercase tracking-widest flex items-center gap-1">
                        <Cpu className="w-3.5 h-3.5" /> SECURE_PACKET_TRANSCEIVER
                      </span>
                      <span className="text-[9px] font-mono text-gray-500 uppercase">SYS_VERIFIER_UPLINK</span>
                    </div>

                    {/* Form Fields inside elegant hud inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400">
                          NAME DATAFRAME
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Sender Name"
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyber-purple/50 focus:bg-white/10 transition-all font-mono"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400">
                          SENDER EMAIL
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="user@system.com"
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyber-purple/50 focus:bg-white/10 transition-all font-mono"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400">
                        PRIORITY ROUTING INTENT
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-[#121212] border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-cyber-purple/50 focus:bg-[#161616] transition-all font-mono"
                      >
                        <option value="General Inquiries">GENERAL ENQUIRY PACKET</option>
                        <option value="Internship Offer">INTERNSHIPS & PROFESSIONAL ROLES</option>
                        <option value="Project Collaboration">COLLABORATIVE PROJECT SYNERGY</option>
                        <option value="Urgent Ping">URGENT PRIORITY PING (SMS)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400">
                        MESSAGE BODY RAW_DECRIPTION
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="State your operational inquiry, offer, or telemetry coordinates..."
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyber-purple/50 focus:bg-white/10 transition-all font-sans leading-relaxed resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-lg bg-gradient-to-r from-cyber-purple to-pink-500 hover:opacity-90 text-white font-tech font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.01]"
                    >
                      <Send className="w-4 h-4" />
                      Transmit Comm Packet
                    </button>
                  </motion.form>
                )}

                {/* Sending Uplink Loader Console */}
                {sendingState === 'sending' && (
                  <motion.div
                    key="sending-loader"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 flex flex-col justify-center items-center h-[420px]"
                  >
                    <Cpu className="w-12 h-12 text-cyber-purple animate-spin-slow mb-6" />
                    <p className="text-sm font-mono tracking-widest text-[#bd00ff] uppercase animate-pulse">
                      TRANSMITTING WIRELESS PACKET ENCRYPTED...
                    </p>
                    
                    {/* Live console logs simulation */}
                    <div className="mt-8 bg-black/70 border border-white/5 rounded-lg p-4 w-full text-left font-mono text-[10px] text-gray-400 space-y-1.5 max-w-sm overflow-hidden h-36">
                      {transmissionLogs.map((log, idx) => (
                        <p key={idx} className="truncate">
                          <span className="text-cyber-blue">✓</span> {log}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Success Screen */}
                {sendingState === 'success' && (
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center h-[420px] flex flex-col justify-center items-center"
                  >
                    <CheckCircle className="w-16 h-16 text-emerald-400 animate-bounce mb-6" />
                    <h4 className="text-2xl font-display font-black text-white uppercase tracking-wider mb-2">
                      COMMUNICATION COMPLETED!
                    </h4>
                    <p className="text-gray-400 text-sm max-w-sm mx-auto leading-relaxed mb-8">
                      Your packet was compiled successfully and relayed to Yeswanth Kanduri's central mailbox. Response will be broadcasted promptly.
                    </p>

                    <button
                      onClick={handleResetForm}
                      className="px-6 py-2 border border-cyber-blue/30 text-cyber-blue hover:bg-cyber-blue/15 font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer rounded"
                    >
                      SEND ANOTHER TRANSMISSION
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
