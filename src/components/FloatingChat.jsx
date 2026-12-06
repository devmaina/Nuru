import React, { useState } from 'react';
import {
  MessageSquare,
  X,
  Send,
  CheckCircle2,
  ArrowUpRight,
  Bot,
  AlertCircle,
} from 'lucide-react';
import {
  BOT_QUICK_TOPICS,
  WHATSAPP_NUMBER,
  generateBotReply,
  isValidEmail,
  isValidPhone,
  normalizePhoneForStorage,
} from '../data/catalog';
import {
  db,
  collection,
  addDoc,
  serverTimestamp,
  OperationType,
  handleFirestoreError,
} from '../lib/firebase';

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [botInput, setBotInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Get instant pricing, custom crest proofs, and school supply quotes in seconds.',
    },
  ]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [queryText, setQueryText] = useState('');
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState('idle');
  const [savedWhatsappUrl, setSavedWhatsappUrl] = useState('');

  const handleBotSend = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = generateBotReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'bot', text: reply },
    ]);
    setBotInput('');
    if (!queryText) {
      setQueryText(trimmed);
    }
  };

  const validateLead = () => {
    const nextErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Enter your full name (at least 2 characters).';
    }
    if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email address (e.g. bursar@school.ac.ke).';
    }
    if (!isValidPhone(phone)) {
      nextErrors.phone = 'Enter a valid phone number (e.g. +254719301330 or 0719301330).';
    }
    if (queryText.trim().length < 3) {
      nextErrors.queryText = 'Tell us what your school needs.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSaveAndEscalate = async (e) => {
    e.preventDefault();
    if (!validateLead()) return;

    setSubmitState('submitting');
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = normalizePhoneForStorage(phone);
    const cleanMsg = queryText.trim();

    const path = 'inquiries';
    try {
      await addDoc(collection(db, path), {
        name: cleanName,
        email: cleanEmail,
        whatsapp: cleanPhone,
        subject: 'Quick Chat Query',
        message: cleanMsg,
        createdAt: serverTimestamp(),
      });

      const waText = `Hello Nuru,\n\n*School Quote Request*\n*Name:* ${cleanName}\n*Email:* ${cleanEmail}\n*Phone:* ${cleanPhone}\n*Request:* ${cleanMsg}`;
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
      setSavedWhatsappUrl(waUrl);
      setSubmitState('saved');
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text: `Thank you, ${cleanName}. Our school supply desk has your request ready.`,
        },
      ]);
      setName('');
      setEmail('');
      setPhone('');
      setQueryText('');
      setErrors({});
    } catch (error) {
      setSubmitState('error');
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Quick School Quote Assistant"
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[380px] max-h-[82vh] bg-white border border-zinc-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#0b0b0c] text-white px-4 py-3.5 flex items-center justify-between border-b border-zinc-800">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#eab308] text-[#0b0b0c] flex items-center justify-center shrink-0">
                <Bot size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold leading-tight truncate">Nuru School Desk</p>
                <p className="text-xs text-zinc-400 truncate">Fast quotes &amp; sample proofs</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
            {/* Quick Topic Chips */}
            <div className="flex flex-wrap gap-1.5">
              {BOT_QUICK_TOPICS.map((topic) => (
                <button
                  key={topic.label}
                  type="button"
                  onClick={() => handleBotSend(topic.prompt)}
                  className="px-2.5 py-1.5 text-xs font-medium bg-white border border-zinc-200 text-zinc-800 rounded-lg hover:border-[#ca8a04] hover:bg-amber-50 transition-colors text-left"
                >
                  {topic.label}
                </button>
              ))}
            </div>

            {/* Chat Messages */}
            <div className="space-y-2.5">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-xl text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#0b0b0c] text-white'
                        : 'bg-zinc-50 border border-zinc-200 text-zinc-800'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Bot Prompt Input */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={botInput}
                onChange={(e) => setBotInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleBotSend(botInput);
                  }
                }}
                placeholder="Ask about pricing or turnaround..."
                className="flex-1 px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
              />
              <button
                type="button"
                onClick={() => handleBotSend(botInput)}
                aria-label="Send message"
                className="px-3 py-2 bg-[#0b0b0c] text-white rounded-lg hover:bg-zinc-800 transition-colors"
              >
                <Send size={14} />
              </button>
            </div>

            {/* Required Lead Capture */}
            <div className="pt-3 border-t border-zinc-200">
              <p className="text-xs font-bold text-zinc-950 mb-2.5">
                Get Custom Pricing &amp; Samples
              </p>

              {submitState === 'saved' && savedWhatsappUrl ? (
                <div className="p-3.5 bg-zinc-50 border border-zinc-200 rounded-xl space-y-3">
                  <div className="flex items-start gap-2 text-zinc-900">
                    <CheckCircle2 size={18} className="text-[#ca8a04] shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <p className="font-bold">Request received</p>
                      <p className="text-zinc-600 mt-0.5">
                        Connect directly with a specialist for custom artwork and delivery timelines.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={savedWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#eab308] text-[#0b0b0c] text-xs font-bold rounded-lg hover:bg-[#ca8a04] hover:text-white transition-colors"
                    >
                      <span>Chat with Specialist</span>
                      <ArrowUpRight size={14} />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitState('idle');
                        setSavedWhatsappUrl('');
                      }}
                      className="px-3 py-2.5 text-xs font-medium text-zinc-700 border border-zinc-200 rounded-lg hover:bg-zinc-100"
                    >
                      New
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSaveAndEscalate} noValidate className="space-y-2.5">
                  <div>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder="Full Name *"
                      required
                      className="w-full px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-[11px] text-red-600 flex items-center gap-1">
                        <AlertCircle size={12} />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="Email Address *"
                      required
                      className="w-full px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-[11px] text-red-600 flex items-center gap-1">
                        <AlertCircle size={12} />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="Phone Number (e.g. +254719301330) *"
                      required
                      className="w-full px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[11px] text-red-600 flex items-center gap-1">
                        <AlertCircle size={12} />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <textarea
                      rows={2}
                      value={queryText}
                      onChange={(e) => {
                        setQueryText(e.target.value);
                        if (errors.queryText) setErrors((p) => ({ ...p, queryText: undefined }));
                      }}
                      placeholder="What does your school need? *"
                      required
                      className="w-full px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308] resize-none"
                    />
                    {errors.queryText && (
                      <p className="mt-1 text-[11px] text-red-600 flex items-center gap-1">
                        <AlertCircle size={12} />
                        <span>{errors.queryText}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitState === 'submitting'}
                    className="w-full py-2.5 px-4 bg-[#eab308] text-[#0b0b0c] text-xs font-bold rounded-lg hover:bg-[#ca8a04] hover:text-white transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    <Send size={14} />
                    <span>
                      {submitState === 'submitting' ? 'Sending...' : 'Request Instant Quote'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Icon-Only Floating Launcher */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? 'Close assistant' : 'Open school quote assistant'}
        className="w-13 h-13 rounded-full bg-[#0b0b0c] text-[#eab308] border border-zinc-800 shadow-xl hover:bg-[#eab308] hover:text-[#0b0b0c] transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
      >
        {isOpen ? <X size={22} /> : <MessageSquare size={22} />}
      </button>
    </div>
  );
}
