// اعتبارسنجی نمایشی فرم تماس؛ برای ارسال واقعی باید سرویس یا بک اند متصل شود.
(() => {
 const form=document.getElementById("contact-form");
 if(!form)return;
 form.addEventListener("submit",event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  document.getElementById("form-message").textContent="اطلاعات فرم بررسی شد. برای ارسال واقعی، فرم باید به سرویس دریافت پیام متصل شود.";
  form.reset();
 });
})();
