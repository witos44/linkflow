import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const trafficData = [
  { name: 'Direct', value: 35, clicks: 43750, color: 'hsl(var(--primary))' },
  { name: 'Social Media', value: 28, clicks: 35000, color: 'hsl(142 76% 36%)' },
  { name: 'Search Engines', value: 22, clicks: 27500, color: 'hsl(25 95% 53%)' },
  { name: 'Email', value: 10, clicks: 12500, color: 'hsl(271 81% 56%)' },
  { name: 'Referrals', value: 5, clicks: 6250, color: 'hsl(346 77% 50%)' }
];

const socialBreakdown = [
  { platform: 'Instagram', percentage: 45, clicks: 15750 },
  { platform: 'Facebook', percentage: 25, clicks: 8750 },
  { platform: 'Twitter', percentage: 15, clicks: 5250 },
  { platform: 'LinkedIn', percentage: 10, clicks: 3500 },
  { platform: 'TikTok', percentage: 5, clicks: 1750 }
];

export default function TrafficSources() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Traffic Sources Overview */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Traffic Sources</CardTitle>
          <CardDescription>Where your clicks are coming from</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Pie Chart */}
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={trafficData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    dataKey="value"
                  >
                    {trafficData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number, name: string) => [
                      `${value}%`,
                      name
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="space-y-3">
              {trafficData.map((source) => (
                <div key={source.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: source.color }}
                    />
                    <span className="font-medium">{source.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">{source.value}%</div>
                    <div className="text-sm text-muted-foreground">
                      {source.clicks.toLocaleString()} clicks
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Social Media Breakdown */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Social Media Breakdown</CardTitle>
          <CardDescription>Performance across social platforms</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {socialBreakdown.map((platform) => (
            <div key={platform.platform} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="font-medium">{platform.platform}</span>
                </div>
                <div className="text-right">
                  <span className="font-semibold">{platform.percentage}%</span>
                  <div className="text-sm text-muted-foreground">
                    {platform.clicks.toLocaleString()} clicks
                  </div>
                </div>
              </div>
              <Progress value={platform.percentage} className="h-2" />
            </div>
          ))}
          
          <div className="mt-6 p-4 bg-muted/30 rounded-lg">
            <h4 className="font-medium mb-2">Top Performing Post</h4>
            <p className="text-sm text-muted-foreground mb-2">
              "Best Gaming Laptops 2025" on Instagram
            </p>
            <div className="flex items-center space-x-4 text-sm">
              <Badge variant="secondary">4.2k likes</Badge>
              <Badge variant="secondary">890 clicks</Badge>
              <Badge variant="secondary">12.5% CTR</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}