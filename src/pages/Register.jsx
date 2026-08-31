import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import './Auth.css';

export default function Register(){
  const [form,setForm]=useState({name:'',email:'',phone:'',password:'',confirm:''});
  const [err,setErr]=useState('');
  const { register } = useAuth();
  const navigate=useNavigate();

  const submit=async(e)=>{
    e.preventDefault();
    if(form.password!==form.confirm) return setErr('Parollar mos emas');
    try{ await register({name:form.name,email:form.email,phone:form.phone,password:form.password}); navigate('/'); } catch{ setErr('Xatolik'); }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <h2>Ro‘yxatdan o‘tish ✨</h2>
        <div className="hint">1 daqiqada ro‘yxatdan o‘ting — hamma funksiya ochiladi</div>
        {err && <div className="auth-err">{err}</div>}
        <input placeholder="Ism" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
        <input placeholder="Telefon" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
        <input type="password" placeholder="Parol" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
        <input type="password" placeholder="Parolni tasdiqlang" value={form.confirm} onChange={e=>setForm({...form,confirm:e.target.value})} required />
        <button className="btn-primary" type="submit">Yaratish</button>
        <p>Akkauntingiz bormi? <Link to="/login" style={{color:'#7000ff',fontWeight:800}}>Kirish</Link></p>
      </form>
    </div>
  );
}
