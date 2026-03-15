// index.js
document.getElementById('year').textContent = new Date().getFullYear();

// theme toggle (light/dark-ish)
const btn = document.getElementById('themeToggle');
let dark = false;
btn.addEventListener('click', () => {
  dark = !dark;
  if (dark) {
    document.documentElement.style.setProperty('--bg', '#0b1220');
    document.documentElement.style.setProperty('--card', '#071228');
    document.documentElement.style.setProperty('--muted', '#9aa4b2');
    btn.textContent = '☀️';
  } else {
    document.documentElement.style.setProperty('--bg', '#f7fbfb');
    document.documentElement.style.setProperty('--card', '#ffffff');
    document.documentElement.style.setProperty('--muted', '#6b7280');
    btn.textContent = '🌙';
  }
});

// smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if(href.length>1){
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});