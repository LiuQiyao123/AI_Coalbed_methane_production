import { Menu } from 'antd';
import { Link, Outlet, useLocation } from 'react-router-dom';

export default function ConfigLayout() {
  const location = useLocation();
  const base = '/config';
  const items = [
    { key: base + '/status-catalog', label: <Link to={base + '/status-catalog'}>状态化配置</Link> },
    { key: base + '/status-crud', label: <Link to={base + '/status-crud'}>人工设置状态化</Link> },
    { key: base + '/thresholds', label: <Link to={base + '/thresholds'}>阈值配置</Link> },
    { key: base + '/triggers', label: <Link to={base + '/triggers'}>状态触发逻辑</Link> },
  ];
  return (
    <div className="page">
      <Menu mode="horizontal" selectedKeys={[location.pathname]} items={items} style={{ marginBottom: 16 }} />
      <Outlet />
    </div>
  );
}


