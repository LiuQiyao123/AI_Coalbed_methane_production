import { Button, Card, Form, InputNumber, Radio, Steps, message } from 'antd';
import { useState } from 'react';

export default function PolicyDesigner() {
  const [step, setStep] = useState(0);
  const [form] = Form.useForm();
  const next = async () => {
    if (step === 3) {
      message.success('已生成制度方案（演示）');
      return;
    }
    setStep((s) => s + 1);
  };
  return (
    <div className="page">
      <Card title="智能排采制度设计">
        <Steps current={step} items={[{ title: '目标' }, { title: '约束' }, { title: '方案' }, { title: '收益' }]} style={{ marginBottom: 16 }} />
        {step === 0 && (
          <Form form={form} layout="inline">
            <Form.Item label="目标日产提升" name="uplift" initialValue={8}><InputNumber suffix="%" /></Form.Item>
            <Form.Item label="风险偏好" name="risk" initialValue={'medium'}>
              <Radio.Group>
                <Radio.Button value="low">低</Radio.Button>
                <Radio.Button value="medium">中</Radio.Button>
                <Radio.Button value="high">高</Radio.Button>
              </Radio.Group>
            </Form.Item>
          </Form>
        )}
        {step === 1 && (
          <Form layout="inline">
            <Form.Item label="电流上限" name="currentMax" initialValue={80}><InputNumber /></Form.Item>
            <Form.Item label="阀门下限" name="valveMin" initialValue={35}><InputNumber /></Form.Item>
          </Form>
        )}
        {step === 2 && (
          <div>建议方案：泵速 -8% 持续 24h；阀门 45%→40%；分步回测。</div>
        )}
        {step === 3 && (
          <div>预计 7 天累计提升 5–8%，风险中等；可在 24h 后复评。</div>
        )}
        <div style={{ marginTop: 16 }}>
          <Button type="primary" onClick={next}>{step < 3 ? '下一步' : '完成'}</Button>
        </div>
      </Card>
    </div>
  );
}


