import { Card, Progress } from 'antd';

export default function Health() {
  return (
    <Card title="排采健康分析">
      <p>演示版：以健康分替代复杂计算。可扩展为雷达/仪表图。</p>
      <div style={{ display: 'flex', gap: 24 }}>
        <Progress type="dashboard" percent={78} format={(p) => `综合 ${p}%`} />
        <Progress type="dashboard" percent={66} format={(p) => `设备 ${p}%`} />
        <Progress type="dashboard" percent={82} format={(p) => `作业 ${p}%`} />
      </div>
    </Card>
  );
}


