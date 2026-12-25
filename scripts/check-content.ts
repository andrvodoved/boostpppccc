import { ALL_PAGES } from "../src/content";

const slugs = new Set(ALL_PAGES.map((p) => p.slug));
const extra = new Set(["", "stati", "igry"]);
const errors: string[] = [];
const warns: string[] = [];

const required = [
  "kak-povysit-fps-v-igrah","kak-povysit-fps-v-cs2","kak-povysit-fps-v-gta-5","kak-povysit-fps-v-dota-2","kak-povysit-fps-v-pubg","kak-povysit-fps-v-rust",
  "kak-uvelichit-fps-v-igrah","kak-uvelichit-fps-v-cs2","kak-uvelichit-fps-v-gta-5","kak-uvelichit-fps-v-pubg","kak-uvelichit-fps-v-dota-2","kak-uvelichit-fps-v-rust",
  "razgon-operativnoy-pamyati","razgon-videokarty","razgon-processora","optimizaciya-hdd-ssd","razgon-pk-i-optimizaciya-zheleza",
  "optimizaciya-windows-11","uskorenie-kompyutera","kak-ochistit-kompyuter-ot-musora","kak-ochistit-operativnuyu-pamyat","pochemu-nizkiy-fps-v-igrah",
  "kak-ubrat-foto-i-mikrofrizy-v-igrah","kak-umenshit-nagruzku-na-processor","kak-optimizirovat-videokartu","luchshie-nastroyki-pk-dlya-igr","programmy-dlya-povysheniya-fps",
  "about","contacts","privacy-policy","terms","disclaimer",
];
for (const r of required) if (!slugs.has(r)) errors.push(`missing page ${r}`);

const titles = new Map<string, string>();
const descs = new Map<string, string>();
const h1s = new Map<string, string>();
const linkRe = /\]\(([^)]+)\)/g;

function check(text: string, where: string) {
  for (const m of text.matchAll(linkRe)) {
    const href = m[1];
    if (href.startsWith("http")) {
      if (href !== "https://boost-pc.site/site") errors.push(`${where}: external ${href}`);
      continue;
    }
    const s = href.replace(/^\/|\/$/g, "");
    if (!slugs.has(s) && !extra.has(s)) errors.push(`${where}: broken link ${href}`);
  }
}

for (const p of ALL_PAGES) {
  if (titles.has(p.title)) errors.push(`dup title ${p.slug} / ${titles.get(p.title)}`);
  titles.set(p.title, p.slug);
  if (descs.has(p.description)) errors.push(`dup desc ${p.slug}`);
  descs.set(p.description, p.slug);
  if (h1s.has(p.h1)) errors.push(`dup h1 ${p.slug}`);
  h1s.set(p.h1, p.slug);
  if (p.title.length > 75) warns.push(`${p.slug}: title ${p.title.length}`);
  if (p.description.length > 175 || p.description.length < 100) warns.push(`${p.slug}: desc ${p.description.length}`);
  for (const r of p.related) if (!slugs.has(r)) errors.push(`${p.slug}: related missing ${r}`);
  if (p.related.includes(p.slug)) errors.push(`${p.slug}: related self`);
  check(p.lead, p.slug);
  let words = p.lead.split(/\s+/).length;
  const ids = new Set<string>();
  for (const s of p.sections) {
    if (ids.has(s.id)) errors.push(`${p.slug}: dup section id ${s.id}`);
    ids.add(s.id);
    words += s.h2.split(/\s+/).length;
    for (const b of s.blocks) {
      if (b.type === "p" || b.type === "h3") { check(b.text, p.slug); words += b.text.split(/\s+/).length; }
      else if (b.type === "ul" || b.type === "ol") { b.items.forEach((i) => { check(i, p.slug); words += i.split(/\s+/).length; }); }
      else if (b.type === "table") b.rows.flat().forEach((c) => { check(c, p.slug); words += c.split(/\s+/).length; });
      else if (b.type === "note") { check(b.text, p.slug); words += b.text.split(/\s+/).length; }
    }
  }
  p.faq.forEach((f) => check(f.a, p.slug));
  console.log(`${p.slug.padEnd(42)} words≈${words}  faq=${p.faq.length} related=${p.related.length}`);
}
console.log(`\npages: ${ALL_PAGES.length}`);
warns.forEach((w) => console.log("WARN", w));
errors.forEach((e) => console.log("ERROR", e));
process.exit(errors.length ? 1 : 0);
