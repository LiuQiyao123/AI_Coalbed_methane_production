import { Layout, Menu, theme } from 'antd';
import { Outlet, useLocation, Link, Navigate, useRoutes } from 'react-router-dom';
import routes from './router';

const { Header, Sider, Content } = Layout;

function AppShell() {
  const location = useLocation();
  const items = [
    { key: '/dashboard', label: <Link to="/dashboard">数据接入</Link> },
    { key: '/monitoring', label: <Link to="/monitoring">排采监控</Link> },
    { key: '/predictions', label: <Link to="/predictions">预测</Link> },
    { key: '/anomalies', label: <Link to="/anomalies">异常标记</Link> },
    { key: '/alerts', label: <Link to="/alerts">预警</Link> },
    { key: '/control-approval', label: <Link to="/control-approval">审批流</Link> },
    { key: '/config', label: <Link to="/config">配置</Link> },
    { key: '/analytics', label: <Link to="/analytics">分析</Link> },
    { key: '/logs', label: <Link to="/logs">行为日志</Link> },
    { key: '/mobile', label: <Link to="/mobile">移动端</Link> },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider breakpoint="lg" collapsedWidth="0">
        <div style={{ height: 48, margin: 16, color: '#fff', fontWeight: 600 }}>AI 排采工程师</div>
        <Menu theme="dark" mode="inline" selectedKeys={[location.pathname]} items={items} />
      </Sider>
      <Layout>
        <Header style={{ background: 'transparent' }} />
        <Content style={{ margin: '16px' }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}

export default function App() {
  const element = useRoutes([
    {
      path: '/',
      element: <AppShell />,
      children: [
        { index: true, element: <Navigate to="/dashboard" replace /> },
        ...routes
      ]
    }
  ]);
  return element;
}


