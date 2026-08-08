import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  History,
  Plus,
  Settings2,
  ChevronsUpDown,
  LogOut,
  User,
  SlidersHorizontal,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CHAT_HISTORY } from "@/lib/rag-data";

type Props = {
  collapsed: boolean;
  onToggle: () => void;
  onNewChat: () => void;
  onOpenFiles: () => void;
  onOpenSettings: () => void;
};

export function AppSidebar({
  collapsed,
  onToggle,
  onNewChat,
  onOpenFiles,
  onOpenSettings,
}: Props) {
  const [historyOpen, setHistoryOpen] = [true, undefined] as const;

  const navItems = [
    { icon: FileText, label: "Uploaded Knowledge Base", onClick: onOpenFiles },
    { icon: Settings2, label: "RAG Settings", onClick: onOpenSettings },
  ];

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 268 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      className="glass relative z-20 m-3 flex shrink-0 flex-col rounded-3xl p-3"
      style={{ boxShadow: "var(--shadow-float)" }}
    >
      <div className="flex items-center justify-between gap-2">
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="truncate pl-2 text-sm font-medium tracking-tight"
            >
              Research Assistant
            </motion.span>
          )}
        </AnimatePresence>
        <button
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>

      <button
        onClick={onNewChat}
        className="mt-4 flex items-center gap-2 rounded-2xl border border-[var(--glass-border)] bg-secondary/60 px-3 py-2.5 text-sm transition-colors hover:bg-accent"
      >
        <Plus className="h-4 w-4 shrink-0 text-primary" />
        {!collapsed && (
          <>
            <span className="truncate">New Chat</span>
            <kbd className="ml-auto rounded-md border border-[var(--glass-border)] px-1.5 py-0.5 text-[10px] text-muted-foreground">
              Ctrl+K
            </kbd>
          </>
        )}
      </button>

      <nav className="mt-4 flex flex-col gap-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={item.onClick}
            className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span className="truncate">{item.label}</span>}
          </button>
        ))}
        <div className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted-foreground">
          <History className="h-4 w-4 shrink-0" />
          {!collapsed && <span className="truncate">Chat History</span>}
        </div>
      </nav>

      {!collapsed && historyOpen && (
        <div className="mt-1 flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto pl-3">
          {CHAT_HISTORY.map((item) => (
            <button
              key={item}
              className="truncate rounded-lg px-3 py-1.5 text-left text-xs text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
            >
              {item}
            </button>
          ))}
        </div>
      )}

      <div className="mt-auto pt-3">
        <DropdownMenu>
          <DropdownMenuTrigger className="flex w-full items-center gap-2 rounded-full border border-[var(--glass-border)] bg-secondary/50 p-1.5 text-left transition-colors hover:bg-accent">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
              MM
            </span>
            {!collapsed && (
              <>
                <span className="truncate text-xs">Muhammad Musa</span>
                <ChevronsUpDown className="ml-auto mr-1 h-3.5 w-3.5 text-muted-foreground" />
              </>
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-52">
            <DropdownMenuLabel>Muhammad Musa</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={onOpenSettings}>
              <SlidersHorizontal className="mr-2 h-4 w-4" /> RAG Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut className="mr-2 h-4 w-4" /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </motion.aside>
  );
}
