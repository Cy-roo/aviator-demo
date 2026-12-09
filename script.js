let user=null, balance=0, mult=1, playing=false, crashPoint=0, timer=null, activeBets={};
let history=[2.45,1.20,8.91,1.05,3.33,12.40,1.80,2.10];
let allBets=[{name:"2547***456",stake:50,cash:96.50},{name:"2547***872",stake:100,cash:0},{name:"2547***123",stake:200,cash:640}];
let transactions=JSON.parse(localStorage.getItem('avi_tx')||'[]');
function cleanPhone(p){ p=p.replace(/[\s-]/g,''); if(p.startsWith('+254')) p='0'+p.slice(4); if(p.startsWith('254')) p='0'+p.slice(3); return p; }
function save(){ if(user) localStorage.setItem('avi_user',JSON.stringify(user)); localStorage.setItem('avi_bal',balance); localStorage.setItem('avi_tx',JSON.stringify(transactions)); }
function doRegister(){
  let p=cleanPhone(document.getElementById('loginPhone').value||''), pw=(document.getElementById('loginPass').value||'').trim();
  if(p.length<10||pw.length<4){ document.getElementById('loginMsg').innerText='Weka namba sahihi (mfano 0712345678) na password yenye herufi 4+'; document.getElementById('loginMsg').style.color='red'; return; }
  let users=JSON.parse(localStorage.getItem('avi_users')||'{}');
  if(users[p]){ document.getElementById('loginMsg').innerText='Umesha-register, bonyeza LOGIN sasa'; return; }
  users[p]=pw; localStorage.setItem('avi_users',JSON.stringify(users));
  user={phone:p}; balance=1000; transactions.push({type:'Welcome Bonus',amt:1000,date:new Date().toLocaleString()}); save(); alert('Karibu! Account imeundwa. Balance yako ni 1000 KES'); showApp();
}
function doLogin(){
  let p=cleanPhone(document.getElementById('loginPhone').value||''), pw=(document.getElementById('loginPass').value||'').trim();
  let users=JSON.parse(localStorage.getItem('avi_users')||'{}');
  if(users[p]&&users[p]===pw){ user={phone:p}; balance=parseFloat(localStorage.getItem('avi_bal')||'1000'); showApp(); }
  else{ document.getElementById('loginMsg').innerText='Namba au password sio sahihi. Kama ni mgeni, bonyeza Register here chini.'; document.getElementById('loginMsg').style.color='red'; }
}
function showApp(){ document.getElementById('loginScreen').style.display='none'; document.getElementById('profileScreen').style.display='none'; document.getElementById('app').style.display='block'; updateBal(); startRound(); }
function logout(){ localStorage.removeItem('avi_user'); location.reload(); }
function updateBal
