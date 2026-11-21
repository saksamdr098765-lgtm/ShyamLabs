import Link from "next/link";
import { FiChevronRight, FiHome } from "react-icons/fi";

export default function Breadcrumb({ testName }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-4 overflow-x-auto"
    >
      <ol className="flex min-w-max items-center gap-2 text-xs sm:text-sm">
        <li>
          <Link
            href="/"
            className="flex items-center gap-1 rounded-lg px-1 py-1 text-slate-500 transition-colors hover:text-[#0A4F8A]"
          >
            <FiHome className="h-4 w-4 shrink-0" />
            <span>Home</span>
          </Link>
        </li>

        <li>
          <FiChevronRight className="h-4 w-4 text-slate-400" />
        </li>

        <li>
          <Link
            href="/packages"
            className="rounded-lg px-1 py-1 text-slate-500 transition-colors hover:text-[#0A4F8A]"
          >
            Diagnostic Tests
          </Link>
        </li>

        <li>
          <FiChevronRight className="h-4 w-4 text-slate-400" />
        </li>

        <li
          className="max-w-[200px] truncate font-semibold text-[#0A4F8A] sm:max-w-xs lg:max-w-md"
          title={testName}
        >
          {testName}
        </li>
      </ol>
    </nav>
  );
}
