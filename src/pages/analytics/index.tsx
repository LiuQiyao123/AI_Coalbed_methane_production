import { Menu } from 'antd';
import { Link, Outlet, useLocation } from 'react-router-dom';

export default function AnalyticsLayout() {
  const location = useLocation();
  const base = '/analytics';
  const items = [
    { key: base + '/health', label: <Link to={base + '/health'}>排采健康分析</Link> },
    { key: base + '/uplift', label: <Link to={base + '/uplift'}>单井提产统计</Link> },
  ];
  return (
    <div className="page">
      <Menu mode="horizontal" selectedKeys={[location.pathname]} items={items} style={{ marginBottom: 16 }} />
      <Outlet />
    </div>
  );
}


