import { useRef, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Mic, ArrowUp, X, ChevronDown, Loader2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { MODELS, type UploadedFile } from "@/lib/rag-data";

const ACCEPTED = ".pdf,.docx,.txt,.csv";

type Props = {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  busy: boolean;
  attachments: UploadedFile[];
  onAddFiles: (files: FileList) => void;
  onRemoveFile: (id: string) => void;
  model: string;
  onModelChange: (id: string) => void;
};

export function ChatComposer({
  value,
  onChange,
  onSubmit,
  busy,
  attachments,
  onAddFiles,
  onRemoveFile,
  model,
  onModelChange,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const activeModel = MODELS.find((m) => m.id === model) ?? MODELS[0];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!value.trim() || busy) return;
    onSubmit();
    inputRef.current?.focus();
  };

  return (
    <form
      onSubmit={submit}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        if (e.dataTransfer.files?.length) onAddFiles(e.dataTransfer.files);
      }}
      className={`glass w-full rounded-3xl p-2 transition-shadow ${
        dragging ? "ring-2 ring-primary/60" : ""
      }`}
      style={{ boxShadow: "var(--shadow-float)" }}
    >
      <AnimatePresence>
        {attachments.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-wrap gap-1.5 px-2 pb-2 pt-1"
          >
            {attachments.map((f) => (
              <span key={f.id} className="pill text-foreground">
                {f.status === "indexing" ? (
                  <Loader2 className="h-3 w-3 animate-spin text-primary" />
                ) : (
                  <span className="text-[10px] font-semibold text-primary">
                    {f.type}
                  </span>
                )}
                <span className="max-w-40 truncate">{f.name}</span>
                <button
                  type="button"
                  aria-label={`Remove ${f.name}`}
                  onClick={() => onRemoveFile(f.id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2">
        <input
          ref={fileRef}
          type="file"
          multiple
          accept={ACCEPTED}
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) onAddFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <button
          type="button"
          aria-label="Attach documents"
          onClick={() => fileRef.current?.click()}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--glass-border)] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <Plus className="h-4 w-4" />
        </button>

        <input
          ref={inputRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Ask anything about your research documents..."
          className="min-w-0 flex-1 bg-transparent px-1 text-sm outline-none placeholder:text-muted-foreground"
        />

        <DropdownMenu>
          <DropdownMenuTrigger className="pill hidden shrink-0 md:inline-flex">
            <span className="max-w-56 truncate">{activeModel.label}</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-72">
            {MODELS.map((m) => (
              <DropdownMenuItem
                key={m.id}
                onSelect={() => onModelChange(m.id)}
                className="flex-col items-start gap-0.5"
              >
                <span className="text-sm">{m.label}</span>
                <span className="text-xs text-muted-foreground">
                  {m.detail}
                </span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <button
          type="button"
          aria-label="Voice input"
          onClick={() => toast("Voice input is not enabled in this interface.")}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <Mic className="h-4 w-4" />
        </button>

        <button
          type="submit"
          aria-label="Send question"
          disabled={!value.trim() || busy}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity disabled:opacity-40"
        >
          {busy ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <ArrowUp className="h-4 w-4" />
          )}
        </button>
      </div>
    </form>
  );
}
