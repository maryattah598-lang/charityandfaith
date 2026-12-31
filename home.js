(function(){var D=window.DEVOTIONALS,el=function(i){return document.getElementById(i)};
function run(){var d=new Date(Date.now()-60000),t=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"),k=D[t]?t:t<"2027"?"2027-01-01":"2027-06-30",v=D[k];
el("hd-label").textContent=k===t?"Today’s devotional":t<"2027"?"Devotional preview · begins 1 January 2027":"From our devotional";
el("hd-date").textContent=new Date(k+"T12:00").toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
el("hd-title").textContent=v[0];el("hd-read").textContent=v[1];el("hd-verse").textContent=verse(v[1]);
el("hd-text").textContent=v[2].split(". ").slice(0,2).join(". ").replace(/\.?$/,".");}
run();setInterval(run,15000);document.addEventListener("visibilitychange",function(){if(!document.hidden)run()})})();