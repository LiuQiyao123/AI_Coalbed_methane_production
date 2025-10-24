import { Card, Descriptions } from 'antd';
import { useEffect, useState } from 'react';
import { api } from '@/api/mockClient';
import type { Status } from '@/types/domain';

export default function StatusCatalog() {
  const [data, setData] = useState<Status[]>([]);
  useEffect(() => { api.getStatuses().then(setData); }, []);
  return (
    <Card title="预设状态">
      {data.map((s) => (
        <Descriptions key={s.key} title={s.name} bordered size="small" column={3} style={{ marginBottom: 12 }}>
          <Descriptions.Item label="分类">{s.class}</Descriptions.Item>
          <Descriptions.Item label="严重程度">{s.severity}</Descriptions.Item>
          <Descriptions.Item label="是否可编辑">{s.editable ? '是' : '否'}</Descriptions.Item>
          <Descriptions.Item label="描述" span={3}>{s.description || '-'}</Descriptions.Item>
        </Descriptions>
      ))}
    </Card>
  );
}


