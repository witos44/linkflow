import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  TrendingUp,
  TrendingDown,
  MousePointer,
  DollarSign,
  Eye,
  Users,
  Globe,
  Clock,
  Calendar,
  Download
} from 'lucide-react';
import AnalyticsChart from '@/components/analytics/AnalyticsChart';
import TopPerformingLinks from '@/components/analytics/TopPerformingLinks';
import TrafficSources from '@/components/analytics/TrafficSources';
import ConversionFunnel from '@/components/analytics/ConversionFunnel';

const overviewStats = [
  {
    title: 'Total Clicks',
    value: '124,573',
    change: '+12.5%',
    changeType: 'increase' as const,
    icon: MousePointer,
    description: 'vs. last month'
  },
  {
    title: 'Conversion Rate',
    value: '8.2%',
    change: '+0.8%',
    changeType: 'increase' as const,
    icon: TrendingUp,
    description: 'vs. last month'
  },
  {
    title: 'Revenue Generated',
    value: '$45,789',
    change: '+18.3%',
    changeType: 'increase' as const,
    icon: DollarSign,
    description: 'vs. last month'
  },
  {
    title: 'Unique Visitors',
    value: '89,234',
    change: '-2.1%',
    changeType: 'decrease' as const,
    icon: Users,
    description: 'vs. last month'
  }
];

const performanceMetrics = [
  {
    title: 'Average CTR',
    value: '5.8%',
    change: '+0.3%',
    changeType: 'increase' as const,
    icon: Eye
  },
  {
    title: 'Avg. Session Duration',
    value: '2m 34s',
    change: '+12s',
    changeType: 'increase' as const,
    icon: Clock
  },
  {
    title: 'Bounce Rate',
    value: '34.2%',
    change: '-1.8%',
    changeType: 'decrease' as const,
    icon: TrendingDown
  },
  {
    title: 'Countries Reached',
    value: '47',
    change: '+3',
    changeType: 'increase' as const,
    icon: Globe
  }
];

export default function AnalyticsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">Track and analyze your affiliate performance</p>
        </div>
        <div className="flex items-center space-x-3">
          <Select defaultValue="30d">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Time period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Custom Range
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {overviewStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-muted/20 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="flex items-center">
                  <Badge 
                    variant={stat.changeType === 'increase' ? 'default' : 'destructive'}
                    className="text-xs"
                  >
                    {stat.change}
                  </Badge>
                  <span className="text-xs text-muted-foreground ml-2">{stat.description}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle>Performance Over Time</CardTitle>
              <CardDescription>Clicks, conversions, and revenue trends</CardDescription>
            </CardHeader>
            <CardContent>
              <AnalyticsChart />
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
              <CardDescription>Key performance indicators</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {performanceMetrics.map((metric) => {
                const Icon = metric.icon;
                return (
                  <div key={metric.title} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-muted/20 flex items-center justify-center">
                        <Icon className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{metric.title}</p>
                        <p className="text-lg font-bold">{metric.value}</p>
                      </div>
                    </div>
                    <Badge 
                      variant={metric.changeType === 'increase' ? 'default' : 'destructive'}
                      className="text-xs"
                    >
                      {metric.change}
                    </Badge>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Detailed Analytics */}
      <Tabs defaultValue="links" className="space-y-6">
        <TabsList>
          <TabsTrigger value="links">Top Links</TabsTrigger>
          <TabsTrigger value="traffic">Traffic Sources</TabsTrigger>
          <TabsTrigger value="funnel">Conversion Funnel</TabsTrigger>
          <TabsTrigger value="geography">Geography</TabsTrigger>
        </TabsList>

        <TabsContent value="links">
          <TopPerformingLinks />
        </TabsContent>

        <TabsContent value="traffic">
          <TrafficSources />
        </TabsContent>

        <TabsContent value="funnel">
          <ConversionFunnel />
        </TabsContent>

        <TabsContent value="geography">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle>Geographic Performance</CardTitle>
              <CardDescription>Performance breakdown by country and region</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                <Globe className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Geographic analytics visualization would go here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}