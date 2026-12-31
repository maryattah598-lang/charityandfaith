// Paste your OneSignal App ID between the quotes to switch on daily reminders.
var ONESIGNAL_APP_ID="";
(function(){
var say=function(t){var m=document.getElementById("msg");if(m)m.textContent=t};
var secure=location.protocol==="https:";
var base=location.pathname.replace(/[^\/]*$/,"");
if(secure&&"serviceWorker"in navigator)navigator.serviceWorker.register("sw.js");
var prompt;
addEventListener("beforeinstallprompt",function(e){e.preventDefault();prompt=e});
var i=document.getElementById("install");
if(i)i.onclick=function(){if(prompt){prompt.prompt();prompt=null}else say("In your browser menu choose “Install app” or “Add to Home screen”. On iPhone, tap Share, then “Add to Home Screen”.")};
var r=document.getElementById("remind"),OS;
if(secure&&ONESIGNAL_APP_ID){
 var s=document.createElement("script");s.src="https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js";s.defer=true;document.head.appendChild(s);
 window.OneSignalDeferred=window.OneSignalDeferred||[];
 OneSignalDeferred.push(function(o){return o.init({appId:ONESIGNAL_APP_ID,serviceWorkerPath:base.slice(1)+"OneSignalSDKWorker.js",serviceWorkerParam:{scope:base+"push/onesignal/"}}).then(function(){OS=o})});
}
if(r)r.onclick=function(){
 if(!OS){say("The 12:01 am reminder is not switched on yet.");return}
 OS.Notifications.requestPermission().then(function(){say(OS.Notifications.permission?"Done. You will receive the daily reminder.":"Notifications are blocked. You can allow them in your browser settings.")});
};
})();
// Live service banner, on Nigeria time. Days: 0 = Sunday. Change the start and end times here.
(function(){
var SERVICES=[{day:0,name:"Sunday Worship Service",from:"09:00",to:"12:00"},
{day:1,name:"Monday Bible Study",from:"17:00",to:"19:00"},
{day:3,name:"Wednesday Midweek Service",from:"17:00",to:"19:00"}];
function clock(t){var h=+t.slice(0,2);return (h%12||12)+":"+t.slice(3)+(h<12?" am":" pm")}
var box;
function check(){
 var n=new Date(Date.now()+3600000),d=n.getUTCDay(),t=n.toISOString().slice(11,16);
 var s=SERVICES.filter(function(x){return x.day===d&&t>=x.from&&t<x.to})[0];
 if(!s){if(box){box.remove();box=null}return}
 if(box)return;
 box=document.createElement("div");box.setAttribute("role","status");
 box.style.cssText="position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));max-width:30rem;margin:0 auto;z-index:60;background:var(--navy);color:#fff;border-top:4px solid var(--gold);border-radius:14px;padding:14px 16px;box-shadow:0 12px 30px rgba(0,0,0,.35)";
 var a='target="_blank" rel="noopener noreferrer" style="display:inline-block;margin:10px 8px 0 0;border-radius:999px;padding:.45rem 1rem;font-weight:700;';
 box.innerHTML='<button aria-label="Close" style="float:right;font-size:1.4rem;line-height:1;background:none;border:0;color:#fff">×</button><strong style="color:var(--gold)">● LIVE NOW</strong><div style="font-size:1.15rem;font-weight:700;margin-top:4px">'+s.name+'</div><div style="opacity:.85;font-size:.9rem">'+clock(s.from)+' – '+clock(s.to)+' (Nigeria time)</div><a href="https://charityandfaithmissionss.mixlr.com" '+a+'background:var(--gold);color:var(--navy)">Listen on Mixlr</a><a href="https://youtube.com/@charityandfaithmissions" '+a+'border:1px solid #fff;color:#fff">YouTube</a>';
 box.querySelector("button").onclick=function(){box.style.display="none"};
 document.body.appendChild(box);
}
// labels on the Services page: Ongoing during a service, otherwise Coming up on the next one
function labels(){
 var cards=[].filter.call(document.querySelectorAll("main article"),function(e){return /services\.html$|Services/.test(location.pathname+document.title)&&/Sunday|Monday|Wednesday/.test(e.textContent)});
 if(!cards.length)return;
 var n=new Date(Date.now()+3600000),now=n.getUTCDay()*1440+n.getUTCHours()*60+n.getUTCMinutes();
 function mins(x,t){return x.day*1440+ +t.slice(0,2)*60+ +t.slice(3)}
 var on=SERVICES.filter(function(x){return now>=mins(x,x.from)&&now<mins(x,x.to)})[0];
 var next=SERVICES.slice().sort(function(p,q){return (mins(p,p.from)-now+10080)%10080-(mins(q,q.from)-now+10080)%10080})[0];
 var s=on||next,day=["Sunday","Monday","Tuesday","Wednesday"][s.day];
 cards.forEach(function(c){
  var b=c.querySelector(".svc");if(b)b.remove();
  if(c.textContent.indexOf(day)<0)return;
  b=document.createElement("span");b.className="svc";b.textContent=on?"Ongoing":"Coming up";
  b.style.cssText="grid-column:1/-1;justify-self:start;align-self:flex-start;display:inline-block;margin-bottom:.5rem;font-size:.7rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;border-radius:999px;padding:.25rem .75rem;"+(on?"background:var(--gold);color:var(--navy)":"border:1px solid var(--border)");
  c.insertBefore(b,c.firstChild);
 });
}
// pop-up alert, once per service or programme per day, while the site or app is running
function alertOnce(name){
 if(!("Notification"in window)||Notification.permission!=="granted"||!navigator.serviceWorker)return;
 var key="alert:"+new Date(Date.now()+3600000).toISOString().slice(0,10)+name;
 try{if(localStorage.getItem(key))return;localStorage.setItem(key,"1")}catch(e){}
 navigator.serviceWorker.ready.then(function(r){r.showNotification(name,{body:"Happening today at Ishaya Audu Charity and Faith Missions.",icon:"icon-192.png",tag:key})});
}
function alerts(){
 var n=new Date(Date.now()+3600000),d=n.getUTCDay(),t=n.toISOString().slice(11,16),today=n.toISOString().slice(0,10);
 SERVICES.forEach(function(x){if(x.day===d&&t>=x.from&&t<x.to)alertOnce(x.name)});
 (window.CALENDAR||[]).forEach(function(x){if(x[0]<=today&&x[1]>=today&&t>="08:00")alertOnce(x[2])});
}
function tick(){check();labels();alerts()}
tick();setInterval(tick,15000);
var main=document.querySelector("main");
if(main&&document.querySelector("[data-calendar='0']")||main&&/Services/.test(document.title)){
 var wrap=document.createElement("p"),btn=document.createElement("button"),note=document.createElement("span");
 wrap.style.cssText="text-align:center;padding:2rem 1rem";btn.textContent="Notify me during services and programmes";
 btn.style.cssText="background:var(--navy);color:#fff;border:0;border-radius:999px;padding:.85rem 1.5rem;font-weight:700";
 note.style.cssText="display:block;margin-top:.75rem;font-size:.9rem";
 btn.onclick=function(){
  if(!("Notification"in window)){note.textContent="This browser does not support notifications. On iPhone, add the site to your Home Screen first.";return}
  Notification.requestPermission().then(function(p){note.textContent=p==="granted"?"Alerts are on while the site or app is running.":"Notifications are blocked in your browser settings.";alerts()});
 };
 wrap.appendChild(btn);wrap.appendChild(note);main.appendChild(wrap);
}
})();

