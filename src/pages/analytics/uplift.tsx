import { Card, Statistic } from 'antd';
import TimeSeriesChart from '@/components/charts/TimeSeriesChart';
import { useEffect, useState } from 'react';
import { genSeries } from '@/api/mockClient';
import type { TimeSeriesPoint } from '@/types/domain';

export default function Uplift() {
  const [base, setBase] = useState<TimeSeriesPoint[]>([]);
  const [actual, setActual] = useState<TimeSeriesPoint[]>([]);
  useEffect(() => {
    const b = genSeries(14, 50);
    const a = genSeries(14, 55);
    setBase(b);
    setActual(a);
  }, []);
  const uplift = Math.round((actual.reduce((s, p) => s + p.gasRate, 0) - base.reduce((s, p) => s + p.gasRate, 0)));
  return (
    <div>
      <Card title="单井提产统计" extra={<Statistic title="累计提升" value={uplift} suffix="m³" />}>
        <TimeSeriesChart data={base} metric={'gasRate'} title="基线" height={280} />
        <div style={{ height: 16 }} />
        <TimeSeriesChart data={actual} metric={'gasRate'} title="实际（AI 干预后）" height={280} />
      </Card>
    </div>
  );
}


