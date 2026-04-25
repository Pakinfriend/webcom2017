import Container from "@/components/Container";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import NewsletterCTA from "@/components/NewsletterCTA";
import PromoBanner from "@/components/PromoBanner";
import TrendingDestinations from "@/components/TrendingDestinations";

export default function page() {
  return (
    <Container>
      <Hero />
      <Features />
      <TrendingDestinations />
      <PromoBanner />
      <NewsletterCTA />
    </Container>
  );
}
