(function(){
  const selector = '.feature-card, .artist-card, .page-hero, .artist-grid > article';
  const elements = Array.from(document.querySelectorAll(selector));
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12});
    elements.forEach(el=>{
      el.classList.add('reveal');
      io.observe(el);
    });
  } else {
    // fallback: reveal all
    elements.forEach(el=> el.classList.add('visible'));
  }
})();
