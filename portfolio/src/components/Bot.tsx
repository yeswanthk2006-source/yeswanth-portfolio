import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Cpu, Calendar, ShieldAlert, Sparkles, AlertCircle } from 'lucide-react';
import { BotMessage } from '../types';

export default function Bot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<BotMessage[]>([
    {
      id: 'm1',
      text: "Neural uplink secure. I am YK-3000, Yeswanth Kanduri's AI Cyber-Agent. Ask me anything about Yeswanth's projects, technical internships, or academic matrices!",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Suggested prompts
  const suggestedPrompts = [
    "Tell me about his IoT project",
    "Where did he intern?",
    "Summarize his B.Tech degree",
    "What coding languages does he know?"
  ];

  // Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: BotMessage = {
      id: `u-${Date.now()}`,
      text: textToSend,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsLoading(true);

    try {
      // Map history correctly
      const history = messages.slice(1).map((msg) => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        text: msg.text
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: textToSend,
          history
        })
      });

      const data = await res.json();
      
      const botMsg: BotMessage = {
        id: `b-${Date.now()}`,
        text: data.reply || "Communication wave faded. Please re-send the query.",
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: BotMessage = {
        id: `err-${Date.now()}`,
        text: "My neural transmission has been temporarily blocked by server offline state. Don't worry! You can ping Yeswanth directly at yeswanthk2006@gmail.com or via +91-7386953362.",
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating sphere trigger button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-cyber-blue to-cyan-500 text-black shadow-[0_4px_30px_rgba(0,240,255,0.45)] hover:shadow-[0_4px_35px_rgba(0,240,255,0.7)] group border border-cyber-blue/30 cursor-pointer hover:scale-105 active:scale-95 transition-all"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-black" />
          ) : (
            <>
              <Cpu className="w-6 h-6 animate-pulse" />
              <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border border-black animate-ping"></span>
            </>
          )}
        </button>
      </div>

      {/* Futuristic expanding chat interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[92%] sm:w-96 h-[500px] rounded-2xl border border-cyber-blue/40 bg-[#090909]/95 overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.8)] flex flex-col font-sans"
          >
            {/* Header decor */}
            <div className="p-4 bg-black/60 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="relative flex items-center justify-center w-8 h-8 rounded bg-cyber-blue/10 border border-cyber-blue/20">
                  <Sparkles className="w-4.5 h-4.5 text-cyber-blue animate-pulse" />
                </div>
                <div>
                  <h4 className="font-display text-xs font-black tracking-widest text-white uppercase flex items-center gap-1.5">
                    YK-3000 CORE <span className="text-[8px] bg-emerald-500/20 text-emerald-400 px-1 py-0.2 rounded border border-emerald-500/30">ONLINE</span>
                  </h4>
                  <span className="text-[8px] font-mono text-gray-500 block uppercase tracking-wider">AI AGENT REPRESENTATIVE</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages box */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[340px]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest mb-1 pl-1">
                    {msg.sender === 'user' ? 'USER_TRANSMISSION' : 'CYBER_AGENT'}
                  </span>
                  
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-cyber-blue/25 text-white border border-cyber-blue/30 rounded-tr-none'
                        : 'bg-white/5 text-gray-200 border border-white/5 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Loader */}
              {isLoading && (
                <div className="flex flex-col items-start">
                  <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest mb-1 pl-1">CYBER_AGENT</span>
                  <div className="bg-white/5 border border-white/5 rounded-xl rounded-tl-none px-4 py-2 text-xs text-gray-400 flex items-center gap-2">
                    <Cpu className="w-3.5 h-3.5 text-cyber-blue animate-spin" />
                    <span>SYNAPSE PROCESS_ROUTING...</span>
                  </div>
                </div>
              )}
              
              <div ref={chatEndRef} />
            </div>

            {/* Suggestion list */}
            <div className="px-4 py-2 border-t border-white/5 bg-black/30 flex gap-1.5 overflow-x-auto select-none no-scrollbar">
              {suggestedPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => handleSendMessage(p)}
                  className="bg-white/5 hover:bg-[#00f0ff]/10 hover:text-cyber-blue border border-white/5 hover:border-cyber-blue/30 rounded px-2.5 py-1 text-[10px] text-gray-400 font-mono tracking-wide shrink-0 transition-all cursor-pointer"
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Form Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputVal);
              }}
              className="p-3 bg-black/75 border-t border-white/10 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask about Yeswanth's catalog..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyber-blue/50"
              />
              <button
                type="submit"
                disabled={!inputVal.trim() || isLoading}
                className="p-2 rounded-lg bg-cyber-blue text-black hover:bg-cyber-blue/80 disabled:opacity-50 disabled:hover:bg-cyber-blue transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
