import Link from "next/link";

const links = [["#science", "เข้าใจ HCY"], ["#concept", "แนวคิดสูตร"], ["#product", "ผลิตภัณฑ์"], ["#evidence", "หลักฐาน"], ["#safety", "ข้อควรระวัง"]];

export default function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#061a31]/95 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" aria-label="GENOVEQ หน้าหลัก"><span className="brand-wordmark">GENOVEQ</span><span className="block text-[9px] uppercase tracking-[.28em] text-[#d9ba64]">Proactive Precision Health</span></Link>
        <div className="hidden items-center gap-7 lg:flex">{links.map(([href, label]) => <a key={href} className="nav-link" href={href}>{label}</a>)}<a className="rounded-full bg-[#d9ba64] px-5 py-2.5 text-sm font-semibold text-[#061a31] transition hover:bg-[#f0d985]" href="#contact">ปรึกษาก่อนใช้</a></div>
        <details className="relative lg:hidden"><summary className="cursor-pointer list-none rounded-full border border-white/20 px-4 py-2 text-sm">เมนู</summary><div className="absolute right-0 mt-3 w-64 rounded-2xl border border-white/10 bg-[#061a31] p-3 shadow-2xl">{links.map(([href, label]) => <a key={href} className="block rounded-xl px-4 py-3 text-sm hover:bg-white/10" href={href}>{label}</a>)}<a className="mt-2 block rounded-xl bg-[#d9ba64] px-4 py-3 text-center text-sm font-semibold text-[#061a31]" href="#contact">ปรึกษาก่อนใช้</a></div></details>
      </div>
    </nav>
  );
}
