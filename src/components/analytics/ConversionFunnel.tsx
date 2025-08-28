import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { TrendingDown, TrendingUp } from 'lucide-react';

const funnelData = [
  {
    stage: 'Page Views',
    visitors: 125000,
    percentage: 100,
    dropOff: 0,
    description: 'Total visitors to your affiliate content'
  },
  {
    stage: 'Link Clicks',
    visitors: 87500,
    percentage: 70,
    dropOff: 30,
    description: 'Visitors who clicked on affiliate links'
  },
  {
    stage: 'Product Views',
    visitors: 52500,
    percentage: 60,
    dropOff: 40,
    description: 'Visitors who viewed the product page'
  },
  {
    stage: 'Add to Cart',
    visitors: 21000,
    percentage: 40,
    dropOff: 60,
    description: 'Visitors who added products to cart'
  },
  {
    stage: 'Checkout Started',
    visitors: 14700,
    percentage: 70,
    dropOff: 30,
    description: 'Visitors who started the checkout process'
  },
  {
    stage: 'Purchase Complete',
    visitors: 10290,
    percentage: 70,
    dropOff: 30,
    description: 'Completed purchases (conversions)'
  }
];

const optimizationTips = [
  {
    stage: 'Link Clicks',
    tip: 'Improve call-to-action buttons and link placement',
    impact: 'high',
    improvement: '+15-25%'
  },
  {
    stage: 'Product Views',
    tip: 'Optimize landing page loading speed',
    impact: 'medium',
    improvement: '+8-12%'
  },
  {
    stage: 'Add to Cart',
    tip: 'Include urgency elements and social proof',
    impact: 'high',
    improvement: '+20-30%'
  }
];

export default function ConversionFunnel() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Conversion Funnel */}
      <div className="lg:col-span-2">
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Conversion Funnel</CardTitle>
            <CardDescription>Track user journey from view to purchase</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {funnelData.map((stage, index) => {
              const isFirst = index === 0;
              const prevStage = index > 0 ? funnelData[index - 1] : null;
              const conversionRate = prevStage ? (stage.visitors / prevStage.visitors) * 100 : 100;
              
              return (
                <div key={stage.stage} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-1">
                        <h4 className="font-medium">{stage.stage}</h4>
                        {!isFirst && (
                          <Badge 
                            variant={conversionRate >= 70 ? 'default' : conversionRate >= 40 ? 'secondary' : 'destructive'}
                            className="text-xs"
                          >
                            {conversionRate.toFixed(1)}%
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{stage.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-lg">{stage.visitors.toLocaleString()}</div>
                      {!isFirst && stage.dropOff > 0 && (
                        <div className="flex items-center text-sm text-red-600">
                          <TrendingDown className="h-3 w-3 mr-1" />
                          -{stage.dropOff}% drop-off
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="relative">
                    <div 
                      className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-medium py-4 transition-all duration-500"
                      style={{ 
                        width: `${Math.max(stage.percentage * (index === 0 ? 1 : 0.8), 20)}%`,
                        marginLeft: index > 0 ? '10%' : '0'
                      }}
                    >
                      {stage.visitors.toLocaleString()}
                    </div>
                    {index < funnelData.length - 1 && (
                      <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2">
                        <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-muted-foreground/30" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Overall Conversion Rate */}
            <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-blue-900 dark:text-blue-100">Overall Conversion Rate</h4>
                  <p className="text-sm text-blue-700 dark:text-blue-300">From page view to purchase</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">8.23%</div>
                  <div className="flex items-center text-sm text-green-600">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +0.8% vs last month
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Optimization Tips */}
      <div>
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Optimization Tips</CardTitle>
            <CardDescription>Improve your conversion rates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {optimizationTips.map((tip) => (
              <div key={tip.stage} className="p-4 border rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-sm">{tip.stage}</h4>
                  <Badge 
                    variant={tip.impact === 'high' ? 'default' : 'secondary'}
                    className="text-xs"
                  >
                    {tip.impact} impact
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{tip.tip}</p>
                <div className="flex items-center text-sm text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Potential: {tip.improvement}
                </div>
              </div>
            ))}
            
            <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
              <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">
                💡 Pro Tip
              </h4>
              <p className="text-sm text-yellow-700 dark:text-yellow-300">
                Focus on the largest drop-off points first. Small improvements in high-traffic stages 
                can significantly impact overall conversions.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}