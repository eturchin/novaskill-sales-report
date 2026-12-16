import '@fontsource-variable/onest';
import './styles.css';
import {
  alternativeHourlyMinimum, alternativeShifts, alternativeStaff, baseStaff, daysOpen, demandHours,
  funnels, hoursPerShift, periods, regularShifts, requiredInShift, reserveStaff, simulateShift,
  stages, unavailableShare, weeklySlots,
} from './model';

function find<T extends HTMLElement = HTMLElement>(selector: string) {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Отсутствует элемент ${selector}`);
  return element;
}

const decimal = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });
const percent = new Intl.NumberFormat('ru-RU', { style: 'percent', maximumFractionDigits: 0 });

find('[data-hero-staff]').innerHTML = `
  <h2>Штат для обычного потока <small>${daysOpen} дней в неделю</small></h2>
  <dl>
    <div><dt>в ежедневной смене</dt><dd>${requiredInShift}</dd></div>
    <div><dt>в штате на 5/2</dt><dd>${baseStaff}</dd></div>
    <div><dt>в штате с резервом</dt><dd>${reserveStaff}</dd></div>
  </dl>`;

function bindSegments<Value extends string>(
  container: HTMLElement,
  name: string,
  options: ReadonlyArray<{ value: Value; label: string }>,
  initial: Value,
  render: (value: Value) => void,
) {
  for (const { value, label } of options) {
    const wrapper = document.createElement('label');
    const radio = document.createElement('input');
    const caption = document.createElement('span');
    radio.type = 'radio';
    radio.name = name;
    radio.value = value;
    radio.checked = value === initial;
    radio.addEventListener('change', () => render(value));
    caption.textContent = label;
    wrapper.append(radio, caption);
    container.append(wrapper);
  }
  render(initial);
}

const kpis = find('[data-demand-kpis]');
const chart = find('[data-chart]');
const previous = periods[0];
const chartMaximum = 200;

bindSegments(
  find('[data-periods]'), 'period',
  periods.map((period) => ({ value: period.month, label: period.month })), 'Август',
  (month) => {
    const current = periods.find((period) => period.month === month)!;
    const change = current.warm / previous.warm - 1;
    kpis.innerHTML = `
      <div><strong>${current.warm}</strong><span>Тёплых контактов в день</span></div>
      <div><strong>${current.hot}</strong><span>Горячих заявок в день</span></div>
      <div class="growth"><strong>${change ? `+${percent.format(change)}` : 'Июнь'}</strong>
        <span>${change ? 'Рост тёплого потока к июню' : 'Базовый месяц сравнения'}</span></div>`;

    chart.innerHTML = `
      <div class="chart-caption"><span><i class="swatch warm"></i>Тёплые контакты</span><span><i class="swatch hot"></i>Горячие заявки</span><small>За день</small></div>
      <div class="plot">
        <div class="axis" aria-hidden="true"><span>200</span><span>150</span><span>100</span><span>50</span><span>0</span></div>
        <ul class="groups" aria-label="Обращения по месяцам на общей шкале">
          ${periods.map((period) => `
            <li class="${period.month === month ? 'selected' : ''}">
              <span class="sr-only">${period.month}${period.month === month ? ', выбранный месяц' : ''}: тёплые ${period.warm}, горячие ${period.hot}.</span>
              <div class="bars" aria-hidden="true">
                <span class="bar warm" style="--height:${period.warm / chartMaximum * 100}%"><b>${period.warm}</b></span>
                <span class="bar hot" style="--height:${period.hot / chartMaximum * 100}%"><b>${period.hot}</b></span>
              </div>
              <span class="month" aria-hidden="true">${period.month}</span>
            </li>`).join('')}
        </ul>
      </div>
      <p class="chart-note">Соотношение тёплых контактов к горячим заявкам за выбранный месяц — ${decimal.format(current.warm / current.hot)} к 1.</p>`;
  },
);

const funnel = find('[data-funnel]');
bindSegments(
  find('[data-funnel-options]'), 'funnel',
  [
    { value: 'warm', label: funnels.warm.label },
    { value: 'hot', label: funnels.hot.label },
  ], 'hot',
  (type) => {
    funnel.innerHTML = stages.map((stage, index) => {
      const count = funnels[type].stages[index];
      return `<li><div><span>${stage}</span><strong>${count}%</strong></div>
        <div class="funnel-track" aria-hidden="true"><span style="--width:${count}%"></span></div></li>`;
    }).join('');
  },
);

find('[data-shift-assumptions]').textContent =
  `Обычный день требует ${demandHours} полезных часов. Один менеджер даёт около ${hoursPerShift} часов за смену.`;
find('[data-staffing]').innerHTML = `
  <div><dt>График 5/2</dt><dd>${baseStaff} чел.</dd></div>
  <div><dt>График 5/2 с резервом</dt><dd>${reserveStaff} чел.</dd></div>
  <div><dt>При 6 сменах на человека в неделю</dt><dd>${alternativeStaff} чел.</dd></div>`;
find('[data-method]').innerHTML = `
  <p>Делим ${demandHours} на ${hoursPerShift} и округляем ${decimal.format(demandHours / hoursPerShift)} вверх до ${requiredInShift} менеджеров в день. За ${daysOpen} дней это ${weeklySlots} смен.</p>
  <p>${hoursPerShift} полезных часов за смену — допущение для своей команды. У подрядчика зафиксировано 6,2 часа активности на менеджера в день.</p>
  <p>На 5/2 делим ${weeklySlots} на ${regularShifts} и округляем вверх до ${baseStaff}. Если из-за отпусков и болезней недоступны ${percent.format(unavailableShare)} смен (допущение), одна штатная единица покрывает в среднем ${(regularShifts * (1 - unavailableShare)).toLocaleString('ru-RU')} смены. С округлением получаем ${reserveStaff} человек.</p>
  <p>При ${alternativeShifts} сменах расчёт по часам даёт ${alternativeHourlyMinimum} человек, но для ${requiredInShift} полных смен ежедневно нужны ${alternativeStaff}: ${weeklySlots} ÷ ${alternativeShifts} с округлением вверх. Пики вебинаров в модель обычного дня не входят.</p>`;

const slider = find<HTMLInputElement>('#managers');
const managers = find('[data-managers]');
const outcome = find('[data-outcome]');
const sliderTarget = find('[data-slider-target]');
const sliderMin = Number(slider.min);
const sliderMax = Number(slider.max);
sliderTarget.style.setProperty('--target', `${(requiredInShift - sliderMin) / (sliderMax - sliderMin) * 100}%`);
sliderTarget.textContent = `${requiredInShift} · минимум`;
const statusNames = { shortage: 'Дефицит', balance: 'Баланс', reserve: 'Резерв' };

function renderShift() {
  const count = slider.valueAsNumber;
  const scenario = simulateShift(count);
  const detail = scenario.difference < 0
    ? `Не хватает ${Math.abs(scenario.difference)} ч до дневной нормы`
    : `Запас ${scenario.difference} ч сверх дневной нормы`;

  managers.textContent = String(count);
  const progress = (count - sliderMin) / (sliderMax - sliderMin);
  slider.style.setProperty('--progress', `${progress * 100}%`);
  outcome.dataset.status = scenario.status;
  outcome.innerHTML = `
    <div class="status-line"><strong>${statusNames[scenario.status]}</strong><span>${detail}</span></div>
    <dl>
      <div><dt>Нагрузка на человека</dt><dd>${decimal.format(scenario.perManager)} ч</dd></div>
      <div><dt>Ёмкость смены</dt><dd>${scenario.capacity} ч</dd></div>
      <div><dt>Загрузка</dt><dd>${percent.format(scenario.utilization)}</dd></div>
    </dl>`;
}

slider.addEventListener('input', renderShift);
renderShift();
