import type { RouteObject } from 'react-router-dom';
import Dashboard from '@/pages/dashboard';
import Monitoring from '@/pages/monitoring';
import Predictions from '@/pages/predictions';
import Anomalies from '@/pages/anomalies';
import Alerts from '@/pages/alerts';
import ControlApproval from '@/pages/control-approval';
import Logs from '@/pages/logs';
import ConfigLayout from '@/pages/config';
import StatusCatalog from '@/pages/config/status-catalog';
import StatusCrud from '@/pages/config/status-crud';
import Thresholds from '@/pages/config/thresholds';
import Triggers from '@/pages/config/triggers';
import Knowledge from '@/pages/knowledge';
import AnalyticsLayout from '@/pages/analytics';
import Health from '@/pages/analytics/health';
import Uplift from '@/pages/analytics/uplift';
import Mobile from '@/pages/mobile';
import AIAssistant from '@/pages/ai-assistant';
import PolicyDesigner from '@/pages/policy-designer';

const routes: RouteObject[] = [
  { path: '/dashboard', element: <Dashboard /> },
  { path: '/monitoring', element: <Monitoring /> },
  { path: '/predictions', element: <Predictions /> },
  { path: '/anomalies', element: <Anomalies /> },
  { path: '/alerts', element: <Alerts /> },
  { path: '/control-approval', element: <ControlApproval /> },
  { path: '/ai-assistant', element: <AIAssistant /> },
  { path: '/policy-designer', element: <PolicyDesigner /> },
  {
    path: '/config',
    element: <ConfigLayout />,
    children: [
      { index: true, element: <StatusCatalog /> },
      { path: 'status-catalog', element: <StatusCatalog /> },
      { path: 'status-crud', element: <StatusCrud /> },
      { path: 'thresholds', element: <Thresholds /> },
      { path: 'triggers', element: <Triggers /> },
    ],
  },
  { path: '/knowledge', element: <Knowledge /> },
  {
    path: '/analytics',
    element: <AnalyticsLayout />,
    children: [
      { index: true, element: <Health /> },
      { path: 'health', element: <Health /> },
      { path: 'uplift', element: <Uplift /> },
    ],
  },
  { path: '/logs', element: <Logs /> },
  { path: '/mobile', element: <Mobile /> },
];

export default routes;


