import { Card, Table, Tag } from 'antd';
import { useEffect, useState } from 'react';
import { api } from '@/api/mockClient';
import type { Anomaly } from '@/types/domain';

export default function Anomalies() {
  const [data, setData] = useState<Anomaly[]>([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    api
      .listAnomalies()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <Card title="异常数据标记">
        <Table
          rowKey={(r) => r.wellId + r.ts + r.metric}
          loading={loading}
          dataSource={data}
          columns={[
            { title: '井号', dataIndex: 'wellId' },
            { title: '时间', dataIndex: 'ts' },
            { title: '指标', dataIndex: 'metric' },
            { title: '数值', dataIndex: 'value' },
            { title: '原因', dataIndex: 'reason' },
            {
              title: '严重度',
              dataIndex: 'severity',
              render: (v) => (
                <Tag color={v === 'high' ? 'red' : v === 'medium' ? 'orange' : 'green'}>{v}</Tag>
              ),
            },
            { title: '置信度', dataIndex: 'score' },
          ]}
        />
      </Card>
    </div>
  );
}


