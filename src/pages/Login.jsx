import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import './Auth.css';

export default function Login(){
  const [email,setEmail]=useState('user@bozor.uz');
  const [password,setPassword]=useState('123456');
  const { login } = useAuth();
  const navigate=useNavigate();
  const [err,setErr]=useState('');

  const submit=async(e)=>{
    e.preventDefault();
    try{ await login(email,password); navigate('/'); } catch{ setErr('Xatolik'); }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <h2>Xush kelibsiz 👋</h2>
        <div className="hint">Demo: istalgan email va parol bilan kiring</div>
        {err && <div className="auth-err">{err}</div>}
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input type="password" placeholder="Parol" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button className="btn-primary" type="submit">Kirish</button>
        <p>Akkaunt yo‘qmi? <Link to="/register" style={{color:'#7000ff',fontWeight:800}}>Ro‘yxatdan o‘tish</Link></p>
      </form>
    </div>
  );
}
