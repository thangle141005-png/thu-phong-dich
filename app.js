{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const main=$('#noi-dung');
const doc=(k,d)=>{try{return JSON.parse(localStorage.getItem('tpd-'+k))??d}catch{return d}};
const ghi=(k,v)=>{try{localStorage.setItem('tpd-'+k,JSON.stringify(v));return true}catch{return false}};
let tt;const bao=s=>{const t=$('#toast');t.textContent=s;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
const chep=(s,ok)=>{const loi=()=>bao('Trình duyệt chặn sao chép. Hãy bôi đen rồi chép tay.');try{navigator.clipboard.writeText(s).then(()=>bao(ok),loi)}catch{loi()}};
const boDau=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase();
const han=s=>`<span class="han" lang="zh-Hant">${s}</span>`;
/* vẽ quẻ: bits từ dưới lên nên khi vẽ thì đảo lại */
const vach=(c,x='')=>`<i class="${c==='1'?'d':'a'} ${x}"></i>`;
const hx=(b,c='')=>`<span class="hx ${c}" aria-hidden="true">${[...b].reverse().map((v,i)=>vach(v,b.length===6&&i===3?'cach':'')).join('')}</span>`;
const lat=(b,i)=>b.slice(0,i)+(b[i]==='1'?'0':'1')+b.slice(i+1);
const ho=b=>b.slice(1,4)+b.slice(2,5), dao=b=>[...b].reverse().join(''), doi=b=>[...b].map(v=>v==='1'?'0':'1').join('');
const VT=['Sơ','Nhị','Tam','Tứ','Ngũ','Thượng'];
const tenHao=(b,i)=>{const l=b[i]==='1'?'Cửu':'Lục';return i===0||i===5?`${VT[i]} ${l}`:`${l} ${VT[i]}`};
const dv=(b,i)=>(b[i]==='1')===(i%2===0), ung=(b,i)=>b[i]!==b[(i+3)%6];
const lienQue=(q,p)=>`<a class="lien" href="#que-${q.n}">${hx(q.b,'c')}<span><b>${q.ten}</b><small>${p}</small></span></a>`;
const donTheoBit=b=>Object.values(DON).find(d=>d.b===b);
const homNay=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};

let daHoc=new Set(doc('hoc',[]));
let so=doc('so',[]);
const tiep=()=>BAI.find(b=>!daHoc.has(b.n))||BAI[24];

/* ---------- hình minh họa ---------- */
const taiji=(s=220)=>`<svg viewBox="-102 -102 204 204" width="${s}" role="img" aria-label="Thái Cực đồ"><circle r="100" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/><path d="M0-100a100 100 0 0 0 0 200a50 50 0 0 0 0-100a50 50 0 0 1 0-100" fill="var(--am)"/><circle cy="-50" r="13" fill="var(--am)"/><circle cy="50" r="13" fill="var(--bg)"/></svg>`;
const TIEN=['can','ton','kham','can2','khon','chan','ly','doai'], HAU=['ly','khon','doai','can','kham','can2','chan','ton'];
const GIO={chan:'bình minh',ton:'giữa sáng',ly:'giữa trưa',khon:'xế chiều',doai:'hoàng hôn',can:'buổi tối',kham:'nửa đêm',can2:'trước rạng đông'};
const VIEC={chan:'khởi động',ton:'lan dần',ly:'rực rỡ',khon:'nuôi dưỡng',doai:'thu hoạch',can:'dốc sức',kham:'lắng sâu',can2:'dừng lại'};
const vongSvg=(kieu,chon)=>{const L=kieu==='hau'?HAU:TIEN,H=['Nam','','Tây','','Bắc','','Đông',''];
 return `<svg class="vb" viewBox="-210 -210 420 420"><circle r="92" fill="none" stroke="var(--ke)" stroke-width="2"/>${L.map((k,i)=>{const a=i*Math.PI/4,x=Math.sin(a)*150,y=-Math.cos(a)*150,d=DON[k],on=k===chon;
 return `<g role="button" tabindex="0" data-don="${k}" aria-label="${d.ten}, ${d.anh}" transform="translate(${x} ${y})"><circle r="50" fill="${on?'var(--vang)':'var(--bg)'}" stroke="var(--ke)" stroke-width="2"/>${[...d.b].map((v,j)=>{const yy=2-j*13,f=on?'#2a120d':v==='1'?'var(--duong)':'var(--am)';return v==='1'?`<rect x="-22" y="${yy}" width="44" height="8" fill="${f}"/>`:`<rect x="-22" y="${yy}" width="18" height="8" fill="${f}"/><rect x="4" y="${yy}" width="18" height="8" fill="${f}"/>`}).join('')}<text y="31" text-anchor="middle" font-size="17" font-weight="700" ${on?'style="fill:#2a120d"':''}>${d.ten}</text></g>${H[i]?`<text x="${Math.sin(a)*74}" y="${-Math.cos(a)*74+6}" text-anchor="middle" font-size="15">${H[i]}</text>`:''}`}).join('')}</svg>`};
const HANH=[['Mộc','vươn lên'],['Hỏa','tỏa sáng'],['Thổ','chứa, nuôi'],['Kim','thu gọn'],['Thủy','lắng xuống']];
const hanhSvg=ch=>{const P=HANH.map((_,i)=>{const a=i*Math.PI*2/5;return[Math.sin(a)*140,-Math.cos(a)*140]});
 const ten=(a,b,c,w,da)=>{const[x1,y1]=P[a],[x2,y2]=P[b],l=Math.hypot(x2-x1,y2-y1),u=(x2-x1)/l,v=(y2-y1)/l,ex=x2-u*52,ey=y2-v*52;return `<path d="M${x1+u*48} ${y1+v*48}L${ex} ${ey}" stroke="${c}" stroke-width="${w}" ${da?'stroke-dasharray="7 6"':''}/><path d="M${ex+u*8} ${ey+v*8}l${-u*14-v*7} ${-v*14+u*7}l${v*14} ${-u*14}z" fill="${c}"/>`};
 return `<svg class="vb" viewBox="-200 -200 400 380">${HANH.map((_,i)=>ten(i,(i+1)%5,'var(--am)',ch===(i+1)%5?6:3)+ten(i,(i+2)%5,'var(--duong)',ch===(i+2)%5?6:2,1)).join('')}${HANH.map((h,i)=>`<g role="button" tabindex="0" data-hanh="${i}" aria-label="${h[0]}" transform="translate(${P[i]})"><circle r="44" fill="${ch===i?'var(--vang)':'var(--bg)'}" stroke="var(--mo)" stroke-width="2"/><text y="8" text-anchor="middle" font-size="22" font-weight="800" ${ch===i?'style="fill:#2a120d"':''}>${h[0]}</text></g>`).join('')}</svg><p class="mo">Mũi tên liền là sinh. Mũi tên đứt là khắc.</p>`};
const noiHanh=i=>{const t=k=>HANH[(i+k+5)%5][0];return `<h3>${HANH[i][0]}: ${HANH[i][1]}</h3><p>Muốn nuôi ${t(0)}, thêm <b>${t(-1)}</b>. Muốn hãm ${t(0)}, dùng <b>${t(-2)}</b>.</p><p class="mo">${t(0)} sinh ${t(1)} và khắc ${t(2)}.</p>`};
const HINH={
 giay:()=>`<svg viewBox="0 0 320 200" width="320" role="img" aria-label="Tờ giấy phẳng và tờ giấy gấp đôi"><rect x="10" y="30" width="120" height="140" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><path d="M240 30l-55 14v140l55-14z" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><path d="M240 30l55 14v140l-55-14z" fill="var(--am)" stroke="var(--ink)" stroke-width="2"/></svg><p>Chưa gấp: một tờ. Gấp rồi: có hai bên, vẫn là một tờ.</p>`,
 taiji:()=>taiji()+`<p>Một vòng tròn, hai nửa ôm nhau, trong nhau có nhau.</p>`,
 song:()=>`<svg viewBox="0 0 340 190" width="340" role="img" aria-label="Độ dài ngày đêm trong năm"><path d="M10 95C60 95 50 25 90 25S130 95 170 95S210 165 250 165S290 95 330 95" fill="none" stroke="var(--duong)" stroke-width="6"/><path d="M10 95H330" stroke="var(--mo)" stroke-dasharray="4 6"/><circle cx="250" cy="165" r="10" fill="var(--am)"/><circle cx="90" cy="25" r="10" fill="var(--duong)"/><g font-size="16" fill="currentColor"><text x="108" y="24">hạ chí, ngày dài nhất</text><text x="100" y="186">đông chí</text></g></svg><p>Điểm thấp nhất cũng là chỗ bắt đầu đi lên.</p>`,
 tutuong:()=>`<div class="ba" style="grid-template-columns:1fr 1fr;width:100%">${[['10','Thiếu Dương','mùa xuân, bình minh'],['11','Thái Dương','mùa hạ, giữa trưa'],['01','Thiếu Âm','mùa thu, hoàng hôn'],['00','Thái Âm','mùa đông, nửa đêm']].map(t=>`<div>${hx(t[0],'c')}<h3>${t[1]}</h3><p class="mo">${t[2]}</p></div>`).join('')}</div>`,
 batquai:()=>`<div class="ba" style="grid-template-columns:1fr 1fr;width:100%;gap:16px 20px">${Object.values(DON).map(d=>`<div class="hang" style="flex-wrap:nowrap">${hx(d.b,'c').replace('hx c','hx c nhoxiu')}<span><b>${d.ten}, ${d.anh.toLowerCase()}</b><br><span class="mo">${d.nl}</span></span></div>`).join('')}</div>`,
 vong:()=>`<div data-vong="hau"></div>`, nguhanh:()=>`<div class="stack" data-nguhanh="1"></div>`,
 que:l=>`<div class="stack" style="width:100%">${l.map(n=>{const q=QUE[n-1];return lienQue(q,`${q.day}: ${q.canh.toLowerCase()}`)}).join('')}</div>`,
 vi:l=>`<div class="stack" style="width:100%">${l.map(n=>{const q=QUE[n-1],v=[...q.b].map((_,i)=>dv(q.b,i)?i+1:0).filter(Boolean);return lienQue(q,v.length?`hào đúng chỗ: ${v.join(', ')}`:'không hào nào đúng chỗ')}).join('')}</div>`,
 rong:()=>haoDs(QUE[0],[]),
 ung:()=>`<svg viewBox="0 0 330 260" width="330" role="img" aria-label="Hào 1 ứng 4, 2 ứng 5, 3 ứng 6">${[0,1,2,3,4,5].map(i=>{const y=220-i*40,d=QUE[63].b[i]==='1';return (d?`<rect x="40" y="${y}" width="130" height="16" fill="var(--duong)"/>`:`<rect x="40" y="${y}" width="54" height="16" fill="var(--am)"/><rect x="116" y="${y}" width="54" height="16" fill="var(--am)"/>`)+`<text x="10" y="${y+15}" font-size="18" fill="currentColor">${i+1}</text>`}).join('')}${[0,1,2].map(i=>{const y=228-i*40,x=180+i*6;return `<path d="M${x} ${y}C${x+70+i*22} ${y} ${x+70+i*22} ${y-120} ${x} ${y-120}" fill="none" stroke="var(--mo)" stroke-width="3"/>`}).join('')}</svg><p>Quẻ Vị Tế: cả ba cặp đều một Âm một Dương, nên đều có ứng.</p>`,
 bien:()=>`<div class="stack" style="width:100%">${lienQue(QUE[10],'Quẻ chủ: bây giờ, hào 3 đang động')}${lienQue(THEO_BIT[ho(QUE[10].b)],'Quẻ hỗ: điều ẩn bên trong')}${lienQue(QUE[18],'Quẻ biến: hướng đang đi tới')}</div>`,
 lop:()=>`<div class="stack" style="width:100%">${[['Tên và hình quẻ','Khiêm: núi dưới đất'],['Quái từ','lời ngắn cho cả quẻ'],['Thoán truyện','giải thích quái từ'],['Đại Tượng','cảnh và lời khuyên'],['Hào từ, Tiểu Tượng','lời cho từng hào']].map((x,i)=>`<div style="margin-left:${i*14}px;border-left:4px solid var(--duong);padding-left:14px"><b>${x[0]}</b><br><span class="mo">${x[1]}</span></div>`).join('')}</div>`,
 xu:()=>`<div class="stack" style="width:100%">${[[3,3,3],[3,3,2],[3,2,2],[2,2,2]].map(x=>{const s=x[0]+x[1]+x[2];return `<div class="hang">${x.map(xu).join('')}<b>${s}: ${SO[s]}</b></div>`}).join('')}</div>`,
 doc:l=>{const q=QUE[l[0]-1];return `<a href="#que-${q.n}" style="display:grid">${hx(q.b,'c')}</a><p><b>Trên: ${DON[q.up].ten}</b>, ${DON[q.up].anh.toLowerCase()}<br><b>Dưới: ${DON[q.lo].ten}</b>, gió, cũng là gỗ<br><b>Cảnh:</b> ${q.canh.toLowerCase()}</p>`}
};
const SO={6:'Âm động',7:'Dương tĩnh',8:'Âm tĩnh',9:'Dương động'};
const xu=(v,l)=>`<span class="xu ${v===2?'s':''} ${l===true?'lan':''}">${v===3?'Ngửa':'Sấp'}</span>`;
const veHinh=k=>{const[a,b]=k.split(':');return HINH[a](b?b.split(',').map(Number):[])};
const haoDs=(q,dong)=>`<ol class="hao" reversed>${[5,4,3,2,1,0].map(i=>`<li class="${dong.includes(i)?'dong':''}">${hx(q.b[i],'c')}<span><b>${tenHao(q.b,i)}</b>${dong.includes(i)?', hào động':''}<br>${q.hao[i]}<small>${[dv(q.b,i)?'đúng chỗ':'lệch chỗ',i===1||i===4?'ở giữa':'',ung(q.b,i)?`có ứng với hào ${(i+3)%6+1}`:''].filter(Boolean).join(', ')}</small></span></li>`).join('')}</ol>`;
/* gắn tương tác cho hình */
const bam=(el,s,f)=>{const g=e=>{const t=e.target.closest(s);if(t&&el.contains(t)&&(e.type==='click'||e.key==='Enter'||e.key===' ')){e.preventDefault();f(t)}};el.addEventListener('click',g);el.addEventListener('keydown',e=>e.target.closest('svg')&&g(e))};
const ganHinh=()=>{
 $$('[data-vong]').forEach(el=>{let k=el.dataset.vong,c=k==='hau'?'ly':'can';const ve=fo=>{const L=k==='hau'?HAU:TIEN,d=DON[c],o=DON[L[(L.indexOf(c)+4)%8]];
  el.className='stack';el.innerHTML=`<div class="tab" role="group" aria-label="Cách xếp"><button data-k="hau" aria-pressed="${k==='hau'}">Hậu Thiên</button><button data-k="tien" aria-pressed="${k==='tien'}">Tiên Thiên</button></div>${vongSvg(k,c)}<div aria-live="polite"><h3>${d.ten}, ${d.anh.toLowerCase()}</h3><p>${k==='hau'?`Lúc ${GIO[c]}: ${VIEC[c]}.`:`Đối diện là ${o.ten}, ${o.anh.toLowerCase()}. Thiếu bên này thì tìm ở bên kia.`} Gợi ý: ${d.tac}.</p></div>`;if(fo)$(fo,el)?.focus()};
  ve();bam(el,'[data-k],[data-don]',t=>{if(t.dataset.k){k=t.dataset.k;ve(`[data-k=${k}]`)}else{c=t.dataset.don;ve(`[data-don=${c}]`)}})});
 $$('[data-nguhanh]').forEach(el=>{let c=+el.dataset.nguhanh;const ve=fo=>{el.innerHTML=hanhSvg(c)+`<div aria-live="polite" class="stack" style="gap:6px">${noiHanh(c)}</div>`;if(fo)$(`[data-hanh="${c}"]`,el).focus()};ve();bam(el,'[data-hanh]',t=>{c=+t.dataset.hanh;ve(1)})});
};
const cauHoi=(el,q,xong)=>{el.innerHTML=`<div class="stack"><h3>${q.q}</h3>${q.ve||''}<div class="chon">${q.o.map((o,i)=>`<button data-i="${i}">${o}</button>`).join('')}</div><p aria-live="polite" class="kq"></p></div>`;
 let lan=0;$('.chon',el).onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const ok=+b.dataset.i===q.d;lan++;b.classList.add(ok?'dung':'sai');
 if(ok){$$('.chon button',el).forEach(x=>x.disabled=true);$('.kq',el).innerHTML=`<b>Đúng.</b> ${q.g}`;xong&&xong(lan===1)}else{b.disabled=true;$('.kq',el).textContent='Chưa phải. Thử nghĩ lại rồi chọn câu khác.'}}};
