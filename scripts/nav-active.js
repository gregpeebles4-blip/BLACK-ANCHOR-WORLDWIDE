(function(){
  const path = location.pathname.replace(/\/+$/,'') || '/';
  document.querySelectorAll('.site-nav a').forEach(a=>{
    try{
      const href = new URL(a.getAttribute('href'), location.origin).pathname.replace(/\/+$/,'') || '/';
      if(href === path) a.classList.add('active');
      if(a.closest('.subnav') && a.classList.contains('active')){
        const group = a.closest('.nav-group');
        if(group){
          const label = group.querySelector('.nav-group-label');
          if(label) label.classList.add('active');
        }
      }
    }catch(e){}
  });
})();
