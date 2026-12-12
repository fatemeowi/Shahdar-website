
// اطلاعات محصولات و مقاله ها

// تشخیص مسیر تصاویر بر اساس محل صفحه
const imagePath = location.pathname.includes("/pages/")
  ? "../assets/images/products/"
  : "assets/images/products/";

window.SHAHDAR_PRODUCTS = [
  {
    id: "kenar",
    name: "عسل کنار",
    category: "تک گل",
    weight: "۹۰۰ گرم",
    region: "جنوب ایران",
    description: "عسل کنار از شهد گل های درخت کنار به دست می آید و یکی از عسل های شناخته شده مناطق گرمسیری ایران است. رنگ، عطر و طعم آن می تواند با توجه به منطقه و زمان برداشت متفاوت باشد.",
    short: "عطری دلنشین با خاستگاه مناطق گرمسیری.",
    image: imagePath + "honey-1.jpg"
  },
  {
    id: "goon",
    name: "عسل گون",
    category: "تک گل",
    weight: "۹۰۰ گرم",
    region: "نواحی کوهستانی",
    description: "گون از گیاهان مهم مراتع ایران است. عسل حاصل از گل های گون با توجه به گونه گیاه و شرایط منطقه ویژگی های متفاوتی دارد و از عسل های محبوب بازار ایران به شمار می رود.",
    short: "حاصل گل های گون در طبیعت کوهستانی.",
    image: imagePath + "honey-2.jpg"
  },
  {
    id: "thyme",
    name: "عسل آویشن",
    category: "تک گل",
    weight: "۹۰۰ گرم",
    region: "مناطق کوهستانی ایران",
    description: "عسل آویشن از شهد گل های گیاه آویشن تهیه می شود. گیاه آویشن در بخش هایی از مناطق کوهستانی ایران می روید و عسل آن عطر گیاهی ویژه ای دارد.",
    short: "رایحه گیاهی و طعمی متمایز.",
    image: imagePath + "honey-3.jpg"
  },
  {
    id: "multi",
    name: "عسل چهل گیاه",
    category: "چند گیاه",
    weight: "۹۰۰ گرم",
    region: "مناطق متنوع ایران",
    description: "عسل چندگیاه از شهد چندین گونه گیاهی در یک منطقه به دست می آید. ترکیب گیاهان و ویژگی های نهایی آن با توجه به پوشش گیاهی محل برداشت تغییر می کند.",
    short: "ترکیبی از شهد گل های گوناگون.",
    image: imagePath + "honey-1.jpg"
  },
  {
    id: "mountain",
    name: "عسل کوهستان",
    category: "چند گیاه",
    weight: "۵۰۰ گرم",
    region: "ارتفاعات ایران",
    description: "این عنوان برای عسل هایی به کار می رود که از پوشش گیاهی متنوع مناطق مرتفع به دست می آیند. ویژگی های محصول به منطقه و فصل برداشت وابسته است.",
    short: "روایتی از گل های مناطق مرتفع.",
    image: imagePath + "honey-2.jpg"
  },
  {
    id: "spring",
    name: "عسل بهاره",
    category: "چند گیاه",
    weight: "۵۰۰ گرم",
    region: "مناطق بهاره ایران",
    description: "عسل بهاره با توجه به گل دهی گیاهان در فصل بهار تولید می شود. طعم و رنگ آن می تواند متناسب با پوشش گیاهی هر منطقه متفاوت باشد.",
    short: "عسلی با حال و هوای گل های بهاری.",
    image: imagePath + "honey-3.jpg"
  }
];

// تصاویر مقالات
const blogImagePath = location.pathname.includes("/pages/")
  ? "../assets/images/blog/"
  : "assets/images/blog/";

window.SHAHDAR_ARTICLES = [
  {
    title: "عسل طبیعی چه ویژگی هایی دارد؟",
    category: "شناخت عسل",
    date: "دانستنی های عسل",
    summary: "با چند مفهوم پایه درباره عسل، خاستگاه گل ها و تفاوت ویژگی های طبیعی آن آشنا شوید.",
    image: blogImagePath + "honey-1.jpg"
  },
  {
    title: "زنبورها؛ قهرمانان کوچک طبیعت",
    category: "زنبورداری",
    date: "دنیای زنبورها",
    summary: "نقش زنبورها در گرده افشانی و حفظ تنوع زیستی بسیار فراتر از تولید عسل است.",
    image: blogImagePath + "honey-2.jpg"
  },
  {
    title: "چطور عسل را نگهداری کنیم؟",
    category: "راهنمای نگهداری",
    date: "راهنمای کاربردی",
    summary: "شرایط نگهداری مناسب کمک می کند عسل را در وضعیت مطلوب تری حفظ کنید.",
    image: blogImagePath + "honey-3.jpg"
  }
];
