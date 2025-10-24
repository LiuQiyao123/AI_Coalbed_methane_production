import { Card, Input, List } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { api } from '@/api/mockClient';
import type { Knowledge } from '@/types/domain';

export default function KnowledgePage() {
  const [data, setData] = useState<Knowledge[]>([]);
  const [q, setQ] = useState('');
  useEffect(() => { api.getKnowledge().then(setData); }, []);
  const list = useMemo(() => data.filter((k) => k.title.includes(q) || k.tags.some((t) => t.includes(q))), [data, q]);
  return (
    <div className="page">
      <Card title="知识库">
        <Input.Search placeholder="搜索标题或标签" onChange={(e) => setQ(e.target.value)} style={{ marginBottom: 12 }} />
        <List
          bordered
          dataSource={list}
          renderItem={(k) => (
            <List.Item>
              <List.Item.Meta title={k.title} description={k.tags.join(' / ')} />
              <div>{k.content}</div>
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
}


