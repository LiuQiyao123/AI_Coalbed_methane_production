import { Card, Col, Row, Statistic, Upload, message } from 'antd';
import { InboxOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import { api } from '@/api/mockClient';
import WellTable from '@/components/tables/WellTable';

export default function Dashboard() {
  const [wells, setWells] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    api
      .listWells()
      .then(setWells)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <Row gutter={16}>
        <Col span={6}>
          <Card><Statistic title="数据接入状态" value="运行中" /></Card>
        </Col>
        <Col span={6}>
          <Card><Statistic title="井数量" value={wells.length} /></Card>
        </Col>
        <Col span={12}>
          <Card title="上传数据替换（JSON）" extra="纯前端模拟">
            <Upload.Dragger
              name="file"
              accept=".json"
              beforeUpload={async () => {
                message.success('已接收文件，演示用不上传');
                return false;
              }}
              multiple={false}
              showUploadList={false}
            >
              <p className="ant-upload-drag-icon"><InboxOutlined /></p>
              <p className="ant-upload-text">拖拽或点击上传 JSON</p>
            </Upload.Dragger>
          </Card>
        </Col>
      </Row>
      <Card style={{ marginTop: 16 }} title="井列表">
        <WellTable data={wells} loading={loading} />
      </Card>
    </div>
  );
}


