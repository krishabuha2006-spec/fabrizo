'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

const QUICK_CHIPS = [
  'MOQ for Grey Material?',
  'Dyed Material shades & fastness?',
  'Can I request a 1m sample?',
  'Kya rate milega bulk mein?',
];

export default function ChatWidget() {
  const { data, showToast } = useApp();
  const [open, setOpen] = useState(false);
  const [sessionId] = useState(() => `sess_${Math.random().toString(36).slice(2, 10)}`);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Namaste! Welcome to ${data.company.name}. Ask me about Grey Material, Dyed Material, GSM, MOQ, samples, or delivery. (English / Hinglish / Gujarati)`,
    },
  ]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadData, setLeadData] = useState({ name: '', company: '', email: '', phone: '', city: '' });
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open, showLeadForm]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || streaming) return;

    const nextMessages = [...messages, { role: 'user', content: trimmed }];
    setMessages([...nextMessages, { role: 'assistant', content: '' }]);
    setInput('');
    setStreaming(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, messages: nextMessages }),
      });

      if (!res.ok || !res.body) {
        throw new Error('Chat service unavailable');
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          try {
            const payload = JSON.parse(line.slice(6));
            if (payload.text) {
              setMessages((prev) => {
                const updated = [...prev];
                const last = updated[updated.length - 1];
                updated[updated.length - 1] = {
                  ...last,
                  content: last.content + payload.text,
                };
                return updated;
              });
            }
          } catch {
            // ignore partial JSON
          }
        }
      }
    } catch {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: 'assistant',
          content: `Unable to connect right now. Please call us at ${data.company.phone} or leave your contact details below.`,
        };
        return updated;
      });
    } finally {
      setStreaming(false);
    }
  };

  const submitChatLead = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/chat/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, ...leadData }),
      });
      if (!res.ok) throw new Error('Please check all required fields');
      showToast('Details shared! Our trade desk will call you shortly.', 'success');
      setShowLeadForm(false);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `Thank you, ${leadData.name}! Our ${data.company.city} desk has received your contact details and will reach out shortly.`,
        },
      ]);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open AI Textile Assistant"
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-[#5E0B1D] hover:bg-[#3B0612] text-white shadow-xl border border-[#D4AF37]/50 transition-transform hover:scale-105 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#E9C86B]" />
          <span className="text-sm font-semibold hidden sm:inline">Ask Trade Assistant</span>
          <MessageSquare className="w-4 h-4 sm:hidden" />
        </button>
      )}

      {open && (
        <div className="fixed bottom-5 right-5 z-50 w-[92vw] sm:w-[390px] h-[540px] max-h-[82vh] bg-white rounded-2xl shadow-2xl border border-stone-200 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-[#5E0B1D] text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#E9C86B]" />
              <div>
                <div className="text-sm font-semibold">{data.company.name} Assistant</div>
                <div className="text-[11px] text-white/70">EN • Hinglish • Gujarati</div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                title="Share Contact for Quote"
                onClick={() => setShowLeadForm((v) => !v)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-[#E9C86B] cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FBF8F3]">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                    m.role === 'user'
                      ? 'bg-[#5E0B1D] text-white rounded-br-xs'
                      : 'bg-white text-[#1E232B] border border-stone-200 rounded-bl-xs'
                  }`}
                >
                  {m.content || (streaming && idx === messages.length - 1 ? 'Typing...' : '')}
                </div>
              </div>
            ))}

            {/* Quick chips */}
            {messages.length <= 2 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => sendMessage(chip)}
                    className="text-[11px] px-2.5 py-1 rounded-full bg-white border border-stone-300 hover:border-[#D4AF37] text-[#5E0B1D] cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {/* In-chat lead capture */}
            {showLeadForm && (
              <form
                onSubmit={submitChatLead}
                className="bg-white p-3.5 rounded-xl border border-[#D4AF37]/40 space-y-2 shadow-xs"
              >
                <div className="text-xs font-bold text-[#5E0B1D]">Request Callback / Quote</div>
                <input
                  required
                  placeholder="Your Name *"
                  value={leadData.name}
                  onChange={(e) => setLeadData({ ...leadData, name: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded border border-stone-300 text-xs"
                />
                <input
                  placeholder="Company Name"
                  value={leadData.company}
                  onChange={(e) => setLeadData({ ...leadData, company: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded border border-stone-300 text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    required
                    type="email"
                    placeholder="Email *"
                    value={leadData.email}
                    onChange={(e) => setLeadData({ ...leadData, email: e.target.value })}
                    className="w-full px-2.5 py-1.5 rounded border border-stone-300 text-xs"
                  />
                  <input
                    required
                    placeholder="Phone *"
                    value={leadData.phone}
                    onChange={(e) => setLeadData({ ...leadData, phone: e.target.value })}
                    className="w-full px-2.5 py-1.5 rounded border border-stone-300 text-xs"
                  />
                </div>
                <input
                  required
                  placeholder="City *"
                  value={leadData.city}
                  onChange={(e) => setLeadData({ ...leadData, city: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded border border-stone-300 text-xs"
                />
                <button
                  type="submit"
                  className="w-full py-1.5 rounded bg-[#D4AF37] text-[#3B0612] font-semibold text-xs cursor-pointer"
                >
                  Send to Trade Desk
                </button>
              </form>
            )}

            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 bg-white border-t border-stone-200 flex items-center gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Grey, Dyed, MOQ..."
              className="flex-1 px-3 py-2 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            />
            <button
              type="submit"
              disabled={streaming || !input.trim()}
              aria-label="Send message"
              className="p-2.5 rounded-lg bg-[#5E0B1D] text-white disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
