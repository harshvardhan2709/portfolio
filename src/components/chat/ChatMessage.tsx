import { memo, useMemo, useState } from 'react';
import {
  Copy,
  Check,
  Volume2,
  VolumeX,
  Bot,
  User,
  ExternalLink,
  Download,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Terminal,
} from 'lucide-react';
import { ChatMessage as ChatMessageType } from '../../types/chat';

interface ChatMessageProps {
  message: ChatMessageType;
}

const isErrorLine = (text: string) =>
  /^(error|failed|exception|unauthorized|rate limit)\b[:-]?/i.test(text.trim()) ||
  /✕|❌/.test(text);

const isSuccessLine = (text: string) =>
  /^(success|done|completed|ready)\b[:-]?/i.test(text.trim()) ||
  /✓|✅/.test(text);

const ChatMessageComponent = ({ message }: ChatMessageProps) => {
  const [copied, setCopied] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const isAssistant = message.role === 'assistant';
  const hasErrorContent = useMemo(
    () =>
      isAssistant &&
      !message.isStreaming &&
      (message.isError || /^error:\s/i.test(message.content.trim())),
    [isAssistant, message.isError, message.isStreaming, message.content]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy message:', err);
    }
  };

  const handleSpeak = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    // Strip markdown formatting for cleaner audio speech
    const cleanText = message.content
      .replace(/```[\s\S]*?```/g, ' code block ')
      .replace(/[*_~`#>]/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.05;
    utterance.pitch = 1.0;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  // Helper for inline markdown: bold, code, links
  const formatInlineText = (text: string) => {
    // Regex matches [label](url), `code`, and **bold**
    const tokens = text.split(/(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*)/g);

    return tokens.map((token, idx) => {
      if (!token) return null;

      // Link: [text](url)
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, label, url] = linkMatch;
        const isPdf = url.endsWith('.pdf');
        return (
          <a
            key={idx}
            href={url}
            target={isPdf ? '_self' : '_blank'}
            rel="noopener noreferrer"
            download={isPdf ? true : undefined}
            className="inline-flex items-center gap-1 text-accent-mint font-medium hover:underline underline-offset-2 break-all"
          >
            <span>{label}</span>
            {isPdf ? <Download size={11} /> : <ExternalLink size={11} />}
          </a>
        );
      }

      // Bold: **text**
      if (token.startsWith('**') && token.endsWith('**')) {
        return (
          <strong key={idx} className="font-semibold text-text-primary">
            {token.slice(2, -2)}
          </strong>
        );
      }

      // Code: `code`
      if (token.startsWith('`') && token.endsWith('`')) {
        return (
          <code
            key={idx}
            className="px-1.5 py-0.5 mx-0.5 text-xs font-mono rounded bg-bg-primary/80 border border-border text-accent-mint"
          >
            {token.slice(1, -1)}
          </code>
        );
      }

      return token;
    });
  };

  // Clean, compact markdown formatter that collapses excessive blank lines and styles code/status lines
  const renderedContent = useMemo(() => {
    const rawLines = message.content.replace(/\r\n/g, '\n').split('\n');

    // Trim leading/trailing empty lines
    while (rawLines.length > 0 && !rawLines[0].trim()) rawLines.shift();
    while (rawLines.length > 0 && !rawLines[rawLines.length - 1].trim()) rawLines.pop();

    const elements: React.ReactNode[] = [];
    let i = 0;
    let lastWasBlank = false;

    while (i < rawLines.length) {
      const line = rawLines[i];
      const trimmed = line.trim();

      // Fenced code block: ```lang ... ```
      if (trimmed.startsWith('```')) {
        const lang = trimmed.slice(3).trim();
        const codeLines: string[] = [];
        i += 1;
        while (i < rawLines.length && !rawLines[i].trim().startsWith('```')) {
          codeLines.push(rawLines[i]);
          i += 1;
        }
        elements.push(
          <div
            key={`code-${i}`}
            className="my-2 rounded-lg overflow-hidden border border-border/80 bg-bg-primary/90"
          >
            {lang && (
              <div className="px-3 py-1 border-b border-border/60 bg-bg-surface/70 text-[10px] font-mono uppercase tracking-wider text-text-muted">
                {lang}
              </div>
            )}
            <pre className="p-3 overflow-x-auto text-xs font-mono leading-relaxed text-text-primary">
              <code>{codeLines.join('\n')}</code>
            </pre>
          </div>
        );
        lastWasBlank = false;
        i += 1;
        continue;
      }

      // Collapse consecutive empty lines into a single compact spacer
      if (!trimmed) {
        if (!lastWasBlank) {
          elements.push(<div key={`sp-${i}`} className="h-1.5" />);
          lastWasBlank = true;
        }
        i += 1;
        continue;
      }
      lastWasBlank = false;

      // Blockquote (notes / fallback notices)
      if (trimmed.startsWith('> ')) {
        const quoteText = trimmed.replace(/^>\s*/, '');
        const isWarning = /rate limit|fallback|local grounded|error/i.test(quoteText);
        elements.push(
          <blockquote
            key={`bq-${i}`}
            className={`my-1.5 px-3 py-1.5 border-l-2 rounded-r text-xs leading-relaxed ${
              isWarning
                ? 'border-amber-400/70 bg-amber-500/5 text-amber-200/90'
                : 'border-accent-mint/60 bg-accent/5 text-text-secondary'
            }`}
          >
            {formatInlineText(quoteText)}
          </blockquote>
        );
        i += 1;
        continue;
      }

      // Unordered list item
      if (/^[-*]\s+/.test(trimmed)) {
        const listText = trimmed.replace(/^[-*]\s+/, '');
        elements.push(
          <div key={`ul-${i}`} className="flex items-start gap-2 my-0.5 text-sm leading-relaxed">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent-mint mt-2 flex-shrink-0" />
            <div className="flex-1 min-w-0">{formatInlineText(listText)}</div>
          </div>
        );
        i += 1;
        continue;
      }

      // Ordered list item
      const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
      if (numMatch) {
        elements.push(
          <div key={`ol-${i}`} className="flex items-start gap-2 my-0.5 text-sm leading-relaxed">
            <span className="font-mono text-xs text-accent-mint font-semibold flex-shrink-0 mt-0.5">
              {numMatch[1]}.
            </span>
            <div className="flex-1 min-w-0">{formatInlineText(numMatch[2])}</div>
          </div>
        );
        i += 1;
        continue;
      }

      // Error / Success styled lines
      if (isAssistant && isErrorLine(trimmed)) {
        elements.push(
          <div
            key={`err-${i}`}
            className="my-1 px-2.5 py-1.5 rounded-lg bg-red-500/10 border border-red-500/25 text-red-300 text-xs font-mono leading-relaxed flex items-start gap-2"
          >
            <AlertCircle size={13} className="text-red-400 flex-shrink-0 mt-0.5" />
            <span className="flex-1 min-w-0 break-words">{formatInlineText(trimmed)}</span>
          </div>
        );
        i += 1;
        continue;
      }

      if (isAssistant && isSuccessLine(trimmed)) {
        elements.push(
          <div
            key={`ok-${i}`}
            className="my-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono leading-relaxed flex items-start gap-2"
          >
            <CheckCircle2 size={13} className="text-emerald-400 flex-shrink-0 mt-0.5" />
            <span className="flex-1 min-w-0 break-words">{formatInlineText(trimmed)}</span>
          </div>
        );
        i += 1;
        continue;
      }

      // Regular paragraph
      elements.push(
        <p key={`p-${i}`} className="my-0.5 text-sm leading-relaxed">
          {formatInlineText(line)}
        </p>
      );
      i += 1;
    }

    return elements;
  }, [isAssistant, message.content]);

  const formattedTime = useMemo(
    () =>
      new Date(message.timestamp).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    [message.timestamp]
  );

  return (
    <div
      className={`group flex items-start gap-2.5 my-2.5 ${
        isAssistant ? 'justify-start' : 'justify-end'
      }`}
    >
      {isAssistant && (
        <div
          className={`w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 border shadow-sm ${
            hasErrorContent
              ? 'bg-red-500/15 border-red-500/30 text-red-400'
              : 'bg-accent/20 border-accent-mint/30 text-accent-mint'
          }`}
        >
          {hasErrorContent ? <AlertCircle size={15} /> : <Bot size={15} />}
        </div>
      )}

      <div
        className={`max-w-[92%] sm:max-w-[86%] lg:max-w-[80%] min-w-0 flex flex-col ${
          isAssistant ? 'items-start' : 'items-end'
        }`}
      >
        <div
          className={`relative w-full rounded-2xl px-3.5 py-2.5 transition-colors duration-200 ${
            isAssistant
              ? hasErrorContent
                ? 'bg-red-500/10 border border-red-500/30 text-text-primary shadow-sm'
                : 'bg-bg-elevated/90 border border-border/90 text-text-primary shadow-sm backdrop-blur-sm'
              : 'bg-gradient-to-r from-accent to-accent-light text-white shadow-md'
          }`}
        >
          {/* Compact Execution Status / Command Header */}
          {isAssistant ? (
            <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-border/50 text-[10px] font-mono select-none">
              <span className="inline-flex items-center gap-1.5 uppercase tracking-wider text-text-muted">
                <Terminal size={10} className={hasErrorContent ? 'text-red-400' : 'text-accent-mint'} />
                <span>Output</span>
              </span>
              {message.isStreaming ? (
                <span className="inline-flex items-center gap-1 text-accent-mint font-semibold">
                  <Loader2 size={10} className="animate-spin" />
                  <span>Executing…</span>
                </span>
              ) : hasErrorContent ? (
                <span className="inline-flex items-center gap-1 text-red-400 font-semibold">
                  <AlertCircle size={10} />
                  <span>Error</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-emerald-400/90">
                  <CheckCircle2 size={10} />
                  <span>Ready</span>
                </span>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-[10px] text-accent-mint/90 font-mono mb-0.5 select-none">
              <span>guest@portfolio:~$</span>
            </div>
          )}

          {/* Message Body */}
          <div className={`text-sm break-words select-text ${isAssistant ? 'font-sans' : 'font-mono'}`}>
            {renderedContent}
            {message.isStreaming && !message.content && (
              <span className="text-xs font-mono text-text-muted">Waiting for output…</span>
            )}
            {message.isStreaming && (
              <span className="inline-block w-1.5 h-3.5 ml-1 bg-accent-mint align-middle animate-pulse" />
            )}
          </div>
        </div>

        {/* Action icons bar for completed assistant messages */}
        {isAssistant && !message.isStreaming && (
          <div className="flex items-center gap-1 mt-1 opacity-70 group-hover:opacity-100 transition-opacity px-1">
            <button
              onClick={handleCopy}
              className="p-1 rounded-md text-text-muted hover:text-text-primary hover:bg-bg-elevated text-xs transition-colors"
              title="Copy output"
              aria-label="Copy output"
            >
              {copied ? <Check size={12} className="text-accent-mint" /> : <Copy size={12} />}
            </button>

            {typeof window !== 'undefined' && 'speechSynthesis' in window && (
              <button
                onClick={handleSpeak}
                className="p-1 rounded-md text-text-muted hover:text-text-primary hover:bg-bg-elevated text-xs transition-colors"
                title={speaking ? 'Stop speech' : 'Read aloud'}
                aria-label={speaking ? 'Stop speech' : 'Read aloud'}
              >
                {speaking ? (
                  <VolumeX size={12} className="text-accent-mint animate-pulse" />
                ) : (
                  <Volume2 size={12} />
                )}
              </button>
            )}

            <span className="font-mono text-[10px] text-text-muted ml-1">{formattedTime}</span>
          </div>
        )}
      </div>

      {!isAssistant && (
        <div className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 bg-accent text-white shadow-sm">
          <User size={15} />
        </div>
      )}
    </div>
  );
};

export const ChatMessage = memo(ChatMessageComponent);
