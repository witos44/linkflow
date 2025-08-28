import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Copy, MoreVertical, TrendingUp, TrendingDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const recentLinks = [
  {
    id: 1,
    title: 'Best Gaming Laptops 2025',
    shortUrl: 'lnk.flo/gaming-2025',
    originalUrl: 'https://example.com/gaming-laptops-2025-review',
    clicks: 1247,
    conversions: 89,
    revenue: '$234.50',
    conversionRate: 7.1,
    trend: 'up',
    createdAt: '2 hours ago'
  },
  {
    id: 2,
    title: 'iPhone 16 Pro Review',
    shortUrl: 'lnk.flo/iphone-16',
    originalUrl: 'https://example.com/iphone-16-pro-comprehensive-review',
    clicks: 892,
    conversions: 43,
    revenue: '$156.80',
    conversionRate: 4.8,
    trend: 'down',
    createdAt: '5 hours ago'
  },
  {
    id: 3,
    title: 'Fitness Tracker Comparison',
    shortUrl: 'lnk.flo/fitness-track',
    originalUrl: 'https://example.com/best-fitness-trackers-comparison',
    clicks: 654,
    conversions: 72,
    revenue: '$198.20',
    conversionRate: 11.0,
    trend: 'up',
    createdAt: '1 day ago'
  },
  {
    id: 4,
    title: 'Smart Home Setup Guide',
    shortUrl: 'lnk.flo/smart-home',
    originalUrl: 'https://example.com/complete-smart-home-setup-guide',
    clicks: 423,
    conversions: 31,
    revenue: '$89.40',
    conversionRate: 7.3,
    trend: 'up',
    createdAt: '2 days ago'
  }
];

export default function RecentLinks() {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="space-y-4">
      {recentLinks.map((link) => (
        <div key={link.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-2">
              <h4 className="font-medium truncate">{link.title}</h4>
              <Badge variant="outline" className="text-xs">
                {link.conversionRate}% CVR
              </Badge>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span className="font-mono">{link.shortUrl}</span>
              <span>{link.clicks} clicks</span>
              <span>{link.conversions} conversions</span>
              <span className="text-green-600 font-medium">{link.revenue}</span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              {link.trend === 'up' ? (
                <TrendingUp className="h-4 w-4 text-green-600" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-600" />
              )}
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => copyToClipboard(link.shortUrl)}
              className="h-8 w-8 p-0"
            >
              <Copy className="h-4 w-4" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.open(`https://${link.shortUrl}`, '_blank')}
              className="h-8 w-8 p-0"
            >
              <ExternalLink className="h-4 w-4" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Edit</DropdownMenuItem>
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                <DropdownMenuItem>View Analytics</DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      ))}
    </div>
  );
}