
   import React, { useEffect, useState } from 'react';
import { auth, db } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import Modules from './components/Modules';
import Gigs from './components/Gigs';
import Earnings from './components/Earnings';


export default function App(){
  const [user, setUser] = useState(null);

  useEffect(()=> {
    return onAuthStateChanged(auth, u => setUser(u));
  }, []);

  return (
    <div style={{maxWidth:1000, margin:'20px auto', padding:12}}>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h1>Learn2Earn</h1>
        <div>
          {user ? <>
            <span style={{marginRight:12}}>{user.email}</span>
            <button onClick={()=>signOut(auth)}>Sign out</button>
          </> : <a href="/auth">Sign in</a>}
        </div>
      </header>

      <main style={{display:'grid', gridTemplateColumns:'1fr 360px', gap:12, marginTop:12}}>
        <div>
          <Modules user={user}/>
          <Gigs user={user}/>
        </div>
        <div>
          <Earnings user={user}/>
        </div>
      </main>
    </div>
  );
}


    