import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar } from 'recharts';

const data = [
  { date: 'Jan 1', clicks: 2400, conversions: 142, revenue: 890 },
  { date: 'Jan 8', clicks: 3200, conversions: 189, revenue: 1240 },
  { date: 'Jan 15', clicks: 2800, conversions: 165, revenue: 1080 },
  { date: 'Jan 22', clicks: 3800, conversions: 224, revenue: 1450 },
  { date: 'Jan 29', clicks: 4200, conversions: 248, revenue: 1620 },
  { date: 'Feb 5', clicks: 3900, conversions: 230, revenue: 1500 },
  { date: 'Feb 12', clicks: 4500, conversions: 265, revenue: 1750 },
];

export default function AnalyticsChart() {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis 
            dataKey="date" 
            className="text-xs text-muted-foreground"
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            className="text-xs text-muted-foreground"
            axisLine={false}
            tickLine={false}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'hsl(var(--background))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgb(0 0 0 / 0.15)'
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="clicks" 
            stroke="hsl(var(--primary))" 
            strokeWidth={3}
            dot={{ fill: 'hsl(var(--primary))', r: 4 }}
            name="Clicks"
          />
          <Line 
            type="monotone" 
            dataKey="conversions" 
            stroke="hsl(142 76% 36%)" 
            strokeWidth={3}
            dot={{ fill: 'hsl(142 76% 36%)', r: 4 }}
            name="Conversions"
          />
          <Line 
            type="monotone" 
            dataKey="revenue" 
            stroke="hsl(25 95% 53%)" 
            strokeWidth={3}
            dot={{ fill: 'hsl(25 95% 53%)', r: 4 }}
            name="Revenue ($)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}