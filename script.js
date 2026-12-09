function guestLogin(){ user={phone:'0712345678 (Guest)'}; balance=1000; save(); showApp(); }
let user=null, balance=0, mult=1, playing=false, crashPoint=0, timer=null, activeBets={};
let history=[2.45,1.20,8.91,1.05,3.33,12.40,1.80,2.10];
let allBets=[{name:"2547***456",stake:50,cash:96.50},{name:"2547***872",stake:100,cash:0},{name:"2547***123",stake:200,cash:640}];
let transactions=JSON.parse(localStorage.getItem('kwetuwin_tx')||'[]');
function cleanPhone(p){ p=(p||'').replace(/[\s-]/g,''); if(p.startsWith('+254')) p='0'+p.slice(4); if(p.startsWith('254')) p='0'+p.slice(3); return p; }
function save(){ if(user) localStorage.setItem('kwetuwin_user',JSON.stringify(user)); localStorage.setItem('kwetuwin_bal',balance); localStorage.setItem('kwetuwin_tx',JSON.stringify(transactions)); }
function doRegister(){
  let p=cleanPhone(document.getElementById('loginPhone').value), pw=(document.getElementById('loginPass').value||'').trim();
  if(p.length<10||pw.length<4){ document.getElementById('loginMsg').innerText='Weka namba sahihi (mfano 0712345678) na password yenye herufi 4+'; document.getElementById('loginMsg').style.color='red'; return; }
  let users=JSON.parse(localStorage.getItem('kwetuwin_users')||'{}');
  if(users[p]){ document.getElementById('loginMsg').innerText='Umesha-register, bonyeza LOGIN sasa'; return; }
  users[p]=pw; localStorage.setItem('kwetuwin_users',JSON.stringify(users));
  user={phone:p}; balance=1000; transactions.push({type:'Welcome Bonus - KwetuWin',amt:1000,date:new Date().toLocaleString()}); save(); alert('Karibu KwetuWin! Account imeundwa. Balance yako ni 1000 KES'); showApp();
}
function doLogin(){
  let p=cleanPhone(document.getElementById('loginPhone').value), pw=(document.getElementById('loginPass').value||'').trim();
  let users=JSON.parse(localStorage.getItem('kwetuwin_users')||'{}');
  if(users[p]&&users[p]===pw){ user={phone:p}; balance=parseFloat(localStorage.getItem('kwetuwin_bal')||'1000'); showApp(); }
  else{ document.getElementById('loginMsg').innerText='Namba au password sio sahihi. Kama ni mgeni, bonyeza Register here chini, au Continue as Guest.'; document.getElementById('loginMsg').style.color='red'; }
}
function showApp(){ document.getElementById('loginScreen').style.display='none'; document.getElementById('profileScreen').style.display='none'; document.getElementById('app').style.display='block'; updateBal(); startRound(); }
function logout(){ localStorage.removeItem('kwetuwin_user'); location.reload(); }
function updateBal(){ document.getElementById('topBal').innerText=balance.toFixed(2)+' KES'; let pb=document.getElementById('profBal'); if(pb) pb.innerText='KES '+balance.toFixed(2); let pp=document.getElementById('profilePhone'); if(pp) pp.innerText='Welcome back '+ (user?user.phone:''); }
function chgStake(n,d){ let el=document.getElementById('stake'+n); let v=Math.max(10,parseFloat(el.value||10)+d); el.value=v.toFixed(2); document.getElementById('betBtn'+n).innerText='Bet
