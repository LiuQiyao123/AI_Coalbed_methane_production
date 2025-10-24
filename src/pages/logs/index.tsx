import { Card, Table } from 'antd';
import { useEffect, useState } from 'react';
import { api } from '@/api/mockClient';
import type { LogItem } from '@/types/domain';

export default function Logs() {
  const [data, setData] = useState<LogItem[]>([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    api
      .listLogs()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);
  return (
    <div className="page">
      <Card title="行为日志">
        <Table
          rowKey={(r) => r.id}
          loading={loading}
          dataSource={data}
          columns={[
            { title: '时间', dataIndex: 'ts' },
            { title: '操作者', dataIndex: 'actor' },
            { title: '动作', dataIndex: 'action' },
            { title: '备注', dataIndex: ['payload', 'note'] },
          ]}
        />
      </Card>
    </div>
  );
}


