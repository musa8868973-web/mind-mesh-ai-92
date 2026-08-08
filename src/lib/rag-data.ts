export type UploadedFile = {
  id: string;
  name: string;
  type: "PDF" | "DOCX" | "TXT" | "CSV";
  size: string;
  chunks: number;
  status: "indexed" | "indexing";
};

export type RetrievedChunk = {
  id: string;
  document: string;
  page: number;
  score: number;
  text: string;
};

export type SourceReference = {
  document: string;
  pages: number[];
  note: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  chunks?: RetrievedChunk[];
  contextSummary?: string;
  sources?: SourceReference[];
  pending?: boolean;
};

export const MODELS = [
  {
    id: "dual",
    label: "Dual Groq: Mixtral + Llama 3.1",
    detail: "Mixtral 8x7B summarizes context, Llama 3.1 8B Instant answers",
  },
  {
    id: "mixtral",
    label: "Mixtral 8x7B",
    detail: "Context summarizer only",
  },
  {
    id: "llama",
    label: "Llama 3.1 8B Instant",
    detail: "Final answer generator only",
  },
] as const;

export const INITIAL_FILES: UploadedFile[] = [
  {
    id: "f1",
    name: "transformer-architectures.pdf",
    type: "PDF",
    size: "2.4 MB",
    chunks: 128,
    status: "indexed",
  },
  {
    id: "f2",
    name: "experiment-notes.docx",
    type: "DOCX",
    size: "310 KB",
    chunks: 42,
    status: "indexed",
  },
  {
    id: "f3",
    name: "benchmark-results.csv",
    type: "CSV",
    size: "88 KB",
    chunks: 19,
    status: "indexed",
  },
];

export const SAMPLE_CHUNKS: RetrievedChunk[] = [
  {
    id: "c1",
    document: "transformer-architectures.pdf",
    page: 12,
    score: 0.91,
    text: "Retrieval-Augmented Generation combines a dense retriever over a vector index with a generative model, grounding the answer in retrieved passages instead of parametric memory alone.",
  },
  {
    id: "c2",
    document: "transformer-architectures.pdf",
    page: 27,
    score: 0.87,
    text: "Chunks are produced with a RecursiveCharacterTextSplitter using a 1000 character window and 150 character overlap so that sentence boundaries and local context are preserved.",
  },
  {
    id: "c3",
    document: "experiment-notes.docx",
    page: 4,
    score: 0.82,
    text: "Embeddings were generated with all-MiniLM-L6-v2 and stored in a FAISS index; semantic search returns the Top-K nearest chunks for each question.",
  },
  {
    id: "c4",
    document: "benchmark-results.csv",
    page: 1,
    score: 0.78,
    text: "Top-K = 4 gave the best answer faithfulness score (0.86) while keeping the summarizer prompt below the token budget.",
  },
];

export const SAMPLE_SUMMARY =
  "Condensed by Mixtral 8x7B — RAG grounds generation in retrieved passages; documents are chunked at 1000 characters with 150 overlap, embedded with all-MiniLM-L6-v2, and indexed in FAISS. Top-K of 4 balances faithfulness against token usage. Prior turns in this conversation are compressed into the same context block.";

export const SAMPLE_SOURCES: SourceReference[] = [
  {
    document: "transformer-architectures.pdf",
    pages: [12, 27],
    note: "RAG definition and chunking parameters",
  },
  {
    document: "experiment-notes.docx",
    pages: [4],
    note: "Embedding model and FAISS index setup",
  },
  {
    document: "benchmark-results.csv",
    pages: [1],
    note: "Top-K retrieval comparison",
  },
];

export const SAMPLE_ANSWER = `Based on your indexed knowledge base, the pipeline works in five stages:

**1. Extraction** — text is parsed from each uploaded PDF, DOCX, TXT and CSV file while preserving source name and page metadata.

**2. Chunking** — a RecursiveCharacterTextSplitter produces ~1000 character chunks with 150 characters of overlap.

**3. Embedding** — every chunk is encoded with all-MiniLM-L6-v2 and stored in a FAISS index.

**4. Retrieval** — your question is embedded and the Top-K nearest chunks are returned by semantic similarity search.

**5. Dual model answer** — Mixtral 8x7B compresses the retrieved chunks plus prior conversation into a condensed context, and Llama 3.1 8B Instant writes the final answer with source references.`;

export const CHAT_HISTORY = [
  "How does the retrieval pipeline work?",
  "Compare Top-K 4 vs Top-K 8",
  "Summarize the experiment notes",
  "Which documents mention FAISS?",
];