const luuSo=(que,chu)=>{so.unshift({id:Date.now(),que,chu});return ghi('so',so)};

/* ---------- vòng 64 quẻ, thứ tự Phục Hy: bên trái Dương lớn dần, bên phải Âm lớn dần ---------- */
const VONG=[...Array(64)].map((_,i)=>{const v=i<32?31-i:i-32+32;return THEO_BIT[v.toString(2).padStart(6,'0')]});
const gocCua=i=>(i+.5)*5.625;
let chonVong=VONG.indexOf(QUE[23]);
const vongLon=()=>`<svg viewBox="-300 -300 600 600" id="v64" role="slider" tabindex="0" aria-label="Vòng 64 quẻ" aria-valuemin="1" aria-valuemax="64">
 <circle r="298" fill="var(--band2)"/><g id="nem"><path d="M-14.5 -296L14.5 -296L10 -194L-10 -194Z" fill="var(--vang)"/></g>
 ${VONG.map((q,i)=>`<path data-v="${i}" transform="rotate(${gocCua(i)})" d="${[...q.b].map((c,j)=>{const y=-(208+j*14),w=6.6+j*.75;return c==='1'?`M${-w} ${y}h${2*w}v-9h${-2*w}z`:`M${-w} ${y}h${w-1.9}v-9h${1.9-w}zM1.9 ${y}h${w-1.9}v-9h${1.9-w}z`}).join('')}" fill="var(--on)"/>`).join('')}<circle r="190" fill="var(--band)"/></svg>`;
