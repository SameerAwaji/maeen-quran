
/* تحسينات اختيارية — الصفحة تعمل كاملة بدونها */
document.addEventListener("click",function(e){
  var sb=e.target.closest(".seg button");
  if(sb){var m=sb.closest(".f-media");m.dataset.m=sb.dataset.m;
    m.querySelectorAll(".seg button").forEach(function(x){x.classList.toggle("on",x.dataset.m===m.dataset.m)});return}
  var im=e.target.closest(".screen img,.phone img,.screen video,.phone video");
  if(im){var lb=document.getElementById("lb");
    var isV=im.tagName==="VIDEO", t=lb.querySelector(isV?"video":"img"), o=lb.querySelector(isV?"img":"video");
    o.removeAttribute("src"); t.src=im.currentSrc||im.src;
    if(isV){t.muted=true;var pr=t.play();if(pr&&pr.catch)pr.catch(function(){});}
    lb.classList.add("on");document.body.style.overflow="hidden";return}
  if(e.target.closest("#lb")){var l=document.getElementById("lb");l.classList.remove("on");
    var lv=l.querySelector("video");lv.pause();lv.removeAttribute("src");
    l.querySelector("img").removeAttribute("src");document.body.style.overflow=""}
});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){var l=document.getElementById("lb");
  if(l.classList.contains("on")){l.classList.remove("on");l.querySelector("img").removeAttribute("src");document.body.style.overflow=""}}});

/* ===== شاشة التجهيز: لا تُعرض الصفحة حتى تجهز ===== */
(function(){
  var boot=document.getElementById("boot");if(!boot)return;
  document.body.classList.add("booting");
  var bar=document.getElementById("bootbar"),num=document.getElementById("bootn");
  var media=[].slice.call(document.querySelectorAll(".f-media")).slice(0,8)
    .map(function(m){return m.querySelector(m.dataset.m==="m"?".phone video,.phone img":".screen video,.screen img")})
    .filter(Boolean);
  var total=media.length+1,done=0,shown=false,t0=Date.now();
  function tick(){
    var p=Math.min(100,Math.round(done/total*100));
    if(bar)bar.style.width=Math.max(6,p)+"%";
    if(num)num.textContent=p+"%";
    if(done>=total)finish();
  }
  function finish(){
    if(shown)return;shown=true;
    var wait=Math.max(0,700-(Date.now()-t0));
    setTimeout(function(){boot.classList.add("out");document.body.classList.remove("booting");
      setTimeout(function(){if(boot&&boot.parentNode)boot.parentNode.removeChild(boot)},600);},wait);
  }
  function one(){done++;tick()}
  media.forEach(function(el){
    if(el.tagName==="VIDEO"){
      el.preload="auto";
      if(el.readyState>=2)return one();
      el.addEventListener("loadeddata",one,{once:true});
      el.addEventListener("error",one,{once:true});
      try{el.load()}catch(e){}
    }else{
      if(el.complete&&el.naturalWidth>0)return one();
      el.addEventListener("load",one,{once:true});
      el.addEventListener("error",one,{once:true});
    }
  });
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(one).catch(one);else one();
  tick();
  setTimeout(finish,15000);           /* شبكة أمان */
  window.addEventListener("load",function(){setTimeout(finish,4000)});
})();
