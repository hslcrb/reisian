import {createRoot} from 'react-dom/client';
import {History,history,type HistoryLanguage} from './history.generated';
import './history.css';
const selected=new URLSearchParams(window.location.search).get('lang');
const lang:HistoryLanguage=selected==='en'||selected==='ja'?selected:'ko';
document.documentElement.lang=lang;
const labels={ko:'통합 개발기',en:'Development history',ja:'統合開発記録'};
createRoot(document.getElementById('root')!).render(<main><header><p className="eyebrow">REISIAN / PROJECT HISTORY</p><h1>{labels[lang]}</h1><nav aria-label="Language">{(['ko','en','ja'] as const).map(key=><a key={key} lang={key} href={'?lang='+key} aria-current={key===lang?'page':undefined}>{ {ko:'한국어',en:'English',ja:'日本語'}[key] }</a>)}</nav><p className="scope">{history.title} · Source snapshot 2026-10-24</p></header><History lang={lang}/></main>);
