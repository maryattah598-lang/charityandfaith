(function(){
var D=window.DEVOTIONALS,el=function(i){return document.getElementById(i)};
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
var cur;
function show(k){
 if(!D[k])return;cur=k;var v=D[k],m=+k.slice(5,7);
 el("date").textContent=new Date(k+"T12:00").toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
 ["title","read","med","pray","resp"].forEach(function(i,n){el(i).textContent=v[n]});
 el("theme").textContent=m<3?"Rooted in the Word of God":m<5?"Rooted in Love":"Rooted in Faith";
 el("pick").value=k;el("verse").textContent=verse(v[1]);
 var t=iso(new Date(Date.now()-60000));
 el("status").textContent=k===t?"Today’s devotional":!D[t]?(t<"2027"?"The daily readings begin on 1 January 2027. Here is a preview.":"This series covers January to June 2027."):"";
}
function today(){var t=iso(new Date(Date.now()-60000));show(D[t]?t:t<"2027"?"2027-01-01":"2027-06-30")}
function step(n){var d=new Date(cur+"T12:00");d.setDate(d.getDate()+n);show(iso(d))}
el("prev").onclick=function(){step(-1)};el("next").onclick=function(){step(1)};
el("today").onclick=today;el("pick").onchange=function(){show(this.value)};
var seen=iso(new Date(Date.now()-60000));
document.addEventListener("visibilitychange",function(){var t=iso(new Date(Date.now()-60000));if(!document.hidden&&t!==seen){seen=t;today()}});
setInterval(function(){var t=iso(new Date(Date.now()-60000));if(t!==seen){seen=t;today()}},15000);
today();
})();