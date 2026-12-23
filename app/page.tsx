import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureSection from "./components/FeatureSection";
import Footer from "./components/Footer";

const formula = [
  ["Magnesium bisglycinate 20%", "250 mg"], ["Choline bitartrate 98%", "200 mg"],
  ["Coenzyme Q10 10%", "100 mg"], ["L-cysteine", "80 mg"],
  ["Vitamin C", "80 mg"], ["Alpha-lipoic acid 99%", "50 mg"],
  ["L-glutathione 99.5%", "30 mg"], ["Vitamin K2 (MK-7) 0.2%", "25 mg"],
  ["Zinc citrate", "10 mg"], ["Vitamin E 500 IU/g", "7 mg"],
  ["Haematococcus pluvialis powder", "6 mg"], ["Tomato extract", "6 mg"],
  ["Pyridoxine HCl", "2 mg"], ["Riboflavin", "2 mg"],
  ["Cyanocobalamin 0.1%", "0.6 mg"], ["Folic acid 10%", "0.5 mg"],
];

const references = [
  { no: "01", title: "Homocysteine Test", source: "MedlinePlus · U.S. National Library of Medicine", href: "https://medlineplus.gov/lab-tests/homocysteine-test/" },
  { no: "02", title: "Vitamin K: Fact Sheet for Health Professionals", source: "NIH Office of Dietary Supplements", href: "https://ods.od.nih.gov/factsheets/VitaminK-HealthProfessional/" },
  { no: "03", title: "Folate: Fact Sheet for Health Professionals", source: "NIH Office of Dietary Supplements", href: "https://ods.od.nih.gov/factsheets/Folate-HealthProfessional/" },
  { no: "04", title: "B vitamins and homocysteine lowering", source: "New England Journal of Medicine · PMID 16531613", href: "https://pubmed.ncbi.nlm.nih.gov/16531613/" },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#faf8f2] text-slate-900">
      <Navbar />
      <Hero />

      <section className="bg-[#fff7df] py-6">
        <div className="mx-auto flex max-w-7xl gap-4 px-6 lg:px-10">
          <div className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#c18d24] font-bold text-white">!</div>
          <p className="text-sm leading-7 text-[#5c481d]"><strong>สำหรับผู้เคยมีโรคหลอดเลือดสมองหรืออยู่ระหว่างการรักษา:</strong> ผลิตภัณฑ์เสริมอาหารไม่ใช้แทนยา การติดตาม หรือการฟื้นฟูที่แพทย์กำหนด โปรดนำฉลากและรายชื่อยาทั้งหมดปรึกษาแพทย์หรือเภสัชกรก่อนใช้ โดยเฉพาะผู้ใช้ยาต้านการแข็งตัวของเลือดหรือแอสไพริน</p>
        </div>
      </section>

      <section id="science" className="section-pad bg-white">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center lg:px-10">
          <div className="relative min-h-[540px] overflow-hidden rounded-[2rem] bg-[#061a31] shadow-2xl shadow-slate-900/15">
            <Image src="/genoveq/vascular-science.png" alt="ภาพเชิงแนวคิดของหลอดเลือดและกระบวนการระดับเซลล์" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061a31] via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white md:p-10"><p className="text-xs uppercase tracking-[.2em] text-[#d9ba64]">Scientific context</p><p className="mt-3 max-w-lg text-2xl font-medium leading-9">HCY เป็นสารตัวกลางตามธรรมชาติของเมแทบอลิซึม ไม่ใช่ “สารพิษ” ที่ต้องล้างออกจากร่างกาย</p></div>
          </div>
          <div>
            <p className="section-kicker">Understand the biomarker</p>
            <h2 className="section-title">รู้จัก Homocysteine<br />ก่อนตัดสินใจดูแล</h2>
            <p className="mt-7 text-lg leading-8 text-slate-600">Homocysteine หรือ HCY เกิดขึ้นระหว่างการใช้กรดอะมิโน methionine ร่างกายสามารถเปลี่ยน HCY กลับเป็น methionine หรือเปลี่ยนผ่านไปสู่ cysteine ผ่านกระบวนการที่อาศัยสารอาหารหลายชนิด</p>
            <div className="mt-9 space-y-7">
              <SciencePoint number="01" title="ระดับสูงมีหลายสาเหตุ" body="อาจเกี่ยวข้องกับสถานะโฟเลตและวิตามิน B12 การทำงานของไต พันธุกรรม การดูดซึม ยาบางชนิด และพฤติกรรมสุขภาพ" />
              <SciencePoint number="02" title="ความสัมพันธ์ไม่เท่ากับเหตุและผล" body="งานวิจัยพบความสัมพันธ์ระหว่าง HCY กับผลลัพธ์สุขภาพหลายระบบ แต่การลดค่า HCY ไม่ได้แปลว่าจะลดความเสี่ยงของทุกโรคโดยอัตโนมัติ" />
              <SciencePoint number="03" title="ผลตรวจต้องอ่านร่วมกับบริบท" body="หากพบค่า HCY สูง ควรประเมินสาเหตุและข้อมูลสุขภาพร่วมกับบุคลากรทางการแพทย์ ไม่ใช้ค่าเดียวเลือกผลิตภัณฑ์หรือกำหนดขนาดรับประทาน" />
            </div>
          </div>
        </div>
      </section>

      <FeatureSection />

      <section className="section-pad bg-[#061a31] text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:items-center">
            <div><p className="section-kicker section-kicker-inverse">Educational pathway</p><h2 className="section-title section-title-inverse">แผนผังช่วยให้เข้าใจ<br />ไม่ใช่หลักฐานประสิทธิผล</h2><p className="mt-7 leading-8 text-slate-200">ภาพนี้สรุปสองกระบวนการหลักและสามแขนงการทำงานของ HCY พร้อมรูปแบบสารอาหารที่เกี่ยวข้อง ใช้เพื่อการศึกษาเชิงชีวเคมี ไม่รับรองผลของผลิตภัณฑ์สำเร็จรูป</p></div>
            <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white p-3 shadow-2xl"><Image src="/genoveq/hcy-pathway.png" alt="แผนผังเมแทบอลิซึมของโฮโมซิสเทอีน" width={1273} height={858} className="h-auto w-full rounded-2xl" /></div>
          </div>
        </div>
      </section>

      <section id="product" className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
            <div className="sticky top-28">
              <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-[#edf4f7]"><Image src="/genoveq/product-vectracore.png" alt="ผลิตภัณฑ์เสริมอาหาร VectraCore Pro" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" /></div>
              <div className="mt-5 grid grid-cols-2 gap-3 text-sm"><div className="rounded-2xl bg-[#f4f1e9] p-4"><strong className="block text-[#082a4e]">วิธีรับประทาน</strong><span className="mt-1 block text-slate-600">วันละ 1 แคปซูล กลืนพร้อมน้ำ</span></div><div className="rounded-2xl bg-[#f4f1e9] p-4"><strong className="block text-[#082a4e]">น้ำหนักต่อแคปซูล</strong><span className="mt-1 block text-slate-600">989 มิลลิกรัม</span></div></div>
            </div>
            <div>
              <p className="section-kicker">VectraCore Pro</p><h2 className="section-title">สูตรที่เปิดเผยรายละเอียด<br />ให้ตรวจสอบได้</h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">ปริมาณต่อไปนี้เป็น “น้ำหนักวัตถุดิบต่อแคปซูล” ตาม Product Profile ไม่ควรตีความเป็นปริมาณสารออกฤทธิ์ทั้งหมด เพราะวัตถุดิบบางรายการมีความเข้มข้นหรือความแรงกำกับไว้</p>
              <div className="mt-9 divide-y divide-slate-200 border-y border-slate-200">{formula.map(([name, amount], index) => <div key={name} className="grid grid-cols-[2rem_1fr_auto] gap-3 py-3.5 text-sm"><span className="font-mono text-slate-400">{String(index + 1).padStart(2, "0")}</span><span className="font-medium text-slate-700">{name}</span><span className="text-slate-500">{amount}</span></div>)}</div>
              <p className="mt-5 text-xs leading-5 text-slate-500">แหล่งข้อมูล: เอกสารแนบท้ายใบสำคัญการจดทะเบียนอาหารและ Product Profile เลขสารบบอาหาร 11-1-01757-5-0755 ข้อมูลปรับปรุงวันที่ 29 ธันวาคม 2568</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row"><a className="button-navy" href="https://line.me/ti/p/@genoveq" target="_blank" rel="noreferrer">สอบถามรายละเอียดทาง LINE</a><a className="button-outline" href="#safety">ตรวจข้อควรระวังก่อนใช้</a></div>
            </div>
          </div>
        </div>
      </section>

      <section id="evidence" className="section-pad bg-[#eaf2f4]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end"><div><p className="section-kicker">Evidence, not exaggeration</p><h2 className="section-title">อ้างอิงให้ตรง<br />กับสิ่งที่กำลังอธิบาย</h2></div><p className="text-lg leading-8 text-slate-600">หลักฐานกลไกช่วยอธิบายเหตุผลของสูตร หลักฐานการเสริมสารเดี่ยวบอกผลของสารนั้นในบริบทการศึกษา ส่วนการยืนยันผลของ VectraCore Pro ต้องศึกษาสูตรสำเร็จรูปโดยตรง</p></div>
          <div className="mt-12 grid gap-4 md:grid-cols-3"><EvidenceStep step="ระดับ 1" title="กลไกชีวเคมี" body="อธิบายเส้นทาง เอนไซม์ และบทบาทของสารอาหาร" /><EvidenceStep step="ระดับ 2" title="การศึกษาในมนุษย์" body="ต้องอ่านรูปแบบสาร ปริมาณ ประชากร และผลลัพธ์ที่วัด" /><EvidenceStep step="ระดับ 3" title="สูตรสำเร็จรูป" body="ต้องมีการศึกษาที่ตรงกับสูตรและขนาดรับประทานจริง" /></div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[1.75rem] border border-slate-300 bg-slate-300 md:grid-cols-2">{references.map((ref) => <a key={ref.no} href={ref.href} target="_blank" rel="noreferrer" className="group bg-white p-7 transition hover:bg-[#fffaf0]"><span className="font-mono text-xs text-slate-400">REFERENCE {ref.no}</span><h3 className="mt-4 text-xl font-semibold text-[#082a4e] group-hover:text-[#9a6f15]">{ref.title} ↗</h3><p className="mt-2 text-sm text-slate-500">{ref.source}</p></a>)}</div>
          <p className="mt-5 text-sm text-slate-500">รายการอ้างอิงฉบับเต็ม 85 รายการอยู่ใน Product Data Sheet ของผลิตภัณฑ์</p>
        </div>
      </section>

      <section id="safety" className="section-pad bg-[#faf8f2]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl"><p className="section-kicker">Safety first</p><h2 className="section-title">ก่อนใช้ ควรดูมากกว่า<br />รายการส่วนประกอบ</h2></div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"><SafetyCard title="เด็กและสตรีมีครรภ์" body="ไม่ควรรับประทาน ตามคำเตือนบนฉลากผลิตภัณฑ์" /><SafetyCard title="ยาต้านการแข็งตัวของเลือด" body="ผู้ใช้ warfarin ยาต้านการแข็งตัวของเลือด หรือแอสไพริน ควรให้แพทย์หรือเภสัชกรประเมินก่อนใช้" /><SafetyCard title="โรคไตและโรคประจำตัว" body="ผู้มีโรคไต โรคตับ โรคหัวใจ เบาหวาน หรือใช้ยาหลายชนิด ควรนำรายการส่วนประกอบไปปรึกษาผู้ดูแลรักษา" /><SafetyCard title="หลังเกิดโรคหลอดเลือดสมอง" body="ไม่หยุดหรือลดขนาดยาที่แพทย์สั่ง และไม่ใช้ผลิตภัณฑ์แทนการฟื้นฟูหรือการติดตามรักษา" /><SafetyCard title="หากมีอาการผิดปกติ" body="หยุดใช้และปรึกษาแพทย์หรือเภสัชกร หากหายใจลำบาก หน้าหรือริมฝีปากบวม หรือเป็นลม ให้รับการรักษาฉุกเฉิน" /><SafetyCard title="การเก็บรักษา" body="เก็บต่ำกว่า 30°C ในที่แห้ง พ้นจากแสงแดด ความร้อน และมือเด็ก ตรวจซีล รุ่นผลิต และวันหมดอายุก่อนใช้" /></div>
        </div>
      </section>

      <section id="contact" className="bg-[#061a31] py-24 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center"><p className="section-kicker text-[#d9ba64]">Make an informed choice</p><h2 className="text-balance text-4xl font-semibold leading-tight md:text-6xl">มียาประจำหรือประวัติสโตรค?<br />เริ่มจากการปรึกษาก่อนใช้</h2><p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-300">เตรียมรายชื่อยา ผลิตภัณฑ์เสริมอาหาร และข้อมูลโรคประจำตัว เพื่อให้แพทย์หรือเภสัชกรช่วยประเมินความเหมาะสม</p><div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row"><a className="button-gold" href="https://line.me/ti/p/@genoveq" target="_blank" rel="noreferrer">LINE: @genoveq</a><a className="button-ghost" href="tel:0869479997">โทร 086-947-9997</a></div></div>
      </section>
      <Footer />
    </main>
  );
}

function SciencePoint({ number, title, body }: { number: string; title: string; body: string }) { return <div className="grid grid-cols-[3rem_1fr] gap-4"><span className="font-mono text-sm text-[#b08328]">{number}</span><div><h3 className="text-xl font-semibold text-[#082a4e]">{title}</h3><p className="mt-2 leading-7 text-slate-600">{body}</p></div></div>; }
function EvidenceStep({ step, title, body }: { step: string; title: string; body: string }) { return <div className="rounded-2xl border border-[#cadadd] bg-white p-7"><span className="text-xs font-semibold uppercase tracking-[.16em] text-[#9a6f15]">{step}</span><h3 className="mt-3 text-2xl font-semibold text-[#082a4e]">{title}</h3><p className="mt-3 leading-7 text-slate-600">{body}</p></div>; }
function SafetyCard({ title, body }: { title: string; body: string }) { return <article className="rounded-2xl border border-[#ddd7ca] bg-white p-7"><div className="mb-5 h-1 w-10 bg-[#c18d24]" /><h3 className="text-xl font-semibold text-[#082a4e]">{title}</h3><p className="mt-3 leading-7 text-slate-600">{body}</p></article>; }
