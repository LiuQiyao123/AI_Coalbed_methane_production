import { Card, Radio, Select } from 'antd';
import { useEffect, useState } from 'react';
import { api } from '@/api/mockClient';
import TimeSeriesChart from '@/components/charts/TimeSeriesChart';
import type { TimeSeriesPoint, Well } from '@/types/domain';

export default function Predictions() {
  const [wells, setWells] = useState<Well[]>([]);
  const [wellId, setWellId] = useState<string | undefined>();
  const [hist, setHist] = useState<TimeSeriesPoint[]>([]);
  const [pred, setPred] = useState<TimeSeriesPoint[]>([]);
  const [horizon, setHorizon] = useState(14);

  useEffect(() => {
    api.listWells().then((w) => {
      setWells(w);
      setWellId(w[0]?.id);
    });
  }, []);

  useEffect(() => {
    if (!wellId) return;
    api.getSeries(wellId, 7).then((res) => setHist(res.series));
    api.getPrediction(wellId, horizon).then((r) => setPred(r.series));
  }, [wellId, horizon]);

  return (
    <div className="page">
      <Card title="排采数据预测">
        <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
          <Select
            value={wellId}
            onChange={setWellId}
            options={wells.map((w) => ({ value: w.id, label: w.name }))}
            style={{ width: 200 }}
          />
          <Radio.Group value={horizon} onChange={(e) => setHorizon(e.target.value)}>
            <Radio.Button value={7}>7 天</Radio.Button>
            <Radio.Button value={14}>14 天</Radio.Button>
            <Radio.Button value={30}>30 天</Radio.Button>
          </Radio.Group>
        </div>
        <TimeSeriesChart data={[...hist, ...pred]} metric={'gasRate'} title={`预测 ${horizon} 天`} />
      </Card>
    </div>
  );
}


