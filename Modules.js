
import React, {useState, useEffect} from 'react';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';

const MODULES = [ /* copy modules array (social, design, excel) */ ];

export default function Modules({ user }){
  const [badges, setBadges] = useState([]);

  useEffect(()=> {
    
    const local = JSON.parse(localStorage.getItem('l2e_badges')||'[]');
    setBadges(local);

    
    async function loadCloud(){
      if(!user) return;
      const d = await getDoc(doc(db,'users',user.uid));
      if(d.exists()){
        const data = d.data();
        setBadges(data.badges||[]);
        localStorage.setItem('l2e_badges', JSON.stringify(data.badges||[]));
      } else {
        await setDoc(doc(db,'users',user.uid), { badges: [] });
      }
    }
    loadCloud();
  },[user]);

  function awardBadge(mid){
    if(badges.includes(mid)) return;
    const newB = [...badges, mid];
    setBadges(newB);
    localStorage.setItem('l2e_badges', JSON.stringify(newB));
    if(user){
      updateDoc(doc(db,'users',user.uid), { badges: newB }).catch(e=>console.error(e));
    }
  }

  
  return (
    <div style={{marginBottom:12}}>
      <h2>Modules</h2>
      {MODULES.map(m=>(
        <div key={m.id} style={{padding:8, background:'#fff', marginBottom:8, borderRadius:8}}>
          <div style={{display:'flex', justifyContent:'space-between'}}>
            <div>
              <div style={{fontWeight:700}}>{m.title}</div>
              <div style={{color:'#666'}}>{m.description}</div>
            </div>
            <div>
              {badges.includes(m.id) ? <span style={{color:'#0b875b'}}>Badge</span> : <button onClick={() => awardBadge(m.id)}>Simulate pass</button>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
