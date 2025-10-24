import { faker } from '@faker-js/faker';
import dayjs from 'dayjs';
import type { Well, TimeSeriesPoint, Prediction, Anomaly, Alert, Status, ThresholdRule, Knowledge, LogItem } from '@/types/domain';

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

const maybeFail = () => {
  if (Math.random() < 0.05) {
    throw new Error('Mock network error');
  }
};

export async function mockCall<T>(factory: () => T, ms = 300): Promise<T> {
  await delay(ms + Math.random() * 300);
  maybeFail();
  return factory();
}

export const seed = {
  wells(): Well[] {
    return Array.from({ length: 12 }).map((_, i) => ({
      id: `W${100 + i}`,
      name: `井-${100 + i}`,
      location: faker.location.city(),
      status: faker.helpers.arrayElement(['正常', '异常']),
    }));
  },
  statuses(): Status[] {
    return [
      { key: 'normal', name: '正常运行', class: '正常', severity: 'low', editable: false },
      { key: 'prod_abnormal', name: '生产作业异常', class: '异常', severity: 'medium', editable: true },
      { key: 'equip_maint', name: '设备维护异常', class: '异常', severity: 'medium', editable: true },
      { key: 'geology', name: '地质异常', class: '异常', severity: 'high', editable: false },
    ];
  },
  thresholds(): ThresholdRule[] {
    return [
      { id: 't1', statusKey: 'prod_abnormal', metric: 'gasRate', op: '<', value: 20 },
      { id: 't2', statusKey: 'equip_maint', metric: 'motorCurrent', op: '>', value: 80 },
    ];
  },
  knowledge(): Knowledge[] {
    return [
      { id: 'k1', title: '液面过高处理', tags: ['操作规范'], content: '分步降低泵速、调整阀门开度...' },
      { id: 'k2', title: '煤粉堵塞排查', tags: ['维护建议'], content: '检查压降漏斗与砂浆指标...' },
    ];
  },
};

export function genSeries(days: number, base = 50): TimeSeriesPoint[] {
  const start = dayjs().subtract(days, 'day').startOf('day');
  let cumGas = 0;
  let cumWater = 0;
  return Array.from({ length: days * 24 }).map((_, i) => {
    const ts = start.add(i, 'hour');
    const gasRate = Math.max(0, faker.number.float({ min: base - 10, max: base + 10 }));
    const waterRate = Math.max(0, faker.number.float({ min: 10, max: 20 }));
    cumGas += gasRate;
    cumWater += waterRate;
    return {
      ts: ts.toISOString(),
      casingPressure: faker.number.float({ min: 30, max: 90 }),
      gasRate,
      waterRate,
      valvePct: faker.number.float({ min: 10, max: 90 }),
      rpm: faker.number.float({ min: 500, max: 1200 }),
      bottomPressure: faker.number.float({ min: 20, max: 60 }),
      cumGas,
      cumWater,
      motorCurrent: faker.number.float({ min: 10, max: 100 }),
      motorTorque: faker.number.float({ min: 10, max: 100 }),
      liquidLevel: faker.number.float({ min: 1, max: 10 }),
      pumpRate: faker.number.float({ min: 10, max: 60 }),
      pumpRpm: faker.number.float({ min: 100, max: 600 }),
    } satisfies TimeSeriesPoint;
  });
}

export const api = {
  async listWells() {
    return mockCall(() => seed.wells());
  },

  async getSeries(wellId: string, days: number) {
    return mockCall(() => ({ wellId, series: genSeries(days) }));
  },

  async getPrediction(wellId: string, horizonDays: number): Promise<Prediction> {
    const hist = genSeries(7);
    const last = hist[hist.length - 1];
    const future = genSeries(horizonDays, last.gasRate);
    return mockCall(() => ({ wellId, horizonDays, series: future }));
  },

  async listAnomalies(wellId?: string): Promise<Anomaly[]> {
    const wells = seed.wells();
    const ws = wellId ? wells.filter((w) => w.id === wellId) : wells;
    const pick = faker.helpers.arrayElement(['gasRate', 'motorCurrent', 'casingPressure']) as keyof TimeSeriesPoint;
    return mockCall(() =>
      ws.flatMap((w) =>
        Array.from({ length: faker.number.int({ min: 3, max: 10 }) }).map(() => ({
          wellId: w.id,
          ts: dayjs().subtract(faker.number.int({ min: 0, max: 7 }), 'day').toISOString(),
          metric: pick,
          value: faker.number.float({ min: 5, max: 95 }),
          reason: faker.helpers.arrayElement(['阈值越界', '趋势突变', '噪声异常']),
          severity: faker.helpers.arrayElement(['low', 'medium', 'high']),
          score: faker.number.float({ min: 0.5, max: 0.99 }),
        }))
      )
    );
  },

  async listAlerts(): Promise<Alert[]> {
    const wells = seed.wells();
    return mockCall(() =>
      wells.slice(0, 6).map((w) => ({
        id: faker.string.uuid(),
        wellId: w.id,
        predictedAt: dayjs().toISOString(),
        willHappenAt: dayjs().add(faker.number.int({ min: 2, max: 72 }), 'hour').toISOString(),
        reason: faker.helpers.arrayElement(['生产作业异常', '设备维护异常', '地质异常']),
        severity: faker.helpers.arrayElement(['low', 'medium', 'high']),
        category: faker.helpers.arrayElement(['production', 'equipment', 'geology']),
        status: 'new',
      }))
    );
  },

  async getStatuses() {
    return mockCall(() => seed.statuses());
  },

  async getThresholds() {
    return mockCall(() => seed.thresholds());
  },

  async getKnowledge() {
    return mockCall(() => seed.knowledge());
  },

  async listLogs(): Promise<LogItem[]> {
    return mockCall(() =>
      Array.from({ length: 40 }).map(() => ({
        id: faker.string.uuid(),
        ts: dayjs().subtract(faker.number.int({ min: 0, max: 7 }), 'day').toISOString(),
        actor: faker.helpers.arrayElement(['系统', 'AI排采工程师', '维护工程师', '平台管理员']),
        action: faker.helpers.arrayElement(['创建预警', '更新阈值', '审批通过', '执行控制']),
        payload: { note: faker.lorem.sentence() },
      }))
    );
  },
};


