import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ExternalLink, Heart, Share2, TrendingUp, Eye, Clock } from 'lucide-react';

const marketplacePosts = [
  {
    id: 1,
    title: 'Ultimate Tech Gadgets Review: Best Affiliate Products for 2025',
    description: 'Comprehensive review of trending tech gadgets with high conversion rates. Perfect for tech bloggers and affiliate marketers.',
    author: {
      name: 'Alex Chen',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
      badge: 'Pro'
    },
    category: 'Technology',
    price: '$29.99',
    rating: 4.9,
    views: '12.5k',
    likes: 234,
    conversionRate: '8.2%',
    tags: ['tech', 'gadgets', 'reviews', 'high-converting'],
    createdAt: '2 days ago'
  },
  {
    id: 2,
    title: 'Fashion & Lifestyle Affiliate Content Bundle',
    description: 'Premium content package with fashion trends, lifestyle tips, and high-converting affiliate links for fashion brands.',
    author: {
      name: 'Sarah Johnson',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
      badge: 'Expert'
    },
    category: 'Fashion',
    price: '$19.99',
    rating: 4.7,
    views: '8.9k',
    likes: 189,
    conversionRate: '6.5%',
    tags: ['fashion', 'lifestyle', 'bundle', 'premium'],
    createdAt: '1 week ago'
  },
  {
    id: 3,
    title: 'Fitness & Health Products: Complete Affiliate Guide',
    description: 'In-depth analysis of top-performing fitness products with detailed conversion strategies and marketing tips.',
    author: {
      name: 'Mike Rodriguez',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
      badge: 'Verified'
    },
    category: 'Health',
    price: '$24.99',
    rating: 4.8,
    views: '15.2k',
    likes: 298,
    conversionRate: '9.1%',
    tags: ['fitness', 'health', 'supplements', 'guide'],
    createdAt: '3 days ago'
  }
];

export default function MarketplacePreview() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <TrendingUp className="w-3 h-3 mr-2" />
            Marketplace
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Discover High-Converting
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
              Affiliate Content
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Browse our curated marketplace of proven affiliate content from top creators
          </p>
          <Link to="/marketplace">
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              Browse All Content
              <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marketplacePosts.map((post) => (
            <Card key={post.id} className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md overflow-hidden">
              <CardHeader className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-xs">
                    {post.category}
                  </Badge>
                  <div className="text-lg font-bold text-green-600">
                    {post.price}
                  </div>
                </div>
                
                <CardTitle className="text-lg leading-tight group-hover:text-blue-600 transition-colors">
                  {post.title}
                </CardTitle>
                
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {post.description}
                </p>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Author */}
                <div className="flex items-center space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={post.author.avatar} />
                    <AvatarFallback>{post.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">{post.author.name}</span>
                      <Badge variant="secondary" className="text-xs">{post.author.badge}</Badge>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="space-y-1">
                    <div className="flex items-center justify-center text-muted-foreground">
                      <Eye className="h-3 w-3 mr-1" />
                    </div>
                    <div className="text-sm font-medium">{post.views}</div>
                    <div className="text-xs text-muted-foreground">Views</div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-center text-muted-foreground">
                      <Heart className="h-3 w-3 mr-1" />
                    </div>
                    <div className="text-sm font-medium">{post.likes}</div>
                    <div className="text-xs text-muted-foreground">Likes</div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-center text-green-600">
                      <TrendingUp className="h-3 w-3 mr-1" />
                    </div>
                    <div className="text-sm font-medium text-green-600">{post.conversionRate}</div>
                    <div className="text-xs text-muted-foreground">CVR</div>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {post.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {post.tags.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{post.tags.length - 3}
                    </Badge>
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2 border-t">
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    {post.createdAt}
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Share2 className="h-4 w-4" />
                    </Button>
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