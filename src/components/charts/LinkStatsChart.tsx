import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { date: 'Jan 1', clicks: 1200, conversions: 98 },
  { date: 'Jan 8', clicks: 1890, conversions: 155 },
  { date: 'Jan 15', clicks: 2340, conversions: 192 },
  { date: 'Jan 22', clicks: 1980, conversions: 162 },
  { date: 'Jan 29', clicks: 2890, conversions: 237 },
  { date: 'Feb 5', clicks: 3200, conversions: 262 },
  { date: 'Feb 12', clicks: 2780, conversions: 228 },
];

export default function LinkStatsChart() {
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
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}