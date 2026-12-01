import Link from "next/link";
import { FiChevronRight, FiHome } from "react-icons/fi";

export default function PageBreadcrumb({ items = [], dark = false, className = "" }) {
  if (!items.length) return null;

  return (
    <nav aria-label="Breadcrumb" className={`mb-4 ${className}`}>
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
          dark ? "text-blue-100" : "text-slate-500"
        }`}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.href}-${index}`} className="inline-flex items-center gap-1.5">
              {index > 0 && (
                <FiChevronRight
                  size={12}
                  className={dark ? "text-blue-300/70" : "text-slate-400"}
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={`font-bold ${
                    dark ? "text-white" : "text-[#0A4F8A]"
                  }`}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`inline-flex items-center gap-1 transition-colors ${
                    dark ? "hover:text-white" : "hover:text-[#0A4F8A]"
                  }`}
                >
                  {index === 0 && <FiHome size={13} />}
                  <span>{item.name}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
