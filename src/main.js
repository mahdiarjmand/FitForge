
import {groups,weights,bodyweight,days} from './data.js';
import './style.css';
const all=[...weights,...bodyweight], done=JSON.parse(localStorage.getItem('ff-done')||'{}');
let active='home', selectedDay=0, selectedEx=null, filter='all';
const $=s=>document.querySelector(s);
const save=()=>localStorage.setItem('ff-done',JSON.stringify(done));
const group=id=>groups.find(g=>g.id===id);
const exCard=e=>`<article class="exercise" data-id="${e.id}"><div class="exicon" style="--c:${group(e.group).color}">${group(e.group).icon}</div><div class="exinfo"><b>${e.fa}</b><span>${e.en}</span><small>${e.target} · ${e.level}</small></div><button class="check ${done[e.id]?'checked':''}" data-check="${e.id}">${done[e.id]?'✓':'○'}</button></article>`;
function shell(){ $('#app').innerHTML=`<div class="app"><header><div><span class="eyebrow">TRAIN SMART. LOOK GREAT.</span><h1>Fit<span>Forge</span></h1></div><div class="avatar">FF</div></header><main id="view"></main><nav><button data-tab="home">⌂<small>خانه</small></button><button data-tab="plan">▦<small>برنامه</small></button><button data-tab="stats">▥<small>آمار</small></button><button data-tab="settings">⚙<small>تنظیمات</small></button></nav></div>`; render();}
function render(){
 document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===active));
 const v=$('#view');
 if(active==='home') v.innerHTML=`<section class="hero"><div><span class="pill">برنامه هفتگی شما</span><h2>قوی‌تر شو،<br>هوشمندانه تمرین کن.</h2><p>۷ گروه عضلانی · ۶ جلسه اصلی · ۱ روز تکمیلی</p><button class="primary" data-go="plan">مشاهده برنامه <b>←</b></button></div><div class="heroart">💪</div></section><div class="sectionhead"><h3>تقسیم‌بندی هفته</h3><span>۷ روز</span></div><div class="weekgrid">${days.map((d,i)=>`<button class="daytile" data-day="${i}"><small>${d.name}</small><b>${d.type}</b><span>${d.ids.length} حرکت</span></button>`).join('')}</div><div class="sectionhead"><h3>گروه‌های عضلانی</h3><span>۷ ناحیه</span></div><div class="groups">${groups.map(g=>`<div class="group" style="--c:${g.color}"><i>${g.icon}</i><b>${g.fa}</b><small>${g.en}</small></div>`).join('')}</div>`;
 if(active==='plan') v.innerHTML=`<div class="sectionhead"><h2>برنامه هفتگی</h2><span>FULL BODY</span></div><div class="daylist">${days.map((d,i)=>`<button class="dayrow" data-day="${i}"><span class="daynum">${i+1}</span><span><b>${d.name} — ${d.type}</b><small>${d.kind==='weight'?'دمبل و هالتر EZ':d.kind==='body'?'بدون تجهیزات':'حرکات تکمیلی'} · ${d.ids.length} حرکت</small></span><strong>←</strong></button>`).join('')}</div><p class="note">روز هفتم برای انتخاب حرکات باقی‌مانده است و الزاماً جلسه سنگین نیست.</p>`;
 if(active==='stats'){let count=Object.values(done).filter(Boolean).length;v.innerHTML=`<div class="sectionhead"><h2>آمار و پیشرفت</h2><span>ثبت محلی</span></div><div class="statbox"><strong>${count}</strong><span>حرکت تکمیل‌شده</span><div class="bar"><i style="width:${Math.min(100,count/all.length*100)}%"></i></div><small>${all.length} حرکت در بانک حرکات</small></div><div class="sectionhead"><h3>پیشرفت بر اساس گروه عضلانی</h3></div>${groups.map(g=>{let arr=all.filter(e=>e.group===g.id),n=arr.filter(e=>done[e.id]).length;return `<div class="progressrow"><span>${g.fa}</span><div class="bar"><i style="width:${n/arr.length*100}%;background:${g.color}"></i></div><small>${n}/${arr.length}</small></div>`}).join('')}`;
 if(active==='settings')v.innerHTML=`<div class="sectionhead"><h2>تنظیمات</h2></div><div class="setting"><b>FitForge v1.0.0</b><span>برنامه تمرینی آفلاین</span></div><div class="setting"><b>ذخیره‌سازی</b><span>اطلاعات تمرین روی همین دستگاه ذخیره می‌شود.</span></div><button class="danger" id="reset">پاک کردن سوابق تمرین</button><p class="note">این برنامه ابزار ثبت تمرین است و جایگزین ارزیابی مربی یا متخصص پزشکی نیست.</p>`;
}
function dayView(i){selectedDay=i;const d=days[i], list=d.ids.map(id=>all.find(e=>e.id===id)).filter(Boolean);$('#view').innerHTML=`<button class="back" data-back>← بازگشت</button><div class="sectionhead"><div><small>${d.name}</small><h2>${d.type}</h2></div><span>${list.length} حرکت</span></div><div class="daymeta">${d.kind==='weight'?'دمبل و هالتر EZ':d.kind==='body'?'کالیستنیکس بدون تجهیزات':'انتخابی و تکمیلی'}</div>${list.map(exCard).join('')}<div class="trainingtip"><b>راهنمای شدت</b><p>برای شروع ۲ تا ۳ ست با ۱ تا ۳ تکرار ذخیره (RIR) انجام بده. همه ست‌ها را تا ناتوانی کامل نبر. بین ست‌ها ۶۰ تا ۱۲۰ ثانیه استراحت کن.</p></div>`;}
function exerciseView(id){let e=all.find(x=>x.id===id);selectedEx=id;$('#view').innerHTML=`<button class="back" data-back>← بازگشت</button><div class="exercisehero"><div class="bigicon" style="--c:${group(e.group).color}">${group(e.group).icon}</div><span class="pill">${group(e.group).fa}</span><h2>${e.fa}</h2><h3>${e.en}</h3></div><div class="detailgrid"><div><small>عضله هدف</small><b>${e.target}</b></div><div><small>سطح</small><b>${e.level}</b></div><div><small>ست پیشنهادی</small><b>${e.sets}</b></div><div><small>تکرار / زمان</small><b>${e.reps}</b></div><div><small>تجهیزات</small><b>${e.gear}</b></div></div><div class="trainingtip"><b>نکته اجرا</b><p>حرکت را با دامنه کنترل‌شده اجرا کن، از تاب دادن بدن و درد مفصلی اجتناب کن و بخش منفی حرکت را آهسته انجام بده.</p></div><button class="primary full" id="toggleDone">${done[id]?'لغو ثبت انجام حرکت':'ثبت انجام حرکت'}</button>`;}
document.addEventListener('click',e=>{
 let t=e.target.closest('button');if(!t)return;
 if(t.dataset.tab){active=t.dataset.tab;render();return;}
 if(t.dataset.go){active=t.dataset.go;render();return;}
 if(t.dataset.day!==undefined){dayView(+t.dataset.day);return;}
 if(t.dataset.check){exerciseView(t.dataset.check);return;}
 if(t.closest('.exercise')&&!t.dataset.check){exerciseView(t.closest('.exercise').dataset.id);return;}
 if(t.hasAttribute('data-back')){active='plan';render();return;}
 if(t.id==='toggleDone'){done[selectedEx]=!done[selectedEx];save();exerciseView(selectedEx);return;}
 if(t.id==='reset'){if(confirm('سوابق تمرین پاک شود؟')){Object.keys(done).forEach(k=>delete done[k]);save();render();}return;}
});
shell();
