import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Search, KeyRound, Library, Zap, BarChart3 } from "lucide-react";

type Props = {
  topK: number;
  onTopKChange: (v: number) => void;
  apiConfigured: boolean;
  onApiConfigured: (v: boolean) => void;
  fileCount: number;
  onToggleFiles: () => void;
  onQuickPrompt: (prompt: string) => void;
};

export function FeaturePills({
  topK,
  onTopKChange,
  apiConfigured,
  onApiConfigured,
  fileCount,
  onToggleFiles,
  onQuickPrompt,
}: Props) {
  const [apiKey, setApiKey] = useState("");

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Popover>
        <PopoverTrigger className="pill">
          <Search className="h-3.5 w-3.5" />
          Top-K Retrieval: {topK}
        </PopoverTrigger>
        <PopoverContent className="w-64">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span>Chunks retrieved from FAISS</span>
              <span className="font-medium text-primary">{topK}</span>
            </div>
            <Slider
              value={[topK]}
              min={1}
              max={12}
              step={1}
              onValueChange={(v) => onTopKChange(v[0] ?? topK)}
            />
            <p className="text-xs text-muted-foreground">
              Higher values retrieve more context for the Mixtral summarizer.
            </p>
          </div>
        </PopoverContent>
      </Popover>

      <Dialog>
        <DialogTrigger className="pill">
          <KeyRound className="h-3.5 w-3.5" />
          Groq API: {apiConfigured ? "Configured" : "Not configured"}
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Groq API key</DialogTitle>
            <DialogDescription>
              Used for both models: Mixtral 8x7B (summarizer) and Llama 3.1 8B
              Instant (answer generator).
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="groq-key">API key</Label>
            <Input
              id="groq-key"
              type="password"
              placeholder="gsk_..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button
              onClick={() => {
                if (!apiKey.trim()) {
                  onApiConfigured(false);
                  toast.error("Enter a Groq API key to continue.");
                  return;
                }
                onApiConfigured(true);
                toast.success("Groq API key saved for this session.");
              }}
            >
              Save key
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <button className="pill" onClick={onToggleFiles}>
        <Library className="h-3.5 w-3.5" />
        View Uploaded Files ({fileCount})
      </button>

      <button
        className="pill"
        onClick={() => onQuickPrompt("Summarize the retrieved context.")}
      >
        <Zap className="h-3.5 w-3.5" />
        Summarize Context
      </button>

      <button
        className="pill"
        onClick={() => onQuickPrompt("Extract the key findings from my documents.")}
      >
        <BarChart3 className="h-3.5 w-3.5" />
        Extract Key Findings
      </button>
    </div>
  );
}
