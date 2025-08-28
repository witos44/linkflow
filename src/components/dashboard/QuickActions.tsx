import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Plus, BarChart3, Store, Zap, FileText, Link as LinkIcon } from 'lucide-react';

const quickActions = [
  {
    title: 'Create New Link',
    description: 'Generate a new affiliate link with rich preview',
    icon: Plus,
    href: '/editor',
    color: 'from-blue-600 to-blue-700'
  },
  {
    title: 'View Analytics',
    description: 'Deep dive into your performance metrics',
    icon: BarChart3,
    href: '/analytics',
    color: 'from-green-600 to-green-700'
  },
  {
    title: 'Browse Marketplace',
    description: 'Discover high-converting content',
    icon: Store,
    href: '/marketplace',
    color: 'from-purple-600 to-purple-700'
  },
  {
    title: 'AI Content Generator',
    description: 'Create compelling copy with AI',
    icon: Zap,
    href: '/editor?ai=true',
    color: 'from-orange-600 to-orange-700'
  }
];

export default function QuickActions() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Zap className="h-5 w-5 mr-2" />
          Quick Actions
        </CardTitle>
        <CardDescription>
          Common tasks and shortcuts
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link key={action.title} to={action.href}>
              <Button variant="ghost" className="w-full h-auto p-4 justify-start hover:bg-accent/50">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center mr-4`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <div className="font-medium">{action.title}</div>
                  <div className="text-sm text-muted-foreground">{action.description}</div>
                </div>
              </Button>
            </Link>
          );
        })}
      </CardContent>
    </Card>
  );
}