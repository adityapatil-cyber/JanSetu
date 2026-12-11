import React, { useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Mic,
  MicOff,
  Send,
  Square,
  Volume2,
} from 'lucide-react';
import { UILabels } from '../data/i18n';
import { STATE_MAP } from '../data/states';
import { ChatMessage, LanguageCode } from '../types/jansetu';
import { startVoiceRecognition } from '../utils/voiceInput';

interface AdvisorPageProps {
  labels: UILabels;
  language: LanguageCode;
  selectedState: string;
  initialPrompt?: string;
  onClearInitialPrompt?: () => void;
  speakingId: string | null;
  onSpeakText: (id: string, title: string, text: string) => void;
  onStopAudio: () => void;
}

export const AdvisorPage: React.FC<AdvisorPageProps> = ({
  labels,
  language,
  selectedState,
  initialPrompt,
  onClearInitialPrompt,
  speakingId,
  onSpeakText,
  onStopAudio,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [listeningMic, setListeningMic] = useState(false);
  const [micNote, setMicNote] = useState<string | null>(null);
  const stopMicRef = useRef<(() => void) | null>(null);

  const activeState = selectedState !== 'ALL' ? STATE_MAP.get(selectedState) : null;

  const suggestedQuestions = [
    activeState
      ? `Which state schemes and scholarships are active in ${activeState.name}?`
      : 'What are the top Central schemes for farmers and small businesses?',
    'How do I check eligibility and apply for Ayushman Bharat PM-JAY & Vaya Vandana?',
    'What are the monthly GST filing deadlines and late fee rules on gst.gov.in?',
    'How do I generate an NSP One-Time Registration (OTR) scholarship ID?',
  ];

  const sendMessage = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          language,
          stateCode: selectedState,
          history: nextHistory
            .filter((m) => !m.isError)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        const errMsg: ChatMessage = {
          id: `e-${Date.now()}`,
          role: 'assistant',
          content:
            data.error ||
            'Unable to reach the AI Advisor right now. Please try again shortly.',
          fallbackRecords: data.fallbackRecords || [],
          timestamp: new Date().toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          isError: true,
        };
        setMessages((prev) => [...prev, errMsg]);
        return;
      }

      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        citations: data.citations || [],
        timestamp: new Date().toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      const errMsg: ChatMessage = {
        id: `e-${Date.now()}`,
        role: 'assistant',
        content:
          err instanceof Error
            ? err.message
            : 'Unable to reach the AI Advisor right now. Please try again.',
        timestamp: new Date().toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        isError: true,
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      const promptToSend = initialPrompt;
      onClearInitialPrompt?.();
      sendMessage(promptToSend);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  const handleToggleMic = () => {
    if (listeningMic) {
      stopMicRef.current?.();
      setListeningMic(false);
      return;
    }
    setMicNote(null);
    setListeningMic(true);
    stopMicRef.current = startVoiceRecognition({
      language,
      onTranscript: (text) => {
        setListeningMic(false);
        setInput(text);
        sendMessage(text);
      },
      onError: (msg) => {
        setMicNote(msg);
        setListeningMic(false);
      },
      onEnd: () => {
        setListeningMic(false);
      },
    });
  };

  return (
    <div className="mx-auto max-w-[1040px] px-6 py-8 space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#0B192C]">
          {labels.advisorTitle}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">{labels.advisorSubtitle}</p>
        <p className="mt-1 text-xs font-semibold text-[#C2410C]">
          Active Context:{' '}
          {activeState ? `${activeState.name} + Central Government` : 'All India (Central + States)'} · Language:{' '}
          {language.toUpperCase()}
        </p>
      </div>

      {/* Chat Transcript Surface */}
      <section className="rounded-2xl border border-stone-200 bg-white flex flex-col min-h-[440px]">
        <div className="flex-1 p-5 space-y-5 overflow-y-auto max-h-[580px]">
          {messages.length === 0 && (
            <div className="py-6 space-y-5">
              <div>
                <h2 className="font-display text-xl font-bold text-[#0B192C]">
                  Speak or Type Any Official Scheme, Policy, or Compliance Question
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Answers are retrieved in real time with official Indian government portal links and can be read aloud in your selected language.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {suggestedQuestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="text-left rounded-xl border border-stone-200 bg-[#F7F5F0]/80 p-3.5 text-xs font-semibold text-[#0B192C] hover:border-[#C2410C] hover:bg-white transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[90%] rounded-2xl px-4 py-3.5 text-sm leading-relaxed whitespace-pre-line ${
                  msg.role === 'user'
                    ? 'bg-[#0B192C] text-white'
                    : msg.isError
                    ? 'border border-amber-300 bg-amber-50/70 text-amber-950'
                    : 'border border-stone-200 bg-[#F7F5F0]/70 text-[#0B192C]'
                }`}
              >
                {msg.content}

                {msg.isError && (
                  <div className="mt-2.5">
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => {
                        const lastUser = [...messages]
                          .reverse()
                          .find((m) => m.role === 'user');
                        if (lastUser) sendMessage(lastUser.content);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#C2410C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#9A3412] disabled:opacity-50 cursor-pointer"
                    >
                      Retry Live AI
                    </button>
                  </div>
                )}

                {/* Rich Offline Verified Official Scheme Briefing Cards on Quota Notice */}
                {msg.fallbackRecords && msg.fallbackRecords.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-amber-300/70 space-y-3">
                    <div className="text-xs font-bold text-[#0B192C]">
                      Verified Official Briefings Ready Now (Listen or Open Portal):
                    </div>
                    <div className="space-y-3">
                      {msg.fallbackRecords.map((rec) => {
                        const fallbackSpeakId = `advisor-fb-${msg.id}-${rec.id}`;
                        const isFbSpeaking = speakingId === fallbackSpeakId;
                        const fbScript = `${rec.title}. ${rec.benefitOrMandate}. ${rec.summary} Required documents: ${rec.requiredDocuments.join(', ')}.`;

                        return (
                          <div
                            key={rec.id}
                            className="rounded-xl border border-amber-200 bg-white p-3.5 text-xs space-y-2"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <div className="font-display text-sm font-bold text-[#0B192C]">
                                  {rec.title}
                                </div>
                                {rec.hindiTitle && (
                                  <div className="text-[11px] font-medium text-[#0F766E]">
                                    {rec.hindiTitle}
                                  </div>
                                )}
                              </div>
                              <span className="font-bold text-[#C2410C]">
                                {rec.benefitOrMandate}
                              </span>
                            </div>

                            <p className="text-slate-700 leading-relaxed">{rec.summary}</p>

                            {rec.eligibilitySummary.length > 0 && (
                              <ul className="list-disc pl-4 text-slate-600 space-y-0.5">
                                {rec.eligibilitySummary.slice(0, 2).map((item, idx) => (
                                  <li key={idx}>{item}</li>
                                ))}
                              </ul>
                            )}

                            <div className="text-[11px] text-slate-600">
                              <span className="font-semibold text-[#0B192C]">Docs:</span>{' '}
                              {rec.requiredDocuments.slice(0, 3).join(' · ')}
                            </div>

                            <div className="pt-2 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  isFbSpeaking
                                    ? onStopAudio()
                                    : onSpeakText(fallbackSpeakId, rec.title, fbScript)
                                }
                                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                                  isFbSpeaking
                                    ? 'border-[#0B192C] bg-[#0B192C] text-white'
                                    : 'border-[#C2410C] bg-[#FFF7ED] text-[#9A3412]'
                                }`}
                              >
                                <Volume2 className="h-3.5 w-3.5" />
                                <span>{isFbSpeaking ? labels.stopBtn : labels.listenBtn}</span>
                              </button>

                              <a
                                href={rec.officialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-[#0F766E] hover:underline"
                              >
                                <span>{rec.officialPortalName}</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {msg.role === 'assistant' && !msg.isError && (
                  <div className="mt-3 pt-3 border-t border-stone-200/80 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      {speakingId === msg.id ? (
                        <button
                          type="button"
                          onClick={onStopAudio}
                          className="inline-flex items-center gap-1.5 rounded-md bg-[#0B192C] px-2.5 py-1 text-xs font-medium text-white cursor-pointer"
                        >
                          <Square className="h-3 w-3 fill-current" />
                          <span>{labels.stopBtn}</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            onSpeakText(msg.id, 'AI Advisor Answer', msg.content)
                          }
                          className="inline-flex items-center gap-1.5 rounded-md border border-[#C2410C] bg-[#FFF7ED] px-2.5 py-1 text-xs font-semibold text-[#9A3412] hover:bg-[#FFEDD5] cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                          <span>{labels.listenBtn}</span>
                        </button>
                      )}
                      <span className="font-mono text-[11px] text-slate-500">
                        {msg.timestamp}
                      </span>
                    </div>

                    {msg.citations && msg.citations.length > 0 && (
                      <div className="space-y-1">
                        <div className="text-[11px] font-semibold text-slate-600">
                          Official Government Sources:
                        </div>
                        <div className="flex flex-col gap-1">
                          {msg.citations.map((cit) => (
                            <a
                              key={cit.url}
                              href={cit.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F766E] hover:underline break-all"
                            >
                              <ExternalLink className="h-3 w-3 shrink-0" />
                              <span>{cit.title}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-start">
              <div className="rounded-xl border border-stone-200 bg-[#F7F5F0] px-4 py-3 text-xs font-semibold text-[#0B192C]">
                Checking official Indian government sources...
              </div>
            </div>
          )}
        </div>

        {/* Input Form + Voice Mic Button */}
        <div className="border-t border-stone-200 p-4 space-y-2">
          {micNote && (
            <div className="text-xs font-medium text-amber-900">{micNote}</div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex flex-col sm:flex-row gap-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={labels.advisorPlaceholder}
              aria-label={labels.advisorPlaceholder}
              className="flex-1 rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 focus:border-[#C2410C] focus:outline-none"
            />
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleToggleMic}
                aria-label={listeningMic ? 'Stop voice question' : 'Speak your question'}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer ${
                  listeningMic
                    ? 'border-[#C2410C] bg-[#C2410C] text-white'
                    : 'border-stone-300 bg-[#F7F5F0] text-[#0B192C] hover:bg-amber-50'
                }`}
              >
                {listeningMic ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4 text-[#C2410C]" />}
                <span>{listeningMic ? 'Listening...' : 'Speak'}</span>
              </button>

              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9A3412] disabled:opacity-50 whitespace-nowrap cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>{labels.advisorSend}</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};
