import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Link as LinkIcon, 
  BarChart3, 
  Edit3, 
  Zap, 
  Target, 
  Palette,
  ShoppingBag,
  Users
} from 'lucide-react';

const services = [
  {
    icon: LinkIcon,
    title: 'Smart Link Management',
    description: 'Organize, shorten, and track all your affiliate links in one centralized dashboard with advanced analytics.',
    features: ['URL Shortening', 'Link Organization', 'Custom Domains', 'Bulk Operations'],
    color: 'from-blue-600 to-blue-700',
    badge: 'Core'
  },
  {
    icon: Edit3,
    title: 'AI-Powered Content Editor',
    description: 'Create compelling affiliate content with our rich text editor enhanced by AI for automatic content generation.',
    features: ['Rich Text Editor', 'AI Content Generation', 'Template Library', 'SEO Optimization'],
    color: 'from-purple-600 to-purple-700',
    badge: 'Popular'
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Track performance with detailed insights, conversion metrics, and real-time reporting dashboards.',
    features: ['Click Tracking', 'Conversion Analytics', 'Revenue Tracking', 'Custom Reports'],
    color: 'from-green-600 to-green-700',
    badge: 'Pro'
  },
  {
    icon: ShoppingBag,
    title: 'Marketplace Hub',
    description: 'Discover and share affiliate content in our community marketplace with built-in collaboration tools.',
    features: ['Content Discovery', 'Community Sharing', 'Collaboration Tools', 'Performance Insights'],
    color: 'from-orange-600 to-orange-700',
    badge: 'New'
  },
  {
    icon: Target,
    title: 'Campaign Management',
    description: 'Launch and manage multiple affiliate campaigns with automated optimization and A/B testing.',
    features: ['Campaign Builder', 'A/B Testing', 'Auto-Optimization', 'Performance Goals'],
    color: 'from-pink-600 to-pink-700',
    badge: 'Advanced'
  },
  {
    icon: Palette,
    title: 'Custom Branding',
    description: 'Personalize your affiliate content with custom themes, branded short links, and white-label options.',
    features: ['Custom Themes', 'Branded Links', 'White Labeling', 'Brand Guidelines'],
    color: 'from-indigo-600 to-indigo-700',
    badge: 'Premium'
  }
];

export default function ServicesSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <Zap className="w-3 h-3 mr-2" />
            Our Services
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Everything You Need to
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
              Scale Your Affiliate Business
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive tools and features designed to maximize your affiliate marketing success
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.title} className="relative group hover:shadow-lg transition-all duration-300 border-0 shadow-md">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-950/10 dark:to-purple-950/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <CardHeader className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {service.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>

                <CardContent className="relative">
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}