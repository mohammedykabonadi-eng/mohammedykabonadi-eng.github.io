// Small interactions only: keep the portfolio fast and distraction-free.
const cards=document.querySelectorAll('.project');
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in') }),{threshold:.12});
cards.forEach(c=>{c.classList.add('reveal');io.observe(c)});