const capVong=()=>{const q=VONG[chonVong],s=$('#v64');if(!s)return;$('#nem').setAttribute('transform',`rotate(${gocCua(chonVong)})`);$$('[data-v]',s).forEach((p,i)=>p.setAttribute('fill',i===chonVong?'#5a100b':'var(--on)'));
 s.setAttribute('aria-valuenow',chonVong+1);s.setAttribute('aria-valuetext',q.day);$('.giua').innerHTML=`${hx(q.b)}<b>${q.ten}</b><small>${q.y}</small><a href="#que-${q.n}" style="padding:6px">Đọc quẻ ${q.n}</a>`};
const ganVong=()=>{const s=$('#v64');const di=k=>{chonVong=(chonVong+k+64)%64;capVong()};
 const theo=(e,bat)=>{const r=s.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,d=Math.hypot(x,y)/r.width*600;if(d<185||d>300&&!bat)return;const i=Math.floor(((Math.atan2(x,-y)*180/Math.PI+360)%360)/5.625)%64;if(i!==chonVong){chonVong=i;capVong()}};
 let keo=false;s.onpointerdown=e=>{keo=true;theo(e)};s.onpointermove=e=>{if(keo||e.pointerType==='mouse')theo(e)};s.onpointerup=s.onpointercancel=()=>keo=false;
 s.onkeydown=e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(k){e.preventDefault();di(k)}else if(e.key==='Enter')location.hash='que-'+VONG[chonVong].n};
 $('#vtruoc').onclick=()=>di(-1);$('#vsau').onclick=()=>di(1);capVong()};

