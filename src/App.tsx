import { Collection, Flood, Footer, Hero, IconMarquee, Maker, Manifesto, Nav, ScrollProgress, Story } from "@/components/site/sections";

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Story />
        <IconMarquee />
        <Collection />
        <Flood />
        <Manifesto />
        <Maker />
      </main>
      <Footer />
    </>
  );
}
