export type Well = {
  id: string;
  name: string;
  location?: string;
  status?: string;
};

export type TimeSeriesPoint = {
  ts: string; // ISO time
  casingPressure: number;
  gasRate: number;
  waterRate: number;
  valvePct: number;
  rpm: number;
  bottomPressure: number;
  cumGas: number;
  cumWater: number;
  motorCurrent: number;
  motorTorque: number;
  liquidLevel: number;
  pumpRate: number;
  pumpRpm: number;
};

export type Prediction = {
  wellId: string;
  horizonDays: number;
  series: TimeSeriesPoint[];
};

export type Anomaly = {
  wellId: string;
  ts: string;
  metric: keyof TimeSeriesPoint;
  value: number;
  reason: string;
  severity: 'low' | 'medium' | 'high';
  score?: number;
};

export type Alert = {
  id: string;
  wellId: string;
  predictedAt: string;
  willHappenAt: string;
  reason: string;
  severity: 'low' | 'medium' | 'high';
  category: 'production' | 'equipment' | 'geology';
  status?: 'new' | 'ack' | 'ignored';
};

export type Status = {
  key: string;
  name: string;
  class: '正常' | '异常';
  severity: 'low' | 'medium' | 'high';
  editable: boolean;
  description?: string;
};

export type ThresholdRule = {
  id: string;
  statusKey: string;
  metric: keyof TimeSeriesPoint;
  op: '>' | '>=' | '<' | '<=' | 'between';
  value: number | [number, number];
};

export type TriggerRule = {
  id: string;
  when: Array<{ metric: keyof TimeSeriesPoint; op: ThresholdRule['op']; value: ThresholdRule['value'] }>;
  then: Array<{ action: 'notify' | 'control' | 'label'; payload?: unknown }>;
};

export type Knowledge = {
  id: string;
  title: string;
  tags: string[];
  content: string;
};

export type ControlAction = {
  id: string;
  wellId: string;
  window: { start: string; end: string };
  actions: Array<{ name: string; params?: Record<string, unknown> }>;
  approvedBy?: string;
  status: 'draft' | 'approved' | 'executed' | 'cancelled';
};

export type LogItem = {
  id: string;
  ts: string;
  actor: string;
  action: string;
  payload?: unknown;
};


