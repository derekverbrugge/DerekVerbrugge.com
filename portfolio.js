/* Shared header/footer, theme preference, year and progressively disclosed work. */
const themeKey = "derek-portfolio-night";
function initTheme(){
  const input=document.getElementById("night");
  if(!input)return;
  try{const saved=localStorage.getItem(themeKey);if(saved!==null)input.checked=saved==="true";}catch{}
  input.addEventListener("change",()=>{try{localStorage.setItem(themeKey,String(input.checked));}catch{}});
}
function updateYear(){
  const copyright=document.getElementById("copyright");
  if(copyright)copyright.textContent="© "+new Date().getFullYear()+" Derek Verbrugge";
}
initTheme();updateYear();
Promise.all([["site-header","header.html"],["site-footer","footer.html"]].map(async ([id,path])=>{
  const target=document.getElementById(id);
  if(!target)return;
  try{const response=await fetch(path);if(response.ok)target.innerHTML=await response.text();}catch{}
})).then(()=>{initTheme();updateYear();});
const more=document.getElementById("moreWorkButton");
if(more)more.addEventListener("click",()=>{
  const expanded=more.getAttribute("aria-expanded")!=="true";
  document.querySelectorAll("#workGrid .hidden-work").forEach(card=>{card.hidden=!expanded;});
  more.setAttribute("aria-expanded",String(expanded));
  more.textContent=expanded?"Show less":"More work";
});
