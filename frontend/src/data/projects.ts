import type { Project } from "@/types/project";
import Nekometry from "@/assets/images/nekometry.jpg";
import KurashiLab from "@/assets/images/kurashilab.png";
import Matharium from "@/assets/images/matharium.png";
import Appricity from "@/assets/images/appricity.png";

export const projects: Project[] = [
  {
    id: "nekometry",
    title: "Nekometry",
    description: "ペットの健康管理を支援するWebアプリケーション",

    overview:
      "猫の健康管理をサポートするカロリー計算ツールです。猫の体重、年齢、活動レベルに基づいて適切な一日の摂取カロリーを計算し、飼い主がペットの健康状態を把握できるよう支援します。",
    technologies: [
      "Vite",
      "Vike",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Flowbite",
      "Firebase",
      "FireStore",
    ],
    details: [
      { label: "Project Type", value: "健康管理ツール" },
      { label: "Hosting", value: "Firebase Hosting" },
      { label: "CI/CD", value: "GitHub Actions" },
      { label: "対象ユーザ", value: "猫の飼い主" },
    ],
    imageUrl: Nekometry as string,
    demoUrl: "https://nekometry.com/",
    socialLinks: [
      { label: "Instagram", url: "https://www.instagram.com/nekometry/" },
    ],
  },
  {
    id: "kurashilab",
    title: "Kurashi Lab",
    description: "暮らしに関する数字をシミュレーションできるWebサービス",
    overview:
      "Kurashi Lab（暮らしラボ）は、生活に関係するデータを集め、自分の条件を入力することで『自分の場合はどうなるのか』を試せるWebサービスです。将来のお金を見える化するライフプランと、電気料金プランの比較をシミュレーションできます。",
    technologies: [
      "Scala.js",
      "scalajs-react",
      "Vite",
      "Tailwind CSS",
      "Cloudflare Pages",
      "Terraform",
    ],
    details: [
      { label: "Project Type", value: "暮らしのシミュレーションツール" },
      { label: "Hosting", value: "Cloudflare Pages" },
      { label: "CI/CD", value: "GitHub Actions" },
      { label: "対象ユーザ", value: "暮らしのお金を試算したい人" },
    ],
    imageUrl: KurashiLab as string,
    demoUrl: "https://kurashilab.app/",
    socialLinks: [{ label: "X", url: "https://x.com/KurashiLabApp" }],
  },
  {
    id: "matharium",
    title: "Matharium",
    description: "数学のつながりと実社会での活用を探究できるWebサービス",
    overview:
      "Matharium（ますありうむ）は、数学の知識同士のつながりと、数学が実社会でどのように活用されているのかを探究するためのWebサービスです。小学校から高校までの数学の概念や理科とのつながり、身近な疑問を通じた応用事例をたどれます。",
    technologies: ["Astro", "TypeScript", "Cloudflare Pages"],
    details: [
      { label: "Project Type", value: "数学の探究・学習サービス" },
      { label: "Hosting", value: "Cloudflare Pages" },
      {
        label: "対象ユーザ",
        value: "数学のつながりや実社会での活用を知りたい人",
      },
    ],
    imageUrl: Matharium as string,
    demoUrl: "https://matharium.com/",
  },
  {
    id: "appricity",
    title: "Appricity",
    description:
      "便利なツールを気軽に共有できる、温かいキュレーションプラットフォーム",
    overview:
      "Appricity（アプリシティ）は、あなたの『これいいよ』を誰かに届けるためのツール共有サービスです。冬の日の柔らかな日差し（Apricity）のように、日常を少し温かく便利にする発見を循環させることを目指しています。",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    details: [
      {
        label: "Project Type",
        value: "ツール共有キュレーションプラットフォーム",
      },
      { label: "Hosting", value: "Vercel" },
      { label: "対象ユーザ", value: "便利なツールを探す/共有したい人" },
    ],
    imageUrl: Appricity as string,
    demoUrl: "https://appricity.vercel.app/",
  },
  {
    id: "personal-website",
    title: "個人ウェブサイト(ara-ta3.github.io)",
    description: "Vite+Vikeを使用したSSGによる個人ポートフォリオサイト",
    metaDescription:
      "ara-ta3の個人ポートフォリオサイトです。Vite、Vike、React、TypeScriptによるSSG構成で、技術記事、登壇資料、個人開発、趣味の記録を公開しています。",
    overview:
      "このサイトは個人のポートフォリオを紹介する気持ちを持ちながら、フロントエンドの技術をお試しするページです。",
    technologies: [
      "Vite",
      "Vike",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Flowbite",
      "GitHub Pages",
    ],
    details: [
      { label: "Project Type", value: "個人ポートフォリオサイト" },
      { label: "Hosting", value: "GitHub Pages" },
      { label: "CI/CD", value: "GitHub Actions" },
    ],
  },
];