/* ---------- các trang ---------- */
const T={};
T.home=()=>{const q=QUE[(homNay()*37)%64],b=tiep();main.innerHTML=`
<section class="band do hero"><div class="stack"><h1>Học Kinh Dịch để hiểu sự đổi thay, và hiểu mình</h1><p class="lead">25 bài học ngắn, kể bằng chuyện đời thường. Tra được đủ 64 quẻ. Không bói toán, không phán số mệnh.</p><div class="hang"><a class="nut" href="#bai-${b.n}">${daHoc.size?'Học tiếp bài '+b.n:'Bắt đầu bài 1'}</a><a class="nut v" href="#gieo-que">Gieo quẻ</a><a class="nut v" href="#64-que">Xem 64 quẻ</a></div></div>
<div class="vongwrap">${vongLon()}<div class="giua" aria-live="polite"></div><div class="xoay"><button class="nut v" id="vtruoc">Quẻ trước</button><button class="nut v" id="vsau">Quẻ sau</button></div></div></section>
<section class="band stack" style="gap:28px"><h2>Năm chặng học</h2><ol class="chang">${GIAI_DOAN.map((g,i)=>{const n=g.bai[1]-g.bai[0]+1,x=[...Array(n)].filter((_,k)=>daHoc.has(g.bai[0]+k)).length;return `<li class="${x===n?'xong':''}"><a href="#bai-${g.bai[0]}"><h3>${i+1}. ${g.ten}</h3><span>${g.mo}</span><span class="mo">${x} trên ${n} bài đã học</span></a></li>`}).join('')}</ol></section>
<section class="band dam"><div class="quedau">${hx(q.b)}<div class="stack"><p>Quẻ để ngẫm hôm nay</p><h2>${q.day}</h2><p class="lead">${q.hoi}</p><p>${q.canh}. ${q.khuyen}</p><div class="hang"><a class="nut" href="#que-${q.n}">Đọc quẻ này</a></div><p class="mo">Quẻ đổi theo ngày để bạn có cớ dừng lại nghĩ. Đây không phải lời đoán.</p></div></div></section>
<section class="band hai"><div class="stack"><h2>Một ngày đi qua tám quẻ</h2><p>Bấm vào từng quẻ để xem nó ứng với lúc nào trong ngày và hợp với việc gì.</p><p>Đổi sang Tiên Thiên để thấy các cặp đối nhau nằm đối diện.</p><div class="hang"><a class="nut" href="#cong-cu">Mở tất cả công cụ</a></div></div><div data-vong="hau"></div></section>
<section class="band nhat hai"><div class="stack"><h2>Quẻ là tấm gương, không phải lời phán</h2><p>Kinh Dịch tả cách sự việc biến đổi: đầy thì vơi, tắc thì thông. Ở đây bạn dùng nó để nhìn lại một chuyện của mình rồi tự quyết định.</p></div><div class="stack"><h3>Hỏi như thế này</h3><p>"Tôi nên nhìn chuyện đổi việc thế nào?"</p><h3>Đừng hỏi như thế này</h3><p>"Tháng sau tôi có trúng số không?"</p></div></section>`;ganVong();ganHinh()};

T['bai-hoc']=()=>{main.innerHTML=`<section class="band do stack"><h1>Bài học</h1><p class="lead">Mỗi bài một ý, một câu chuyện, một câu hỏi và một việc nhỏ. Cứ đi chậm; học lại bài cũ lúc nào cũng được.</p><p>Đã học ${daHoc.size} trên 25 bài.</p></section><section class="band" style="padding-top:16px">${GIAI_DOAN.map((g,i)=>`<div class="gd"><div class="stack" style="gap:6px"><h2>${i+1}. ${g.ten}</h2><p class="mo">${g.mo}</p></div><ul class="ds">${BAI.slice(g.bai[0]-1,g.bai[1]).map(b=>`<li><a href="#bai-${b.n}"><span class="so">${b.n}</span><span><b>${b.ten}</b> ${han(b.han)}</span><span class="tt">${daHoc.has(b.n)?'Đã học':''}</span></a></li>`).join('')}</ul></div>`).join('')}</section>`};

T.bai=n=>{const b=BAI[n-1];main.innerHTML=`<section class="band do stack"><a href="#bai-hoc">Tất cả bài học</a><h1>Bài ${n}. ${b.ten}</h1><p class="lead">${han(b.han)} ${b.nghia}</p></section>
<section class="band bai"><div class="stack" style="gap:28px"><div class="stack"><h2>Ý chính</h2><p class="lead">${b.y}</p></div><div class="stack"><h2>${b.ct}</h2><p>${b.c}</p></div><p class="nho">${b.nho}</p></div><div class="hinh">${veHinh(b.hinh)}</div></section>
<section class="band nhat hai"><div id="hoi"></div><div class="stack"><h3>Việc nhỏ hôm nay</h3><p>${b.viec}</p><label class="o" for="gc">Ghi lại vài dòng<textarea id="gc"></textarea></label><div class="hang"><button class="nut v" id="luu">Lưu vào sổ tay</button></div></div></section>
<section class="band hang" style="justify-content:space-between">${n>1?`<a class="nut v" href="#bai-${n-1}">Bài ${n-1}</a>`:'<span></span>'}<button class="nut" id="xong"></button>${n<25?`<a class="nut v" href="#bai-${n+1}">Bài ${n+1}</a>`:'<span></span>'}</section>`;
 ganHinh();cauHoi($('#hoi'),{q:b.q,o:b.o,d:b.d,g:b.g});nhap('gc','bai'+n);
 $('#luu').onclick=()=>luuNhap('gc','bai'+n,0,'Bài '+n+': ');
 const x=$('#xong'),ve=()=>x.textContent=daHoc.has(n)?'Bỏ đánh dấu đã học':'Đánh dấu đã học';ve();x.onclick=()=>{daHoc.has(n)?daHoc.delete(n):daHoc.add(n);ghi('hoc',[...daHoc]);ve();bao(daHoc.has(n)?`Đã học bài ${n}`:`Đã bỏ dấu bài ${n}`)}};
