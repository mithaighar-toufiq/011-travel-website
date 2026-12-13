'use strict';
var KEY='tousi-011-travel-trip-v1';
var PLACES=[
{id:1,name:'Alleppey Backwaters',state:'Kerala',region:'South India',daily:3500,rating:4.7,season:'Nov–Feb',hue:160,blurb:'Houseboat canals, village life and slow water journeys.'},
{id:2,name:'Hampi Ruins',state:'Karnataka',region:'South India',daily:2200,rating:4.8,season:'Oct–Feb',hue:32,blurb:'Boulder hills and Vijayanagara-era temple ruins.'},
{id:3,name:'Jaipur Old City',state:'Rajasthan',region:'North India',daily:3000,rating:4.6,season:'Nov–Feb',hue:350,blurb:'Forts, bazaars and pink sandstone palaces.'},
{id:4,name:'Manali & Solang',state:'Himachal Pradesh',region:'North India',daily:3800,rating:4.5,season:'Mar–Jun, Oct–Dec',hue:205,blurb:'Mountain valleys, pine forests and river cafés.'},
{id:5,name:'Goa Beaches',state:'Goa',region:'West India',daily:4500,rating:4.4,season:'Nov–Feb',hue:190,blurb:'Beaches, Portuguese-era lanes and seafood shacks.'},
{id:6,name:'Rann of Kutch',state:'Gujarat',region:'West India',daily:3200,rating:4.6,season:'Nov–Feb',hue:45,blurb:'White salt desert and craft villages.'},
{id:7,name:'Darjeeling Hills',state:'West Bengal',region:'East India',daily:2800,rating:4.5,season:'Mar–May, Oct–Dec',hue:130,blurb:'Tea gardens, toy train and Himalayan views.'},
{id:8,name:'Puri & Konark',state:'Odisha',region:'East India',daily:2400,rating:4.4,season:'Oct–Feb',hue:22,blurb:'Temple coast, sunrise beach and stone chariot temple.'},
{id:9,name:'Mysuru Palace City',state:'Karnataka',region:'South India',daily:2600,rating:4.6,season:'Sep–Feb',hue:275,blurb:'Palace lights, silk, sandalwood and Chamundi hill.'},
{id:10,name:'Varanasi Ghats',state:'Uttar Pradesh',region:'North India',daily:2100,rating:4.7,season:'Nov–Feb',hue:38,blurb:'River ghats, dawn boat rides and old-city lanes.'},
{id:11,name:'Dubai City Break',state:'UAE',region:'International',daily:9500,rating:4.6,season:'Nov–Mar',hue:215,blurb:'Skylines, souks, desert safari and metro exploring.'},
{id:12,name:'Bali Island Loop',state:'Indonesia',region:'International',daily:5200,rating:4.7,season:'Apr–Oct',hue:150,blurb:'Temples, rice terraces and surf beaches.'}];
var trip=[]; // {id,days}
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function inr(n){return '₹'+Number(n).toLocaleString('en-IN')}
function scene(p){
 return '<svg viewBox="0 0 300 130" role="img" aria-label="Illustration for '+esc(p.name)+'"><rect width="300" height="130" fill="hsl('+p.hue+',55%,86%)"/><circle cx="252" cy="30" r="16" fill="#f2c14e"/>'+
 '<path d="M0 130 L70 55 L130 130 Z" fill="hsl('+p.hue+',40%,52%)"/><path d="M90 130 L175 38 L260 130 Z" fill="hsl('+p.hue+',45%,38%)"/><path d="M200 130 L262 72 L300 130 Z" fill="hsl('+p.hue+',38%,60%)"/></svg>';
}
function save(){try{localStorage.setItem(KEY,JSON.stringify({trip:trip,travellers:$('travellers').value}))}catch(e){}}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&Array.isArray(s.trip)){trip=s.trip.filter(function(t){return PLACES.some(function(p){return p.id===t.id})});if(s.travellers)$('travellers').value=s.travellers}}catch(e){}}
function show(t,c){var m=$('msg');m.textContent=t;m.className=c||''}
function render(){
 var q=$('q').value.trim().toLowerCase(),region=$('region').value,budget=Number($('budget').value),sort=$('sort').value;
 var list=PLACES.filter(function(p){return(!q||(p.name+' '+p.state).toLowerCase().includes(q))&&(!region||p.region===region)&&(!budget||p.daily<=budget)});
 list.sort(function(a,b){return sort==='costAsc'?a.daily-b.daily:sort==='costDesc'?b.daily-a.daily:sort==='name'?a.name.localeCompare(b.name):b.rating-a.rating});
 $('resultCount').textContent=list.length+' sample destination'+(list.length===1?'':'s')+' found';
 $('grid').innerHTML=list.length?list.map(function(p){
  var inTrip=trip.some(function(t){return t.id===p.id});
  return '<article class="card">'+scene(p)+'<div class="body"><span class="tag">'+esc(p.region)+'</span><span class="tag"><svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true" style="vertical-align:-2px"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" fill="currentColor"/></svg> '+p.rating+'</span>'+
  '<h3 style="margin:8px 0 4px">'+esc(p.name)+'</h3><div class="meta">'+esc(p.state)+' · Best: '+esc(p.season)+'</div><p class="meta">'+esc(p.blurb)+'</p>'+
  '<div class="cost">'+inr(p.daily)+' <span style="font-size:13px">/ day (sample est.)</span></div></div>'+
  '<div class="actions"><button data-act="add" data-id="'+p.id+'" '+(inTrip?'disabled style="opacity:.5"':'')+'>'+(inTrip?'In itinerary':'Add to itinerary')+'</button></div></article>'}).join('')
 :'<div class="empty"><h3>No destinations match</h3><p>Try a higher daily budget or a different region.</p></div>';
 renderTrip();
}
function renderTrip(){
 var travellers=Number($('travellers').value);
 if(!trip.length){$('stops').innerHTML='<div class="empty"><h3>Itinerary is empty</h3><p>Add a destination to start planning.</p></div>';$('tripTotal').innerHTML='Estimated total: <strong>₹0</strong>';return}
 $('stops').innerHTML=trip.map(function(t,i){
  var p=PLACES.find(function(x){return x.id===t.id});
  return '<div class="stop"><strong>'+(i+1)+'. '+esc(p.name)+'</strong><span class="meta">'+esc(p.state)+' · '+inr(p.daily)+'/day</span>'+
  '<div class="days"><label style="margin:0">Days</label><input type="number" min="1" max="30" value="'+t.days+'" data-days="'+p.id+'" aria-label="Days in '+esc(p.name)+'">'+
  '<button class="small ghost" data-remove="'+p.id+'">Remove</button></div></div>'}).join('');
 var totalDays=trip.reduce(function(a,t){return a+t.days},0);
 var perPerson=trip.reduce(function(a,t){var p=PLACES.find(function(x){return x.id===t.id});return a+p.daily*t.days},0);
 var validTravellers=Number.isInteger(travellers)&&travellers>=1&&travellers<=20;
 $('tripTotal').innerHTML='<strong>'+trip.length+' stop'+(trip.length===1?'':'s')+' · '+totalDays+' days</strong><br>Per person: '+inr(perPerson)+
  (validTravellers?'<br>Estimated total for '+travellers+' traveller'+(travellers===1?'':'s')+': <strong>'+inr(perPerson*travellers)+'</strong>':'<br><span class="err">Enter 1–20 travellers to see the total.</span>');
}
$('grid').addEventListener('click',function(e){
 var b=e.target.closest('button[data-act="add"]');if(!b||b.disabled)return;
 trip.push({id:Number(b.dataset.id),days:2});save();render();show('Added to itinerary (2 days — adjust on the right).','ok');
});
$('stops').addEventListener('click',function(e){
 var b=e.target.closest('button[data-remove]');if(!b)return;
 trip=trip.filter(function(t){return t.id!==Number(b.dataset.remove)});save();render();
});
$('stops').addEventListener('change',function(e){
 var input=e.target.closest('input[data-days]');if(!input)return;
 var days=Number(input.value),t=trip.find(function(x){return x.id===Number(input.dataset.days)});
 if(!Number.isInteger(days)||days<1||days>30){show('Error: days per stop must be a whole number from 1 to 30.','err');renderTrip();return}
 t.days=days;show('','');save();renderTrip();
});
$('travellers').addEventListener('input',function(){
 var v=Number(this.value);
 if(!Number.isInteger(v)||v<1||v>20)show('Error: travellers must be a whole number from 1 to 20.','err');else show('','');
 save();renderTrip();
});
$('clearTrip').addEventListener('click',function(){if(!trip.length)return show('Itinerary is already empty.','err');if(!confirm('Clear the whole itinerary?'))return;trip=[];save();render();show('Itinerary cleared.','ok')});
['q','region','budget','sort'].forEach(function(id){$(id).addEventListener('input',render);$(id).addEventListener('change',render)});
load();render();
