import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero-shell relative min-h-[760px] overflow-hidden bg-[#061a31] pt-28 text-white">
      <Image src="/genoveq/hero-proactive-wellness.png" alt="คู่รักวัยผู้ใหญ่ดูแลสุขภาพด้วยกิจวัตรประจำวันที่สมดุล" fill priority sizes="100vw" className="object-cover object-[64%_center] opacity-75 md:object-center" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,20,39,.98)_0%,rgba(4,20,39,.90)_38%,rgba(4,20,39,.18)_72%,rgba(4,20,39,.08)_100%)]" />
      <div className="absolute inset-0 hero-grid opacity-20" />
      <div className="relative z-10 mx-auto flex min-h-[630px] max-w-7xl items-center px-6 py-16 lg:px-10">
        <div className="max-w-2xl animate-rise">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.24em] text-[#d9ba64]"><span className="h-px w-10 bg-[#d9ba64]" />Proactive Precision Nutrition</p>
          <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-[-.03em] md:text-7xl">ดูแลสุขภาพหลอดเลือด<span className="mt-2 block text-[#d9ba64]">ด้วยความเข้าใจที่ถูกต้อง</span></h1>
          <p className="mt-7 max-w-xl text-lg font-light leading-8 text-slate-200 md:text-xl">VectraCore Pro ผลิตภัณฑ์เสริมอาหาร 16 องค์ประกอบ ออกแบบภายใต้กรอบ Tri-Synergy เพื่อเชื่อมโยงโภชนาการกับเมแทบอลิซึมของโฮโมซิสเทอีน โปรตีนที่อาศัยวิตามินเค และสมดุลรีดอกซ์ของเซลล์</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row"><a className="button-gold" href="#product">ดูข้อมูลผลิตภัณฑ์</a><a className="button-ghost" href="#science">อ่านหลักฐานทางวิทยาศาสตร์</a></div>
          <div className="mt-12 grid max-w-xl grid-cols-3 divide-x divide-white/15 border-y border-white/15 py-5"><HeroStat value="16" label="วัตถุดิบสำคัญ" /><HeroStat value="1" label="แคปซูลต่อวัน" /><HeroStat value="85+" label="แหล่งข้อมูลใน PDS" /></div>
        </div>
      </div>
      <div className="relative z-20 border-y border-white/10 bg-[#061a31]/90 backdrop-blur-xl"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-4 text-sm text-slate-300 md:flex-row md:items-center md:justify-between lg:px-10"><span><strong className="text-white">ประเภท:</strong> ผลิตภัณฑ์เสริมอาหารชนิดแคปซูล</span><span><strong className="text-white">เลขสารบบอาหาร:</strong> 11-1-01757-5-0755</span><span className="text-[#e5c97b]">ไม่มีผลในการป้องกันหรือรักษาโรค</span></div></div>
    </section>
  );
}

function HeroStat({ value, label }: { value: string; label: string }) {
  return <div className="px-4 first:pl-0"><div className="text-2xl font-semibold text-white">{value}</div><div className="mt-1 text-xs text-slate-400">{label}</div></div>;
}
