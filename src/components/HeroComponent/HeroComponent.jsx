import HeroCard from "../HeroCard/HeroCard";

export default function HeroComponent() {
  const heroData = [
    {
      title: "Welcome to Our Platform",
      description: "Experience the best services",
    },
    {
      title: "Join Us Today! Welcome",
      description: "Be a part of something great",
    },
    {
      title: "Best Deals Await!",
      description: "Exclusive offers just for you",
    },
  ];
  return (
    <div>
      <h1>HeroComponent</h1>
      {heroData.map((hero) => (
        <HeroCard title={hero.title} description={hero.description} />
      ))}
    </div>
  );
}
