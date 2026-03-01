import type { Route } from "./+types/home";
import Hero from "../components/sections/Hero";
import Signature from "../components/sections/Signature";
import Lifestyle from "../components/sections/Lifestyle";
import Manifesto from "../components/sections/Manifesto";
import MenuPreview from "../components/sections/MenuPreview";
import Values from "../components/sections/Values";
import Chef from "../components/sections/Chef";
import Testimonials from "../components/sections/Testimonials";
import Acroche from "../components/sections/Acroche";

export const meta: Route.MetaFunction = () => [
  { title: "Fresh Afrique — Cuisine Ivoirienne à Abidjan" },
  {
    name: "description",
    content:
      "Découvrez Fresh Afrique, restaurant ivoirien à Abidjan. Cuisine traditionnelle et braisés au charbon, dans l'esprit Babi. Réservez votre table.",
  },
  {
    property: "og:title",
    content: "Fresh Afrique — Cuisine Ivoirienne à Abidjan",
  },
  {
    property: "og:description",
    content:
      "Cuisine authentique et généreuse. De la tradition à l'assiette, chaque plat raconte l'histoire de nos terroirs.",
  },
  { property: "og:type", content: "website" },
  { property: "og:url", content: "https://www.freshafrique.vercel.app/" },
  {
    property: "og:image",
    content: "https://www.freshafrique.vercel.app/images/hero5.jpg",
  },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:title", content: "Fresh Afrique — Cuisine Ivoirienne" },
  {
    name: "twitter:description",
    content:
      "Cuisine authentique et généreuse à Abidjan. Réservez votre table.",
  },
  {
    name: "twitter:image",
    content: "https://www.freshafrique.vercel.app/images/hero5.jpg",
  },
  {
    tagName: "link",
    rel: "canonical",
    href: "https://www.freshafrique.vercel.app/",
  },
];

export default function Home() {
  return (
    <main className="bg-fresh-cream min-h-screen text-fresh-forest">
      <Hero />
      <Signature />
      <MenuPreview />
      <Values />
      <Manifesto />
      <Chef />
      <Lifestyle />
      <Testimonials />
      <Acroche />
    </main>
  );
}
