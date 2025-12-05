// app/products/page.jsx
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchProducts } from "../../lib/productApi";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading,setLoading]=useState(true);

  useEffect(()=>{
    (async()=>{
      try{
        const list = await fetchProducts("DAD");
        setProducts(list || []);
      }catch(e){console.error(e)}
      finally{setLoading(false)}
    })();
  },[]);

  return (
    <div className="page">
      <header className="page-header">
        <h2 className="page-title">Furniture Collection</h2>
        <div className="page-sub">Sofas, Beds, Tables and bespoke creations</div>
      </header>

      {loading ? <p>Loading...</p> : products.length===0 ? <p>No items yet</p> : (
        <div className="products-grid">
          {products.map(p=>(
            <article key={p._id} className="product-card">
              <div className="product-image">
                {p.images?.[0] && <img src={p.images[0]} alt={p.name}/>}
              </div>
              <div className="product-name">{p.name}</div>
              <div className="product-price">₹{p.price}</div>
              <div style={{marginTop:8}}>
                <Link href={`/products/${p._id}`} className="btn btn-outline">View</Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
