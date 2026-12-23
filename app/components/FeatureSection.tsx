const groups = [
  { number: "01", eyebrow: "HCY metabolism", title: "HCY Clearance", body: "กรอบสารอาหารที่เกี่ยวข้องกับสองกระบวนการหลักของ HCY ได้แก่ remethylation และ transsulfuration", ingredients: "กรดโฟลิก · วิตามิน B12 · โคลีน · วิตามิน B6 · วิตามิน B2", tone: "teal" },
  { number: "02", eyebrow: "Vitamin K-dependent proteins", title: "Anti-Calcification", body: "อธิบายบทบาทของวิตามิน K2 และแมกนีเซียมต่อโปรตีนและกระบวนการที่เกี่ยวข้องกับการควบคุมแร่ธาตุ", ingredients: "Vitamin K2 (MK-7) · Magnesium bisglycinate", tone: "gold" },
  { number: "03", eyebrow: "Cellular redox network", title: "Antioxidant Recycling", body: "เชื่อมโยงองค์ประกอบในเครือข่ายรีดอกซ์และกระบวนการสร้างพลังงานระดับเซลล์ โดยไม่ใช้แทนหลักฐานผลลัพธ์ทางคลินิก", ingredients: "CoQ10 · ALA · Glutathione · L-cysteine · Vitamin C · Vitamin E", tone: "blue" },
];

export default function FeatureSection() {
  return (
    <section id="concept" className="section-pad bg-[#f4f1e9]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end"><div><p className="section-kicker">Formulation framework</p><h2 className="section-title">หนึ่งสูตร<br />สามกรอบการอธิบาย</h2></div><p className="max-w-2xl text-lg leading-8 text-slate-600">Tri-Synergy Technology เป็นชื่อกรอบการออกแบบสูตร ไม่ใช่คำยืนยันว่าผลิตภัณฑ์ให้ผลเสริมฤทธิ์ทางคลินิก การประเมินผลจริงต้องอาศัยการศึกษาสูตรสำเร็จรูปในขนาดรับประทานจริง</p></div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-[#d8d2c4] bg-[#d8d2c4] lg:grid-cols-3">
          {groups.map((group) => <article key={group.number} className="group-card bg-[#faf8f2] p-8 md:p-10"><div className={`group-number ${group.tone}`}>{group.number}</div><p className="mt-10 text-xs font-semibold uppercase tracking-[.18em] text-slate-500">{group.eyebrow}</p><h3 className="mt-3 text-3xl font-semibold text-[#082a4e]">{group.title}</h3><p className="mt-5 min-h-24 leading-7 text-slate-600">{group.body}</p><div className="mt-8 border-t border-slate-200 pt-5 text-sm leading-6 text-slate-500">{group.ingredients}</div></article>)}
        </div>
        <div className="mt-5 rounded-2xl border border-[#d8d2c4] bg-white/70 px-6 py-5 text-sm leading-6 text-slate-600"><strong className="text-[#082a4e]">Supporting Nutrient Network:</strong> Zinc citrate, tomato extract, Haematococcus pluvialis และสารอาหารสนับสนุนอื่นในสูตร เชื่อมโยงกับกรอบหลักตามบทบาทเฉพาะของแต่ละองค์ประกอบ</div>
      </div>
    </section>
  );
}
