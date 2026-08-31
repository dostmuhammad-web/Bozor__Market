import { useMemo, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { categories, products as allProducts } from '../data/mockData.js';
import ProductCard from '../components/ProductCard.jsx';
import './Products.css';

export default function Products(){
  const [params,setParams]=useSearchParams();
  const [localBrand,setLocalBrand]=useState(params.get('brand')||'');

  const q = useMemo(()=>({
    category: params.get('category')||'',
    search: params.get('search')||'',
    brand: params.get('brand')||'',
    minPrice: params.get('minPrice')||'',
    maxPrice: params.get('maxPrice')||'',
    sort: params.get('sort')||'newest',
    discount: params.get('discount')||'',
    inStock: params.get('inStock')||'',
    page: parseInt(params.get('page')||'1'),
  }),[params]);

  const filtered = useMemo(()=>{
    let list=[...allProducts];
    if(q.search){
      const s=q.search.toLowerCase();
      list=list.filter(p=> p.name.toLowerCase().includes(s) || p.brand.toLowerCase().includes(s) || p.category.includes(s));
    }
    if(q.category) list=list.filter(p=>p.category===q.category);
    if(q.brand) list=list.filter(p=>p.brand.toLowerCase().includes(q.brand.toLowerCase()));
    if(q.minPrice) list=list.filter(p=>p.price>=Number(q.minPrice));
    if(q.maxPrice) list=list.filter(p=>p.price<=Number(q.maxPrice));
    if(q.discount==='true') list=list.filter(p=>p.discount>0);
    if(q.inStock==='true') list=list.filter(p=>p.stock>0);
    if(q.sort==='price_asc') list.sort((a,b)=>a.price-b.price);
    else if(q.sort==='price_desc') list.sort((a,b)=>b.price-a.price);
    else if(q.sort==='rating') list.sort((a,b)=>b.rating-a.rating);
    else if(q.sort==='popular') list.sort((a,b)=>b.reviewsCount-a.reviewsCount);
    return list;
  },[q.category,q.search,q.brand,q.minPrice,q.maxPrice,q.sort,q.discount,q.inStock]);

  const perPage=24;
  const totalPages=Math.max(1,Math.ceil(filtered.length/perPage));
  const page=Math.min(q.page, totalPages);
  const paged=useMemo(()=> filtered.slice((page-1)*perPage, page*perPage),[filtered,page]);

  const update=useCallback((key,val)=>{
    const n=new URLSearchParams(params);
    if(!val) n.delete(key); else n.set(key,val);
    if(key!=='page') n.set('page','1');
    setParams(n);
  },[params,setParams]);

  const clearAll=useCallback(()=>{ setLocalBrand(''); setParams({}); },[setParams]);

  const pageNumbers = useMemo(()=>{
    const out=[];
    const maxShow=7;
    let start=Math.max(1, page-3);
    let end=Math.min(totalPages, start+maxShow-1);
    if(end-start < maxShow-1) start=Math.max(1, end-maxShow+1);
    for(let i=start;i<=end;i++) out.push(i);
    return out;
  },[page,totalPages]);

  return (
    <div className="container products-page">
      <aside className="filters glass">
        <h3>Filter</h3>
        <label>Kategoriya
          <select value={q.category} onChange={e=>update('category',e.target.value)}>
            <option value="">Barchasi</option>
            {categories.map(c=> <option key={c._id} value={c.slug}>{c.name}</option>)}
          </select>
        </label>
        <label>Brand
          <input placeholder="Apple, Samsung..." value={localBrand} onChange={e=>{ setLocalBrand(e.target.value); update('brand',e.target.value); }} />
        </label>
        <div className="price-row">
          <label>Min <input type="number" placeholder="0" value={q.minPrice} onChange={e=>update('minPrice',e.target.value)} /></label>
          <label>Max <input type="number" placeholder="20000000" value={q.maxPrice} onChange={e=>update('maxPrice',e.target.value)} /></label>
        </div>
        <label className="check"><input type="checkbox" checked={q.discount==='true'} onChange={e=>update('discount', e.target.checked?'true':'')} /> Chegirma bor</label>
        <label className="check"><input type="checkbox" checked={q.inStock==='true'} onChange={e=>update('inStock', e.target.checked?'true':'')} /> Omborda bor</label>
        <button className="btn-outline" onClick={clearAll}>Tozalash</button>
        <div className="filter-count">{filtered.length.toLocaleString('uz-UZ')} mahsulot topildi</div>
      </aside>

      <div className="products-main">
        <div className="products-top">
          <h2>{q.search ? `Qidiruv: "${q.search}"` : q.category ? categories.find(c=>c.slug===q.category)?.name : 'Barcha mahsulotlar'} <small>· {filtered.length}</small></h2>
          <select value={q.sort} onChange={e=>update('sort',e.target.value)}>
            <option value="newest">Yangi</option>
            <option value="price_asc">Arzon → Qimmat</option>
            <option value="price_desc">Qimmat → Arzon</option>
            <option value="rating">Reyting</option>
            <option value="popular">Mashhur</option>
          </select>
        </div>

        {paged.length===0 ? <div className="empty">Mahsulot topilmadi. Filtrlarni tozalab ko‘ring.</div> : (
          <div className="product-grid">{paged.map(p=> <ProductCard key={p._id} product={p} />)}</div>
        )}

        {totalPages>1 && (
          <div className="pagination">
            <button disabled={page===1} onClick={()=>update('page',String(page-1))}>‹</button>
            {pageNumbers[0]>1 && <><button onClick={()=>update('page','1')}>1</button><span>…</span></>}
            {pageNumbers.map(p=> (
              <button key={p} className={p===page?'active':''} onClick={()=>update('page',String(p))}>{p}</button>
            ))}
            {pageNumbers[pageNumbers.length-1]<totalPages && <><span>…</span><button onClick={()=>update('page',String(totalPages))}>{totalPages}</button></>}
            <button disabled={page===totalPages} onClick={()=>update('page',String(page+1))}>›</button>
          </div>
        )}
        <div style={{textAlign:'center',marginTop:10,color:'#9a95ad',fontSize:12}}>{filtered.length} dan {(page-1)*perPage+1}–{Math.min(page*perPage,filtered.length)} ko‘rsatilmoqda • 1250 ta mahsulot bazasi</div>
      </div>
    </div>
  );
}
