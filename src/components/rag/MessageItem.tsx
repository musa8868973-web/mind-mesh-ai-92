import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown, FileText, Search, NotebookPen, BookMarked } from "lucide-react";
import type { ChatMessage } from "@/lib/rag-data";

function Markdown({ text }: { text: string }) {
  return (
    <div className="space-y-3 text-sm leading-relaxed">
      {text.split("\n\n").map((block, i) => (
        <p key={i}>
          {block.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
            part.startsWith("**") && part.endsWith("**") ? (
              <strong key={j} className="font-semibold text-foreground">
                {part.slice(2, -2)}
              </strong>
            ) : (
              <span key={j}>{part}</span>
            ),
          )}
        </p>
      ))}
    </div>
  );
}

function Disclosure({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Search;
  label: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button className="pill" onClick={() => setOpen((o) => !o)}>
        <Icon className="h-3.5 w-3.5" />
        {label}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="glass mt-2 rounded-2xl p-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MessageItem({ message }: { message: ChatMessage }) {
  if (message.role === "user") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-end"
      >
        <div className="max-w-[80%] rounded-2xl bg-primary px-4 py-2.5 text-sm text-primary-foreground">
          {message.content}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-3"
    >
      {message.pending ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="h-2 w-2 animate-ping rounded-full bg-primary" />
          Mixtral is summarizing retrieved context...
        </div>
      ) : (
        <Markdown text={message.content} />
      )}

      {!message.pending && (
        <div className="flex flex-wrap gap-2">
          {message.chunks && (
            <Disclosure
              icon={Search}
              label={`${message.chunks.length} Retrieved Chunks`}
            >
              <ul className="space-y-3">
                {message.chunks.map((c) => (
                  <li key={c.id} className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <FileText className="h-3.5 w-3.5" />
                      <span className="text-foreground">{c.document}</span>
                      <span>page {c.page}</span>
                      <span className="text-primary">
                        score {c.score.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{c.text}</p>
                  </li>
                ))}
              </ul>
            </Disclosure>
          )}

          {message.contextSummary && (
            <Disclosure icon={NotebookPen} label="Model 1 Context Summary">
              <p className="text-sm text-muted-foreground">
                {message.contextSummary}
              </p>
            </Disclosure>
          )}

          {message.sources && (
            <Disclosure icon={BookMarked} label="Source References">
              <ul className="space-y-2">
                {message.sources.map((s) => (
                  <li key={s.document} className="text-sm">
                    <span className="text-foreground">{s.document}</span>
                    <span className="text-muted-foreground">
                      {" "}
                      — pages {s.pages.join(", ")} · {s.note}
                    </span>
                  </li>
                ))}
              </ul>
            </Disclosure>
          )}
        </div>
      )}
    </motion.div>
  );
}
