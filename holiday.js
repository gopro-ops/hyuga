// 공휴일·급여일 — 명세서.html, 사원관리.html 함께 씀 (LUNAR 표는 해마다 바뀌는 휴일, 2031년부터는 추가 필요)
// 급여일: 다음 달 5일. 토·일·공휴일(대체공휴일 포함)이면 그 전 평일
const LUNAR = {   // 설·추석(당일, 앞뒤 하루씩 함께 쉼)·부처님오신날·선거일 — 해마다 날짜가 바뀌는 휴일
  2025: { 설: '01-29', 추석: '10-06', 부처: '05-05', 기타: ['01-27', '06-03'] },
  2026: { 설: '02-17', 추석: '09-25', 부처: '05-24', 기타: ['06-03'] },
  2027: { 설: '02-07', 추석: '09-15', 부처: '05-13', 기타: [] },
  2028: { 설: '01-26', 추석: '10-03', 부처: '05-02', 기타: ['04-12'] },
  2029: { 설: '02-13', 추석: '09-22', 부처: '05-20', 기타: [] },
  2030: { 설: '02-03', 추석: '09-12', 부처: '05-09', 기타: ['06-03'] },
};
const HOLI_CACHE = {};
function holidays(y) {   // y년 쉬는 날 Set('YYYY-MM-DD')
  if (HOLI_CACHE[y]) return HOLI_CACHE[y];
  const p2 = n => String(n).padStart(2, '0'), key = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const D = s => new Date(`${y}-${s}T00:00`), add = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const H = new Set(), L = LUNAR[y] || { 기타: [] };
  const fixed = ['01-01', '03-01', '05-05', '06-06', '08-15', '10-03', '10-09', '12-25'].map(D);
  const lunar3 = [L.설, L.추석].filter(Boolean).map(s => [-1, 0, 1].map(n => add(D(s), n)));
  [...fixed, ...lunar3.flat(), ...(L.부처 ? [D(L.부처)] : []), ...L.기타.map(D)].forEach(d => H.add(key(d)));
  const sub = d => { let x = add(d, 1); while (x.getDay() === 0 || x.getDay() === 6 || H.has(key(x))) x = add(x, 1); H.add(key(x)); };
  // 대체공휴일: 3·1절·어린이날·광복절·개천절·한글날·성탄절·부처님오신날은 토·일과 겹치면(어린이날은 다른 휴일도), 설·추석은 일요일이나 다른 휴일과 겹치면
  const one = [D('03-01'), D('05-05'), D('08-15'), D('10-03'), D('10-09'), D('12-25'), ...(L.부처 ? [D(L.부처)] : [])];
  const cnt = {}; [...fixed, ...lunar3.flat(), ...(L.부처 ? [D(L.부처)] : [])].forEach(d => cnt[key(d)] = (cnt[key(d)] || 0) + 1);
  one.forEach((d, i) => { if (d.getDay() === 0 || d.getDay() === 6 || (i === 1 && cnt[key(d)] > 1)) sub(d); });   // 다른 휴일과 겹칠 때는 어린이날만
  lunar3.forEach(g => { if (g.some(d => d.getDay() === 0 || cnt[key(d)] > 1)) sub(g[2]); });
  return HOLI_CACHE[y] = H;
}
function payday(y, m) {   // y년 m월 5일 기준 실제 지급일 [년, 월, 일]
  const p2 = n => String(n).padStart(2, '0');
  const d = new Date(y, m - 1, 5);
  const off = x => x.getDay() === 0 || x.getDay() === 6 || holidays(x.getFullYear()).has(`${x.getFullYear()}-${p2(x.getMonth() + 1)}-${p2(x.getDate())}`);
  while (off(d)) d.setDate(d.getDate() - 1);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()];
}
