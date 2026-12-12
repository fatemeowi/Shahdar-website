// نمایش فهرست محصولات و صفحه جزئیات
(() => {
 const products=window.SHAHDAR_PRODUCTS||[];
 const detailPath=location.pathname.includes("/pages/")?"product-details.html":"pages/product-details.html";
 const card=p=>`<article class="product-card"><a href="${detailPath}?id=${p.id}" class="product-card__image"><img src="${p.image}" alt="${p.name}" loading="lazy"></a><div class="product-card__body"><h3>${p.name}</h3><p>${p.short}</p><div class="product-card__meta"><span>${p.weight}</span><a class="small-button" href="${detailPath}?id=${p.id}">مشاهده جزئیات</a></div></div></article>`;
 const featured=document.getElementById("featured-products");
 if(featured) featured.innerHTML=products.slice(0,4).map(card).join("");
 const grid=document.getElementById("all-products");
 if(grid){
  const filters=document.getElementById("product-filters"),search=document.getElementById("product-search"),count=document.getElementById("product-count"),empty=document.getElementById("product-empty");
  let category="همه",term="";
  const categories=["همه",...new Set(products.map(p=>p.category))];
  filters.innerHTML=categories.map(c=>`<button class="filter-chip ${c==="همه"?"active":""}" type="button" data-category="${c}">${c}</button>`).join("");
  function render(){
   const list=products.filter(p=>(category==="همه"||p.category===category)&&`${p.name} ${p.short} ${p.region}`.includes(term));
   grid.innerHTML=list.map(card).join("");count.textContent=`${list.length} محصول`;empty.hidden=list.length!==0;
  }
  filters.addEventListener("click",e=>{const btn=e.target.closest("button[data-category]");if(!btn)return;category=btn.dataset.category;filters.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b===btn));render();});
  search.addEventListener("input",()=>{term=search.value.trim();render();});render();
 }
 const detail=document.getElementById("product-detail");
 if(detail){
  const id=new URLSearchParams(location.search).get("id");
  const p=products.find(x=>x.id===id)||products[0];
  document.title=`${p.name} | شهدآر`;
  document.getElementById("detail-breadcrumb").textContent=p.name;
  detail.innerHTML=`<section class="detail-layout"><div class="detail-image"><img src="${p.image}" alt="${p.name}"></div><div class="detail-copy"><span class="eyebrow">معرفی محصول شهدآر</span><h1>${p.name}</h1><p>${p.description}</p><div class="detail-facts"><div class="fact"><small>دسته بندی</small><strong>${p.category}</strong></div><div class="fact"><small>وزن بسته بندی نمونه</small><strong>${p.weight}</strong></div><div class="fact"><small>خاستگاه کلی</small><strong>${p.region}</strong></div><div class="fact"><small>نوع صفحه</small><strong>معرفی محصول</strong></div></div><a class="button button--dark" href="contact.html">دریافت اطلاعات بیشتر</a></div></section>`;
 }
})();
