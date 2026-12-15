
const rows = [
['2014Q3',100.0000,106.5152,11764.09],
['2014Q4',100.6125,105.5561,12247.15],
['2015Q1',102.8286,105.6798,12798.59],
['2015Q2',105.8679,106.8347,13133.84],
['2015Q3',110.0582,107.1452,13850.88],
['2015Q4',108.4553,104.1621,13774.34],
['2016Q1',105.3221,103.1389,13532.63],
['2016Q2',104.8501,103.4569,13318.18],
['2016Q3',102.4288,102.9169,13132.91],
['2016Q4',102.7904,104.8417,13248.16],
['2017Q1',102.7828,104.1191,13348.35],
['2017Q2',102.3784,103.3342,13309.01],
['2017Q3',102.1166,102.7409,13329.13],
['2017Q4',103.6330,103.7619,13536.68],
['2018Q1',103.4624,106.7468,13576.23],
['2018Q2',106.9013,107.7705,13970.55],
['2018Q3',111.4786,108.1080,14614.36],
['2018Q4',112.1844,109.5310,14790.89],
['2019Q1',106.7023,108.1681,14136.45],
['2019Q2',107.6614,107.8360,14253.97],
['2019Q3',106.0864,108.4802,14132.35],
['2019Q4',105.7377,107.6506,14067.91],
['2020Q1',106.4873,111.0806,14234.32],
['2020Q2',111.1600,109.1633,14989.86],
['2020Q3',110.3995,110.5325,14718.29],
['2020Q4',107.7865,108.1009,14386.99],
['2021Q1',106.5385,110.2098,14174.29],
['2021Q2',110.4280,108.8919,14412.02],
['2021Q3',111.8964,108.7195,14384.97],
['2021Q4',112.0251,111.7935,14262.77],
['2022Q1',113.8066,114.7629,14346.18],
['2022Q2',116.8106,119.1096,14564.35],
['2022Q3',119.6883,122.9155,14940.88],
['2022Q4',124.0922,124.8297,15569.45],
['2023Q1',121.4774,127.4638,15231.09],
['2023Q2',119.2695,128.6448,14867.70],
['2023Q3',122.6930,127.9600,15220.93],
['2023Q4',125.2087,129.2088,15623.17],
['2024Q1',125.7699,129.4889,15666.40],
['2024Q2',130.5176,129.0532,16181.69],
['2024Q3',128.0403,130.5079,15779.32],
['2024Q4',128.1362,131.5565,15808.06],
['2025Q1',134.1693,133.8314,16358.96],
['2025Q2',134.0565,134.2992,16517.40],
['2025Q3',133.4266,133.3276,16372.81],
['2025Q4',135.0001,133.3951,16670.44],
['2026Q1',136.6296,135.9845,16860.36],
['2026Q2',143.7358,140.8152,17553.37],
['2026Q3',146.1354,141.0795,17866.67]
].map(([period,rer,beer,rate]) => ({
  period, rer, beer, rate,
  mis: 100 * (rer / beer - 1),
  equilibrium: rate * beer / rer,
  gap: rate - rate * beer / rer
}));

const coefficients = {
  niip: 0.002307,
  rtot: -0.354207,
  tnt: -1.705249,
  rird: -0.008180,
  vix: 0.036913
};
const baseline = rows[rows.length - 1];
const fmt = (n, digits=2) => Number(n).toLocaleString('id-ID',{minimumFractionDigits:digits,maximumFractionDigits:digits});
const money = n => 'Rp' + fmt(n,2);
const signed = (n,d=4) => (n > 0 ? '+' : '') + fmt(n,d);
const statusText = n => n > 0 ? 'Undervalue' : n < 0 ? 'Overvalue' : 'Equilibrium';
const $ = id => document.getElementById(id);
let selected = baseline.period;

function activateTab(name) {
  document.querySelectorAll('.page').forEach(page => {
    const active = page.id === name;
    page.hidden = !active;
    page.classList.toggle('active', active);
  });
  document.querySelectorAll('.tab').forEach(tab => {
    const active = tab.dataset.tab === name;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-current', active ? 'page' : 'false');
  });
  history.replaceState(null,'','#' + name);
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => activateTab(button.dataset.tab)));
const initialTab = location.hash.slice(1);
activateTab(['home','theory','method','results','simulation'].includes(initialTab) ? initialTab : 'home');

