import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Search, 
  Filter, 
  Heart, 
  Share2, 
  ExternalLink, 
  TrendingUp, 
  Eye, 
  Clock,
  Star,
  Download
} from 'lucide-react';

const marketplacePosts = [
  {
    id: 1,
    title: 'Ultimate Tech Gadgets Review: Best Affiliate Products for 2025',
    description: 'Comprehensive review of trending tech gadgets with high conversion rates. Perfect for tech bloggers and affiliate marketers looking to maximize their earnings.',
    author: {
      name: 'Alex Chen',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
      badge: 'Pro',
      followers: '12.5k'
    },
    category: 'Technology',
    price: '$29.99',
    originalPrice: '$39.99',
    rating: 4.9,
    reviews: 234,
    views: '12.5k',
    likes: 456,
    downloads: 1240,
    conversionRate: '8.2%',
    tags: ['tech', 'gadgets', 'reviews', 'high-converting', 'electronics'],
    createdAt: '2 days ago',
    featured: true,
    preview: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&dpr=2'
  },
  {
    id: 2,
    title: 'Fashion & Lifestyle Affiliate Content Bundle',
    description: 'Premium content package with fashion trends, lifestyle tips, and high-converting affiliate links for fashion brands. Includes 20+ ready-to-publish articles.',
    author: {
      name: 'Sarah Johnson',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
      badge: 'Expert',
      followers: '8.9k'
    },
    category: 'Fashion',
    price: '$19.99',
    originalPrice: '$29.99',
    rating: 4.7,
    reviews: 189,
    views: '8.9k',
    likes: 234,
    downloads: 890,
    conversionRate: '6.5%',
    tags: ['fashion', 'lifestyle', 'bundle', 'premium', 'women'],
    createdAt: '1 week ago',
    featured: false,
    preview: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&dpr=2'
  },
  {
    id: 3,
    title: 'Fitness & Health Products: Complete Affiliate Guide',
    description: 'In-depth analysis of top-performing fitness products with detailed conversion strategies and marketing tips. Covers supplements, equipment, and programs.',
    author: {
      name: 'Mike Rodriguez',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
      badge: 'Verified',
      followers: '15.2k'
    },
    category: 'Health',
    price: '$24.99',
    originalPrice: '$34.99',
    rating: 4.8,
    reviews: 298,
    views: '15.2k',
    likes: 567,
    downloads: 1560,
    conversionRate: '9.1%',
    tags: ['fitness', 'health', 'supplements', 'guide', 'workout'],
    createdAt: '3 days ago',
    featured: true,
    preview: 'https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&dpr=2'
  },
  // Add more posts...
];

const categories = ['All', 'Technology', 'Fashion', 'Health', 'Finance', 'Travel', 'Food', 'Home'];
const sortOptions = ['Newest', 'Most Popular', 'Highest Rated', 'Best Converting', 'Price: Low to High', 'Price: High to Low'];

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Marketplace</h1>
        <p className="text-muted-foreground">Discover high-converting affiliate content from top creators</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4 mb-8">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search content, authors, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Content Tabs */}
      <Tabs defaultValue="all" className="mb-8">
        <TabsList>
          <TabsTrigger value="all">All Content</TabsTrigger>
          <TabsTrigger value="featured">Featured</TabsTrigger>
          <TabsTrigger value="trending">Trending</TabsTrigger>
          <TabsTrigger value="new">New Releases</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {marketplacePosts.map((post) => (
              <Card key={post.id} className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md overflow-hidden">
                {/* Preview Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={post.preview} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {post.featured && (
                    <Badge className="absolute top-3 left-3 bg-gradient-to-r from-blue-600 to-purple-600">
                      Featured
                    </Badge>
                  )}
                  <div className="absolute top-3 right-3 flex space-x-2">
                    <Button variant="secondary" size="sm" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button variant="secondary" size="sm" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs">
                      {post.category}
                    </Badge>
                    <div className="flex items-center space-x-2">
                      {post.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {post.originalPrice}
                        </span>
                      )}
                      <div className="text-lg font-bold text-green-600">
                        {post.price}
                      </div>
                    </div>
                  </div>
                  
                  <CardTitle className="text-lg leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                    {post.title}
                  </CardTitle>
                  
                  <CardDescription className="text-sm line-clamp-3">
                    {post.description}
                  </CardDescription>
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
                      <div className="text-xs text-muted-foreground">{post.author.followers} followers</div>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < Math.floor(post.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm font-medium">{post.rating}</span>
                    <span className="text-sm text-muted-foreground">({post.reviews})</span>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="space-y-1">
                      <Eye className="h-3 w-3 mx-auto text-muted-foreground" />
                      <div className="text-xs font-medium">{post.views}</div>
                    </div>
                    <div className="space-y-1">
                      <Heart className="h-3 w-3 mx-auto text-muted-foreground" />
                      <div className="text-xs font-medium">{post.likes}</div>
                    </div>
                    <div className="space-y-1">
                      <Download className="h-3 w-3 mx-auto text-muted-foreground" />
                      <div className="text-xs font-medium">{post.downloads}</div>
                    </div>
                    <div className="space-y-1">
                      <TrendingUp className="h-3 w-3 mx-auto text-green-600" />
                      <div className="text-xs font-medium text-green-600">{post.conversionRate}</div>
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

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                      Purchase
                    </Button>
                    <Button variant="outline" size="icon">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-2 border-t text-xs text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {post.createdAt}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        {/* Other tab contents would go here */}
        <TabsContent value="featured">Featured content grid...</TabsContent>
        <TabsContent value="trending">Trending content grid...</TabsContent>
        <TabsContent value="new">New releases grid...</TabsContent>
      </Tabs>
    </div>
  );
}