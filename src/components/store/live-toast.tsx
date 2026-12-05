import { Link } from '@tanstack/react-router';
import { ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { products, type Product } from '@/lib/products';
const names = ['Ali','Ayesha','Hamza','Fatima','Usman','Zainab','Bilal','Hira','Saad','Mahnoor','Ahmed','Sana'];
const cities = ['Karachi','Lahore','Islamabad','Rawalpindi','Faisalabad','Multan','Peshawar','Hyderabad','Quetta','Sialkot'];
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]!;
interface Sale { name: string; city: string; product: Product; mins: number }
/** "Someone just bought…" social-proof popup that slides in every few seconds. */
export function LiveToast() {
  const [sale, setSale] = useState<Sale | null>(null);
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    if (closed) return;
    let hide = 0;
    const next = () => { setSale({ name: pick(names), city: pick(cities), product: pick(products), mins: 1 + Math.floor(Math.random() * 9) }); setShow(true); hide = window.setTimeout(() => setShow(false), 5000); };
    const first = window.setTimeout(next, 6000);
    const loop = window.setInterval(next, 16000);
    return () => { clearTimeout(first); clearInterval(loop); clearTimeout(hide); };
  }, [closed]);
  if (!sale || closed) return null;
  return <div className={show ? 'live-toast show' : 'live-toast'} role="status">
    <Link to="/product/$id" params={{ id: String(sale.product.id) }}><img src={sale.product.image} alt="" className={sale.product.fit==='cover'?'cover':undefined} /></Link>
    <div><span><ShoppingBag size={11} /> {sale.name} from {sale.city}</span><b>just bought {sale.product.name}</b><small>{sale.mins} min ago · verified purchase</small></div>
    <button aria-label="Close" onClick={() => setClosed(true)}><X size={13} /></button>
  </div>;
}
