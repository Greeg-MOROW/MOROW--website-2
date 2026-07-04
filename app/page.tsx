import Hero from "@/components/Hero";
import Collection from "@/components/Collection";
import Engineering from "@/components/Engineering";
import Technology from "@/components/Technology";
import Materials from "@/components/Materials";
import AboutTeaser from "@/components/AboutTeaser";

export default function Home() {
  return (
    <main>
      <Hero />
      <Collection />
      <Engineering />
      <Technology />
      <Materials />
      <AboutTeaser />
    </main>
  );
}
