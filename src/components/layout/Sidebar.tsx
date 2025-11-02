import { NavLink } from "react-router-dom";
import { Home, Package, Tag, X } from "lucide-react";
import { cn } from "../../utils/cn";

interface LinkItem {
  name: string;
  path: string;
  icon: React.ReactNode;
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const links: LinkItem[] = [
  { name: "Dashboard", path: "/", icon: <Home size={18} /> },
  { name: "Productos", path: "/products", icon: <Package size={18} /> },
  { name: "Categorías", path: "/categories", icon: <Tag size={18} /> },
];

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:static inset-y-0 left-0 bg-(--surface) dark:bg-(--bg) text-(--text) w-64 border-r border-primary-100 dark:border-primary-800 p-4 flex flex-col justify-between z-50 transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div>
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-xl font-bold text-(--color-primary)">Qisur Challenge Frontend</h1>
            <button
              onClick={onClose}
              className="lg:hidden text-(--muted) hover:text-(--color-primary) p-1 rounded-md"
              aria-label="Cerrar menú"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex flex-col gap-2">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-(--color-primary) text-white shadow-md"
                      : "hover:bg-(--color-primary-hover) hover:text-(--color-primary) dark:hover:bg-(--color-primary-dark-hover)"
                  )
                }
              >
                {link.icon}
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>

        <footer className="text-xs text-(--muted) p-4">
          © 2025 Qisur Challenge Frontend
        </footer>
      </aside>
    </>
  );
};

export default Sidebar;
