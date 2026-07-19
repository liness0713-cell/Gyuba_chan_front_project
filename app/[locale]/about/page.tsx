import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/i18n";

const CONTENT = {
  heading: { zh: "关于本作", ja: "作品について", en: "About" },
  paragraphs: {
    zh: [
      "这个系列的起点，其实是身边一个个真实的人。是那位刚被裁员却还在认真准备下一次面试的前同事，是那位在异国他乡默默扛起工作和生活的朋友，是那些明明很累，却依然愿意把今天过好的普通人。牛马酱和TA的伙伴们，就是从这些真实的疲惫和坚持里，一点点长出来的。",
      "故事的舞台，是一个和现实几乎重叠的东京——拥挤的通勤电车、加班到深夜的写字楼、周末难得喘口气的公园和居酒屋。这里住着一群拟人化的Q版动物，像是隐形生活在人类社会缝隙里的打工人:一样要挤地铁，一样要还房贷，一样会被一封已读不回的邮件影响一整天的心情。他们不是超能力英雄，只是和我们一样，认真活着的普通人。",
      "画面风格上，希望它能安静地陪着你，而不是用力地逗你笑。柔软的轮廓、克制的用色，还有留白——情绪不靠夸张的表情堆出来，而是藏在一个眼神、一次呼吸般的停顿里。如果说得直白一点:这是一封写给'累但没有放弃'的人的，安静的情书。"
    ],
    ja: [
      "このシリーズの出発点は、身の回りにいる一人ひとりの実在の人物だ。リストラされたばかりなのに、次の面接の準備を続けていた元同僚。異国の地で、仕事と生活を黙って背負い続けている友人。疲れているのに、それでも今日という一日を大切に生きようとする、ごく普通の人たち。牛馬チャンとその仲間たちは、そうした本物の疲れと踏ん張りから、少しずつ生まれてきた。",
      "物語の舞台は、現実とほとんど重なり合う東京だ。満員の通勤電車、深夜まで灯りが消えないオフィスビル、週末にようやく一息つける公園や居酒屋。ここには、擬人化されたQバージョンの動物たちが暮らしている。まるで人間社会の隙間に、こっそり紛れ込んで生きている会社員のように——同じように満員電車に乗り、同じように住宅ローンを返し、既読スルーのメール一通で一日中気持ちが沈んだりする。彼らは特別な力を持つヒーローではなく、私たちと同じように、真面目に生きている普通の存在だ。",
      "絵柄については、大きく笑わせにいくのではなく、そっと寄り添うような存在でありたいと思っている。柔らかい輪郭、抑えた色使い、そして余白。感情は大げさな表情で押し出すのではなく、ひとつの眼差しや、呼吸のような間の中にそっと隠されている。あえて率直に言うなら——これは「疲れているけれど、まだ諦めていない」人たちに向けた、静かなラブレターだ。"
    ],
    en: [
      "This series started with real people. A former coworker who'd just been laid off, still preparing for the next interview. A friend quietly carrying work and life alone in a foreign country. Ordinary people who are exhausted, and still choose to live today well anyway. Gyuba-chan and TA's family grew, bit by bit, out of that real exhaustion and real persistence.",
      "The setting is a Tokyo that overlaps almost exactly with the real one — packed commuter trains, office towers still lit at midnight, parks and izakayas where you finally get to breathe on the weekend. It's home to a family of chibi anthropomorphic animals, living as if invisibly tucked into the gaps of human society: riding the same crowded trains, paying off the same mortgages, having a whole day thrown off by one email left on read. They're not superheroes. They're ordinary people, living just as earnestly as the rest of us.",
      "Visually, this project would rather sit quietly beside you than work hard to make you laugh. Soft outlines, restrained color, generous white space — the emotion isn't built through exaggerated expressions, but hidden in a single glance, a pause like a held breath. Put plainly: this is a quiet love letter to everyone who's tired, and hasn't given up anyway."
    ],
  },
} as const;

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-8 sm:gap-6 sm:px-6 sm:py-12 lg:px-8">
      <h1 className="text-lg font-bold sm:text-xl">{CONTENT.heading[locale]}</h1>
      {CONTENT.paragraphs[locale].map((paragraph, i) => (
        <p key={i} className="text-sm leading-relaxed sm:text-base">
          {paragraph}
        </p>
      ))}
    </div>
  );
}
