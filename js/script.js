document.addEventListener('DOMContentLoaded',()=>{
const searchInput=document.querySelector('.search');
const movieCards=document.querySelectorAll('.movie-card');
const categoryButtons=document.querySelectorAll('.categories a');
let activeCategory='all';

function filterMovies(){
const searchValue=searchInput.value.toLowerCase();
movieCards.forEach(card=>{
const name=card.dataset.name||'';
const category=card.dataset.category||'';
const matchName=name.includes(searchValue);
const matchCategory=activeCategory==='all'||category===activeCategory;
card.style.display=(matchName&&matchCategory)?'flex':'none';
});
}

searchInput.addEventListener('input',filterMovies);
categoryButtons.forEach(btn=>{
btn.addEventListener('click',e=>{
e.preventDefault();
activeCategory=btn.dataset.filter;
filterMovies();
});
});
});