const nhap=(id,k)=>{const e=$('#'+id);e.value=doc('nhap-'+k,'');e.addEventListener('input',()=>ghi('nhap-'+k,e.value))};
const luuNhap=(id,k,que,dau='')=>{const e=$('#'+id),v=e.value.trim();if(!v){e.focus();return bao('Hãy viết vài chữ trước khi lưu')}if(luuSo(que,dau+v)){e.value='';ghi('nhap-'+k,'');bao('Đã lưu vào sổ tay')}else bao('Trình duyệt này không cho lưu')};

let loc={t:'',lo:'',up:''};
T['64-que']=()=>{const op=v=>`<option value="">Tất cả</option>`+Object.entries(DON).map(([k,d])=>`<option value="${k}" ${v===k?'selected':''}>${d.ten}, ${d.anh.toLowerCase()}</option>`).join('');
 main.innerHTML=`<section class="band do stack"><h1>64 quẻ</h1><p class="lead">Tìm theo tên, theo số, hoặc theo hình ảnh ở trên và ở dưới.</p></section><section class="band stack"><div class="loc"><label for="tim">Tìm quẻ<input id="tim" type="search" placeholder="Khiêm, 15, giếng, chờ đợi" value="${esc(loc.t)}"></label><label for="lup">Quẻ trên<select id="lup">${op(loc.up)}</select></label><label for="llo">Quẻ dưới<select id="llo">${op(loc.lo)}</select></label></div><p id="dem" class="mo" aria-live="polite"></p><div class="luoi"></div></section>`;
 const ve=()=>{const t=boDau(loc.t.trim()),l=QUE.filter(q=>(!loc.lo||q.lo===loc.lo)&&(!loc.up||q.up===loc.up)&&(!t||(/^\d+$/.test(t)?q.n===+t:boDau([q.day,q.canh,q.y].join(' ')).includes(t))));
  $('#dem').textContent=l.length?`${l.length} quẻ`:'Không có quẻ nào khớp. Thử bỏ bớt bộ lọc hoặc gõ tên ngắn hơn.';$('.luoi').innerHTML=l.map(q=>`<a href="#que-${q.n}">${hx(q.b,'c')}<b>${q.n}. ${q.ten}</b><small>${q.day}</small></a>`).join('')};
 $('#tim').oninput=e=>{loc.t=e.target.value;ve()};$('#lup').onchange=e=>{loc.up=e.target.value;ve()};$('#llo').onchange=e=>{loc.lo=e.target.value;ve()};ve()};

let dongTam=null;
T.que=n=>{const q=QUE[n-1],d=DON[q.lo],u=DON[q.up],dg=dongTam&&dongTam.n===n?dongTam.d:[];dongTam=null;const dd=THEO_BIT[dao(q.b)];
 main.innerHTML=`<section class="band do"><div class="quedau">${hx(q.b)}<div class="stack"><a href="#64-que">Tất cả 64 quẻ</a><h1>${n}. ${q.day} ${han(q.han)}</h1><p class="lead">${q.y}</p><p>Trên là ${u.ten}, ${u.anh.toLowerCase()}: ${u.nl}. Dưới là ${d.ten}, ${d.anh.toLowerCase()}: ${d.nl}.</p></div></div></section>
<section class="band hai"><div class="stack"><h2>Cảnh trong quẻ</h2><p class="lead">${q.canh}.</p><h3>Đại Tượng gợi ý</h3><p>${q.khuyen}</p></div><div class="stack"><h2>${q.hoi}</h2><label class="o" for="gc">Viết câu trả lời của bạn<textarea id="gc"></textarea></label><div class="hang"><button class="nut" id="luu">Lưu vào sổ tay</button></div></div></section>
<section class="band nhat stack"><h2>Sáu hào, đọc từ dưới lên</h2>${haoDs(q,dg)}<p class="mo">Lời hào được diễn ý ngắn bằng tiếng Việt, không phải bản dịch từng chữ.</p></section>
<section class="band stack"><h2>Quẻ liên quan</h2><div class="ba">${lienQue(THEO_BIT[ho(q.b)],'Quẻ hỗ: điều ẩn bên trong')}${dd===q?`<p class="mo">Lật ngược quẻ này vẫn ra chính nó.</p>`:lienQue(dd,'Lật ngược: nhìn từ phía người kia')}${lienQue(THEO_BIT[doi(q.b)],'Đổi cả sáu hào: mặt đối lập')}</div><div class="hang" style="justify-content:space-between;margin-top:20px"><a class="nut v" href="#que-${n>1?n-1:64}">Quẻ ${n>1?n-1:64}</a><a class="nut v" href="#que-${n<64?n+1:1}">Quẻ ${n<64?n+1:1}</a></div></section>`;
 nhap('gc','que'+n);$('#luu').onclick=()=>luuNhap('gc','que'+n,n)};

let gh='001000', gieo=[];
T['cong-cu']=()=>{main.innerHTML=`<section class="band do stack"><h1>Công cụ</h1><p class="lead">Ba món để nghịch và hiểu: ghép quẻ, vòng Bát Quái, Ngũ Hành.</p><div class="hang"><button class="nut v" data-toi="ghep">Ghép quẻ</button><button class="nut v" data-toi="vong">Vòng Bát Quái</button><button class="nut v" data-toi="hanh">Ngũ Hành</button><a class="nut" href="#gieo-que">Gieo quẻ</a></div></section>
<section class="band stack" id="s-ghep" style="gap:28px"><div class="stack"><h2>Ghép hai quẻ đơn</h2><p>Chọn quẻ trên và quẻ dưới, hoặc bấm vào từng hào để đổi Âm Dương.</p></div><div class="hai" id="ghep"></div></section>
<section class="band nhat hai" id="s-vong"><div class="stack"><h2>Vòng Bát Quái</h2><p>Hậu Thiên như chiếc đồng hồ, cho biết đang là lúc nào. Tiên Thiên như tấm bản đồ, cho thấy mặt đối diện. Bản đồ xưa đặt hướng Nam ở trên.</p></div><div data-vong="tien"></div></section>
<section class="band hai" id="s-hanh"><div class="stack"><h2>Ngũ Hành: nuôi gì, hãm gì</h2><p>Bấm vào hành đang quá mạnh hoặc quá yếu trong chuyện của bạn.</p><p class="mo">Ngũ Hành vốn là học thuyết riêng, tới đời Hán mới ghép chặt với Kinh Dịch.</p></div><div class="stack" data-nguhanh="1"></div></section>`;
 $$('[data-toi]').forEach(b=>b.onclick=()=>$('#s-'+b.dataset.toi).scrollIntoView());ganHinh();veGhep();
 $('#ghep').onclick=e=>{const t=e.target.closest('[data-p],[data-h]');if(!t)return;let f;if(t.dataset.h){gh=lat(gh,+t.dataset.h);f=`[data-h="${t.dataset.h}"]`}else{const b=DON[t.dataset.d].b;gh=t.dataset.p==='lo'?b+gh.slice(3):gh.slice(0,3)+b;f=`[data-p=${t.dataset.p}][data-d=${t.dataset.d}]`}veGhep();$(f).focus()}};
