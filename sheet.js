(function(){
const $g=id=>document.getElementById('ehtc-'+id);
{const ex=$g('exp'),im=$g('imp');if(ex&&!$g('gtab')){const sel=document.createElement('select');sel.className='sub';sel.id='ehtc-gtab';sel.setAttribute('aria-label','ハンターのタブ');const b1=document.createElement('button');b1.type='button';b1.className='sub';b1.id='ehtc-gload';b1.textContent='読み込む';const b2=document.createElement('button');b2.type='button';b2.className='sub';b2.id='ehtc-gsave';b2.textContent='このタブに保存';ex.parentNode.insertBefore(sel,ex);ex.parentNode.insertBefore(b1,ex);ex.parentNode.insertBefore(b2,ex);ex.hidden=true;if(im)im.hidden=true}}
const val=k=>{const e=$g(k);return e?e.value:''};
const txt=k=>{const e=$g(k);if(!e||!e.value)return '';const o=e.selectedOptions&&e.selectedOptions[0];return o?o.text:e.value};
function busy(b){['gload','gsave'].forEach(k=>$g(k).disabled=b)}
function tabs(sel){google.script.run.withSuccessHandler(r=>{const e=$g('gtab');e.innerHTML=r.tabs.map(t=>'<option>'+t.replace(/[<&]/g,'')+'</option>').join('');e.value=sel||r.active;if(!e.value&&r.tabs.length)e.value=r.tabs[0];if(!sel)doLoad(true)}).getTabs()}
function doLoad(quiet){const t=$g('gtab').value;if(!t)return;busy(true);google.script.run.withSuccessHandler(j=>{busy(false);let o={};try{o=j?JSON.parse(j):{}}catch(x){}EHTC.load(o);if(!quiet)EHTC.alert('「'+t+'」を読み込みました')}).withFailureHandler(er=>{busy(false);EHTC.alert('読み込めませんでした：'+er.message)}).getData(t)}
function ask(msg,ok){let o=document.getElementById('gs-ask');if(!o){o=document.createElement('div');o.id='gs-ask';o.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;z-index:9999;font-family:inherit';o.innerHTML='<div style="background:#fff;color:#222;border-radius:14px;padding:20px 22px;max-width:420px;box-shadow:0 8px 30px rgba(0,0,0,.25);font-size:15px;line-height:1.6"><div id="gs-askm" style="margin-bottom:16px;font-weight:700"></div><div style="display:flex;gap:10px;justify-content:flex-end"><button type="button" id="gs-no" style="padding:8px 16px;border-radius:10px;border:1px solid #ccc;background:#f3f4f6;font:inherit;cursor:pointer">やめる</button><button type="button" id="gs-yes" style="padding:8px 16px;border-radius:10px;border:0;background:#e0507a;color:#fff;font:inherit;font-weight:700;cursor:pointer">上書きする</button></div></div>';document.body.appendChild(o)}
 document.getElementById('gs-askm').textContent=msg;o.style.display='flex';
 document.getElementById('gs-no').onclick=()=>{o.style.display='none'};
 document.getElementById('gs-yes').onclick=()=>{o.style.display='none';ok()}}
function summary(){
 const L=window.ehtcLast||{},T=L.tot||{},C=L.cnt||{};const num=x=>x==null||x===''?'':x;
 const job=val('j4')||val('j3')||val('j2')||val('job');
 const tr=[['qk','クイックン'],['tr_da','ダブルアタック'],['tr_cu','カーズ'],['tr_st','ストーンスキン'],['tr_pe','ペネトレーション'],['tr_vi','バイタル'],['tr_si','第六感'],['tr_fi','ファインディング'],['tr_ri','リッチ'],['tr_wi','ウィズダム']].map(([k,l])=>{const m=/Lv(\d)/.exec(val(k));return m?l+m[1]:''}).filter(Boolean).join('・');
 const vt=Object.keys(C).filter(k=>/^美徳-/.test(k)&&C[k]>0).sort((a,b)=>C[b]-C[a]).map(k=>({'献身':'◆','正義':'Π','名誉':'♛','慈悲':'♥','霊性':'✚'}[k.slice(3)]||'')+k.slice(3)+C[k]).join('・');
 const pet=val('pr')?[val('pr')+'級',val('ps')?val('ps')+(val('psl')?' Lv'+val('psl'):''):'',val('pt')?val('pt')+(val('ptl')?' Lv'+val('ptl'):''):''].filter(Boolean).join('\n'):'';
 const peq=['蹄鉄','鞍','手綱'].map((p,i)=>val('q'+i+'s')?p+'　'+val('q'+i+'s')+((val('q'+i+'r')||val('q'+i+'e'))?' '+(val('q'+i+'r')||'')+(val('q'+i+'e')?'+'+String(val('q'+i+'e')).replace(/^\+/,''):''):''):'').filter(Boolean).join('\n');
 const head=txt('rk1');
 const uq=[val('u1'),val('u2')].filter(Boolean).join(' / ');
 const op=k=>num(T[k]);
 return [val('name'),job,val('task'),val('pers'),val('rar'),tr,vt,pet,peq,val('wp'),head,uq,
  L.spd==null?'':Math.round(L.spd*1000)/1000,num(L.lack),op('致命打率'),op('回避率'),op('被ダメ25%カット率'),op('全体攻撃力'),op('致命被害'),op('霊長類'),op('悪魔類'),op('動物類'),op('アンデッド類'),op('ボス類'),op('体力'),op('吸血'),val('job')];
}
function doSave(){const t=$g('gtab').value;if(!t)return;busy(true);google.script.run.withSuccessHandler(j=>{busy(false);if(j)ask('「'+t+'」を上書きしますか？',()=>doSave2(t));else doSave2(t)}).withFailureHandler(er=>{busy(false);EHTC.alert('保存できませんでした：'+er.message)}).getData(t)}
function doSave2(t){const st=EHTC.get();const sum=summary();
 busy(true);google.script.run.withSuccessHandler(nt=>{busy(false);tabs(nt);EHTC.alert('「'+nt+'」に保存しました')}).withFailureHandler(er=>{busy(false);EHTC.alert('保存できませんでした：'+er.message)}).saveData(t,JSON.stringify(st),sum)}
$g('gload').addEventListener('click',()=>doLoad(false));
$g('gsave').addEventListener('click',doSave);
tabs();
})();
