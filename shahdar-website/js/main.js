// هدر و فوتر مشترک و رفتار منوی موبایل
(() => {
 const path = location.pathname;
 const inPages = path.includes("/pages/");
 const prefix = inPages ? "" : "pages/";
 const home = inPages ? "../index.html" : "index.html";
 const links = [
  ["صفحه اصلی",home,"home"],["محصولات",prefix+"products.html","products"],
  ["درباره ما",prefix+"about.html","about"],["وبلاگ",prefix+"blog.html","blog"],["تماس با ما",prefix+"contact.html","contact"]
 ];
 const current = path.split("/").pop().replace(".html","") || "index";
 const header = document.getElementById("site-header");
 if(header){
  header.innerHTML = `<header class="site-header"><div class="container header-inner">
   <a class="brand" href="${home}"><span class="brand-mark">❀</span><span>شهدآر<small>عسل طبیعی و ناب ایران</small></span></a>
   <button class="menu-toggle" aria-label="باز کردن منو" aria-expanded="false">☰</button>
   <nav class="main-nav" aria-label="منوی اصلی">${links.map(([label,url,key])=>`<a class="${(current==="index"&&key==="home")||current===key?"active":""}" href="${url}">${label}</a>`).join("")}</nav>
   <a class="header-contact" href="${prefix}contact.html">در ارتباط باشیم ↗</a>
  </div></header>`;
  const toggle=header.querySelector(".menu-toggle"), nav=header.querySelector(".main-nav");
  toggle.addEventListener("click",()=>{const open=nav.classList.toggle("is-open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰";});
 }
 const footer = document.getElementById("site-footer");
 if(footer){
  footer.innerHTML = `<footer class="site-footer"><div class="container"><div class="footer-grid">
   <div><div class="footer-brand">شهدآر<small>عسل طبیعی و ناب ایران</small></div><p>روایتی از عسل های طبیعی ایران، طبیعت و تلاش زنبورداران.</p></div>
   <div><h3>دسترسی سریع</h3><ul class="footer-links">${links.map(([l,u])=>`<li><a href="${u}">${l}</a></li>`).join("")}</ul></div>
   <div><h3>راه های ارتباطی</h3><p>تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</p><p>ایمیل: info@shahdar.ir</p><p>ایران، تهران</p></div>
  </div><div class="footer-bottom">© تمامی حقوق این وب سایت متعلق به شهدآر است.</div></div></footer>`;
 }
})();
