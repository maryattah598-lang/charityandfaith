// Church calendar: [start, end, name]. Edit this list to change the site.
(function(){
var C=[["2026-12-31","2026-12-31","Cross-Over Night"],["2027-01-01","2027-01-28","Prayer and Fasting"],["2027-01-03","2027-01-03","Communion Service"],["2027-01-28","2027-01-31","Prayer Conference 2027"],["2027-02-12","2027-02-14","End-Time Seminar"],["2027-05-06","2027-05-09","Woman to Woman 2027"],["2027-06-03","2027-06-06","Youth Conference 2027: Youth Aflame"],["2027-07-13","2027-07-18","Mid-Year Retreat"],["2027-08-29","2027-08-29","Founder’s Day"],["2027-09-25","2027-09-25","Celebration of Strength"],["2027-10-10","2027-10-10","40th Church Anniversary"],["2027-10-26","2027-10-31","Fire Conference 2027 · 40th Anniversary"],["2027-12-12","2027-12-12","Thanksgiving and Harvest"],["2027-12-25","2027-12-25","Christmas Service"],["2027-12-31","2027-12-31","Cross-Over Service"]];
window.CALENDAR=C;
var M=["January","February","March","April","May","June","July","August","September","October","November","December"];
function label(a,b){var d=+a.slice(8),e=+b.slice(8);return (a===b?d:d+" – "+e)+" "+M[+a.slice(5,7)-1]+" "+a.slice(0,4)}
function draw(){
 var t=new Date(Date.now()+3600000).toISOString().slice(0,10);
 [].forEach.call(document.querySelectorAll("[data-calendar]"),function(box){
  var n=+box.getAttribute("data-calendar"),L=C;
  if(n){
   // homepage: one event, from a week before it starts until it ends
   var soon=new Date(Date.parse(t)+7*864e5).toISOString().slice(0,10);
   var near=C.filter(function(x){return x[1]>=t&&x[0]<=soon});
   var short=near.filter(function(x){return x[0]<=t&&Date.parse(x[1])-Date.parse(x[0])<7*864e5});
   var next=near.filter(function(x){return x[0]>t});
   L=(short.length?short:next.length?next:near).slice(0,1);
   box.closest("section").style.display=L.length?"":"none";
  }
  box.textContent="";
  var later=C.filter(function(y){return y[0]>t}).map(function(y){return y[0]}).sort()[0],week=new Date(Date.parse(t)+7*864e5).toISOString().slice(0,10);
  L.forEach(function(x){
   var s=x[1]<t?"Ended":x[0]<=t?"Ongoing":(x[0]===later&&x[0]<=week)?"Coming up":"";
   var li=document.createElement("li");li.style.cssText="padding:1.1rem 0;border-bottom:1px solid var(--border)"+(s==="Ended"?";opacity:.55":"");
   li.innerHTML='<span style="display:inline-block;font-size:.7rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;border-radius:999px;padding:.2rem .7rem;'+(s==="Ongoing"?"background:var(--gold);color:var(--navy)":"border:1px solid var(--border)")+'"></span><strong class="text-primary" style="display:block;font-size:.9rem;margin-top:.45rem"></strong><span class="text-foreground" style="font-size:1.1rem"></span>';
   li.children[0].textContent=s;if(!s)li.children[0].style.display="none";li.children[1].textContent=label(x[0],x[1]);li.children[2].textContent=x[2];box.appendChild(li);
  });
 });
}
draw();setInterval(draw,60000);
})();