const veGhep=()=>{const q=THEO_BIT[gh],tam=(p,l)=>`<div class="stack" style="gap:8px"><h3>${l}</h3><div class="tam">${Object.entries(DON).map(([k,d])=>`<button data-p="${p}" data-d="${k}" aria-pressed="${q[p]===k}">${hx(d.b,'c')}${d.ten}</button>`).join('')}</div></div>`;
 $('#ghep').innerHTML=`<div class="stack">${tam('up','Quẻ trên: hoàn cảnh')}${tam('lo','Quẻ dưới: chính mình')}</div><div class="hang" style="gap:28px;align-items:start"><div class="ghep">${[5,4,3,2,1,0].map(i=>`<button data-h="${i}" aria-label="Hào ${i+1}, ${gh[i]==='1'?'Dương':'Âm'}. Bấm để đổi">${hx(gh[i],'c')}</button>`).join('')}</div><div class="stack" style="flex:1 1 220px" aria-live="polite"><h2>${q.day}</h2><p>${q.canh}.</p><p><b>${q.y}</b></p><p class="mo">Hào đúng chỗ: ${[...gh].map((_,i)=>dv(gh,i)?i+1:0).filter(Boolean).join(', ')||'không có'}.</p>${lienQue(THEO_BIT[ho(gh)],'Quẻ hỗ ẩn bên trong')}<div class="hang"><a class="nut" href="#que-${q.n}">Đọc quẻ ${q.ten}</a></div></div></div>`};
/* gieo quẻ: s là tổng 3 xu, 6 7 8 9; tay là nhập kết quả xu thật */
let tay=false;
const CACH=['Không có hào động: đọc cảnh và ý của cả quẻ.','Một hào động: đọc kỹ lời hào ấy.','Hai hào động: đọc cả hai, lấy hào ở trên làm chính.','Ba hào động: đọc ý của quẻ chủ và quẻ biến, quẻ chủ là chính.','Bốn hào động: đọc hai hào đứng yên trong quẻ biến, lấy hào ở dưới làm chính.','Năm hào động: đọc hào duy nhất đứng yên trong quẻ biến.','Cả sáu hào động: đọc ý của quẻ biến.'];
T['gieo-que']=()=>{main.innerHTML=`<section class="band do stack"><h1>Gieo quẻ, xem quẻ</h1><p class="lead">Nghĩ về một chuyện, gieo ba đồng xu sáu lần, rồi đọc quẻ để có thêm một góc nhìn.</p></section><section class="band dam"><div class="hai" id="xu"></div></section><section class="band stack" id="kqxu" style="gap:28px"></section>`;veXu()};
const dongCua=()=>gieo.map((x,i)=>x.s===6||x.s===9?i:-1).filter(i=>i>=0);
const veXu=l=>{const n=gieo.length,xong=n===6;
 $('#xu').innerHTML=`<div class="stack"><label class="o" for="cau">Câu hỏi của bạn<input id="cau" style="color:var(--ink)" placeholder="Tôi nên nhìn chuyện này thế nào?"></label><p id="nhac" aria-live="polite"></p><div class="tab" role="group" aria-label="Cách gieo"><button data-tay="0" aria-pressed="${!tay}">Gieo trên trang</button><button data-tay="1" aria-pressed="${tay}">Nhập xu thật</button></div>
 ${xong?`<div class="hang"><button class="nut" id="lai">Gieo quẻ mới</button></div>`:tay?`<p>Gieo ba đồng xu của bạn. Hào ${n+1} có mấy mặt ngửa?</p><div class="hang">${[0,1,2,3].map(k=>`<button class="nut" data-ngua="${k}">${k} ngửa</button>`).join('')}</div>`:`<div class="hang"><button class="nut" id="gieo">Gieo hào ${n+1}</button><button class="nut v" id="het">Gieo ${n?'hết các hào còn lại':'cả sáu hào'}</button></div>`}
 ${n&&!xong?'<button class="nutchu" id="lui" style="color:inherit">Bỏ hào vừa rồi</button>':''}<div class="keo" aria-hidden="true">${n?gieo[n-1].x.map(v=>xu(v,l===true)).join(''):''}</div></div>
 <div class="vet" aria-live="polite">${[0,1,2,3,4,5].map(i=>gieo[i]?`<div>${hx(gieo[i].s%2?'1':'0')}<span>Hào ${i+1}: tổng ${gieo[i].s}, ${SO[gieo[i].s]}</span></div>`:`<div class="cho">${hx('1')}<span>Hào ${i+1}</span></div>`).join('')}</div>`;
 nhap('cau','cau');const c=$('#cau'),nh=()=>$('#nhac').textContent=/không\s*[?.]*\s*$/i.test(c.value)?'Câu hỏi "có hay không" thì quẻ không trả lời được. Thử bắt đầu bằng "Tôi nên nhìn…".':'';c.addEventListener('input',nh);nh();
 const them=x=>gieo.push({x,s:x[0]+x[1]+x[2]}),nem=()=>them([...crypto.getRandomValues(new Uint8Array(3))].map(v=>v&1?3:2));
 const ve=f=>{veXu(true);if(gieo.length===6){const k=$('#kqxu');k.scrollIntoView();$('h2',k).focus({preventScroll:true})}else $(f)?.focus({preventScroll:true})};
 $$('[data-tay]').forEach(b=>b.onclick=()=>{tay=b.dataset.tay==='1';if(gieo.length===6)gieo=[];veXu();$(`[data-tay="${+tay}"]`).focus()});
 $$('[data-ngua]').forEach(b=>b.onclick=()=>{const k=+b.dataset.ngua;them([0,1,2].map(i=>i<k?3:2));ve(`[data-ngua="${k}"]`)});
 if($('#gieo')){$('#gieo').onclick=()=>{nem();ve('#gieo')};$('#het').onclick=()=>{while(gieo.length<6)nem();ve()}}
 const dau=()=>($('#gieo')||$('[data-ngua]')).focus();
 if($('#lui'))$('#lui').onclick=()=>{gieo.pop();veXu();dau()};
 if($('#lai'))$('#lai').onclick=()=>{gieo=[];veXu();dau()};
 xemQue(c)};
