import { About } from "@/components/sections/about";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { MenuPreview } from "@/components/sections/menu-preview";
import { Signatures } from "@/components/sections/signatures";
import { Testimonials } from "@/components/sections/testimonials";
import { Visit } from "@/components/sections/visit";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Signatures />
      <MenuPreview />
      <Gallery />
      <Testimonials />
      <Visit />
    </>
  );
}
