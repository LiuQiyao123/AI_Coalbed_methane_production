import { Button, Card, Form, InputNumber, Select, Space, Table, Tag, message } from 'antd';
import { useEffect, useState } from 'react';
import { api } from '@/api/mockClient';
import type { ThresholdRule } from '@/types/domain';

export default function Thresholds() {
  const [data, setData] = useState<ThresholdRule[]>([]);
  const [form] = Form.useForm<ThresholdRule>();

  useEffect(() => { api.getThresholds().then(setData); }, []);

  const onAdd = async () => {
    const v = await form.validateFields();
    setData((arr) => [...arr, { ...v, id: `t-${Date.now()}` }]);
    form.resetFields();
    message.success('已新增阈值');
  };

  return (
    <Card title="阈值配置">
      <Space direction="vertical" style={{ width: '100%' }}>
        <Form form={form} layout="inline">
          <Form.Item name="statusKey" rules={[{ required: true }]}>
            <Select placeholder="状态 Key" options={[{ value: 'prod_abnormal' }, { value: 'equip_maint' }]} style={{ width: 160 }} />
          </Form.Item>
          <Form.Item name="metric" rules={[{ required: true }]}>
            <Select placeholder="指标" options={[{ value: 'gasRate' }, { value: 'motorCurrent' }, { value: 'casingPressure' }]} style={{ width: 160 }} />
          </Form.Item>
          <Form.Item name="op" rules={[{ required: true }]} initialValue={'>'}>
            <Select options={[{ value: '>' }, { value: '>=' }, { value: '<' }, { value: '<=' }]} style={{ width: 100 }} />
          </Form.Item>
          <Form.Item name="value" rules={[{ required: true }]}> 
            <InputNumber placeholder="阈值" style={{ width: 120 }} />
          </Form.Item>
          <Form.Item>
            <Button type="primary" onClick={onAdd}>新增</Button>
          </Form.Item>
        </Form>
        <Table
          rowKey={(r) => r.id}
          dataSource={data}
          columns={[
            { title: '状态', dataIndex: 'statusKey' },
            { title: '指标', dataIndex: 'metric' },
            { title: '操作符', dataIndex: 'op' },
            { title: '阈值', dataIndex: 'value', render: (v) => (Array.isArray(v) ? v.join('~') : v) },
            { title: '生效', render: () => <Tag color="green">是</Tag> },
          ]}
        />
      </Space>
    </Card>
  );
}


