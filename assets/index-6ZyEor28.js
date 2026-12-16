(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[{month:`Июнь`,warm:92,hot:9},{month:`Июль`,warm:127,hot:14},{month:`Август`,warm:176,hot:18}],t={warm:{label:`Тёплые контакты`,stages:[64,18,7]},hot:{label:`Горячие заявки`,stages:[82,61,43]}},n=[`Начали диалог`,`Оформили заказ или внесли деньги`,`Полностью оплатили за 14 дней`],r=.15;function i(e){let t=document.querySelector(e);if(!t)throw Error(`Отсутствует элемент ${e}`);return t}var a=new Intl.NumberFormat(`ru-RU`,{maximumFractionDigits:1}),o=new Intl.NumberFormat(`ru-RU`,{style:`percent`,maximumFractionDigits:0});i(`[data-hero-staff]`).innerHTML=`
  <h2>Штат для обычного потока <small>7 дней в неделю</small></h2>
  <dl>
    <div><dt>в ежедневной смене</dt><dd>7</dd></div>
    <div><dt>в штате на 5/2</dt><dd>10</dd></div>
    <div><dt>в штате с резервом</dt><dd>12</dd></div>
  </dl>`;function s(e,t,n,r,i){for(let{value:a,label:o}of n){let n=document.createElement(`label`),s=document.createElement(`input`),c=document.createElement(`span`);s.type=`radio`,s.name=t,s.value=a,s.checked=a===r,s.addEventListener(`change`,()=>i(a)),c.textContent=o,n.append(s,c),e.append(n)}i(r)}var c=i(`[data-demand-kpis]`),l=i(`[data-chart]`),u=e[0],d=200;s(i(`[data-periods]`),`period`,e.map(e=>({value:e.month,label:e.month})),`Август`,t=>{let n=e.find(e=>e.month===t),r=n.warm/u.warm-1;c.innerHTML=`
      <div><strong>${n.warm}</strong><span>Тёплых контактов в день</span></div>
      <div><strong>${n.hot}</strong><span>Горячих заявок в день</span></div>
      <div class="growth"><strong>${r?`+${o.format(r)}`:`Июнь`}</strong>
        <span>${r?`Рост тёплого потока к июню`:`Базовый месяц сравнения`}</span></div>`,l.innerHTML=`
      <div class="chart-caption"><span><i class="swatch warm"></i>Тёплые контакты</span><span><i class="swatch hot"></i>Горячие заявки</span><small>За день</small></div>
      <div class="plot">
        <div class="axis" aria-hidden="true"><span>200</span><span>150</span><span>100</span><span>50</span><span>0</span></div>
        <ul class="groups" aria-label="Обращения по месяцам на общей шкале">
          ${e.map(e=>`
            <li class="${e.month===t?`selected`:``}">
              <span class="sr-only">${e.month}${e.month===t?`, выбранный месяц`:``}: тёплые ${e.warm}, горячие ${e.hot}.</span>
              <div class="bars" aria-hidden="true">
                <span class="bar warm" style="--height:${e.warm/d*100}%"><b>${e.warm}</b></span>
                <span class="bar hot" style="--height:${e.hot/d*100}%"><b>${e.hot}</b></span>
              </div>
              <span class="month" aria-hidden="true">${e.month}</span>
            </li>`).join(``)}
        </ul>
      </div>
      <p class="chart-note">Соотношение тёплых контактов к горячим заявкам за выбранный месяц — ${a.format(n.warm/n.hot)} к 1.</p>`});var f=i(`[data-funnel]`);s(i(`[data-funnel-options]`),`funnel`,[{value:`warm`,label:t.warm.label},{value:`hot`,label:t.hot.label}],`hot`,e=>{f.innerHTML=n.map((n,r)=>{let i=t[e].stages[r];return`<li><div><span>${n}</span><strong>${i}%</strong></div>
        <div class="funnel-track" aria-hidden="true"><span style="--width:${i}%"></span></div></li>`}).join(``)}),i(`[data-shift-assumptions]`).textContent=`Обычный день требует 48 полезных часов. Один менеджер даёт около 7 часов за смену.`,i(`[data-staffing]`).innerHTML=`
  <div><dt>График 5/2</dt><dd>10 чел.</dd></div>
  <div><dt>График 5/2 с резервом</dt><dd>12 чел.</dd></div>
  <div><dt>При 6 сменах на человека в неделю</dt><dd>9 чел.</dd></div>`,i(`[data-method]`).innerHTML=`
  <p>Делим 48 на 7 и округляем ${a.format(48/7)} вверх до 7 менеджеров в день. За 7 дней это 49 смен.</p>
  <p>7 полезных часов за смену — допущение для своей команды. У подрядчика зафиксировано 6,2 часа активности на менеджера в день.</p>
  <p>На 5/2 делим 49 на 5 и округляем вверх до 10. Если из-за отпусков и болезней недоступны ${o.format(r)} смен (допущение), одна штатная единица покрывает в среднем ${(5*(1-r)).toLocaleString(`ru-RU`)} смены. С округлением получаем 12 человек.</p>
  <p>При 6 сменах расчёт по часам даёт 8 человек, но для 7 полных смен ежедневно нужны 9: 49 ÷ 6 с округлением вверх. Пики вебинаров в модель обычного дня не входят.</p>`;var p=i(`#managers`),m=i(`[data-managers]`),h=i(`[data-outcome]`),g=i(`[data-slider-target]`),_=Number(p.min),v=Number(p.max);g.style.setProperty(`--target`,`${(7-_)/(v-_)*100}%`),g.textContent=`7 · минимум`;var y={shortage:`Дефицит`,balance:`Баланс`,reserve:`Резерв`};function b(){let e=p.valueAsNumber,t=function(e){let t=e*7,n=t-48,r=t<48?`shortage`:e===7?`balance`:`reserve`;return{capacity:t,difference:n,perManager:48/e,utilization:48/t,status:r}}(e),n=t.difference<0?`Не хватает ${Math.abs(t.difference)} ч до дневной нормы`:`Запас ${t.difference} ч сверх дневной нормы`;m.textContent=String(e);let r=(e-_)/(v-_);p.style.setProperty(`--progress`,`${r*100}%`),h.dataset.status=t.status,h.innerHTML=`
    <div class="status-line"><strong>${y[t.status]}</strong><span>${n}</span></div>
    <dl>
      <div><dt>Нагрузка на человека</dt><dd>${a.format(t.perManager)} ч</dd></div>
      <div><dt>Ёмкость смены</dt><dd>${t.capacity} ч</dd></div>
      <div><dt>Загрузка</dt><dd>${o.format(t.utilization)}</dd></div>
    </dl>`}p.addEventListener(`input`,b),b();