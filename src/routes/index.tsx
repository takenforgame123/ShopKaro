import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, BadgeCheck, ChevronLeft, ChevronRight, RotateCcw, Truck, Wallet, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/store/product-card';
import { categories, categoryImage, featuredProducts, money, products, type Category, type Product } from '@/lib/products';

export const Route = createFileRoute('/')({ head:()=>({meta:[{title:'ShopKaro — Online Shopping in Pakistan'},{name:'description',content:'Shop mobiles, laptops, fashion, beauty, home, sports and groceries with daily deals and Cash on Delivery.'},{property:'og:title',content:'ShopKaro — Online Shopping in Pakistan'},{property:'og:description',content:'Genuine products, daily deals and nationwide delivery.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}), component:Home });

const pick = (cats: Category[], n: number): Product[] => cats.flatMap(c => products.filter(p => p.category === c).slice(0, 2)).slice(0, n);
const slides = [
  { badge:'12.12 MEGA SALE', title:'Next-gen tech at unbeatable prices', text:'Up to 30% off on smartphones, laptops and smart gadgets. Genuine products with brand warranty.', items: pick(['Mobiles & Tablets','Laptops & Gadgets'], 3), category:'Mobiles & Tablets' },
  { badge:'NEW ARRIVALS', title:'Fresh styles for the new season', text:'Curated fashion, watches and accessories for him and her, delivered nationwide.', items: pick(["Men's Fashion","Women's Fashion",'Watches & Eyewear'], 3), category:"Women's Fashion" },
  { badge:'FREE DELIVERY', title:'Home essentials, sorted', text:'Furniture, décor and daily groceries with fast delivery and Cash on Delivery.', items: pick(['Home & Living','Groceries'], 3), category:'Home & Living' },
];
const trust = [
  { icon: Wallet, title:'Cash on Delivery', text:'Pay when your order arrives' },
  { icon: RotateCcw, title:'7-day Easy Returns', text:'Hassle-free return policy' },
  { icon: BadgeCheck, title:'100% Genuine Products', text:'Sourced from trusted brands' },
  { icon: Truck, title:'Nationwide Delivery', text:'Delivered in 2–4 working days' },
];

function Home(){
 const [slide,setSlide]=useState(0); const [left,setLeft]=useState(0);
 const current=slides[slide]??slides[0]!;
 useEffect(()=>{const s=window.setInterval(()=>setSlide(v=>(v+1)%slides.length),5000);const end=new Date();end.setHours(23,59,59,999);const t=()=>setLeft(Math.max(0,end.getTime()-Date.now()));t();const c=window.setInterval(t,1000);return()=>{clearInterval(s);clearInterval(c);}},[]);
 const h=String(Math.floor(left/3600000)).padStart(2,'0'),m=String(Math.floor(left/60000)%60).padStart(2,'0'),sec=String(Math.floor(left/1000)%60).padStart(2,'0');
 return <>
  <section className="container pt-6">
   <div className="hero2">
    <div className="hero2-copy" key={`c${slide}`}>
     <span className="hero2-badge"><i className="live-dot"/>{current.badge}</span>
     <h1>{current.title}</h1>
     <p>{current.text}</p>
     <div className="hero2-actions">
      <Button asChild size="lg"><Link to="/shop" search={{q:undefined,category:current.category}}>Shop now <ArrowRight/></Link></Button>
      <Button asChild size="lg" variant="outline" className="hero2-outline"><Link to="/shop" search={{q:undefined,category:undefined}}>View all deals</Link></Button>
     </div>
    </div>
    <div className="hero2-collage" key={`i${slide}`}>
     {current.items.map((p,i)=><Link key={p.id} to="/product/$id" params={{id:String(p.id)}} className={`hero2-item i${i}`}><img src={p.image} alt={p.name} className={p.fit==='cover'?'cover':undefined}/><span>{money(p.price)}</span></Link>)}
    </div>
    <div className="hero2-controls">
     <button aria-label="Previous slide" onClick={()=>setSlide((slide+slides.length-1)%slides.length)}><ChevronLeft/></button>
     {slides.map((_,i)=><i key={i} className={i===slide?'active':''} onClick={()=>setSlide(i)}/>)}
     <button aria-label="Next slide" onClick={()=>setSlide((slide+1)%slides.length)}><ChevronRight/></button>
    </div>
   </div>
  </section>

  <section className="container section">
   <div className="trust-row">{trust.map(t=><div key={t.title}><t.icon/><div><b>{t.title}</b><span>{t.text}</span></div></div>)}</div>
  </section>

  <section className="container section">
   <div className="flash2">
    <div className="flash2-head">
     <div><Zap fill="currentColor"/><h2>Flash Sale</h2><span>Ends in</span><div className="countdown2"><b key={`h${h}`}>{h}</b>:<b key={`m${m}`}>{m}</b>:<b key={`s${sec}`}>{sec}</b></div></div>
     <Link to="/shop" search={{q:undefined,category:undefined}}>Shop all <ArrowRight size={14}/></Link>
    </div>
    <div className="flash2-row">{featuredProducts.map(p=><ProductCard key={p.id} product={p}/>)}</div>
   </div>
  </section>

  <section className="container section">
   <div className="section-head plain"><h2>Shop by Category</h2></div>
   <div className="category-grid2">{categories.map(c=><Link className="category-card" key={c} to="/shop" search={{category:c,q:undefined}}><div>{(()=>{const cp=products.find(p=>p.category===c);return <img src={categoryImage(c)} alt="" className={cp?.fit==='cover'?'cover':undefined}/>;})()}</div><span>{c}</span><small className="count-pill">{products.filter(p=>p.category===c).length} products</small></Link>)}</div>
  </section>

  <section className="container section">
   <div className="section-head plain"><h2>Just For You</h2><Link to="/shop" search={{q:undefined,category:undefined}} className="see-all">See all products <ArrowRight size={14}/></Link></div>
   <div className="product-grid">{products.filter((_,i)=>i%3===0).slice(0,18).map(p=><ProductCard key={p.id} product={p}/>)}</div>
  </section>
 </>;
}
