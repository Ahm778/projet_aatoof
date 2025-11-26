import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, ReferenceLine } from "recharts";

interface TemperatureChartProps {
  data: { time: string; temp: number }[];
}

const TemperatureChart = ({ data }: TemperatureChartProps) => {
  return (
    <div className="space-y-4">
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="time" 
            tick={{ fontSize: 12 }}
            stroke="hsl(var(--muted-foreground))"
          />
          <YAxis 
            domain={[35, 40]} 
            tick={{ fontSize: 12 }}
            stroke="hsl(var(--muted-foreground))"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
            }}
            labelStyle={{ color: "hsl(var(--foreground))" }}
          />
          <ReferenceLine 
            y={37.5} 
            stroke="hsl(var(--success))" 
            strokeDasharray="3 3" 
            label={{ value: "Normal", position: "right", fill: "hsl(var(--success))" }}
          />
          <ReferenceLine 
            y={38.5} 
            stroke="hsl(var(--warning))" 
            strokeDasharray="3 3"
            label={{ value: "Fièvre", position: "right", fill: "hsl(var(--warning))" }}
          />
          <Area
            type="monotone"
            dataKey="temp"
            stroke="hsl(var(--secondary))"
            strokeWidth={2}
            fill="url(#tempGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-3 gap-4 text-sm">
        <div>
          <p className="text-muted-foreground">Actuelle</p>
          <p className="font-semibold text-foreground">{data[data.length - 1]?.temp.toFixed(1) || "36.8"}°C</p>
        </div>
        <div>
          <p className="text-muted-foreground">Min</p>
          <p className="font-semibold text-foreground">
            {data.length > 0 ? Math.min(...data.map(d => d.temp)).toFixed(1) : "36.5"}°C
          </p>
        </div>
        <div>
          <p className="text-muted-foreground">Max</p>
          <p className="font-semibold text-foreground">
            {data.length > 0 ? Math.max(...data.map(d => d.temp)).toFixed(1) : "37.2"}°C
          </p>
        </div>
      </div>
    </div>
  );
};

export default TemperatureChart;
