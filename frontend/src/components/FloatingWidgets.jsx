'use client';

import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Sparkles, PhoneCall } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export default function FloatingWidgets() {
  const { data, toast, showToast } = useApp();
  const [cookieDismissed, setCookieDismissed] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [sessionId] = useState(() => `sess-${Math.random().toString(36).slice(2, 10)}`);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Namaste! Welcome to ${data.company.name}. Ask me about Grey Material, Dyed Material, GSM, MOQ, shades, or sample dispatch.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [showLeadBox, setShowLeadBox] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: '', company: '', email: '', phone: '', city: '' });
  const endRef = useRef(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('tt_cookie_ok');
      if (!saved) setCookieDismissed(false);
    } catch {
      setCookieDismissed(true);
    }
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, chatOpen]);

  const acceptCookies = () => {
    try {
      localStorage.setItem('tt_cookie_ok', '1');
    } catch {}
    setCookieDismissed(true);
  };

  const sendMessage = async (textOverride) => {
    const text = (textOverride ?? input).trim();
    if (!text || streaming) return;

    const nextMessages = [...messages, { role: 'user', content: text }];
    setMessages([...nextMessages, { role: 'assistant', content: '' }]);
    if (!textOverride) setInput('');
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
        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const json = JSON.parse(line.slice(6));
          if (json.text) {
            setMessages((prev) => {
              const copy = [...prev];
              copy[copy.length - 1] = {
                role: 'assistant',
                content: copy[copy.length - 1].content + json.text,
              };
              return copy;
            });
          }
        }
      }
    } catch {
      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = {
          role: 'assistant',
          content: `Sorry, I couldn't connect right now. Please call us at ${data.company.phone}.`,
        };
        return copy;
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
        body: JSON.stringify({ ...leadForm, sessionId }),
      });
      if (!res.ok) throw new Error('Please fill all required fields');
      setShowLeadBox(false);
      showToast('Details shared! Our sales desk will call you shortly.', 'success');
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Thank you! Our textile trade desk has received your contact details.' },
      ]);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const quickChips = [
    'MOQ for Grey Material?',
    'Dyed Material shades?',
    'Can I order a sample?',
    'Delivery time?',
  ];

  return (
    <>
      {toast && (
        <div
          className={`fixed top-20 right-4 z-50 px-5 py-3 rounded-xl shadow-xl text-sm font-medium text-white ${
            toast.type === 'error' ? 'bg-red-600' : 'bg-emerald-600'
          }`}
        >
          {toast.message}
        </div>
      )}

      {!cookieDismissed && (
        <div className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-40 bg-[#3B0612] text-white p-4 rounded-2xl shadow-2xl border border-white/15 flex items-center justify-between gap-4">
          <p className="text-xs text-white/80">
            We use essential cookies for session security and site analytics.
          </p>
          <button
            type="button"
            onClick={acceptCookies}
            className="px-3.5 py-1.5 rounded-lg bg-[#D4AF37] text-[#3B0612] text-xs font-semibold shrink-0 cursor-pointer"
          >
            Accept
          </button>
        </div>
      )}

      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {chatOpen && (
          <div className="w-[340px] sm:w-[380px] h-[490px] bg-white rounded-2xl shadow-2xl border border-stone-200 flex flex-col overflow-hidden">
            <div className="bg-[#5E0B1D] text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#E9C86B]" />
                <div>
                  <div className="text-sm font-semibold">Textile Trade Assistant</div>
                  <div className="text-[11px] text-white/70">EN / हिंदी / ગુજરાતી</div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowLeadBox((v) => !v)}
                  className="text-[11px] px-2 py-1 rounded bg-[#D4AF37] text-[#3B0612] font-semibold cursor-pointer"
                >
                  Request Callback
                </button>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  className="p-1 rounded hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {showLeadBox ? (
              <form onSubmit={submitChatLead} className="p-4 space-y-2.5 flex-1 overflow-y-auto bg-[#FBF8F3]">
                <div className="text-xs font-semibold text-[#5E0B1D]">Share details for a quick rate quote:</div>
                <input
                  required
                  placeholder="Your Name *"
                  value={leadForm.name}
                  onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs bg-white"
                />
                <input
                  placeholder="Company Name"
                  value={leadForm.company}
                  onChange={(e) => setLeadForm({ ...leadForm, company: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs bg-white"
                />
                <input
                  required
                  type="email"
                  placeholder="Email *"
                  value={leadForm.email}
                  onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs bg-white"
                />
                <input
                  required
                  placeholder="Phone / WhatsApp *"
                  value={leadForm.phone}
                  onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs bg-white"
                />
                <input
                  required
                  placeholder="City *"
                  value={leadForm.city}
                  onChange={(e) => setLeadForm({ ...leadForm, city: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs bg-white"
                />
                <button
                  type="submit"
                  className="w-full py-2 rounded-lg bg-[#5E0B1D] text-white text-xs font-semibold cursor-pointer"
                >
                  Send to Trade Desk
                </button>
              </form>
            ) : (
              <>
                <div className="flex-1 p-3.5 space-y-3 overflow-y-auto bg-[#FBF8F3] text-xs">
                  {messages.map((m, idx) => (
                    <div
                      key={idx}
                      className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                        m.role === 'user'
                          ? 'ml-auto bg-[#5E0B1D] text-white rounded-br-xs'
                          : 'bg-white border border-stone-200 text-stone-800 rounded-bl-xs'
                      }`}
                    >
                      {m.content || '...'}
                    </div>
                  ))}
                  <div ref={endRef} />
                </div>

                <div className="px-3 py-2 bg-white border-t border-stone-100 flex gap-1.5 overflow-x-auto">
                  {quickChips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => sendMessage(chip)}
                      className="px-2.5 py-1 rounded-full bg-stone-100 hover:bg-stone-200 text-[11px] text-[#5E0B1D] whitespace-nowrap cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage();
                  }}
                  className="p-2.5 bg-white border-t border-stone-200 flex items-center gap-2"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about GSM, MOQ, shades..."
                    className="flex-1 px-3 py-2 rounded-lg bg-stone-100 text-xs focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={streaming}
                    className="p-2 rounded-lg bg-[#5E0B1D] text-white disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </>
            )}
          </div>
        )}

        <div className="flex items-center gap-2.5">
          <a
            href={`https://wa.me/${data.company.whatsapp}?text=${encodeURIComponent(
              `Hello ${data.company.name}, I would like to enquire about Grey/Dyed Material.`
            )}`}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp Trade Desk"
            className="w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105"
          >
            <PhoneCall className="w-5 h-5" />
          </a>

          <button
            type="button"
            onClick={() => setChatOpen((v) => !v)}
            aria-label="Open AI Textile Assistant"
            className="px-4 h-12 rounded-full bg-[#5E0B1D] hover:bg-[#3B0612] text-white shadow-lg flex items-center gap-2 text-xs font-semibold border border-[#D4AF37]/50 cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 text-[#E9C86B]" />
            <span className="hidden sm:inline">Ask AI Assistant</span>
          </button>
        </div>
      </div>
    </>
  );
}
