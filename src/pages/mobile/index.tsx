import { Card, Col, Row, Statistic } from 'antd';

export default function Mobile() {
  return (
    <div className="page">
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={8}>
          <Card><Statistic title="预警数量" value={6} /></Card>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Card><Statistic title="异常井" value={3} /></Card>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Card><Statistic title="平均健康分" value={78} suffix="%" /></Card>
        </Col>
      </Row>
    </div>
  );
}


