import { describe, expect, it, vi } from 'vitest';
import { categories, products } from '@/lib/products';
import { cartTotals, updateCart } from '@/lib/cart';
import { appendSample, fetchServer, INFO_INTERVAL, isInfo, mockServer, MONITOR_INTERVAL } from '@/lib/server-monitor';
describe('ShopScale requirements',()=>{
 it('has 30+ products across the six requested categories',()=>{expect(products.length).toBeGreaterThanOrEqual(30);expect(categories).toEqual(['Electronics','Fashion','Home','Beauty','Sports','Groceries']);for(const c of categories)expect(products.filter(p=>p.category===c).length).toBeGreaterThan(0);});
 it('cart quantity updates use product stock and remove zero quantities',()=>{expect(updateCart([],16,99)).toEqual([{id:16,quantity:8}]);expect(updateCart([{id:16,quantity:2}],16,0)).toEqual([]);});
 it('totals include subtotal and delivery only for nonempty carts',()=>{expect(cartTotals([{id:16,quantity:2}])).toEqual({subtotal:480,delivery:199,total:679});expect(cartTotals([]).total).toBe(0);});
 it('retains only the last 30 monitor requests',()=>{let samples:Parameters<typeof appendSample>[0]=[];for(let n=0;n<35;n++)samples=appendSample(samples,{instanceId:`i-${n}`,az:'a',time:String(n),mock:false});expect(samples.length).toBe(30);expect(samples[0]?.instanceId).toBe('i-5');});
 it('rotates between exactly three mock instances',()=>{expect(new Set([0,1,2,3,4,5].map(n=>mockServer(n).instanceId)).size).toBe(3);expect(mockServer(3).instanceId).toBe(mockServer(0).instanceId);});
 it('uses requested polling intervals',()=>{expect(INFO_INTERVAL).toBe(5000);expect(MONITOR_INTERVAL).toBe(3000);});
 it('uses relative cache-busted no-store server requests',async()=>{const stub=vi.fn().mockResolvedValue({ok:true,json:async()=>mockServer(0)});vi.stubGlobal('fetch',stub);await fetchServer('/server-info.json',isInfo,new AbortController().signal);expect(stub.mock.calls[0]?.[0]).toMatch(/^\/server-info\.json\?t=\d+$/);expect(stub.mock.calls[0]?.[1]).toMatchObject({cache:'no-store'});vi.unstubAllGlobals();});
 it('failed server fetches report waiting instead of invalid JSON',async()=>{vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:false}));await expect(fetchServer('/api',isInfo,new AbortController().signal)).rejects.toThrow('Waiting for server...');vi.unstubAllGlobals();});
});
