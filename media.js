/* Trendiplace dynamic media loader v1 — rights-gated.
   A card only receives a photo/video when it carries data-media-src AND
   data-media-rights="verified" (seller/affiliate/owned evidence recorded in
   media/media-manifest.json). Category artwork is the honest default. */
(function(){
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("video[data-autoplay]").forEach(function(v){
    if(reduce){ v.removeAttribute("autoplay"); v.pause(); }
  });
  function load(el){
    if(el.dataset.loaded) return; el.dataset.loaded="1";
    var src=el.getAttribute("data-media-src"); if(!src) return;
    if(el.getAttribute("data-media-rights")!=="verified") return;
    var kind=el.getAttribute("data-media-kind")||"image";
    var node=document.createElement(kind==="video"?"video":"img");
    node.src=src; node.className="card-media";
    if(kind==="video"){ node.muted=true; node.loop=true; node.playsInline=true; node.preload="none";
      if(!reduce){ el.addEventListener("mouseenter",function(){node.play();}); el.addEventListener("mouseleave",function(){node.pause();}); } }
    else { node.loading="lazy"; node.decoding="async"; node.alt=el.getAttribute("data-media-alt")||"Product preview"; }
    var ph=el.querySelector(".ph,figure.preview"); if(ph){ ph.innerHTML=""; ph.appendChild(node); }
  }
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){load(e.target);io.unobserve(e.target);}});},{rootMargin:"240px"});
    document.querySelectorAll("[data-media-src]").forEach(function(el){io.observe(el);});
  }
})();
