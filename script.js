(function(){
  var toggle=document.getElementById('navToggle');
  var nav=document.getElementById('mainNav');
  if(toggle&&nav){toggle.addEventListener('click',function(){var open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open?'true':'false');});nav.addEventListener('click',function(e){if(e.target.tagName==='A')nav.classList.remove('open');});}
  var activeFilter='all';
  var searchInput=document.getElementById('globalSearch');
  var countEl=document.getElementById('resultCount');
  function apply(){
    var q=(searchInput&&searchInput.value.trim())||'';
    var cards=document.querySelectorAll('.filterable .card');
    var shown=0;
    cards.forEach(function(c){
      var cats=(c.getAttribute('data-category')||'').split(/\s+/);
      var name=(c.getAttribute('data-name')||'')+' '+c.textContent;
      var okFilter=(activeFilter==='all'||cats.indexOf(activeFilter)!==-1);
      var okSearch=(!q||name.indexOf(q)!==-1);
      var show=okFilter&&okSearch;
      c.hidden=!show;
      if(show)shown++;
    });
    if(countEl)countEl.textContent=q||activeFilter!=='all' ? ('النتائج الظاهرة: '+shown) : '';
  }
  document.querySelectorAll('.filter-btn').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('.filter-btn').forEach(function(x){x.classList.remove('active');});
      b.classList.add('active');
      activeFilter=b.getAttribute('data-filter');
      apply();
      var target=document.querySelector('.filterable');
      // scroll to first filterable grid when filtering from top bar if lessons visible
    });
  });
  if(searchInput)searchInput.addEventListener('input',apply);
  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
  apply();
})();
