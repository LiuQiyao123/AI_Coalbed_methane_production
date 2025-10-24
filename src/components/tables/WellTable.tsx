import { Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { Well } from '@/types/domain';

type Props = { data: Well[]; loading?: boolean };

export default function WellTable({ data, loading }: Props) {
  const columns: ColumnsType<Well> = [
    { title: '井号', dataIndex: 'name', key: 'name' },
    { title: '位置', dataIndex: 'location', key: 'location' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (v?: string) => <Tag color={v === '正常' ? 'green' : 'red'}>{v}</Tag>,
    },
  ];
  return <Table rowKey="id" dataSource={data} columns={columns} loading={loading} pagination={{ pageSize: 8 }} />;
}


