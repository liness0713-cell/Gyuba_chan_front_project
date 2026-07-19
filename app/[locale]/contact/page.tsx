import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/i18n";

const CONTENT = {
  heading: { zh: "联系我们", ja: "お問い合わせ", en: "Contact" },
  intro: {
    zh: "如果你有话想跟牛马酱一家说，或者只是想打个招呼，欢迎通过下面的邮箱或社交账号找到我们。",
    ja: "牛馬チャン一家に伝えたいことがあれば、あるいはただ挨拶したいだけでも、下記のメールやSNSからお気軽にどうぞ。",
    en: "If you've got something to say to Gyuba-chan's family — or just want to say hi — feel free to reach out through the email or social links below.",
  },
} as const;

// 第一版：仅静态展示，不需要表单。后续接入 Lambda + API Gateway 处理表单提交（见文档2）。
export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-8 sm:gap-6 sm:px-6 sm:py-12 lg:px-8">
      <h1 className="text-lg font-bold sm:text-xl">{CONTENT.heading[locale]}</h1>
      <p className="text-sm leading-relaxed text-[#4a3f35]/70 sm:text-base">
        {CONTENT.intro[locale]}
      </p>
      <ul className="flex flex-col gap-2 text-sm sm:text-base">
        <li>
          Email:{" "}
          <a href="mailto:liness.0713@gmail.com" className="underline">
            liness.0713@gmail.com
          </a>
        </li>
        <li>WeChat:
          <a target="_blank" href="https://mp.weixin.qq.com/s?__biz=MzI3OTQ3MzQwNQ==&mid=2247484817&idx=1&sn=12ea912ead4d9b465edd45b21e68f592&chksm=ea9b87543a5f9335eee757d3e21671a8ab3bb56d685516c27d957646e1e60a6f9bee7fc7606b&sessionid=0&scene=305&subscene=10000&clicktime=1784468825&enterid=1784468825&ascene=3&fasttmpl_type=0&fasttmpl_fullversion=8349583-en_US-zip&fasttmpl_flag=0&realreporttime=1784468825277&devicetype=android-36&version=28004542&nettype=WIFI&abtest_cookie=AAACAA%3D%3D&lang=ja&session_us=gh_4cbf6c181946&countrycode=JP&exportkey=n_ChQIAhIQM%2BKGpFJr8E4%2B93QbUL9PGRLiAQIE97dBBAEAAAAAAGjaE%2BABPxQAAAAOpnltbLcz9gKNyK89dVj0UwMLAG1WbGFPjlvcNeDb7yzFTh4N2WcGIH3ACijLs8hgMh%2FVBZIngEDrOpCSeG1ljfhR3116v6FXdMSKSJePNk0GmU1%2B%2FWUopYRY6ePxrn3vgbY1G3V0XTbhTTbauYiYYAvY%2FZH3k%2FkzRs0cXStJR3Az2IbWfOiFW%2FUtPSdTzGYBfFw8%2FYoO0jbAMAtx%2BlnlBKFS7WUs4rccrvIZ2YGBMkKSnqst6VwXpD2cB0P%2FEklJkUX0G5c%2BaS9ujKA%3D&pass_ticket=S4V1duCFHhiSJtws9qx4GIPvBp5ykTJFP3cK3ApCuoSZM0cNRV2VneN%2BXV9aHZmZ&wx_header=3" className="underline">
            https://mp.weixin.qq.com
          </a>
        </li>
        <li>note:
          <a target="_blank" href="https://note.com/liness_0713" className="underline">
            https://note.com/liness_0713
          </a>
        </li>
        <li>Medium:
          <a target="_blank" href="https://medium.com/@liness.0713" className="underline">
            https://medium.com/@liness.0713
          </a>
        </li>
      </ul>
    </div>
  );
}
