import { Button, Card, Form, Input, Radio, Space, Table, Tag, message } from 'antd';
import { useState } from 'react';
import type { Status } from '@/types/domain';

export default function StatusCrud() {
  const [data, setData] = useState<Status[]>([]);
  const [form] = Form.useForm<Status>();

  const onAdd = async () => {
    const v = await form.validateFields();
    setData((arr) => [...arr, { ...v, editable: true }]);
    form.resetFields();
    message.success('已新增');
  };

  return (
    <Card title="人工设置状态化">
      <Space direction="vertical" style={{ width: '100%' }}>
        <Form form={form} layout="inline">
          <Form.Item name="key" rules={[{ required: true, message: '请输入 key' }]}>
            <Input placeholder="状态 key" />
          </Form.Item>
          <Form.Item name="name" rules={[{ required: true, message: '请输入名称' }]}>
            <Input placeholder="状态名称" />
          </Form.Item>
          <Form.Item name="class" initialValue={'异常'}>
            <Radio.Group>
              <Radio.Button value="正常">正常</Radio.Button>
              <Radio.Button value="异常">异常</Radio.Button>
            </Radio.Group>
          </Form.Item>
          <Form.Item name="severity" initialValue={'medium'}>
            <Radio.Group>
              <Radio.Button value="low">low</Radio.Button>
              <Radio.Button value="medium">medium</Radio.Button>
              <Radio.Button value="high">high</Radio.Button>
            </Radio.Group>
          </Form.Item>
          <Form.Item>
            <Button type="primary" onClick={onAdd}>新增</Button>
          </Form.Item>
        </Form>

        <Table
          rowKey={(r) => r.key}
          dataSource={data}
          columns={[
            { title: 'Key', dataIndex: 'key' },
            { title: '名称', dataIndex: 'name' },
            { title: '分类', dataIndex: 'class' },
            { title: '严重度', dataIndex: 'severity', render: (v) => <Tag color={v === 'high' ? 'red' : v === 'medium' ? 'orange' : 'green'}>{v}</Tag> },
          ]}
        />
      </Space>
    </Card>
  );
}


