export interface ServerInfo { instanceId: string; az: string; privateIp: string; launchedAt: string }
export interface ApiInfo { instanceId: string; az: string; service: string; serverTime: string; uptimeSec: number; load1: number }
export interface Sample { instanceId: string; az: string; time: string; mock: boolean }
export const INFO_INTERVAL = 5000;
export const MONITOR_INTERVAL = 3000;
export function appendSample(samples: Sample[], next: Sample) { return [...samples, next].slice(-30); }
export function mockServer(tick: number): ServerInfo {
 const n = tick % 3;
 return { instanceId: ['i-0a7f3e92b1c84d650', 'i-0b8d4f63a2e95c710', 'i-0c9e5a74b3f06d820'][n] ?? 'i-demo', az: ['ap-south-1a','ap-south-1b','ap-south-1c'][n] ?? 'ap-south-1a', privateIp: `10.0.1.${21+n}`, launchedAt: '2026-12-04T08:00:00Z' };
}
export async function fetchServer<T>(path: string, validate: (data: unknown) => data is T, signal: AbortSignal): Promise<T> {
 const response = await fetch(`${path}?t=${Date.now()}`, { cache: 'no-store', signal });
 if (!response.ok) throw new Error('Waiting for server...');
 const data: unknown = await response.json();
 if (!validate(data)) throw new Error('Waiting for server...');
 return data;
}
export const isInfo = (data: unknown): data is ServerInfo => typeof data === 'object' && data !== null && 'instanceId' in data && typeof data.instanceId === 'string' && 'az' in data && typeof data.az === 'string' && 'privateIp' in data && typeof data.privateIp === 'string' && 'launchedAt' in data && typeof data.launchedAt === 'string';
export const isApi = (data: unknown): data is ApiInfo => typeof data === 'object' && data !== null && 'instanceId' in data && typeof data.instanceId === 'string' && 'az' in data && typeof data.az === 'string' && 'load1' in data && typeof data.load1 === 'number' && 'service' in data && typeof data.service === 'string' && 'serverTime' in data && typeof data.serverTime === 'string' && 'uptimeSec' in data && typeof data.uptimeSec === 'number';
