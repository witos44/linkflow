import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Link as LinkIcon,
  Eye,
  MousePointer,
  DollarSign,
  Plus,
  BarChart3,
  Calendar,
  Filter
} from 'lucide-react';
import LinkStatsChart from '@/components/charts/LinkStatsChart';
import RecentLinks from '@/components/dashboard/RecentLinks';
import QuickActions from '@/components/dashboard/QuickActions';

const stats = [
  {
    title: 'Total Links',
    value: '2,847',
    change: '+12%',
    changeType: 'increase' as const,
    icon: LinkIcon,
    color: 'text-blue-600'
  },
  {
    title: 'Total Clicks',
    value: '45,231',
    change: '+18%',
    changeType: 'increase' as const,
    icon: MousePointer,
    color: 'text-green-600'
  },
  {
    title: 'Revenue',
    value: '$12,486',
    change: '+24%',
    changeType: 'increase' as const,
    icon: DollarSign,
    color: 'text-emerald-600'
  },
  {
    title: 'Conversion Rate',
    value: '8.2%',
    change: '+0.8%',
    changeType: 'increase' as const,
    icon: TrendingUp,
    color: 'text-purple-600'
  }
];

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Manage your affiliate marketing campaigns</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Last 30 days
          </Button>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Link to="/editor">
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Link
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-full bg-muted/20 flex items-center justify-center ${stat.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
                <div className="flex items-center mt-4">
                  <Badge 
                    variant={stat.changeType === 'increase' ? 'default' : 'destructive'}
                    className="text-xs"
                  >
                    {stat.change}
                  </Badge>
                  <span className="text-xs text-muted-foreground ml-2">from last period</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Charts */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2" />
                Performance Overview
              </CardTitle>
              <CardDescription>
                Link clicks and conversions over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <LinkStatsChart />
            </CardContent>
          </Card>

          {/* Recent Links */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <LinkIcon className="h-5 w-5 mr-2" />
                  Recent Links
                </div>
                <Link to="/analytics">
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RecentLinks />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Quick Actions */}
          <QuickActions />

          {/* Performance Tips */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Performance Tips
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
                  Optimize Your Headlines
                </h4>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  A/B test different headlines to improve click-through rates by up to 40%.
                </p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">
                  Use Rich Previews
                </h4>
                <p className="text-sm text-green-700 dark:text-green-300">
                  Links with rich previews get 2.5x more engagement than plain text links.
                </p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
                <h4 className="font-medium text-purple-900 dark:text-purple-100 mb-2">
                  Time Your Posts
                </h4>
                <p className="text-sm text-purple-700 dark:text-purple-300">
                  Publishing during peak hours can increase conversions by 25%.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}