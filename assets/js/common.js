// Common interactions and layout behaviors
(function(){
  function byClass(selector){ return document.querySelector(selector); }
  function byAll(selector){ return Array.prototype.slice.call(document.querySelectorAll(selector)); }

  function setActiveNavByPath(){
    var path = location.pathname.split('/').pop() || 'dashboard.html';
    var links = byAll('.nav-link');
    links.forEach(function(l){ l.classList.remove('active'); });
    var matched = links.find(function(l){
      var href = (l.getAttribute('href') || '').split('?')[0];
      return href === path;
    });
    if(matched){ matched.classList.add('active'); }
  }

  function wireNavClickActive(){
    var links = byAll('.nav-link');
    links.forEach(function(link){
      link.addEventListener('click', function(){
        links.forEach(function(l){ l.classList.remove('active'); });
        this.classList.add('active');
      });
    });
  }

  function wireNotification(){
    var notify = byClass('.notification-btn');
    if(!notify) return;
    notify.addEventListener('click', function(){
      var badge = notify.querySelector('.notification-badge');
      var countText = badge && badge.textContent ? badge.textContent.trim() : '';
      var count = parseInt(countText, 10);
      if(isNaN(count)){
        alert('您有新的安全通知');
      }else{
        alert('您有' + count + '条新的安全告警需要处理');
      }
    });
  }

  function wireSidebarToggle(){
    var toggleBtn = byClass('.sidebar-toggle');
    if(!toggleBtn) return;
    toggleBtn.addEventListener('click', function(){
      document.body.classList.toggle('sidebar-hidden');
    });
  }

  document.addEventListener('DOMContentLoaded', function(){
    setActiveNavByPath();
    wireNavClickActive();
    wireNotification();
    wireSidebarToggle();
  });
})();



