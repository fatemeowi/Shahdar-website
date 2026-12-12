// کارت های مقاله وبلاگ
(() => {
 const articles=window.SHAHDAR_ARTICLES||[];
 const card=a=>`<article class="article-card"><img src="${a.image}" alt="${a.title}" loading="lazy"><div class="article-card__body"><small>${a.category} · ${a.date}</small><h3>${a.title}</h3><p>${a.summary}</p></div></article>`;
 const featured=document.getElementById("featured-articles"),all=document.getElementById("all-articles");
 if(featured)featured.innerHTML=articles.slice(0,3).map(card).join("");
 if(all)all.innerHTML=articles.map(card).join("");
})();
