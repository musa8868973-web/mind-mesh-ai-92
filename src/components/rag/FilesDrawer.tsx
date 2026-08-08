import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { FileText, Loader2, CheckCircle2 } from "lucide-react";
import type { UploadedFile } from "@/lib/rag-data";

type Props = {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  files: UploadedFile[];
};

export function FilesDrawer({ open, onOpenChange, files }: Props) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Uploaded Knowledge Base</SheetTitle>
          <SheetDescription>
            Documents indexed in the FAISS vector store.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-2 px-4 pb-4">
          {files.length === 0 && (
            <p className="text-sm text-muted-foreground">
              No documents uploaded yet. Attach PDF, DOCX, TXT or CSV files from
              the input bar.
            </p>
          )}
          {files.map((f) => (
            <div
              key={f.id}
              className="glass flex items-center gap-3 rounded-2xl p-3"
            >
              <FileText className="h-4 w-4 shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm">{f.name}</p>
                <p className="text-xs text-muted-foreground">
                  {f.type} · {f.size} · {f.chunks} chunks
                </p>
              </div>
              {f.status === "indexing" ? (
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
              ) : (
                <CheckCircle2 className="h-4 w-4 text-primary" />
              )}
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