const xemQue=c=>{const el=$('#kqxu');if(gieo.length<6){el.innerHTML=`<div class="hai"><div class="stack"><h2>Cách xem</h2><p>Hào được ghi từ dưới lên. Mặt ngửa tính 3, mặt sấp tính 2. Tổng 7 và 8 là hào đứng yên, 9 và 6 là hào động.</p><p>Đủ sáu hào, trang sẽ hiện quẻ chủ, quẻ hỗ, quẻ biến và chỉ cho bạn nên đọc chỗ nào trước.</p></div><div class="stack"><h2>Nên nhớ</h2><p>Đồng xu rơi ngẫu nhiên và không biết tương lai. Quẻ gợi cho bạn một cách nhìn, còn quyết định là của bạn.</p><p><a href="#bai-24">Bài 24: soi một tình huống thật</a></p></div></div>`;return}
 const b=gieo.map(x=>x.s%2?'1':'0').join(''),q=THEO_BIT[b],d=dongCua(),q2=THEO_BIT[d.reduce(lat,b)],yen=[0,1,2,3,4,5].filter(i=>!d.includes(i));
 const nen=d.length===1||d.length===2?[...d].reverse().map(i=>[q,i]):d.length===4||d.length===5?yen.map(i=>[q2,i]):[];
 el.innerHTML=`<div class="hai"><div class="stack"><h2 tabindex="-1">Quẻ của bạn: ${q.day}</h2><div class="hang" style="gap:24px;flex-wrap:nowrap;align-items:start"><a href="#que-${q.n}" aria-label="Đọc quẻ ${q.ten}">${hx(q.b,'c tolon')}</a><div class="stack"><p class="lead">${q.y}</p><p>${q.canh}.</p></div></div><h3>Lời gợi ý</h3><p>${q.khuyen}</p></div>
 <div class="stack"><h2>Nên đọc gì trước</h2><p>${CACH[d.length]}</p>${nen.map(([k,i])=>`<p class="nho">${tenHao(k.b,i)}, quẻ ${k.ten}: ${k.hao[i]}</p>`).join('')}${d.length===3||d.length===6?`<p class="nho">Quẻ biến ${q2.ten}: ${q2.y}</p>`:''}<p class="mo">Theo cách đọc của Chu Hy, đời Tống.</p></div></div>
 <div class="ba">${lienQue(q,'Quẻ chủ: tình thế bây giờ')}${lienQue(THEO_BIT[ho(b)],'Quẻ hỗ: điều ẩn bên trong')}${d.length?lienQue(q2,'Quẻ biến: hướng có thể đi tới'):'<p class="mo">Không có hào động nên không có quẻ biến.</p>'}</div>
 <div class="stack"><h2>${q.hoi}</h2><label class="o" for="gn">Bạn nghĩ gì?<textarea id="gn"></textarea></label><div class="hang"><button class="nut" id="xluu">Lưu vào sổ tay</button><button class="nut v" id="xem">Đọc đủ sáu hào</button></div></div>`;
 nhap('gn','gieo');$('#xem').onclick=()=>{dongTam={n:q.n,d};location.hash='que-'+q.n};
 $('#xluu').onclick=()=>{const ok=luuSo(q.n,[`Câu hỏi: ${c.value.trim()||'(chưa ghi)'}`,d.length?`Quẻ ${q.ten}, hào động: ${d.map(i=>i+1).join(', ')}, biến thành ${q2.ten}`:`Quẻ ${q.ten}, không có hào động`,$('#gn').value.trim()].filter(Boolean).join('\n'));if(ok){$('#gn').value='';ghi('nhap-gieo','')}bao(ok?'Đã lưu vào sổ tay':'Trình duyệt này không cho lưu')}};

/* luyện tập */
const ng=a=>a[Math.floor(Math.random()*a.length)], tron=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const chonO=(dung,ds)=>{const o=tron([dung,...tron(ds.filter(x=>x!==dung)).slice(0,3)]);return{o,d:o.indexOf(dung)}};
const D8=Object.values(DON);
const LUYEN={
 don:['Nhận mặt tám quẻ',()=>{const d=ng(D8);return Math.random()<.5?{q:'Đây là quẻ nào?',ve:hx(d.b,'c'),...chonO(`${d.ten}, ${d.anh.toLowerCase()}`,D8.map(x=>`${x.ten}, ${x.anh.toLowerCase()}`)),g:`${d.ten}: ${d.meo}.`}:{q:`Quẻ nào mang ý "${d.nl}"?`,...chonO(d.ten,D8.map(x=>x.ten)),g:`${d.ten} là ${d.anh.toLowerCase()}: ${d.meo}.`}}],
 kep:['Ghép cảnh thành quẻ',()=>{const q=ng(QUE);return{q:`Trên là ${DON[q.up].anh.toLowerCase()}, dưới là ${DON[q.lo].anh.toLowerCase()}. Đó là quẻ nào?`,ve:hx(q.b,'c'),...chonO(q.ten,QUE.map(x=>x.ten)),g:`${q.day}. ${q.canh}.`}}],
 vi:['Hào có đúng chỗ không',()=>{const i=Math.floor(Math.random()*6),c=ng(['0','1']),ok=(c==='1')===(i%2===0);return{q:`Hào ${i+1} là ${c==='1'?'Dương':'Âm'}. Hào này đúng chỗ hay lệch chỗ?`,ve:hx(c,'c'),o:['Đúng chỗ','Lệch chỗ'],d:ok?0:1,g:`Hào ${i+1} là chỗ của ${i%2===0?'Dương':'Âm'}.${i===1||i===4?' Hào này còn ở giữa, nên luôn đắc trung.':''}`}}],
 bai:['Ôn các bài đã học',()=>{const l=BAI.filter(b=>daHoc.has(b.n)),b=ng(l.length?l:BAI.slice(0,1));return{q:b.q,o:b.o,d:b.d,g:`${b.g} (Bài ${b.n})`}}]};
