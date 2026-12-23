import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#041426] py-14 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-[1.2fr_.8fr_.8fr]">
          <div><Link href="/" className="brand-wordmark">GENOVEQ</Link><p className="mt-5 max-w-md text-sm leading-7 text-slate-400">สื่อสารโภชนาการด้วยข้อมูลที่ตรวจสอบได้ แยกกลไกของสารอาหารออกจากหลักฐานของผลิตภัณฑ์สำเร็จรูป และสนับสนุนการตัดสินใจร่วมกับบุคลากรทางการแพทย์</p></div>
          <div><h3 className="text-sm font-semibold text-[#d9ba64]">ข้อมูล</h3><div className="mt-5 space-y-3 text-sm text-slate-400"><a className="block hover:text-white" href="#science">เข้าใจ HCY</a><a className="block hover:text-white" href="#product">ข้อมูลผลิตภัณฑ์</a><a className="block hover:text-white" href="#evidence">หลักฐานอ้างอิง</a><a className="block hover:text-white" href="#safety">ข้อควรระวัง</a></div></div>
          <div><h3 className="text-sm font-semibold text-[#d9ba64]">ติดต่อ</h3><div className="mt-5 space-y-3 text-sm text-slate-400"><a className="block hover:text-white" href="tel:0869479997">086-947-9997</a><a className="block hover:text-white" href="https://line.me/ti/p/@genoveq">LINE: @genoveq</a><a className="block hover:text-white" href="mailto:contact@genoveq.com">contact@genoveq.com</a></div></div>
        </div>
        <div className="mt-8 flex flex-col gap-4 text-xs leading-6 text-slate-500 md:flex-row md:items-end md:justify-between"><p className="max-w-3xl"><strong className="text-slate-300">คำเตือน:</strong> ผลิตภัณฑ์นี้เป็นผลิตภัณฑ์เสริมอาหาร ไม่มีผลในการป้องกันหรือรักษาโรค ควรกินอาหารหลากหลายครบ 5 หมู่ ในสัดส่วนที่เหมาะสมเป็นประจำ เนื้อหาบนเว็บไซต์มีวัตถุประสงค์เพื่อให้ข้อมูล ไม่ใช้แทนคำแนะนำ การวินิจฉัย หรือการรักษาจากแพทย์</p><p className="shrink-0">© {new Date().getFullYear()} GENOVEQ</p></div>
      </div>
    </footer>
  );
}
