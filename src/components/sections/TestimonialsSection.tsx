import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Emma Wilson',
    role: 'Affiliate Marketing Manager',
    company: 'TechReviews Pro',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
    rating: 5,
    content: "LinkFlow transformed our affiliate marketing strategy completely. The AI-powered content generation saves us hours each week, and the analytics dashboard gives us insights we never had before. Our conversion rates increased by 180% in just 3 months."
  },
  {
    name: 'David Kim',
    role: 'Digital Marketing Consultant',
    company: 'Growth Labs',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
    rating: 5,
    content: "The marketplace feature is a game-changer. Being able to discover and share high-converting content with the community has opened up new revenue streams we didn't even know existed. The platform pays for itself within the first month."
  },
  {
    name: 'Sarah Chen',
    role: 'Content Creator',
    company: 'Lifestyle Blog Network',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
    rating: 5,
    content: "As someone who manages multiple affiliate campaigns, LinkFlow's centralized dashboard is invaluable. The link management system alone has saved me countless hours. Plus, the custom branding options help maintain our professional image across all campaigns."
  },
  {
    name: 'Michael Torres',
    role: 'E-commerce Specialist',
    company: 'ShopSmart Solutions',
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
    rating: 5,
    content: "The advanced analytics and A/B testing features have revolutionized how we approach affiliate marketing. We can now make data-driven decisions that consistently improve our ROI. LinkFlow is essential for any serious affiliate marketer."
  },
  {
    name: 'Jessica Rodriguez',
    role: 'Marketing Director',
    company: 'Fashion Forward',
    avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
    rating: 5,
    content: "The rich text editor with AI assistance is phenomenal. It helps us create compelling product descriptions and reviews that convert like crazy. Our team productivity has increased significantly since switching to LinkFlow."
  },
  {
    name: 'Alex Johnson',
    role: 'Performance Marketing Lead',
    company: 'Digital Ventures',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
    rating: 5,
    content: "LinkFlow's campaign management tools are top-notch. The automated optimization features have improved our campaign performance across all channels. It's like having an AI marketing assistant that never sleeps."
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <Quote className="w-3 h-3 mr-2" />
            Testimonials
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Trusted by Marketing
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
              Professionals Worldwide
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what our community of successful affiliate marketers has to say about LinkFlow
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <blockquote className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </blockquote>

                <div className="flex items-center space-x-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={testimonial.avatar} />
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    <div className="text-sm text-blue-600">{testimonial.company}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}