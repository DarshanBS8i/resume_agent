import React, { useState, useRef, useEffect } from 'react';
import { Send, Terminal, Cpu, Wifi, Activity } from 'lucide-react';
import { Message, ResumeData } from '../types';
import { createChatSession, sendMessageToGemini } from '../services/gemini';
import { GenerateContentResponse, Chat } from '@google/genai';

interface ChatInterfaceProps {
  resumeData: ResumeData;
}

type ConnectionStatus = 'IDLE' | 'ENCRYPTING' | 'UPLINKING' | 'HANDSHAKE' | 'RECEIVING';

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ resumeData }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      role: 'model',
      text: `SYSTEM ONLINE.\nLOADED PROFILE: ${resumeData.name.toUpperCase()}\nSTATUS: READY FOR QUERY.\n\n> Hello. I am the digital construct of ${resumeData.name}. Inputs regarding skills, experience, and protocols are now accepted.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<ConnectionStatus>('IDLE');
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize chat session on mount
  useEffect(() => {
    try {
      const session = createChatSession(resumeData);
      setChatSession(session);
    } catch (error) {
      console.error("Failed to initialize chat session", error);
    }
  }, [resumeData]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, status]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = async () => {
    if (!input.trim() || !chatSession || status !== 'IDLE') return;

    const userText = input;
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: userText,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    
    // Simulate Low Latency Connection Steps (High speed mode)
    setStatus('ENCRYPTING');
    await new Promise(r => setTimeout(r, 100));
    
    setStatus('UPLINKING');
    await new Promise(r => setTimeout(r, 150));

    setStatus('HANDSHAKE');
    await new Promise(r => setTimeout(r, 100));

    setStatus('RECEIVING');

    try {
      const modelMessageId = (Date.now() + 1).toString();
      setMessages((prev) => [
        ...prev,
        { id: modelMessageId, role: 'model', text: '' },
      ]);

      const stream = await sendMessageToGemini(chatSession, userText);

      let fullText = "";

      for await (const chunk of stream) {
        // Minimal delay for smooth but fast rendering (5ms)
        await new Promise(r => setTimeout(r, 5)); 
        
        const chunkText = (chunk as GenerateContentResponse).text;
        if (chunkText) {
          fullText += chunkText;
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === modelMessageId
                ? { ...msg, text: fullText }
                : msg
            )
          );
        }
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: 'model',
          text: "ERROR 503: NEURAL LINK SEVERED. RETRY INSTRUCTION REQUIRED.",
        },
      ]);
    } finally {
      setStatus('IDLE');
      // Keep focus on input for immersive feel
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full text-[#00ff41] font-mono selection:bg-[#00ff41] selection:text-black">
      {/* Top HUD */}
      <div className="border-b border-[#00ff41]/30 p-4 bg-black/90 backdrop-blur sticky top-0 z-20">
        <div className="flex justify-between items-center max-w-5xl mx-auto w-full">
          <div className="flex items-center gap-4">
            <div className="border border-[#00ff41] p-1 shadow-[0_0_10px_rgba(0,255,65,0.3)]">
              <Terminal size={20} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-widest text-glow">RESUME_OS v2.0</h1>
              <div className="text-[10px] opacity-70 flex items-center gap-2">
                <span>MEM: 64TB</span>
                <span>|</span>
                <span>CPU: QUANTUM</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-xs tracking-wider">
            <div className={`flex items-center gap-2 ${status !== 'IDLE' ? 'animate-pulse text-yellow-400' : 'text-[#00ff41]'}`}>
               <Activity size={14} />
               <span>{status === 'IDLE' ? 'SYS_IDLE' : status}</span>
            </div>
            <div className="flex items-center gap-2">
              <Wifi size={14} className={status === 'IDLE' ? '' : 'animate-pulse'} />
              <span>LATENCY: {status === 'IDLE' ? '12ms' : '45ms'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Terminal Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar relative">
        <div className="max-w-4xl mx-auto space-y-8 pb-12">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div className="flex items-center gap-2 mb-1 opacity-50 text-[10px] uppercase tracking-widest">
                {msg.role === 'user' ? (
                  <>
                    <span>USER_01</span>
                    <span className="text-cyan-400">►</span>
                  </>
                ) : (
                  <>
                    <span className="text-[#00ff41]">◄</span>
                    <span>CORE_SYSTEM</span>
                  </>
                )}
              </div>
              
              <div
                className={`max-w-[90%] md:max-w-[80%] p-4 border relative ${
                  msg.role === 'user'
                    ? 'border-cyan-500/50 bg-cyan-900/10 text-cyan-100 shadow-[0_0_15px_rgba(0,255,255,0.1)]'
                    : 'border-[#00ff41]/50 bg-[#00ff41]/5 text-[#00ff41] shadow-[0_0_15px_rgba(0,255,65,0.1)]'
                }`}
              >
                 {/* Decorative corner markers */}
                 <div className={`absolute -top-1 -left-1 w-2 h-2 border-t border-l ${msg.role === 'user' ? 'border-cyan-500' : 'border-[#00ff41]'}`}></div>
                 <div className={`absolute -top-1 -right-1 w-2 h-2 border-t border-r ${msg.role === 'user' ? 'border-cyan-500' : 'border-[#00ff41]'}`}></div>
                 <div className={`absolute -bottom-1 -left-1 w-2 h-2 border-b border-l ${msg.role === 'user' ? 'border-cyan-500' : 'border-[#00ff41]'}`}></div>
                 <div className={`absolute -bottom-1 -right-1 w-2 h-2 border-b border-r ${msg.role === 'user' ? 'border-cyan-500' : 'border-[#00ff41]'}`}></div>

                <div className="whitespace-pre-wrap leading-relaxed">
                  {msg.text}
                  {msg.role === 'model' && status === 'RECEIVING' && msg.id === messages[messages.length-1].id && (
                     <span className="inline-block w-2 h-4 bg-[#00ff41] ml-1 cursor-blink align-middle"></span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Status Messages during latency period */}
          {status !== 'IDLE' && status !== 'RECEIVING' && (
             <div className="flex items-start gap-2 animate-pulse opacity-70">
                 <span className="text-[#00ff41]">◄</span>
                 <div className="border border-[#00ff41]/30 bg-[#00ff41]/5 px-3 py-1 text-xs">
                     {status}...
                 </div>
             </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Command Input Area */}
      <div className="p-4 md:p-6 bg-black border-t border-[#00ff41]/30 sticky bottom-0 z-20">
        <div className="max-w-4xl mx-auto w-full relative group">
           {/* Glow effect on focus */}
           <div className="absolute -inset-0.5 bg-gradient-to-r from-[#00ff41] to-cyan-500 rounded opacity-20 blur group-focus-within:opacity-50 transition duration-500"></div>
           
           <div className="relative flex items-center bg-black border border-[#00ff41]/50 p-2">
              <span className="text-[#00ff41] mr-3 animate-pulse">❯</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="ENTER COMMAND..."
                className="flex-1 bg-transparent border-none outline-none text-[#00ff41] placeholder-[#00ff41]/30 font-mono text-lg"
                disabled={status !== 'IDLE'}
                autoComplete="off"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || status !== 'IDLE'}
                className="p-2 text-[#00ff41] hover:text-white hover:bg-[#00ff41]/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed uppercase text-xs tracking-wider border-l border-[#00ff41]/30 pl-4 ml-2"
              >
                EXECUTE [ENTER]
              </button>
           </div>
        </div>
        <div className="text-center mt-2 text-[10px] text-[#00ff41]/40 tracking-[0.2em] uppercase">
             Secure Connection // End-to-End Encrypted // Gemini Core Active
        </div>
      </div>
    </div>
  );
};