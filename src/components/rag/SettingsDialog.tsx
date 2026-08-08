import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { MODELS } from "@/lib/rag-data";

type Props = {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  topK: number;
  onTopKChange: (v: number) => void;
  model: string;
  onModelChange: (v: string) => void;
};

export function SettingsDialog({
  open,
  onOpenChange,
  topK,
  onTopKChange,
  model,
  onModelChange,
}: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>RAG Settings</DialogTitle>
          <DialogDescription>
            Retrieval and dual Groq model configuration for this session.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Top-K retrieval</Label>
              <span className="text-sm text-primary">{topK}</span>
            </div>
            <Slider
              value={[topK]}
              min={1}
              max={12}
              step={1}
              onValueChange={(v) => onTopKChange(v[0] ?? topK)}
            />
          </div>

          <div className="space-y-2">
            <Label>Model pipeline</Label>
            <div className="space-y-2">
              {MODELS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => onModelChange(m.id)}
                  className={`w-full rounded-2xl border p-3 text-left transition-colors ${
                    model === m.id
                      ? "border-primary bg-accent"
                      : "border-[var(--glass-border)] hover:bg-accent/60"
                  }`}
                >
                  <p className="text-sm">{m.label}</p>
                  <p className="text-xs text-muted-foreground">{m.detail}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
