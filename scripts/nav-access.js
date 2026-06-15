(function(){
  // initialize aria-expanded and keyboard toggling for nav groups
  document.querySelectorAll('.nav-group').forEach(group=>{
    const label = group.querySelector('.nav-group-label');
    const sub = group.querySelector('.subnav');
    if(!label || !sub) return;
    label.setAttribute('aria-expanded', 'false');
    label.setAttribute('aria-controls', 'subnav-' + Math.random().toString(36).slice(2,9));
    // ensure subnav is reachable by keyboard
    sub.querySelectorAll('a').forEach(a=>a.setAttribute('tabindex','0'));

    function open(){
      group.classList.add('open');
      label.setAttribute('aria-expanded','true');
    }
    function close(){
      group.classList.remove('open');
      label.setAttribute('aria-expanded','false');
    }

    label.addEventListener('click', e=>{
      const expanded = label.getAttribute('aria-expanded') === 'true';
      (expanded ? close : open)();
    });

    label.addEventListener('keydown', e=>{
      if(e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        label.click();
      } else if(e.key === 'Escape') {
        close();
      }
    });

    // close when focus moves away
    group.addEventListener('focusout', e=>{
      // if the newly focused element is outside the group, close
      if(!group.contains(e.relatedTarget)) close();
    });
  });

  // close all nav groups on Escape at document level
  document.addEventListener('keydown', e=>{
    if(e.key === 'Escape'){
      document.querySelectorAll('.nav-group.open').forEach(g=>{
        g.classList.remove('open');
        const lbl = g.querySelector('.nav-group-label');
        if(lbl) lbl.setAttribute('aria-expanded','false');
      });
    }
  });

})();
