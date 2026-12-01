import Link from "next/link"
import Image from "next/image"
import { SITE_CONFIG } from "@/app/siteConfig"
const { name } = SITE_CONFIG
export default function Logo() {
  return (
    <Link href="/" className="flex min-h-[44px] items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-[#0A4F8A]">
      <div className="relative h-12 w-12 shrink-0">
        <Image
          src="/logo.webp"
          alt={`${name} Logo`}
          fill
          sizes="48px"
          className="object-contain"
        />
      </div>

      <div>
        <span className="block font-bold text-slate-900 text-lg leading-none">
          {name}
        </span>
        <span className="block text-xs text-[#15803d] font-semibold">
          YOUR HEALTH, OUR PRIORITY
        </span>
      </div>
    </Link>
  )
}
