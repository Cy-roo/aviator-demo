let balance = 1000;
let mult = 1.00;
let playing = false;
let bet = 0;
function placeBet(){
  if(playing) return;
  bet = 100; balance -= 100;
  update(); playing = true; mult = 1.00;
  let t = setInterval(()=>{
    mult += 0.05;
    document.getElementById('mult').innerText = mult.toFixed(2)+'x';
    if(Math.random() < 0.02){
      clearInterval(t); playing=false;
      document.getElementById('history').innerHTML += `<br>CRASHED at ${mult.toFixed(2)}x - Lost ${bet}`;
      bet=0;
    }
  },100);
}
function cashOut(){
  if(!playing) return;
  let win = bet * mult;
  balance += win; playing=false; bet=0;
  document.getElementById('history').innerHTML += `<br>CASHED OUT ${mult.toFixed(2)}x - Won ${win.toFixed(0)}`;
  update();
}
function update(){ document.getElementById('bal').innerText = balance.toFixed(2); }
function showDeposit(){ document.getElementById('depositBox').style.display='block'; }
async function deposit(){
  const phone = document.getElementById('phone').value;
  const amount = document.getElementById('amount').value;
  const gateway = document.getElementById('gateway').value;
  document.getElementById('depMsg').innerText = 'Sending STK Push... check your phone for PIN';
  const res = await fetch('/api/deposit', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({phone, amount, gateway, reference:'DEMO-'+Date.now()})
  });
  const data = await res.json();
  document.getElementById('depMsg').innerText = data.message || 'STK Sent. Wait for confirmation.';
}
