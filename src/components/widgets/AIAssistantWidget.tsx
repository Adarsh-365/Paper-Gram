import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, Brain, Shrink, Maximize2 } from 'lucide-react';
import axios from 'axios';

export const AIAssistantWidget = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [messages, setMessages] = React.useState<{role: 'ai' | 'user', text: string}[]>([
    { role: 'ai', text: 'Hi! I am your AI Research Assistant. Ask me to summarize papers, find literature gaps, or explain complex topics.' }
  ]);
  const [input, setInput] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await axios.post('/api/chat', {
        message: userMessage
      });

      setMessages(prev => [...prev, { role: 'ai', text: response.data.reply }]);
    } catch (error: any) {
      console.error("AI Assistant Error:", error);
      const errorMsg = error.response?.data?.error || error.message;
      
      if (error.response?.status === 401) {
        setMessages(prev => [...prev, { role: 'ai', text: 'AI configuration error: Invalid NVIDIA API key. Please check your NVIDIA_API_KEY in environment variables.' }]);
      } else if (error.response?.status === 429) {
        setMessages(prev => [...prev, { role: 'ai', text: 'Rate limit exceeded. Please wait a moment before sending another message.' }]);
      } else if (error.message?.includes('ECONNREFUSED')) {
        setMessages(prev => [...prev, { role: 'ai', text: 'Connection error: Unable to reach AI service. Please try again.' }]);
      } else {
        setMessages(prev => [...prev, { role: 'ai', text: `Error: ${errorMsg || 'Sorry, I encountered an error. Please try again.'}` }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-14 h-14 bg-slate-900 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-slate-800 transition-all z-50 group border border-slate-700 hover:scale-105 active:scale-95"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-600 to-indigo-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-md -z-10" />
            <Sparkles size={24} className="text-brand-300" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed z-50 bg-white border border-slate-200 shadow-2xl transition-all duration-300 ${
              isExpanded 
                ? 'inset-x-4 inset-y-4 md:inset-x-20 md:inset-y-10 rounded-3xl' 
                : 'bottom-6 right-6 w-[380px] h-[600px] rounded-[2rem]'
            } flex flex-col overflow-hidden`}
          >
            {/* Header */}
            <div className="bg-slate-900 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                  <Brain size={16} className="text-brand-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Research AI</h3>
                  <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold">Online</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                >
                  {isExpanded ? <Shrink size={16} /> : <Maximize2 size={16} />}
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 text-sm rounded-2xl ${
                    msg.role === 'user' 
                      ? 'bg-brand-600 text-white rounded-br-sm shadow-md' 
                      : 'bg-white border border-slate-200 text-slate-700 rounded-bl-sm shadow-sm'
                  }`}>
                    <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-bl-sm flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-slate-300 animate-bounce" />
                    <div className="w-2 h-2 rounded-full bg-slate-300 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 rounded-full bg-slate-300 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <div className="p-4 bg-white border-t border-slate-100">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about papers, authors, semantics..."
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:bg-white transition-all text-slate-800"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="p-3 bg-brand-600 text-white rounded-xl shadow-md hover:bg-brand-700 transition-colors disabled:opacity-50 disabled:hover:bg-brand-600"
                >
                  <Send size={18} />
                </button>
              </div>
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
                <button 
                  onClick={() => setInput("Can you summarize the paper I'm looking at?")}
                  className="whitespace-nowrap text-[10px] font-medium bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full border border-indigo-100 hover:bg-indigo-100 transition-colors"
                >
                  Summarize Paper
                </button>
                <button 
                  onClick={() => setInput("Find related work in Graph Neural Networks")}
                  className="whitespace-nowrap text-[10px] font-medium bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-100 hover:bg-emerald-100 transition-colors"
                >
                  Find Related Work
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
