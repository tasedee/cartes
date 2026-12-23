// Saisie : romaji -> kana, et comparaison des réponses
(()=>{
const T={};
const add=(c,k)=>k.split(' ').forEach((x,i)=>{if(x!=='_')T[c+'aiueo'[i]]=x});
add('','あ い う え お');add('k','か き く け こ');add('g','が ぎ ぐ げ ご');add('s','さ し す せ そ');add('z','ざ じ ず ぜ ぞ');
add('t','た ち つ て と');add('d','だ ぢ づ で ど');add('n','な に ぬ ね の');add('h','は ひ ふ へ ほ');add('b','ば び ぶ べ ぼ');add('p','ぱ ぴ ぷ ぺ ぽ');
add('m','ま み む め も');add('r','ら り る れ ろ');
Object.assign(T,{ya:'や',yu:'ゆ',yo:'よ',wa:'わ',wo:'を',shi:'し',chi:'ち',tsu:'つ',fu:'ふ',ji:'じ','-':'ー',
fa:'ふぁ',fi:'ふぃ',fe:'ふぇ',fo:'ふぉ',ti:'てぃ',di:'でぃ',she:'しぇ',che:'ちぇ',je:'じぇ',wi:'うぃ',we:'うぇ',
xtsu:'っ',xa:'ぁ',xi:'ぃ',xu:'ぅ',xe:'ぇ',xo:'ぉ',xya:'ゃ',xyu:'ゅ',xyo:'ょ'});
for(const [p,k] of Object.entries({ky:'き',gy:'ぎ',sh:'し',sy:'し',j:'じ',jy:'じ',ch:'ち',ty:'ち',ny:'に',hy:'ひ',by:'び',py:'ぴ',my:'み',ry:'り'}))
  ['ゃ','ゅ','ょ'].forEach((s,i)=>T[p+'auo'[i]]=k+s);
function toKana(s,end){
  let o='',i=0;s=s.toLowerCase();
  while(i<s.length){
    let n=4;for(;n;n--){const x=s.slice(i,i+n);if(x.length===n&&Object.hasOwn(T,x)){o+=T[x];break}}
    if(n){i+=n;continue}
    const c=s[i],d=s[i+1];
    if(c==='n'){
      if(d==="'"){o+='ん';i+=2;continue}
      if(d==='n'){const e=s[i+2];
        if(e===undefined){if(end){o+='ん';i+=2;continue}o+='nn';break}
        o+='ん';i+=/[aiueoy]/.test(e)?1:2;continue}
      if((d===undefined&&end)||(d&&!/[aiueoy]/.test(d))){o+='ん';i++;continue}
    }else if(/[bcdfghjkmpqrstvwxz]/.test(c)&&(d===c||(c==='t'&&d==='c'))){o+='っ';i++;continue}
    o+=c;i++;
  }
  return o;
}
const toKata=s=>s.replace(/[\u3041-\u3096]/g,c=>String.fromCharCode(c.charCodeAt(0)+96));
const plain=h=>{const d=new DOMParser().parseFromString(h.replace(/<br\s*\/?>/gi,' '),'text/html');return d.body.textContent.trim()};
function mode(expected){
  const t=plain(expected);
  if(lectures(t))return 'hira';
  if(/^[\u3040-\u30ff\s。、！？・〜～.!?…]+$/.test(t))return /[\u30a1-\u30fa]/.test(t)&&!/[\u3041-\u3096]/.test(t)?'kata':'hira';
  return '';
}
const lectures=t=>window.LECTURES&&Object.hasOwn(window.LECTURES,t)?window.LECTURES[t].split(' '):null;
const hira=s=>s.replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const convert=(s,m,end)=>m==='kata'?toKata(toKana(s,end)):m==='hira'?toKana(s,end):s;
// réponses en français : on tolère les accords (s, x, e, quel/quelle) et les traits d'union
const souple=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/œ/g,'oe').replace(/[-’']/g,' ').split(/[\s.,;!?…]+/)
  .map(w=>w.length>2?w.replace(/[sx]$/,'').replace(/e$/,'').replace(/ll$/,'l'):w).join('');
function same(a,b,nc){
  const n=s=>{s=s.normalize('NFC');if(nc)s=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/gi,'oe');
    return s.toLowerCase().replace(/[’']/g,"'").replace(/[\s。、！？.!?…・]/g,'')};
  const l=lectures(plain(b));
  if(nc&&souple(a)&&souple(a)===souple(plain(b)))return true;
  return n(a)===n(plain(b))||!!l&&l.includes(hira(n(a)));
}
window.Saisie={toKana,mode,convert,same,plain};
})();
