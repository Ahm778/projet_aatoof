import { LineChart, Line, ResponsiveContainer, YAxis, XAxis } from "recharts";

interface ECGChartProps {
  data: number[];
  heartRate: number;
}

const ECGChart = ({ data, heartRate }: ECGChartProps) => {
  const chartData = data.map((value, index) => ({
    index,
    value,
  }));

  return (
    <div className="space-y-4">
      <div className="h-[250px] w-full bg-card rounded-lg border-2 border-primary/20 relative">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis dataKey="index" hide />
            <YAxis domain={[-1, 2.5]} hide />
            <Line
              type="monotone"
              dataKey="value"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <div className="grid grid-cols-3 gap-4 text-sm">
        <div>
          <p className="text-muted-foreground">Fréquence</p>
          <p className="font-semibold text-foreground">{heartRate} BPM</p>
        </div>
        <div>
          <p className="text-muted-foreground">Rythme</p>
          <p className="font-semibold text-foreground">Sinusal</p>
        </div>
        <div>
          <p className="text-muted-foreground">État</p>
          <p className="font-semibold text-success">Normal</p>
        </div>
      </div>
    </div>
  );
};

export default ECGChart;