let kieu='don',dung=0,tong=0;
T['luyen-tap']=()=>{main.innerHTML=`<section class="band do stack"><h1>Luyện tập</h1><p class="lead">Không tính giờ. Chọn sai thì nghĩ lại và chọn tiếp.</p></section><section class="band stack" style="gap:28px"><div class="tab" role="group" aria-label="Kiểu luyện">${Object.entries(LUYEN).map(([k,v])=>`<button data-l="${k}" aria-pressed="${k===kieu}">${v[0]}</button>`).join('')}</div><div class="hai"><div id="hoi"></div><div class="stack"><p class="dem" id="diem"></p><p class="mo">Số câu đúng ngay lần đầu trong lượt này.</p><div class="hang"><button class="nut" id="ke">Câu tiếp</button></div></div></div></section>`;
 const cau=()=>{cauHoi($('#hoi'),LUYEN[kieu][1](),l1=>{tong++;if(l1)dung++;diem();$('#ke').disabled=false;$('#ke').focus({preventScroll:true})});$('#ke').disabled=true},diem=()=>$('#diem').textContent=`${dung} / ${tong}`;
 $('#ke').onclick=cau;$$('[data-l]').forEach(b=>b.onclick=()=>{kieu=b.dataset.l;dung=tong=0;$$('[data-l]').forEach(x=>x.setAttribute('aria-pressed',x===b));diem();cau()});diem();cau()};

T['so-tay']=()=>{main.innerHTML=`<section class="band do stack"><h1>Sổ tay</h1><p class="lead">Chỗ ghi lại điều bạn nghĩ sau mỗi bài, mỗi quẻ.</p></section><section class="band hai"><div class="stack"><label class="o" for="gc">Hôm nay tôi nghĩ gì<textarea id="gc" style="min-height:180px"></textarea></label><div class="hang"><button class="nut" id="luu">Lưu vào sổ tay</button><button class="nut v" id="chep">Chép cả sổ</button></div><p class="mo">Sổ được giữ trong trình duyệt của máy này. Đổi máy hoặc xóa dữ liệu trình duyệt thì sổ sẽ mất.</p></div><div id="dsso"></div></section>`;
 nhap('gc','so');const ve=()=>{$('#dsso').innerHTML=so.length?so.map(s=>`<article class="muc"><span class="mo">${new Date(s.id).toLocaleDateString('vi-VN')}${s.que?`, <a href="#que-${s.que}">quẻ ${QUE[s.que-1].ten}</a>`:''}</span><p>${esc(s.chu)}</p><button class="nutchu" data-x="${s.id}">Xóa</button></article>`).join(''):`<div class="stack"><h2>Sổ còn trống</h2><p>Bắt đầu bằng câu này: chuyện gì lúc đầu bạn thấy xui, về sau lại thấy có mặt may?</p></div>`};ve();
 $('#luu').onclick=()=>{luuNhap('gc','so',0);ve()};
 $('#chep').onclick=()=>so.length?chep(so.map(s=>`${new Date(s.id).toLocaleDateString('vi-VN')}${s.que?' - quẻ '+QUE[s.que-1].ten:''}\n${s.chu}`).join('\n\n'),'Đã chép cả sổ'):bao('Sổ còn trống');
 $('#dsso').onclick=e=>{const x=e.target.closest('[data-x]');if(!x)return;if(!x.dataset.hoi){x.dataset.hoi=1;x.textContent='Bấm lần nữa để xóa hẳn';return}so=so.filter(s=>s.id!==+x.dataset.x);ghi('so',so);ve();bao('Đã xóa')}};

T['thuat-ngu']=()=>{main.innerHTML=`<section class="band do stack"><h1>Thuật ngữ</h1><p class="lead">${THUAT_NGU.length} từ hay gặp, giải thích bằng tiếng Việt thường ngày.</p></section><section class="band"><dl>${THUAT_NGU.map(t=>`<div><dt>${t[0]} ${han(t[1])}</dt><dd>${t[2]} <a href="#bai-${t[3]}">Bài ${t[3]}</a></dd></div>`).join('')}</dl></section>`};
T['gioi-thieu']=()=>{main.innerHTML=`<section class="band do stack"><h1>Về trang này</h1><p class="lead">Một nơi tự học Kinh Dịch bằng tiếng Việt, cho người bắt đầu từ con số 0.</p></section><section class="band hai"><div class="stack"><h2>Cách nhìn</h2><p>Kinh Dịch ở đây là một cuốn sách về sự biến đổi. Bạn đọc hình ảnh, cấu trúc và đạo lý trong quẻ để hiểu mình và cư xử đúng lúc.</p><p>Trang không xem ngày, không đoán vận, không khuyên về y tế, tiền bạc hay pháp lý.</p></div><div class="stack"><h2>Về nội dung</h2><p>Lời quẻ và lời hào được diễn ý ngắn bằng tiếng Việt hiện đại, có đối chiếu với nguyên văn chữ Hán. Có nhiều trường phái giải khác nhau; khi hai cách giải không khớp, hãy xem thêm sách dịch đầy đủ.</p><p>Tác giả các phần của sách được nêu theo truyền thống. Giới nghiên cứu ngày nay cho rằng sách hình thành qua nhiều đời.</p></div></section>`};

/* ---------- điều hướng ---------- */
const di=(dau)=>{const h=location.hash.slice(1)||'home';if(h==='noi-dung')return main.focus();const m=h.match(/^(bai|que)-(\d+)$/);let muc=h;
 if(m&&+m[2]>=1&&+m[2]<=(m[1]==='bai'?25:64)){T[m[1]](+m[2]);muc=m[1]==='bai'?'bai-hoc':'64-que'}else if(T[h]&&h!=='bai'&&h!=='que')T[h]();else{muc='home';T.home()}
 $$('nav a').forEach(a=>a.hash==='#'+muc?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(!dau){scrollTo(0,0);main.focus({preventScroll:true})}};
$('#logohx').outerHTML=hx(QUE[23].b);
{const l=document.createElement('link'),c=[...new Set((BAI.map(b=>b.han).join('')+QUE.map(q=>q.han).join('')+THUAT_NGU.map(t=>t[1]).join('')).replace(/[ ·]/g,''))].join('');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@500&display=swap&text='+encodeURIComponent(c);document.head.append(l)}
addEventListener('hashchange',()=>di());di(true);
}
