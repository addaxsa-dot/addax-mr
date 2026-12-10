(function(){var I={"tt":"D4AP5BRC77U3KF9LAS6G","snap":"230959e1-88e9-4b65-9aee-ab1583f13493","meta":"2205621239603294"};
(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","wtvx6qo35i");
try{clarity("set","adx_page","mr_ad")}catch(e){}

// TikTok
!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=d.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=d.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};ttq.load(I.tt);ttq.page()}(window,document,"ttq");
// Snap
(function(e,t,n){if(e.snaptr)return;var a=e.snaptr=function(){a.handleRequest?a.handleRequest.apply(a,arguments):a.queue.push(arguments)};a.queue=[];var s="script",r=t.createElement(s);r.async=!0;r.src=n;var u=t.getElementsByTagName(s)[0];u.parentNode.insertBefore(r,u)})(window,document,"https://sc-static.net/scevent.min.js");
snaptr("init",I.snap,{});snaptr("track","PAGE_VIEW");
// Meta
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
fbq("init",I.meta);fbq("track","PageView");
// الحجز — يناديه mobileReq.app.js بعد ok من السيرفر بس
window.adxLead=function(id){var v={value:20,currency:"SAR"};id=String(id||"");
 try{ttq.track("SubmitForm",{value:20,currency:"SAR",content_type:"product",content_id:"mr-visit",content_name:"زيارة المتجر المتنقل"},{event_id:"mr_"+id})}catch(e){}
 try{snaptr("track","SIGN_UP",{price:20,currency:"SAR",sign_up_method:"mr-ad",client_dedup_id:"mr_"+id})}catch(e){}
 try{fbq("track","Lead",{value:20,currency:"SAR",content_name:"زيارة المتجر المتنقل"},{eventID:"mr_"+id})}catch(e){}};
})();