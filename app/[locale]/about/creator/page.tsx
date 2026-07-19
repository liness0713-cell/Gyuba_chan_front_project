import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/i18n";

const CONTENT = {
  heading: { zh: "关于创作者", ja: "作者について", en: "About the Creator" },
  paragraph: {
    zh: "我是一个在日本生活了几年的普通IT从业者，写代码、也一直在学着更懂这个行业。当初来日本，单纯是因为很喜欢这里的电影、音乐和某种说不清楚的氛围——现在真的生活在这里之后才发现，喜欢一个地方和真正扎根在这里，是两件完全不同的事。这几年也经历过行业变化带来的不安，看着身边的同事、朋友被时代推着走，也一直在问自己同样的问题：这么努力，到底有没有用？牛马酱和TA的伙伴们，就是在这样反反复复的疑问里画出来的。没有标准答案，只是想记录下，即使不确定，也还在认真生活的样子——如果你也在某个瞬间觉得被这些小家伙戳中了，那这个作品就已经完成了它最重要的使命。",
    ja: "私は日本で数年暮らしている、ごく普通のIT関係者だ。コードを書きながら、この業界のことをずっと学び続けている。もともと日本に来たのは、ただこの国の映画や音楽、言葉にしがたい雰囲気が好きだったからだ。実際にここで暮らしてみて初めて分かったのは、「好き」と「本当に根を下ろして生きる」は、まったく別のことだということだった。ここ数年は、業界の変化がもたらす不安も経験してきた。同僚や友人が時代に押し流されていくのを見ながら、自分自身にも同じ問いを投げかけ続けている——こんなに頑張って、本当に意味があるのだろうか、と。牛馬チャンとその仲間たちは、そうした繰り返される問いの中から生まれてきた。決まった答えはない。ただ、確信が持てなくても、それでも真剣に生きているその姿を、記録しておきたかっただけだ。もしあなたも、ふとした瞬間にこの小さな仲間たちに心を動かされたなら、この作品はもう、一番大切な役目を果たしたことになる。",
    en: "I'm just an ordinary IT professional who's spent the last few years living in Japan, writing code and still learning this industry one step at a time. I came here originally just because I loved the films, the music, some feeling about this place I could never quite put into words. It's only after actually living here that I learned \"loving somewhere\" and \"truly putting down roots\" are two very different things. These past few years have also brought their own uncertainty, watching the industry shift under everyone's feet — coworkers, friends, carried along by a changing world. I keep asking myself the same question they must be asking: does trying this hard actually mean anything? Gyuba-chan and TA's family were drawn out of that question, asked over and over, with no tidy answer. I just wanted to put down, somewhere, what it looks like to keep living earnestly even without certainty. And if these small characters have ever caught you off guard, in some quiet moment — then this project has already done the most important thing it set out to do.",
  },
} as const;

export default async function AboutCreatorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-8 sm:gap-6 sm:px-6 sm:py-12 lg:px-8">
      <h1 className="text-lg font-bold sm:text-xl">{CONTENT.heading[locale]}</h1>
      <p className="text-sm leading-relaxed sm:text-base">{CONTENT.paragraph[locale]}</p>
    </div>
  );
}
