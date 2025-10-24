import { Button, Card, DatePicker, Form, Input, List, Modal, Space, message } from 'antd';
import dayjs from 'dayjs';
import { useState } from 'react';

type Action = { name: string; params?: string };

export default function ControlApproval() {
  const [open, setOpen] = useState(false);
  const [actions, setActions] = useState<Action[]>([]);
  const [form] = Form.useForm();

  const onAdd = async () => {
    const values = await form.validateFields();
    setActions((a) => [...a, { name: values.name, params: values.params }]);
    form.resetFields();
  };

  return (
    <div className="page">
      <Card title="自动控制审批流" extra={<Button onClick={() => setOpen(true)}>发起授权</Button>}>
        <p>当出现异常预警时，通过人工授权解锁对设备的自动控制权限。纯前端演示不触达真实设备。</p>
        <List
          header="控制动作计划"
          bordered
          dataSource={actions}
          renderItem={(a) => <List.Item>{a.name} {a.params ? `(${a.params})` : ''}</List.Item>}
        />
      </Card>
      <Modal title="发起授权" open={open} onCancel={() => setOpen(false)} onOk={() => { setOpen(false); message.success('已提交审批'); }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <DatePicker.RangePicker defaultValue={[dayjs(), dayjs().add(2, 'hour')]} showTime style={{ width: '100%' }} />
          <Form form={form} layout="inline" onFinish={onAdd}>
            <Form.Item name="name" rules={[{ required: true, message: '请输入动作名称' }]}>
              <Input placeholder="动作名称，如：降低泵速" />
            </Form.Item>
            <Form.Item name="params">
              <Input placeholder="参数，如：-10%" />
            </Form.Item>
            <Form.Item>
              <Button htmlType="submit">添加</Button>
            </Form.Item>
          </Form>
        </Space>
      </Modal>
    </div>
  );
}


