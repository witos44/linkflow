import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, TrendingDown, ExternalLink, Copy } from 'lucide-react';

const topLinks = [
  {
    id: 1,
    title: 'Best Gaming Laptops 2025 - Complete Review',
    shortUrl: 'lnk.flo/gaming-2025',
    clicks: 15420,
    conversions: 1240,
    revenue: 8920.50,
    conversionRate: 8.04,
    trend: 'up',
    trendValue: '+12.5%',
    category: 'Technology'
  },
  {
    id: 2,
    title: 'iPhone 16 Pro vs iPhone 15 Pro Comparison',
    shortUrl: 'lnk.flo/iphone-comparison',
    clicks: 12890,
    conversions: 890,
    revenue: 5670.25,
    conversionRate: 6.90,
    trend: 'up',
    trendValue: '+8.2%',
    category: 'Technology'
  },
  {
    id: 3,
    title: 'Top 10 Fitness Trackers for Athletes',
    shortUrl: 'lnk.flo/fitness-trackers',
    clicks: 9540,
    conversions: 1050,
    revenue: 7320.80,
    conversionRate: 11.01,
    trend: 'up',
    trendValue: '+15.3%',
    category: 'Health'
  },
  {
    id: 4,
    title: 'Smart Home Setup Guide 2025',
    shortUrl: 'lnk.flo/smart-home',
    clicks: 8760,
    conversions: 630,
    revenue: 4250.00,
    conversionRate: 7.19,
    trend: 'down',
    trendValue: '-3.1%',
    category: 'Technology'
  },
  {
    id: 5,
    title: 'Best Fashion Deals This Season',
    shortUrl: 'lnk.flo/fashion-deals',
    clicks: 7420,
    conversions: 420,
    revenue: 2890.75,
    conversionRate: 5.66,
    trend: 'up',
    trendValue: '+5.7%',
    category: 'Fashion'
  }
];

export default function TopPerformingLinks() {
  const maxClicks = Math.max(...topLinks.map(link => link.clicks));

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle>Top Performing Links</CardTitle>
        <CardDescription>Your highest converting affiliate links</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {topLinks.map((link, index) => (
            <div key={link.id} className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                      {index + 1}
                    </span>
                    <h4 className="font-medium truncate">{link.title}</h4>
                    <Badge variant="outline" className="text-xs">
                      {link.category}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                    <code className="font-mono">{link.shortUrl}</code>
                    <div className="flex items-center space-x-1">
                      {link.trend === 'up' ? (
                        <TrendingUp className="h-3 w-3 text-green-600" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-600" />
                      )}
                      <span className={link.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                        {link.trendValue}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Clicks</span>
                      <div className="font-semibold">{link.clicks.toLocaleString()}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Conversions</span>
                      <div className="font-semibold">{link.conversions.toLocaleString()}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Revenue</span>
                      <div className="font-semibold text-green-600">${link.revenue.toLocaleString()}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">CVR</span>
                      <div className="font-semibold">{link.conversionRate.toFixed(2)}%</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 ml-4">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Click Performance</span>
                  <span>{((link.clicks / maxClicks) * 100).toFixed(0)}%</span>
                </div>
                <Progress value={(link.clicks / maxClicks) * 100} className="h-2" />
              </div>

              {index < topLinks.length - 1 && <hr className="my-6" />}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}