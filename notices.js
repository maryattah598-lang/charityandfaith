(function(){
var today=new Date().toLocaleDateString("en-CA",{timeZone:"Africa/Lagos"});
var list=(window.ANNOUNCEMENTS||[]).filter(function(a){return !a.until||a.until>=today});
if(!list.length)return;
[].forEach.call(document.querySelectorAll("p,h2"),function(e){if(/^No (upcoming events|events announced)/.test(e.textContent.trim()))e.parentElement.style.display="none"});
var box=document.getElementById("announcements");if(!box)return;
function add(to,tag,text,css){var e=document.createElement(tag);if(text)e.textContent=text;if(css)e.style.cssText=css;to.appendChild(e);return e}
list.forEach(function(a){
 var c=add(box,"article","","border:1px solid var(--border);border-top:4px solid var(--gold);border-radius:1rem;overflow:hidden;margin:1.5rem 0;background:var(--background);text-align:left");
 if(a.image){var i=add(c,"img","","display:block;width:100%;height:auto");i.src=a.image;i.alt=a.title}
 var b=add(c,"div","","padding:1.25rem 1.5rem");
 add(b,"h3",a.title,"font-family:var(--font-display);font-size:1.5rem;color:var(--foreground)");
 if(a.when)add(b,"p",a.when,"font-weight:700;margin-top:.5rem;color:var(--foreground)");
 if(a.details)add(b,"p",a.details,"white-space:pre-line;line-height:1.8;margin-top:.75rem;color:var(--foreground)");
});
})();
