(function(){
  var y=document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
  var nav=document.getElementById('navItems');
  if (!nav) return;
  var links=nav.querySelectorAll('a.nav-link');
  links.forEach(function(a){
    a.addEventListener('click', function(){
      if (window.innerWidth < 992){
        $('.navbar-collapse').collapse('hide');
      }
    });
  });
})();