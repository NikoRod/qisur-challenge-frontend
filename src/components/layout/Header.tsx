import { Menu } from "lucide-react";
import ThemeToggle from "../UI/ThemeToggle";
import { RealtimeNotification } from "../UI/RealtimeNotification";

export default function Header({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <header className="bg-(--surface) border-b border-primary-100 dark:border-primary-800 flex items-center justify-between px-4 py-3 sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-3 w-full max-w-md">
        <button
          className="lg:hidden text-(--muted) hover:text-(--color-primary) p-2 rounded-md"
          onClick={onMenuClick}
          aria-label="Abrir menú"
        >
          <Menu size={22} />
        </button>
      </div>

      <div className="flex items-center gap-7">
        <RealtimeNotification />
        <ThemeToggle />
      </div>
    </header>
  );
}
