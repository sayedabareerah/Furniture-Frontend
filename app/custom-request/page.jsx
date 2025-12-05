// app/custom-request/page.jsx
"use client";
import { useState } from "react";
import { createCustomRequest } from "../../lib/customRequestApi";

export default function CustomRequest(){
  const [form,setForm]=useState({
    customerName:"", customerPhone:"", customerEmail:"", typeOfFurniture:"Sofa", length:"", width:"", height:"", materialPreference:"", budgetMin:"", budgetMax:"", description:"", images:""
  });
  const [message,setMessage]=useState("");

  const handle = (e) => { const {name,value}=e.target; setForm(p=>({...p,[name]:value})); }
  const submit = async(e)=> {
    e.preventDefault();
    // basic validation
    if(!form.customerName || !/^\d{10}$/.test(form.customerPhone) || !form.typeOfFurniture){ setMessage("Please fill required fields"); return; }
    const images = form.images ? form.images.split(",").map(s=>s.trim()).filter(Boolean) : [];
    const dims = { lengthCm: form.length?Number(form.length):undefined, widthCm:form.width?Number(form.width):undefined, heightCm:form.height?Number(form.height):undefined };
    try{
      const imagesArray = form.images ? form.images.split(",").map(s=>s.trim()).filter(Boolean) : [];
const payload = {
  customerName: form.customerName,
  customerPhone: form.customerPhone,
  customerEmail: form.customerEmail,
  furnitureType: form.typeOfFurniture || form.furnitureType,
  dimensions: `${form.length || ""}x${form.width || ""}x${form.height || ""}`.replace(/(^x|x$)/g,''),
  materialPreference: form.materialPreference,
  budgetRange: form.budgetMin && form.budgetMax ? `${form.budgetMin}-${form.budgetMax}` : form.budgetRange,
  description: form.description,
  referenceImages: imagesArray,
};
await createCustomRequest(payload);

      setMessage("Request submitted. We will contact you soon.");
      setForm({customerName:"",customerPhone:"",customerEmail:"",typeOfFurniture:"Sofa",length:"",width:"",height:"",materialPreference:"",budgetMin:"",budgetMax:"",description:"",images:""});
    }catch(e){ console.error(e); setMessage("Submission failed") }
  }

  return (
    <div className="page">
      <h2 className="page-title">Custom Furniture Request</h2>
      <p className="page-sub">Tell us what you want — dimensions, material, and a sketch if you have one.</p>
      <form onSubmit={submit} style={{display:"grid",gridTemplateColumns:"1fr 360px",gap:16}}>
        <div>
          <input name="customerName" className="form-field" placeholder="Your name" value={form.customerName} onChange={handle} required/>
          <input name="customerPhone" className="form-field" placeholder="WhatsApp number" value={form.customerPhone} onChange={handle} required/>
          <input name="customerEmail" className="form-field" placeholder="Email" value={form.customerEmail} onChange={handle}/>
          <select name="typeOfFurniture" value={form.typeOfFurniture} onChange={handle} className="form-field">
            <option value="Sofa">Sofa</option>
            <option value="Bed">Bed</option>
            <option value="Dining Table">Dining Table</option>
            <option value="Cabinet">Cabinet</option>
            <option value="Other">Other</option>
          </select>
          <div style={{display:"flex",gap:8}}>
            <input name="length" className="form-field" placeholder="Length (cm)" value={form.length} onChange={handle}/>
            <input name="width" className="form-field" placeholder="Width (cm)" value={form.width} onChange={handle}/>
            <input name="height" className="form-field" placeholder="Height (cm)" value={form.height} onChange={handle}/>
          </div>
          <input name="materialPreference" className="form-field" placeholder="Material preference" value={form.materialPreference} onChange={handle}/>
          <div style={{display:"flex",gap:8}}>
            <input name="budgetMin" className="form-field" placeholder="Budget min" value={form.budgetMin} onChange={handle}/>
            <input name="budgetMax" className="form-field" placeholder="Budget max" value={form.budgetMax} onChange={handle}/>
          </div>
          <textarea name="description" className="form-field" placeholder="Describe your idea" value={form.description} onChange={handle}/>
          <input name="images" className="form-field" placeholder="Image URLs (comma separated)" value={form.images} onChange={handle}/>
          <button className="btn btn-primary" type="submit">Submit request</button>
          <div style={{marginTop:8,color:"var(--muted)"}}>{message}</div>
        </div>

        <aside className="cart-card">
          <h4>Tips</h4>
          <ul style={{color:"var(--muted)"}}>
            <li>Attach sketches or photos to clarify design.</li>
            <li>Provide preferred materials (sheesham, mango wood, plywood + veneer).</li>
            <li>We will quote price and estimated delivery time.</li>
          </ul>
        </aside>
      </form>
    </div>
  )
}
