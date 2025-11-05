import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Sparkles, Shield, Truck, Clock } from 'lucide-react';

interface FeatureItem {
  id: number;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const features: FeatureItem[] = [
  {
    id: 1,
    title: 'Premium Quality',
    description:
      'Handcrafted with premium materials and meticulous attention to detail.',
    icon: Sparkles,
  },
  {
    id: 2,
    title: 'Secure Shopping',
    description: '100% secure payment processing with end-to-end encryption.',
    icon: Shield,
  },
  {
    id: 3,
    title: 'Fast Delivery',
    description:
      'Free worldwide shipping and hassle-free returns within 30 days.',
    icon: Truck,
  },
  {
    id: 4,
    title: '24/7 Support',
    description: 'Round-the-clock customer support to assist you anytime.',
    icon: Clock,
  },
];

const Feature = () => {
  return (
    <section className="container mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      {/* Header Section */}
      <header className="mx-auto mb-12 max-w-2xl text-center">
        <Badge
          variant="secondary"
          className="mb-4 rounded-full px-4 py-1 font-medium"
        >
          Why Choose Us
        </Badge>
        <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Experience the Difference
        </h2>
        <p className="text-muted-foreground text-pretty">
          Discover why thousands of customers trust us for their shopping needs.
          We combine quality, convenience, and exceptional service.
        </p>
      </header>

      {/* Features Grid */}
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        {features.map((feature) => (
          <article key={feature.id} className="group">
            <Card className="relative h-full overflow-hidden transition-all hover:shadow-md">
              <CardContent className="px-6">
                <Badge
                  variant="secondary"
                  className="mb-4 inline-flex size-12 items-center justify-center"
                >
                  <feature.icon className="!size-5" aria-hidden="true" />
                </Badge>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm">
                  {feature.description}
                </p>

                <Button
                  variant="link"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground h-auto cursor-pointer !p-0 text-sm"
                >
                  Learn more
                  <ArrowRight className="ms-1.5 size-4" />
                </Button>
              </CardContent>
            </Card>
          </article>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-12 text-center">
        <Button size="lg" className="cursor-pointer rounded-lg !px-8">
          Start Shopping
          <ArrowRight className="ms-2 size-4" aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
};

export default Feature;
