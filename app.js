const designs = ['Вишенки','Лимонный крем','Спелая вишня','Классический френч'];
const reviews = [
  '«Принесла три разных фото, и мы собрали из них один дизайн. Маленькие вишенки на нюде теперь мои любимые!»',
  '«Хотела совсем короткие ногти и тонкий френч. Получилось так аккуратно, что всё время любуюсь руками».',
  '«Долго выбирала между двумя красными. Попробовали оба на ногтях, и я сразу поняла, какой мой».'
];
const $ = selector => document.querySelector(selector);
const viewer = $('#viewer'), booking = $('#booking'), menu = $('#menu'), burger = $('#burger');
function toggleMenu(open) {
  burger.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}
document.addEventListener('click', event => toggleMenu(burger.contains(event.target) && !menu.classList.contains('open')));
document.addEventListener('keydown', event => {
  if(event.key==='Escape') toggleMenu(false);
  if(viewer.open && ['ArrowRight','ArrowLeft'].includes(event.key)) showPhoto(current + (event.key==='ArrowRight'?1:-1));
});
document.querySelectorAll('[data-book]').forEach(button => button.onclick = () => {
  viewer.close();
  booking.showModal();
});
for(const dialog of [viewer,booking]){
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = event => {
    if(event.target===dialog && !dialog.matches(':hover')) dialog.close();
  };
}
$('.band').innerHTML = ('<div>'+['Маникюр','Гель-лак','Дизайн','Укрепление','Френч','Нейл-арт','Нюд'].map(label=>'<svg><use href="#spark"/></svg>'+label).join('')+'</div>').repeat(3);
let current=0, review=0;
designs.forEach((name,index)=>{
  const button = document.createElement('button');
  button.innerHTML = '<img loading="lazy" alt="" src="img/'+index+'.webp">'+name;
  button.onclick = () => {showPhoto(index);viewer.showModal()};
  $('.gallery').append(button);
});
function showPhoto(index){
  current=(index+designs.length)%designs.length;
  $('#viewer img').src='img/'+current+'.webp';
  $('#viewer img').alt=designs[current];
  $('#viewer span').textContent=designs[current];
}
function showReview(index){
  review=(index+reviews.length)%reviews.length;
  $('blockquote').textContent=reviews[review];
  $('#reviews span').textContent=(review+1)+' / '+reviews.length;
}
showReview(0);
for(const [id,change] of [['#reviews',delta=>showReview(review+delta)],['#viewer',delta=>showPhoto(current+delta)]]){
  document.querySelectorAll(id+' .controls button').forEach((button,i)=>button.onclick=()=>change(i?1:-1));
  let start;
  $(id).ontouchstart=e=>start=e.touches[0];
  $(id).ontouchend=e=>{
    const touch=e.changedTouches[0], dx=touch.clientX-start.clientX;
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(touch.clientY-start.clientY)) change(dx<0?1:-1);
  };
}
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
  $('.hero').onpointermove=e=>{
    $('.art img').style.transform='rotateY('+((e.clientX/innerWidth-.5)*3)+'deg) scale(1.012)';
  };
  $('.hero').onpointerleave=()=>$('.art img').style.transform='';
}
