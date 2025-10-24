import { Card, Select } from 'antd';
import { useEffect, useState } from 'react';
import { api } from '@/api/mockClient';
import TimeSeriesChart from '@/components/charts/TimeSeriesChart';
import type { TimeSeriesPoint, Well } from '@/types/domain';

const METRICS = [
  { label: '瞬时产气量 gasRate', value: 'gasRate' },
  { label: '瞬时产水量 waterRate', value: 'waterRate' },
  { label: '套压 casingPressure', value: 'casingPressure' },
  { label: '电机电流 motorCurrent', value: 'motorCurrent' },
];

export default function Monitoring() {
  const [wells, setWells] = useState<Well[]>([]);
  const [wellId, setWellId] = useState<string | undefined>();
  const [series, setSeries] = useState<TimeSeriesPoint[]>([]);
  const [metric, setMetric] = useState<keyof TimeSeriesPoint>('gasRate');

  useEffect(() => {
    api.listWells().then((w) => {
      setWells(w);
      setWellId(w[0]?.id);
    });
  }, []);

  useEffect(() => {
    if (!wellId) return;
    api.getSeries(wellId, 7).then((res) => setSeries(res.series));
  }, [wellId]);

  return (
    <div className="page">
      <Card title="排采监控">
        <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
          <Select
            value={wellId}
            onChange={setWellId}
            options={wells.map((w) => ({ value: w.id, label: w.name }))}
            style={{ width: 200 }}
          />
          <Select value={metric as string} onChange={(v) => setMetric(v as any)} options={METRICS} style={{ width: 240 }} />
        </div>
        <TimeSeriesChart data={series} metric={metric} title="最近 7 天" />
      </Card>
    </div>
  );
}