// 40th anniversary year: a small notice that comes and goes at random, until the end of 2027
(function(){
var today=new Date(Date.now()+3600000).toISOString().slice(0,10);
if(today>"2027-12-31")return;
try{if(sessionStorage.getItem("anniv-off"))return}catch(e){}
var days=Math.round((Date.parse("2027-10-10")-Date.parse(today))/864e5);
var head=today<"2027-01-01"?"2027 is our 40th Anniversary Year":"Our 40th Anniversary Year";
var line=days>1?days+" days to 10 October 2027":days===1?"Tomorrow is our 40th anniversary":days===0?"Today we celebrate 40 years":"Celebrating 1987 – 2027";
var box=document.createElement("div"),off=false,hide;
box.style.cssText="position:fixed;top:calc(84px + env(safe-area-inset-top,0px));right:12px;max-width:min(19rem,calc(100vw - 24px));z-index:55;display:flex;gap:.75rem;align-items:center;background:var(--navy);color:#fff;border:1px solid var(--gold);border-radius:14px;padding:.65rem .8rem;box-shadow:0 10px 24px rgba(0,0,0,.25);opacity:0;visibility:hidden;transition:opacity .8s,visibility .8s";
box.innerHTML='<strong class="font-display" style="color:var(--gold);font-size:1.7rem;line-height:1">40</strong><span style="font-size:.8rem;line-height:1.4"><b></b><br><span></span></span><button aria-label="Close" style="background:none;border:0;color:#fff;font-size:1.3rem;line-height:1;padding:.25rem">×</button>';
box.querySelector("b").textContent=head;box.querySelector("span span").textContent=line;
document.body.appendChild(box);
function set(on){box.style.opacity=on?1:0;box.style.visibility=on?"visible":"hidden"}
function between(a,b){return (a+Math.random()*(b-a))*1000}
function later(a,b){setTimeout(function(){if(off)return;if(!document.hidden){set(true);hide=setTimeout(function(){set(false)},7000)}later(120,360)},between(a,b))}
box.querySelector("button").onclick=function(){off=true;clearTimeout(hide);set(false);try{sessionStorage.setItem("anniv-off","1")}catch(e){}};
later(15,60);
})();
