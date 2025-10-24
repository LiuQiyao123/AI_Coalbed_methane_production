import { Button, Card, Form, Input, Select, Space, Table, Tag, message } from 'antd';
import { useState } from 'react';

type When = { metric: string; op: string; value: number };
type Then = { action: string; payload?: string };
type Rule = { id: string; when: When[]; then: Then[] };

export default function Triggers() {
  const [data, setData] = useState<Rule[]>([]);
  const [when, setWhen] = useState<When>({ metric: 'gasRate', op: '<', value: 20 });
  const [thenAct, setThenAct] = useState<Then>({ action: 'notify' });

  const addRule = () => {
    setData((arr) => [...arr, { id: `r-${Date.now()}`, when: [when], then: [thenAct] }]);
    message.success('已新增触发规则（演示用）');
  };

  return (
    <Card title="状态触发逻辑配置">
      <Space direction="vertical" style={{ width: '100%' }}>
        <Space>
          <Select value={when.metric} onChange={(v) => setWhen({ ...when, metric: v })} options={[{ value: 'gasRate' }, { value: 'motorCurrent' }]} style={{ width: 160 }} />
          <Select value={when.op} onChange={(v) => setWhen({ ...when, op: v })} options={[{ value: '<' }, { value: '>' }, { value: '<=' }, { value: '>=' }]} style={{ width: 100 }} />
          <Input type="number" value={when.value} onChange={(e) => setWhen({ ...when, value: Number(e.target.value) })} style={{ width: 120 }} />
          <span>→</span>
          <Select value={thenAct.action} onChange={(v) => setThenAct({ ...thenAct, action: v })} options={[{ value: 'notify' }, { value: 'control' }, { value: 'label' }]} style={{ width: 140 }} />
          <Input placeholder="payload" value={thenAct.payload} onChange={(e) => setThenAct({ ...thenAct, payload: e.target.value })} style={{ width: 200 }} />
          <Button type="primary" onClick={addRule}>新增规则</Button>
        </Space>
        <Table
          rowKey={(r) => r.id}
          dataSource={data}
          columns={[
            { title: '条件', render: (r: Rule) => `${r.when[0].metric} ${r.when[0].op} ${r.when[0].value}` },
            { title: '动作', render: (r: Rule) => `${r.then[0].action}${r.then[0].payload ? ' (' + r.then[0].payload + ')' : ''}` },
            { title: '启用', render: () => <Tag color="green">是</Tag> },
          ]}
        />
      </Space>
    </Card>
  );
}


