(function(){
if(window.__ng)return;window.__ng=1;
var of=window.fetch.bind(window),bar=null,cnt=0,MAX=6*60e3;
function show(d){cnt+=d;if(cnt>0&&!bar){bar=document.createElement('div');bar.setAttribute('role','status');
bar.style.cssText='position:fixed;top:0;left:0;right:0;z-index:99999;background:#e65100;color:#fff;font:700 15px system-ui,-apple-system,Tahoma,sans-serif;text-align:center;padding:10px 12px;direction:rtl';
bar.textContent='⏳ التطبيق يتحدث… ثواني ويرجع — ضغطتك محفوظة وتنرسل لحالها';(document.body||document.documentElement).appendChild(bar);}
if(cnt<=0&&bar){cnt=0;bar.remove();bar=null;}}
function render(r){return r&&(r.status===502||r.status===503||r.status===504)&&!r.headers.get('x-wn');}
window.fetch=function(input,init){
var url=typeof input==='string'?input:(input&&input.url)||String(input),same=true;
try{same=new URL(url,location.href).origin===location.origin;}catch(e){}
var m=String((init&&init.method)||(input&&input.method)||'GET').toUpperCase(),idem=m==='GET'||m==='HEAD';
if(!same||(typeof input!=='string'&&!(input instanceof URL)&&!idem))return of(input,init);
var t0=Date.now(),wait=1500,shown=false;
function done(x){if(shown){shown=false;show(-1);}return x;}
function once(){return of(input,init).then(function(r){
if(!render(r)||Date.now()-t0>MAX)return done(r);return again();},
function(e){if(!idem||Date.now()-t0>MAX){done();throw e;}return again();});}
function again(){if(!shown&&Date.now()-t0>15e3){shown=true;show(1);}/* 🤫 3 ديس (Addax، أحمد #547): الشريط ما يطلع إلا لو الانتظار عدّى 15 ث — المحاولة السريعة بصمت */var w=wait;wait=Math.min(wait*1.5,8000);return new Promise(function(z){setTimeout(z,w);}).then(once);}
return once();};
})();