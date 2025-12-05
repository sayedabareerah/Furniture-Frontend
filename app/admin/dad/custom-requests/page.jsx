// app/admin/dad/custom-requests/page.jsx
"use client";
import { useEffect, useState } from "react";
import { fetchCustomRequests, updateCustomRequest } from "../../lib/customRequestApi";
import { useRouter } from "next/navigation";

export default function AdminCustomRequests(){
  const [list,setList]=useState([]);
  const [loading,setLoading]=useState(true);
  const [editing,setEditing]=useState(null);
  const [quote,setQuote]=useState({price:"",etaDays:"",notes:""});
  const router = useRouter();

  useEffect(()=>{
    (async()=>{
      try{ const l = await fetchCustomRequests(); setList(l) }
      catch(e){ console.error(e) }
      finally{ setLoading(false) }
    })();
  },[]);

  const startEdit = (req) => { setEditing(req); setQuote({price:req.quotation?.price||"",etaDays:req.quotation?.etaDays||"",notes:req.quotation?.notes||""}) }
  const submitQuote = async () => {
    try{
      const updated = await updateCustomRequest(editing._id, { quotation: { price: Number(quote.price), etaDays: Number(quote.etaDays), notes: quote.notes }, status: "QUOTED" });
      setList(l=>l.map(it=>it._id===updated._id?updated:it));
      setEditing(null);
    }catch(e){console.error(e)}
  }

  return (
    <div style={{padding:20}}>
      <h2>Custom Requests (Dad)</h2>
      {loading ? <p>Loading...</p> : list.length===0 ? <p>No requests</p> : (
        <div>
          {list.map(r=>(
            <div key={r._id} style={{border:"1px solid rgba(0,0,0,0.06)",padding:12,marginBottom:10,borderRadius:8,background:"#fff"}}>
              <div style={{display:"flex",justifyContent:"space-between"}}>
                <div><strong>{r.typeOfFurniture}</strong> — {r.customerName} ({r.customerPhone})</div>
                <div>{new Date(r.createdAt).toLocaleString()}</div>
              </div>
              <div style={{marginTop:8,color:"var(--muted)"}}>{r.description}</div>
              <div style={{marginTop:8}}>Status: <strong>{r.status}</strong></div>
              <div style={{marginTop:8}}>
                <button className="btn btn-outline" onClick={()=>startEdit(r)}>Quote / Reply</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="admin-card" style={{marginTop:12}}>
          <h3>Quote for {editing.customerName}</h3>
          <input placeholder="Price (₹)" value={quote.price} onChange={e=>setQuote(q=>({...q,price:e.target.value}))} className="form-field"/>
          <input placeholder="ETA (days)" value={quote.etaDays} onChange={e=>setQuote(q=>({...q,etaDays:e.target.value}))} className="form-field"/>
          <textarea placeholder="Notes" value={quote.notes} onChange={e=>setQuote(q=>({...q,notes:e.target.value}))} className="form-field"/>
          <div style={{display:"flex",gap:8,marginTop:8}}>
            <button className="btn btn-primary" onClick={submitQuote}>Send Quote</button>
            <button className="btn btn-outline" onClick={()=>setEditing(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  )
}
