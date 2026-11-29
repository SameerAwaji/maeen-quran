/* شاشة البداية: شعار البرنامج على لون هويته حتى يكتمل التحميل */
(function(){try{var d=JSON.parse(localStorage.getItem("maeen-splash")||"null");var s=document.getElementById("splash");if(!s)return;if(d&&d.bg)s.style.background=d.bg;if(d&&d.logo){var i=document.getElementById("splash-logo");if(i)i.src=d.logo}}catch(e){}})();
