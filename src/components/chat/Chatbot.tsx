"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  RotateCcw,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
};

const SUGGESTED_PROMPTS = [
  "What are Aman's top AI & Agentic projects?",
  "Tell me about Aman's background & experience.",
  "How does the Daily Hadith AI Agent work?",
  "How can I get in touch with Aman?",
];

const INITIAL_WELCOME: Message = {
  id: "welcome",
  role: "assistant",
  content: `Hello! 👋 I'm **Aman's AI Portfolio Assistant**.

I can help you explore Aman's technical skills, production AI architectures, Agentic systems, and work experience. Feel free to ask anything about his projects, or pick a suggested topic below!`,
  timestamp: new Date(),
};

/**
 * Renders structured chat messages with clear visual hierarchy:
 * - Distinct numbered project headings with divider spacing
 * - Muted uppercase micro-labels for Overview / Architecture / Tech Stack / Links
 * - Rounded tech-stack pills and clickable link badges
 * - Automatic table-to-card fallback if a model ever outputs pipe syntax
 */
function FormattedMessage({ content }: { content: string }) {
  if (!content) return null;

  const lines = content.split("\n");
  const renderedElements: React.ReactNode[] = [];
  let seenProjectHeading = false;

  const renderProjectHeading = (
    key: string,
    title: string,
    numberBadge?: string,
  ) => {
    const needsDivider = seenProjectHeading;
    seenProjectHeading = true;

    return (
      <div
        key={key}
        className={cn(
          "flex items-start gap-2",
          needsDivider ? "border-border mt-4 border-t pt-3.5" : "mt-2.5 pt-0.5",
        )}
      >
        {numberBadge ? (
          <span className="bg-accent/15 text-accent-text mt-0.5 inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-md px-1 font-mono text-[11px] font-semibold">
            {numberBadge}
          </span>
        ) : null}
        <h4 className="text-foreground text-[15px] leading-snug font-semibold tracking-tight">
          {parseMarkdownLine(title)}
        </h4>
      </div>
    );
  };

  let idx = 0;
  while (idx < lines.length) {
    const rawLine = lines[idx];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      renderedElements.push(<div key={`blank-${idx}`} className="h-1" />);
      idx++;
      continue;
    }

    // Detect markdown table rows
    const isTableLine =
      trimmed.startsWith("|") ||
      trimmed.endsWith("|") ||
      trimmed.includes(" | ") ||
      /^\|?[-:\s|]+\|?$/.test(trimmed);

    if (isTableLine) {
      const tableLines: string[] = [];
      while (
        idx < lines.length &&
        (lines[idx].trim().startsWith("|") ||
          lines[idx].trim().endsWith("|") ||
          lines[idx].trim().includes(" | ") ||
          /^\|?[-:\s|]+\|?$/.test(lines[idx].trim()))
      ) {
        const lineContent = lines[idx].trim();
        if (lineContent && !/^\|?[-:\s|]+\|?$/.test(lineContent)) {
          tableLines.push(lineContent);
        }
        idx++;
      }

      if (tableLines.length > 0) {
        const firstLineCells = tableLines[0]
          .split("|")
          .map((c) => c.trim())
          .filter(Boolean);

        const isFirstLineHeader =
          tableLines.length > 1 &&
          firstLineCells.some((c) =>
            /project|name|stack|tech|link|status|description|why/i.test(c),
          );

        const headers = isFirstLineHeader ? firstLineCells : [];
        const rows = isFirstLineHeader ? tableLines.slice(1) : tableLines;

        renderedElements.push(
          <div key={`table-block-${idx}`} className="my-2.5 space-y-2.5">
            {rows.map((rowStr, rIdx) => {
              const cells = rowStr
                .split("|")
                .map((c) => c.trim())
                .filter(Boolean);

              if (cells.length === 0) return null;

              const isNumberedTitle =
                /^\d+$/.test(cells[0]) && cells.length > 1;
              const title = isNumberedTitle ? cells[1] : cells[0];
              const badge = isNumberedTitle ? cells[0] : undefined;
              const details = isNumberedTitle ? cells.slice(2) : cells.slice(1);

              return (
                <div
                  key={`card-${rIdx}`}
                  className="border-border bg-card-hover/50 rounded-xl border p-3"
                >
                  <div className="flex items-start gap-2">
                    {badge ? (
                      <span className="bg-accent/15 text-accent-text mt-0.5 inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-md px-1 font-mono text-[11px] font-semibold">
                        {badge}
                      </span>
                    ) : null}
                    <div className="text-foreground text-[14px] leading-snug font-semibold">
                      {parseMarkdownLine(title)}
                    </div>
                  </div>

                  {details.length > 0 && (
                    <div className="mt-2.5 space-y-2 text-xs">
                      {details.map((detail, dIdx) => {
                        const headerIndex = isNumberedTitle
                          ? dIdx + 2
                          : dIdx + 1;
                        const headerLabel = headers[headerIndex];

                        return (
                          <div
                            key={dIdx}
                            className="text-foreground-muted leading-relaxed"
                          >
                            {headerLabel && (
                              <span className="text-foreground-subtle mb-0.5 block font-mono text-[10px] tracking-wider uppercase">
                                {headerLabel}
                              </span>
                            )}
                            <div>{parseMarkdownLine(detail)}</div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>,
        );
      }
      continue;
    }

    // Markdown Headings (### 1. Title or ### Title or ## Title)
    const headingMatch = trimmed.match(/^#{2,3}\s+(.*)$/);
    if (headingMatch) {
      const headingText = headingMatch[1].trim();
      const numberedHeading = headingText.match(/^(\d+)\.\s+(.*)$/);
      if (numberedHeading) {
        renderedElements.push(
          renderProjectHeading(
            `h-${idx}`,
            numberedHeading[2].replace(/^\*\*(.*)\*\*$/, "$1"),
            numberedHeading[1],
          ),
        );
      } else {
        renderedElements.push(
          renderProjectHeading(
            `h-${idx}`,
            headingText.replace(/^\*\*(.*)\*\*$/, "$1"),
          ),
        );
      }
      idx++;
      continue;
    }

    // Numbered item headings (e.g. "1. **SentinelDock**" or "1. SentinelDock")
    const numberedMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
    if (numberedMatch) {
      const num = numberedMatch[1];
      const rest = numberedMatch[2].trim();
      const cleanTitle = rest.replace(/^\*\*(.*)\*\*$/, "$1");
      renderedElements.push(
        renderProjectHeading(`num-${idx}`, cleanTitle, num),
      );
      idx++;
      continue;
    }

    // Strip optional bullet prefix to inspect structured labels
    const isBullet =
      trimmed.startsWith("- ") ||
      trimmed.startsWith("* ") ||
      trimmed.startsWith("• ");
    const candidate = isBullet ? trimmed.slice(2).trim() : trimmed;

    // Labeled detail row: **Overview**: ..., **Tech Stack**: ..., **Links**: ...
    const labelMatch = candidate.match(
      /^(?:\*\*)?(Overview|Summary|Architecture|Agentic Architecture|AI \/ Agentic Architecture|Key Features|Highlights|Tech Stack|Technologies|Stack|Links|Role|Dates|Education|Email|GitHub|LinkedIn|Tech Blog|Resume|Note)(?:\*\*)?\s*:\s*(.*)$/i,
    );
    if (labelMatch) {
      const rawLabel = labelMatch[1].trim();
      const value = labelMatch[2].trim();
      const normalized = rawLabel.toLowerCase();

      if (
        normalized === "tech stack" ||
        normalized === "technologies" ||
        normalized === "stack"
      ) {
        const items = value
          .split(",")
          .map((item) => item.replace(/`/g, "").replace(/\*\*/g, "").trim())
          .filter(Boolean);

        renderedElements.push(
          <div key={`stack-${idx}`} className="pt-1.5">
            <span className="text-foreground-subtle mb-1.5 block font-mono text-[10px] font-medium tracking-wider uppercase">
              {rawLabel}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {items.map((tech, tIdx) => (
                <span
                  key={tIdx}
                  className="border-border bg-background text-foreground-muted rounded-full border px-2 py-0.5 font-mono text-[11px]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>,
        );
      } else if (normalized === "links") {
        renderedElements.push(
          <div key={`links-${idx}`} className="pt-1.5">
            <span className="text-foreground-subtle mb-1.5 block font-mono text-[10px] font-medium tracking-wider uppercase">
              {rawLabel}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {parseLinksAsPills(value)}
            </div>
          </div>,
        );
      } else {
        renderedElements.push(
          <div key={`field-${idx}`} className="pt-1">
            <span className="text-foreground-subtle mb-0.5 block font-mono text-[10px] font-medium tracking-wider uppercase">
              {rawLabel}
            </span>
            <p className="text-foreground-muted text-[13px] leading-relaxed">
              {parseMarkdownLine(value)}
            </p>
          </div>,
        );
      }
      idx++;
      continue;
    }

    // Regular bullet point
    if (isBullet) {
      renderedElements.push(
        <div
          key={`bullet-${idx}`}
          className="my-0.5 flex items-start gap-2 pl-1"
        >
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-60" />
          <div className="flex-1 text-[13px] leading-relaxed">
            {parseMarkdownLine(candidate)}
          </div>
        </div>,
      );
      idx++;
      continue;
    }

    // Standalone paragraph (inherits bubble text color so user bubbles stay crisp)
    renderedElements.push(
      <p key={`p-${idx}`} className="text-[13px]">
        {parseMarkdownLine(trimmed)}
      </p>,
    );
    idx++;
  }

  return (
    <div className="space-y-1 text-[13px] leading-relaxed">
      {renderedElements}
    </div>
  );
}

function getFriendlyLinkLabel(url: string, explicitLabel?: string): string {
  if (explicitLabel && explicitLabel.trim().length > 0) {
    return explicitLabel.trim();
  }
  if (url.includes("github.com")) return "GitHub";
  if (url.includes("huggingface.co")) return "Hugging Face";
  if (url.includes("doi.org") || url.includes("zenodo.org"))
    return "Preprint (Zenodo)";
  if (url.includes("learn.microsoft.com")) return "Verify Credential";
  if (url.includes("t.me")) return "Telegram Bot";
  if (url.includes("dev.to")) return "Tech Blog";
  if (url.includes("linkedin.com")) return "LinkedIn";
  if (
    url.includes("onrender.com") ||
    url.includes("vercel.app") ||
    url.includes("streamlit.app")
  )
    return "Live Demo";
  return "Open Link";
}

function parseLinksAsPills(text: string): React.ReactNode[] {
  const linkRegex =
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|<(https?:\/\/[^\s>]+)>|(https?:\/\/[^\s<>)"]+)/g;
  const pills: React.ReactNode[] = [];
  let match: RegExpExecArray | null;
  let count = 0;

  while ((match = linkRegex.exec(text)) !== null) {
    const explicitLabel = match[1];
    const url = match[2] || match[3] || match[4];
    const label = getFriendlyLinkLabel(url, explicitLabel);

    pills.push(
      <a
        key={`link-pill-${count++}`}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="border-border bg-background text-accent-text hover:border-accent/60 hover:bg-accent/10 inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors"
      >
        <span>{label}</span>
        <ArrowUpRight size={12} className="shrink-0" />
      </a>,
    );
  }

  if (pills.length === 0) {
    return parseMarkdownLine(text);
  }
  return pills;
}

function parseMarkdownLine(text: string): React.ReactNode[] {
  const tokenRegex =
    /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|<https?:\/\/[^\s>]+>|https?:\/\/[^\s<>)"]+|\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, i) => {
    // Markdown link [text](url)
    const mdLink = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (mdLink) {
      return (
        <a
          key={i}
          href={mdLink[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-text hover:text-accent-hover inline-flex items-center gap-0.5 font-medium underline underline-offset-2 transition-colors"
        >
          <span>{mdLink[1]}</span>
          <ArrowUpRight size={12} className="inline shrink-0" />
        </a>
      );
    }

    // Angle bracket link <https://...>
    if (part.startsWith("<http") && part.endsWith(">")) {
      const url = part.slice(1, -1);
      return (
        <a
          key={i}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-text hover:text-accent-hover inline-flex items-center gap-0.5 font-medium underline underline-offset-2 transition-colors"
        >
          <span>{getFriendlyLinkLabel(url)}</span>
          <ArrowUpRight size={12} className="inline shrink-0" />
        </a>
      );
    }

    // Bare URL (e.g. https://github.com/...)
    if (part.startsWith("http://") || part.startsWith("https://")) {
      return (
        <a
          key={i}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-text hover:text-accent-hover inline-flex items-center gap-0.5 font-medium underline underline-offset-2 transition-colors"
        >
          <span>{getFriendlyLinkLabel(part)}</span>
          <ArrowUpRight size={12} className="inline shrink-0" />
        </a>
      );
    }

    // Bold **text**
    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong key={i} className="text-foreground font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }

    // Inline code `code`
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={i}
          className="border-border bg-background text-accent-text rounded border px-1 py-0.5 font-mono text-[11px]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    // Italic *text*
    if (part.startsWith("*") && part.endsWith("*") && part.length >= 2) {
      return (
        <em key={i} className="text-foreground-muted italic">
          {part.slice(1, -1)}
        </em>
      );
    }

    return part;
  });
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_WELCOME]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const userScrolledUpRef = useRef<boolean>(false);

  // Streaming pacing queue
  const tokenQueueRef = useRef<string[]>([]);
  const isPacingActiveRef = useRef<boolean>(false);
  const streamCompleteRef = useRef<boolean>(false);
  const pacingTimerRef = useRef<NodeJS.Timeout | null>(null);

  const [showScrollBottom, setShowScrollBottom] = useState(false);
  const touchStartY = useRef(0);

  // Catch the very first pixel of user scroll-up from trackpad / mousewheel
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.deltaY < 0) {
      // User is scrolling UP to read — immediately release the auto-scroll lock!
      userScrolledUpRef.current = true;
      setShowScrollBottom(true);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const currentY = e.touches[0].clientY;
    if (currentY > touchStartY.current + 5) {
      // User is swiping down to read upper content — immediately release auto-scroll lock!
      userScrolledUpRef.current = true;
      setShowScrollBottom(true);
    }
  };

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const isAtBottom = el.scrollHeight - el.scrollTop - el.clientHeight <= 20;
    if (isAtBottom) {
      userScrolledUpRef.current = false;
      setShowScrollBottom(false);
    } else {
      userScrolledUpRef.current = true;
      setShowScrollBottom(true);
    }
  };

  const scrollToBottomExplicit = () => {
    userScrolledUpRef.current = false;
    setShowScrollBottom(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    if (isOpen) {
      userScrolledUpRef.current = false;
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop =
          scrollContainerRef.current.scrollHeight;
      }
      if (window.innerWidth > 640) {
        setTimeout(() => inputRef.current?.focus(), 150);
      }
    }
  }, [isOpen]);

  // Clean up interval on unmount
  useEffect(() => {
    return () => {
      if (pacingTimerRef.current) clearInterval(pacingTimerRef.current);
    };
  }, []);

  const startWordByWordPacing = (targetId: string) => {
    if (isPacingActiveRef.current) return;
    isPacingActiveRef.current = true;

    pacingTimerRef.current = setInterval(() => {
      // If queue is empty
      if (tokenQueueRef.current.length === 0) {
        if (streamCompleteRef.current) {
          if (pacingTimerRef.current) clearInterval(pacingTimerRef.current);
          isPacingActiveRef.current = false;
          setIsLoading(false);
        }
        return;
      }

      // Smooth pacing: 1 token at a time, or 2-3 if backlog is growing
      const drainCount =
        tokenQueueRef.current.length > 25
          ? 3
          : tokenQueueRef.current.length > 10
            ? 2
            : 1;

      const words = tokenQueueRef.current.splice(0, drainCount).join("");

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === targetId ? { ...msg, content: msg.content + words } : msg,
        ),
      );

      // Only follow downward if user hasn't scrolled up to read earlier text
      if (!userScrolledUpRef.current && scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop =
          scrollContainerRef.current.scrollHeight;
      }
    }, 22); // 22ms per word gives a readable human typing speed (~45 wps)
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    const assistantMsgId = (Date.now() + 1).toString();
    const placeholderAssistant: Message = {
      id: assistantMsgId,
      role: "assistant",
      content: "",
      timestamp: new Date(),
    };

    const newMessages = [...messages, userMessage];
    setMessages([...newMessages, placeholderAssistant]);
    setInputValue("");
    setErrorMessage(null);
    setIsLoading(true);

    // Reset streaming queue and scroll tracking
    tokenQueueRef.current = [];
    streamCompleteRef.current = false;
    userScrolledUpRef.current = false;

    // Scroll down once so the user's question and the start of the response are in view
    setTimeout(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({
          top: scrollContainerRef.current.scrollHeight,
          behavior: "smooth",
        });
      }
    }, 40);

    try {
      const payloadMessages = newMessages
        .filter((m) => m.id !== "welcome")
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(
          data?.error || `Request failed with status ${res.status}`,
        );
      }

      if (!res.body) {
        throw new Error("No response stream received from server.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      startWordByWordPacing(assistantMsgId);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const tokens = chunk.match(/\S+|\s+/g) || [chunk];
        tokenQueueRef.current.push(...tokens);
      }

      streamCompleteRef.current = true;
    } catch (err: unknown) {
      if (pacingTimerRef.current) clearInterval(pacingTimerRef.current);
      isPacingActiveRef.current = false;
      setIsLoading(false);

      setMessages((prev) =>
        prev.filter(
          (msg) => msg.id !== assistantMsgId || msg.content.length > 0,
        ),
      );
      const msg =
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again.";
      setErrorMessage(msg);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleResetChat = () => {
    if (pacingTimerRef.current) clearInterval(pacingTimerRef.current);
    isPacingActiveRef.current = false;
    tokenQueueRef.current = [];
    setIsLoading(false);

    setMessages([
      {
        ...INITIAL_WELCOME,
        timestamp: new Date(),
      },
    ]);
    setErrorMessage(null);
    setInputValue("");
    if (inputRef.current) inputRef.current.focus();
  };

  const isAwaitingFirstChunk =
    isLoading &&
    messages.length > 0 &&
    messages[messages.length - 1].role === "assistant" &&
    messages[messages.length - 1].content === "";

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed right-5 bottom-5 z-50 sm:right-7 sm:bottom-7">
        <motion.button
          onClick={() => setIsOpen((prev) => !prev)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
          className={cn(
            "relative flex h-13 w-13 items-center justify-center rounded-full shadow-lg transition-colors duration-200",
            isOpen
              ? "border-border bg-card text-foreground hover:bg-card-hover border"
              : "bg-accent text-accent-foreground hover:bg-accent-hover",
          )}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <X size={22} strokeWidth={2} />
              </motion.div>
            ) : (
              <motion.div
                key="bot"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="relative"
              >
                <Bot size={26} strokeWidth={1.8} />
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Chat Window Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="border-border bg-card/95 fixed right-4 bottom-22 z-50 flex h-[82vh] max-h-[640px] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-xl sm:right-7 sm:w-[440px]"
          >
            {/* Header */}
            <div className="border-border bg-card/80 flex items-center justify-between border-b px-4 py-3.5 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="border-border bg-accent/10 text-accent relative flex h-9 w-9 items-center justify-center rounded-full border">
                  <Bot size={20} />
                  <span className="ring-card absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-foreground text-sm font-semibold tracking-tight">
                      Aman&apos;s AI Assistant
                    </h3>
                  </div>
                  <p className="text-foreground-subtle flex items-center gap-1 font-mono text-[11px]">
                    <Sparkles size={10} className="text-accent" />
                    Interactive Portfolio Agent
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={handleResetChat}
                  title="New conversation"
                  aria-label="New conversation"
                  className="text-foreground-subtle hover:text-foreground hover:bg-card-hover rounded-md p-1.5 transition-colors"
                >
                  <RotateCcw size={16} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="Close chat"
                  aria-label="Close chat"
                  className="text-foreground-subtle hover:text-foreground hover:bg-card-hover rounded-md p-1.5 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Messages Scroll Area with Intelligent Anchor */}
            <div
              ref={scrollContainerRef}
              onScroll={handleScroll}
              onWheel={handleWheel}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              className="flex-1 space-y-4 overflow-y-auto p-4"
            >
              {messages
                .filter((m) => m.content.length > 0)
                .map((message) => {
                  const isUser = message.role === "user";

                  return (
                    <div
                      key={message.id}
                      className={cn(
                        "flex items-start gap-2.5",
                        isUser ? "flex-row-reverse" : "flex-row",
                      )}
                    >
                      {/* Avatar */}
                      <div
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs",
                          isUser
                            ? "bg-accent text-accent-foreground"
                            : "border-border bg-card-hover text-accent border",
                        )}
                      >
                        {isUser ? <User size={14} /> : <Bot size={14} />}
                      </div>

                      {/* Bubble */}
                      <div
                        className={cn(
                          "max-w-[85%] rounded-2xl px-4 py-3 shadow-sm",
                          isUser
                            ? "bg-accent text-accent-foreground rounded-tr-xs"
                            : "border-border bg-card text-foreground rounded-tl-xs border",
                        )}
                      >
                        <FormattedMessage content={message.content} />
                        <div
                          className={cn(
                            "mt-1 text-right text-[10px]",
                            isUser
                              ? "text-accent-foreground/75"
                              : "text-foreground-subtle",
                          )}
                        >
                          {message.timestamp.toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}

              {/* Typing indicator (only shown while awaiting first token) */}
              {isAwaitingFirstChunk && (
                <div className="flex items-start gap-2.5">
                  <div className="border-border bg-card-hover text-accent flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs">
                    <Bot size={14} />
                  </div>
                  <div className="border-border bg-card rounded-2xl rounded-tl-xs border px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="bg-accent h-2 w-2 animate-bounce rounded-full [animation-delay:-0.3s]" />
                      <span className="bg-accent h-2 w-2 animate-bounce rounded-full [animation-delay:-0.15s]" />
                      <span className="bg-accent h-2 w-2 animate-bounce rounded-full" />
                    </div>
                  </div>
                </div>
              )}

              {/* Error Banner */}
              {errorMessage && (
                <div className="rounded-lg border border-red-500/25 bg-red-500/10 p-3 text-xs leading-relaxed text-red-700 dark:text-red-300">
                  <p className="font-semibold">Unable to process message</p>
                  <p className="mt-0.5">{errorMessage}</p>
                  <button
                    onClick={() => handleSendMessage()}
                    className="text-accent hover:text-accent-hover mt-2 font-mono underline"
                  >
                    Retry last message
                  </button>
                </div>
              )}

              {/* Suggested Questions */}
              {messages.length <= 1 && !isLoading && (
                <div className="mt-4 pt-2">
                  <p className="text-foreground-subtle mb-2.5 flex items-center gap-1 font-mono text-xs">
                    <Sparkles size={12} className="text-accent" />
                    Suggested questions
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {SUGGESTED_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        onClick={() => handleSendMessage(prompt)}
                        className="border-border bg-card hover:border-accent/40 hover:bg-card-hover text-foreground-muted hover:text-foreground rounded-lg border px-3 py-2 text-left text-xs transition-colors"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Jump to bottom pill when user scrolled up during stream */}
            <AnimatePresence>
              {showScrollBottom && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  onClick={scrollToBottomExplicit}
                  aria-label="Scroll to newest message"
                  className="bg-card hover:bg-card-hover border-border text-foreground absolute bottom-20 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs shadow-lg transition-colors"
                >
                  <ArrowDown size={13} className="text-accent" />
                  <span>Latest messages</span>
                </motion.button>
              )}
            </AnimatePresence>

            {/* Input area */}
            <div className="border-border bg-card/90 border-t p-3 backdrop-blur-md">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="border-border bg-background focus-within:border-accent/60 flex items-end gap-2 rounded-xl border p-2 transition-colors"
              >
                <textarea
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about Aman's projects, stack, experience..."
                  rows={1}
                  maxLength={2000}
                  className="text-foreground placeholder:text-foreground-subtle max-h-24 flex-1 resize-none bg-transparent px-1 py-1 text-sm outline-none"
                  style={{ minHeight: "24px" }}
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  aria-label="Send message"
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
                    inputValue.trim() && !isLoading
                      ? "bg-accent text-accent-foreground hover:bg-accent-hover"
                      : "bg-card-hover text-foreground-subtle cursor-not-allowed",
                  )}
                >
                  <Send size={15} />
                </button>
              </form>
              <div className="text-foreground-subtle mt-2 flex items-center justify-between px-1 text-[10px]">
                <span>Enter to send, Shift+Enter for new line</span>
                <span>Max 2000 chars</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
