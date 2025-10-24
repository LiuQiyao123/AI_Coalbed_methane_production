import { Card, Table, Tag, Button, Space, message } from 'antd';
import { useEffect, useState } from 'react';
import { api } from '@/api/mockClient';
import type { Alert } from '@/types/domain';

export default function Alerts() {
  const [data, setData] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = () => {
    setLoading(true);
    api
      .listAlerts()
      .then(setData)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    refresh();
  }, []);

  return (
    <div className="page">
      <Card title="异常预警" extra={<Button onClick={refresh}>刷新</Button>}>
        <Table
          rowKey={(r) => r.id}
          loading={loading}
          dataSource={data}
          columns={[
            { title: '井号', dataIndex: 'wellId' },
            { title: '预测时间', dataIndex: 'predictedAt' },
            { title: '发生时间', dataIndex: 'willHappenAt' },
            { title: '类别', dataIndex: 'category' },
            { title: '原因', dataIndex: 'reason' },
            {
              title: '严重度',
              dataIndex: 'severity',
              render: (v) => (
                <Tag color={v === 'high' ? 'red' : v === 'medium' ? 'orange' : 'green'}>{v}</Tag>
              ),
            },
            {
              title: '操作',
              render: (_, r) => (
                <Space>
                  <Button size="small" type="primary" onClick={() => message.success('已确认')}>确认</Button>
                  <Button size="small" danger onClick={() => message.success('已忽略')}>忽略</Button>
                </Space>
              ),
            },
          ]}
        />
      </Card>
    </div>
  );
}


