import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, ShoppingCart, Megaphone, Users, BookOpen, Lightbulb } from "lucide-react";

const userTypes = [
  {
    icon: BookOpen,
    title: "Bloggers & Content Creators",
    description: "Publish consistently without burnout. Generate engaging blog posts that keep your audience coming back.",
    benefits: ["3x faster content creation", "SEO-optimized posts", "Consistent publishing schedule"],
  },
  {
    icon: Megaphone,
    title: "Digital Marketing Agencies",
    description: "Scale your content services without scaling your team. Deliver quality content to multiple clients efficiently.",
    benefits: ["Manage 50+ clients easily", "White-label ready", "Team collaboration tools"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Businesses",
    description: "Create compelling product descriptions and category content that converts browsers into buyers.",
    benefits: ["Product descriptions at scale", "SEO-rich content", "Higher conversion rates"],
  },
  {
    icon: Lightbulb,
    title: "Startups & Founders",
    description: "Build your brand voice and establish thought leadership without hiring a full content team.",
    benefits: ["Affordable solution", "Quick market entry", "Brand building content"],
  },
  {
    icon: Briefcase,
    title: "Enterprise Teams",
    description: "Streamline content operations across departments with enterprise-grade AI content creation.",
    benefits: ["Advanced collaboration", "API integration", "Dedicated support"],
  },
  {
    icon: Users,
    title: "Freelance Writers",
    description: "Boost your productivity and take on more clients. Use AI as your writing assistant and editor.",
    benefits: ["2x client capacity", "Beat deadlines easily", "Quality enhancement tools"],
  },
];

const WhoUsesAbun = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Built for Every{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Content Creator
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you're a solo creator or a large enterprise, ABUN adapts to your content needs.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {userTypes.map((user, index) => (
            <Card 
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-gradient-card border-border/50"
            >
              <CardHeader>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  <user.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{user.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{user.description}</p>
                <ul className="space-y-2">
                  {user.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoUsesAbun;