function drawChart() {
  const svg = $('historyChart');
  const W=820,H=300,L=68,R=18,T=18,B=38;
  const min=95,max=150;
  const x=i=>L+i*(W-L-R)/(rows.length-1);
  const y=v=>T+(max-v)*(H-T-B)/(max-min);
  let markup='';
  [100,110,120,130,140,150].forEach(v=>{
    markup += '<line class="gridline" x1="'+L+'" x2="'+(W-R)+'" y1="'+y(v)+'" y2="'+y(v)+'"/><text class="axis-label" x="'+(L-10)+'" y="'+(y(v)+4)+'" text-anchor="end">'+v+'</text>';
  });
  [0,8,16,24,32,40,48].forEach(i=>{
    markup += '<text class="axis-label" x="'+x(i)+'" y="'+(H-10)+'" text-anchor="middle">'+rows[i].period.slice(0,4)+'</text>';
  });
  [['rer','var(--rer)'],['beer','var(--beer)']].forEach(([key,color])=>{
    markup += '<polyline fill="none" stroke="'+color+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="'+rows.map((d,i)=>x(i)+','+y(d[key])).join(' ')+'"/>';
  });
  const idx=rows.findIndex(d=>d.period===selected);
  markup += '<line class="focusline" x1="'+x(idx)+'" x2="'+x(idx)+'" y1="'+T+'" y2="'+(H-B)+'"/>';
  rows.forEach((d,i)=>{
    markup += '<circle class="chart-point" data-period="'+d.period+'" cx="'+x(i)+'" cy="'+y(d.rer)+'" r="'+(i===idx?6:3.1)+'" fill="var(--rer)"><title>'+d.period+' · RER '+fmt(d.rer,4)+'</title></circle>';
    markup += '<circle class="chart-point" data-period="'+d.period+'" cx="'+x(i)+'" cy="'+y(d.beer)+'" r="'+(i===idx?6:3.1)+'" fill="var(--beer)"><title>'+d.period+' · BEER '+fmt(d.beer,4)+'</title></circle>';
  });
  svg.innerHTML=markup;
  svg.querySelectorAll('[data-period]').forEach(point=>point.addEventListener('click',()=>selectPeriod(point.dataset.period)));
}
function renderDetail() {
  const d=rows.find(r=>r.period===selected);
  $('selectedDetail').innerHTML =
    '<div><span>PERIODE DIPILIH</span><b>'+d.period+'</b></div>'+
    '<div><span>RER / BEER</span><b>'+fmt(d.rer,4)+' / '+fmt(d.beer,4)+'</b></div>'+
    '<div><span>MISALIGNMENT</span><b class="'+(d.mis>=0?'positive':'negative')+'">'+signed(d.mis,4)+'%</b></div>'+
    '<div><span>SELISIH KURS</span><b>'+money(d.gap)+'</b></div>'+
    '<div><span>STATUS</span><b class="'+(d.mis>=0?'positive':'negative')+'">'+statusText(d.mis)+'</b></div>';
}
function selectPeriod(period) {
  selected=period;
  $('periodSelect').value=period;
  renderDetail();
  drawChart();
  renderTable();
}
function renderTable() {
  const query=$('searchPeriod').value.trim().toLowerCase();
  const filter=$('statusFilter').value;
  const filtered=rows.filter(d=>
    d.period.toLowerCase().includes(query) &&
    (filter==='all' || (filter==='under' && d.mis>0) || (filter==='over' && d.mis<0))
  );
  $('historyRows').innerHTML=filtered.map(d=>
    '<tr class="'+(d.period===selected?'chosen':'')+'">'+
    '<td><button class="period-link" data-period="'+d.period+'">'+d.period+'</button></td>'+
    '<td>'+fmt(d.rer,4)+'</td><td>'+fmt(d.beer,4)+'</td>'+
    '<td class="'+(d.mis>=0?'positive':'negative')+'">'+signed(d.mis,4)+'%</td>'+
    '<td>'+fmt(d.rate,2)+'</td><td>'+fmt(d.equilibrium,2)+'</td>'+
    '<td>'+money(d.gap)+'</td><td><span class="tag '+(d.mis>=0?'positive':'negative')+'">'+statusText(d.mis)+'</span></td></tr>'
  ).join('') || '<tr><td colspan="8">Tidak ada periode yang sesuai.</td></tr>';
  $('historyRows').querySelectorAll('[data-period]').forEach(btn=>btn.addEventListener('click',()=>selectPeriod(btn.dataset.period)));
}
rows.forEach(d=>{
  const option=document.createElement('option');
  option.value=d.period;
  option.textContent=d.period;
  $('periodSelect').append(option);
});
$('periodSelect').addEventListener('change',e=>selectPeriod(e.target.value));
$('searchPeriod').addEventListener('input',renderTable);
$('statusFilter').addEventListener('change',renderTable);
$('downloadCsv').addEventListener('click',()=>{
  const header=['Periode','Indeks_RER','Indeks_BEER','Misalignment_pct','Nilai_RER_Rp','Nilai_BEER_Rp','Selisih_Rp','Status'];
  const body=rows.map(d=>[d.period,d.rer,d.beer,d.mis,d.rate,d.equilibrium,d.gap,statusText(d.mis)].join(','));
  const blob=new Blob(['\uFEFF'+header.join(',')+'\n'+body.join('\n')],{type:'text/csv;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download='dataset_RER_BEER_2014Q3_2026Q3.csv';a.click();
  URL.revokeObjectURL(url);
});

const inputs=[
  {id:'niip',label:'NIIP relatif',unit:'poin persentase',min:-20,max:20,step:0.5,coef:coefficients.niip,log:false},
  {id:'rtot',label:'Terms of Trade relatif',unit:'persen perubahan indeks',min:-25,max:25,step:0.5,coef:coefficients.rtot,log:true},
  {id:'tnt',label:'TNT relatif',unit:'persen perubahan indeks',min:-15,max:15,step:0.5,coef:coefficients.tnt,log:true},
  {id:'rird',label:'Diferensial suku bunga riil',unit:'poin persentase',min:-4,max:4,step:0.25,coef:coefficients.rird,log:false},
  {id:'vix',label:'VIX',unit:'persen perubahan indeks VIX',min:-40,max:80,step:1,coef:coefficients.vix,log:true}
];
const changes={niip:0,rtot:0,tnt:0,rird:0,vix:0};
function renderInputs() {
  $('simInputs').innerHTML=inputs.map(s=>
    '<div class="input-block"><div class="input-title"><label for="num-'+s.id+'">'+s.label+'</label><b id="read-'+s.id+'">0'+(s.log?'%':' pp')+'</b></div>'+
    '<input class="scenario-range" id="range-'+s.id+'" type="range" min="'+s.min+'" max="'+s.max+'" step="'+s.step+'" value="0" aria-label="Slider '+s.label+'">'+
    '<div class="range-meta"><span>'+s.min+'</span><small>'+s.unit+'</small><span>+'+s.max+'</span></div>'+
    '<input class="scenario-number" id="num-'+s.id+'" type="number" min="'+s.min+'" max="'+s.max+'" step="'+s.step+'" value="0" aria-label="Angka perubahan '+s.label+'"></div>'
  ).join('');
  inputs.forEach(s=>{
    $('range-'+s.id).addEventListener('input',e=>setScenario(s.id,Number(e.target.value)));
    $('num-'+s.id).addEventListener('change',e=>{
      const v=Number(e.target.value);
      setScenario(s.id,Number.isFinite(v)?Math.max(s.min,Math.min(s.max,v)):0);
    });
  });
}
function setScenario(id,value) {
  const spec=inputs.find(s=>s.id===id);
  changes[id]=value;
  $('range-'+id).value=String(value);
  $('num-'+id).value=String(value);
  $('read-'+id).textContent=(value>0?'+':'')+fmt(value,2)+(spec.log?'%':' pp');
  calculateScenario();
}
function calculateScenario() {
  const effects=inputs.map(s=>s.coef*(s.log?Math.log1p(changes[s.id]/100):changes[s.id]));
  const logShift=effects.reduce((a,b)=>a+b,0);
  const beer=baseline.beer*Math.exp(logShift);
  const eq=baseline.rate*beer/baseline.rer;
  const mis=100*(baseline.rer/beer-1);
  $('simBeer').textContent=fmt(beer,4);
  $('simRate').textContent=money(eq);
  $('simMis').textContent=signed(mis,4)+'%';
  $('simMis').className=mis>=0?'positive':'negative';
  $('simStatus').textContent=statusText(mis)+' berdasarkan estimasi titik';
  $('simChange').textContent=signed(100*Math.expm1(logShift),3)+'%';
  $('contributions').innerHTML=inputs.map((s,i)=>{
    const value=100*Math.expm1(effects[i]);
    const width=Math.min(48,Math.abs(value)*2);
    return '<div class="contribution"><div><span>'+s.label+'</span><b class="'+(value>=0?'positive':'negative')+'">'+signed(value,3)+'%</b></div><div class="contribution-track"><i style="width:'+width+'%;'+(value<0?'margin-left:calc(50% - '+width+'%)':'margin-left:50%')+'"></i></div></div>';
  }).join('');
}
$('resetSim').addEventListener('click',()=>{
  inputs.forEach(s=>setScenario(s.id,0));
});
renderInputs();
selectPeriod(baseline.period);
calculateScenario();
