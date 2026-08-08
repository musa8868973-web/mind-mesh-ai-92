import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { AppSidebar } from "@/components/rag/AppSidebar";
import { ChatComposer } from "@/components/rag/ChatComposer";
import { FeaturePills } from "@/components/rag/FeaturePills";
import { FilesDrawer } from "@/components/rag/FilesDrawer";
import { MessageItem } from "@/components/rag/MessageItem";
import { SettingsDialog } from "@/components/rag/SettingsDialog";
import { ThemeToggle } from "@/components/rag/ThemeToggle";
import {
  INITIAL_FILES,
  SAMPLE_ANSWER,
  SAMPLE_CHUNKS,
  SAMPLE_SOURCES,
  SAMPLE_SUMMARY,
  type ChatMessage,
  type UploadedFile,
} from "@/lib/rag-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Research Assistant — Multi-Source RAG" },
      {
        name: "description",
        content:
          "Ask questions across PDF, DOCX, TXT and CSV documents with a FAISS-backed dual Groq RAG pipeline: Mixtral summarizes context, Llama 3.1 answers.",
      },
      { property: "og:title", content: "AI Research Assistant — Multi-Source RAG" },
      {
        property: "og:description",
        content:
          "Multi-source knowledge base and dual Groq RAG chat with retrieved chunks, context summary and source references.",
      },
    ],
  }),
  component: Index,
});

const EXT_MAP: Record<string, UploadedFile["type"]> = {
  pdf: "PDF",
  docx: "DOCX",
  txt: "TXT",
  csv: "CSV",
};

function Index() {
  const [collapsed, setCollapsed] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [files, setFiles] = useState<UploadedFile[]>(INITIAL_FILES);
  const [filesOpen, setFilesOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [topK, setTopK] = useState(4);
  const [apiConfigured, setApiConfigured] = useState(true);
  const [model, setModel] = useState<string>("dual");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const newChat = useCallback(() => {
    setMessages([]);
    setInput("");
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        newChat();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [newChat]);

  const addFiles = (list: FileList) => {
    const accepted: UploadedFile[] = [];
    Array.from(list).forEach((file) => {
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      const type = EXT_MAP[ext];
      if (!type) {
        toast.error(`${file.name}: unsupported format. Use PDF, DOCX, TXT or CSV.`);
        return;
      }
      accepted.push({
        id: `${file.name}-${Date.now()}-${Math.random()}`,
        name: file.name,
        type,
        size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
        chunks: 0,
        status: "indexing",
      });
    });

    if (accepted.length === 0) return;
    setFiles((prev) => [...prev, ...accepted]);

    setTimeout(() => {
      setFiles((prev) =>
        prev.map((f) =>
          accepted.some((a) => a.id === f.id)
            ? {
                ...f,
                status: "indexed",
                chunks: Math.max(8, Math.round(Number(f.size.split(" ")[0]) / 2)),
              }
            : f,
        ),
      );
      toast.success(
        `${accepted.length} document${accepted.length > 1 ? "s" : ""} indexed into the vector store.`,
      );
    }, 1800);
  };

  const removeFile = (id: string) =>
    setFiles((prev) => prev.filter((f) => f.id !== id));

  const ask = (question: string) => {
    if (!question.trim() || busy) return;
    if (!apiConfigured) {
      toast.error("Groq API key is not configured.");
      return;
    }
    if (files.length === 0) {
      toast.error("Upload at least one document to build the knowledge base.");
      return;
    }

    const userMsg: ChatMessage = {
      id: `u${Date.now()}`,
      role: "user",
      content: question.trim(),
    };
    const pendingId = `a${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      userMsg,
      { id: pendingId, role: "assistant", content: "", pending: true },
    ]);
    setInput("");
    setBusy(true);

    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === pendingId
            ? {
                ...m,
                pending: false,
                content: SAMPLE_ANSWER,
                chunks: SAMPLE_CHUNKS.slice(0, Math.min(topK, SAMPLE_CHUNKS.length)),
                contextSummary: SAMPLE_SUMMARY,
                sources: SAMPLE_SOURCES,
              }
            : m,
        ),
      );
      setBusy(false);
    }, 1600);
  };

  const indexing = files.some((f) => f.status === "indexing");
  const empty = messages.length === 0;

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-70">
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-chart-2/20 blur-[140px]" />
      </div>

      <AppSidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
        onNewChat={newChat}
        onOpenFiles={() => setFilesOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main className="relative flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-end gap-3 px-6 py-4">
          {indexing && (
            <span className="pill animate-pulse">Indexing documents...</span>
          )}
          <ThemeToggle />
        </header>

        <div className="flex min-h-0 flex-1 flex-col">
          <AnimatePresence mode="wait">
            {empty ? (
              <motion.div
                key="hero"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-1 flex-col items-center justify-center px-6"
              >
                <h1 className="text-center text-4xl font-light tracking-tight sm:text-5xl">
                  <span className="text-gradient">AI Research Assistant</span>
                </h1>
                <p className="mt-3 text-center text-sm text-muted-foreground">
                  Multi-Source Knowledge Base &amp; Dual Groq RAG
                </p>

                <div className="mt-8 w-full max-w-3xl space-y-4">
                  <ChatComposer
                    value={input}
                    onChange={setInput}
                    onSubmit={() => ask(input)}
                    busy={busy}
                    attachments={files}
                    onAddFiles={addFiles}
                    onRemoveFile={removeFile}
                    model={model}
                    onModelChange={setModel}
                  />
                  <FeaturePills
                    topK={topK}
                    onTopKChange={setTopK}
                    apiConfigured={apiConfigured}
                    onApiConfigured={setApiConfigured}
                    fileCount={files.length}
                    onToggleFiles={() => setFilesOpen((o) => !o)}
                    onQuickPrompt={ask}
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex min-h-0 flex-1 flex-col"
              >
                <div className="min-h-0 flex-1 overflow-y-auto px-6">
                  <div className="mx-auto max-w-3xl space-y-8 py-6">
                    {messages.map((m) => (
                      <MessageItem key={m.id} message={m} />
                    ))}
                    <div ref={endRef} />
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <div className="mx-auto w-full max-w-3xl space-y-3">
                    <ChatComposer
                      value={input}
                      onChange={setInput}
                      onSubmit={() => ask(input)}
                      busy={busy}
                      attachments={files}
                      onAddFiles={addFiles}
                      onRemoveFile={removeFile}
                      model={model}
                      onModelChange={setModel}
                    />
                    <FeaturePills
                      topK={topK}
                      onTopKChange={setTopK}
                      apiConfigured={apiConfigured}
                      onApiConfigured={setApiConfigured}
                      fileCount={files.length}
                      onToggleFiles={() => setFilesOpen((o) => !o)}
                      onQuickPrompt={ask}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <FilesDrawer open={filesOpen} onOpenChange={setFilesOpen} files={files} />
      <SettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        topK={topK}
        onTopKChange={setTopK}
        model={model}
        onModelChange={setModel}
      />
    </div>
  );
}
