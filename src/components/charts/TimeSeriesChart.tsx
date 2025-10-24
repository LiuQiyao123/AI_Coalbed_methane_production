import React from 'react';
import ReactECharts from 'echarts-for-react';
import type { TimeSeriesPoint } from '@/types/domain';

type Props = {
  data: TimeSeriesPoint[];
  metric: keyof TimeSeriesPoint;
  title?: string;
  threshold?: number | [number, number];
  height?: number;
};

export default function TimeSeriesChart({ data, metric, title, threshold, height = 360 }: Props) {
  const option = React.useMemo(() => {
    const seriesData = data.map((d) => [d.ts, d[metric] as number]);
    const markLine = (() => {
      if (!threshold) return undefined;
      if (Array.isArray(threshold)) {
        return {
          data: threshold.map((v) => ({ yAxis: v })),
        };
      }
      return { data: [{ yAxis: threshold }] };
    })();

    return {
      title: { text: title },
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'time' },
      yAxis: { type: 'value', scale: true },
      grid: { left: 40, right: 16, top: 40, bottom: 40 },
      series: [
        {
          type: 'line',
          showSymbol: false,
          data: seriesData,
          markLine,
          lineStyle: { width: 2 },
        },
      ],
    } as echarts.EChartsOption;
  }, [data, metric, threshold, title]);

  return <ReactECharts option={option} style={{ height }} />;
}


