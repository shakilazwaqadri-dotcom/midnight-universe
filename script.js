// MIDNIGHT UNIVERSE — by Nazwa Shakila, for Gibran Arbi Saputra
// ===== EDIT BAGIAN INI SETIAP TAHUN =====
const LYRIC = ""; // tulis sendiri baris lirik Carnival yang mau ditampilkan di halaman chapter
const CHAPTERS = [
  { n: 19, date: "2026-12-14", unlocked: true, text: "Fill it with courage, growth, new discoveries, unexpected happiness, and moments worth remembering.", note: "I hope one day you look back at this chapter and realise how far you've come. Keep becoming. Keep dreaming. The universe has more waiting for you." },
  { n: 20, date: "2027-12-14", text: "", note: "" },   // isi text & note tanggal 14 Des 2027, otomatis terbuka
  { n: 21, date: "2028-12-14", text: "", note: "" },
];
const memories = [
  ["photo1.jpg","every universe has a first star. I'm glad our paths crossed","firstt datee kitaaa!! i'm soo happyy karnaa kamuu mengajakk akuu jalannn pada saat itu hehe, meski habis itu aku geser dengan teman aku dan cukup lelah asal bisaa pergi dengan kamuu menurutkuu sangattt worthyyy yeayyy, hal yang paling membahagiakan menurutkuu adalah ketika kitaa pergii mainn bersamaa and sharing our laugh..."],
  ["photo2.jpg","your smile","seeee? how prettyyy, i really reallyy likee ur smilee babyyy, selalu tersenyumm dan jalanii harii kamuu di umur ini dengan bahagiaa yaa sayangg heheh, disini aku senantiasa mengharapkan kebahagiaan kamuu, apapun ituuu."],
  ["photo3.jpg","silly moments","kita sama-sama kaku bangett hari itu ternyataa hahaha, aku bingung gaya apa begitu juga dengan kamuu, KITAA COCOK BANGET GASIHHH, u know what? i never expected that u will be my boyfriend hehe, i love u most."],
  ["photo4.jpg","our memories","akuu banyak bangett ambil picturess disinii, berharapp kamuu selalu ingattt sama hal-hall kecill yang sudahh kita lakukann, bahagiaa selaluu sayangkuuu."],
  ["photo5.jpg","my roman empire","some stories stay on your mind. you'ree one of my favourite chapters babyyy."],
  ["photo6.jpg","still collecting","i love taking pictures of u babeee."],
].map(([f,title,note]) => ({ image: "assets/" + f, title, note }));
const tracks = { intro:"assets/audio/my-kind-of-woman.mp3", photos:"assets/audio/my-kind-of-woman.mp3", letter:"assets/audio/forever.mp3", map:"assets/audio/forever.mp3" };
// ========================================

const $ = s => document.querySelector(s), app = $("#app"), sb = $("#soundButton");
// tahan banting: cocokkan dengan index.html lama maupun baru
let music = $("#bgm") || $("#backgroundMusic");
if(!music){ music = document.createElement("audio"); music.loop = true; document.body.appendChild(music); }
if(!window.confetti){ const sc = document.createElement("script"); sc.src = "https://cdnjs.cloudflare.com/ajax/libs/canvas-confetti/1.9.3/confetti.browser.min.js"; document.head.appendChild(sc); }
function toast(t){ let d = $("#toast"); if(!d){ d = document.createElement("div"); d.id = "toast"; d.className = "toast"; document.body.appendChild(d); } d.textContent = t; d.style.opacity = 1; clearTimeout(d.t); d.t = setTimeout(() => d.style.opacity = 0, 6000); }
const EXT = ["jpg","jpeg","png","webp","JPG","JPEG","PNG","jpg.jpeg","jpg.jpg","jpeg.jpg","png.png","jpg.png","png.jpg"], AEXT = ["mp3","m4a","wav","ogg","MP3","mp3.mp3","MP3.mp3"];
window.nextExt = img => { const i = +img.dataset.e + 1; if(i < EXT.length){ img.dataset.e = i; img.src = `${img.dataset.b}.${EXT[i]}`; } else { img.remove(); toast("Foto tidak ditemukan: " + img.dataset.b + ".jpg"); } };
let ai = 0, aBase = "";
let firstCode = 0;
music.onerror = () => {
  if(ai === 0) firstCode = music.error ? music.error.code : 0;
  ai++;
  if(ai < AEXT.length){ music.src = `${aBase}.${AEXT[ai]}`; music.play().catch(()=>{}); return; }
  const url = new URL(aBase + ".mp3", location.href).href;
  fetch(url, {method:"HEAD"}).then(r => toast(`Musik gagal. Kode ${firstCode}, HTTP ${r.status} → ${url}`)).catch(() => toast(`Musik gagal. Kode ${firstCode}, server tidak terjangkau → ${url}`));
};
let sound = true, ac, cur = "", finished = false;
const done = () => localStorage.getItem("mu_done") === "1";

// ---- audio
function play(n){ const t=tracks[n]; if(!sound||music.dataset.t===t) return; music.dataset.t=t; aBase=t.replace(/\.\w+$/,""); ai=0; music.src=t; music.volume=.55; music.play().catch(()=>{}); }
sb.onclick = () => { sound=!sound; sb.textContent = sound?"♫ SOUND ON":"♫ SOUND OFF"; sound?music.play().catch(()=>{}):music.pause(); };
function tone(f,d=.12,v=.08,type="sine",delay=0){
  if(!sound) return;
  ac = ac || new (window.AudioContext||window.webkitAudioContext)(); ac.resume();
  const o=ac.createOscillator(), g=ac.createGain(), t=ac.currentTime+delay;
  o.type=type; o.frequency.value=f; g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.001,t+d);
  o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t+d);
}
const pluk = () => { tone(520,.08,.12); tone(780,.1,.08,"sine",.05); };
const tok = () => { tone(130,.14,.3,"triangle"); tone(80,.12,.25,"square"); };
const sparkle = () => [1000,1400,1800].forEach((f,i)=>tone(f,.25,.05,"sine",i*.08));
const horn = () => { [392,392,523,659,784].forEach((f,i)=>tone(f,.35,.12,"sawtooth",i*.14)); tone(1047,1,.14,"sawtooth",.8); };

// ---- effects (canvas-confetti)
const cf = o => window.confetti && confetti(o);
const COL = ["#e8c98c","#ffffff","#b8a5e8","#d98ea7"];
const burst = (x=.5,y=.5,n=14) => cf({particleCount:n,spread:360,startVelocity:14,ticks:70,gravity:.4,origin:{x,y},shapes:["star"],colors:COL,scalar:.9});
document.addEventListener("click", e => burst(e.clientX/innerWidth, e.clientY/innerHeight, 8));
function party(){
  const end = Date.now()+3500;
  (function f(){ cf({particleCount:6,angle:60,spread:60,origin:{x:0,y:.8},colors:COL}); cf({particleCount:6,angle:120,spread:60,origin:{x:1,y:.8},colors:COL}); if(Date.now()<end) requestAnimationFrame(f); })();
  cf({particleCount:180,spread:130,origin:{y:.5},colors:COL});
}

// ---- helpers
const go = html => { app.innerHTML = html; scrollTo({top:0}); document.querySelectorAll(".tab").forEach(b => b.onclick = () => location.hash = b.dataset.h); };
const nav = on => `<nav class="tabs">${[["photos","📷 PHOTOS"],["letter","💌 LETTER"],["map","🗺 CHAPTERS"]].map(([h,t]) => `<button class="tab${h===on||(on==="chapter"&&h==="map")?" on":""}" data-h="${h}">${t}</button>`).join("")}</nav>`;
const waitClick = fn => setTimeout(() => app.addEventListener("click", fn, {once:true}), 400);
const reflow = (el,c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };
const imgTag = (m,i) => `<div class="ph"><img src="${m.image}" data-b="${m.image.replace(/\.\w+$/,"")}" data-e="0" alt="Memory ${i+1}" onerror="nextExt(this)"></div>`;

// ---- 00 start + countdown
function showStart(){
  cur="";
  go(`<section class="page"><div class="eyebrow">A TRANSMISSION FROM THE UNIVERSE</div><div class="ornament">✦ · ☾ · ✦</div>
  <h1>Midnight <em>Universe</em></h1><p class="description">forr my boyfiee... Gibran Arbi Saputra. setell musiknyaa dulu yakk ♫</p>
  <button class="button" id="go">BUKA TRANSMISI</button></section>`);
  $("#go").onclick = splash;
}
function splash(){
  play("intro");
  const word = "hi, honeyyy";
  go(`<section class="page splash"><div class="ornament">✦ ☾ ✦</div>
  <h1 class="hi">${[...word].map((c,i)=>`<span style="animation-delay:${i*.14}s">${c===" "?"&nbsp;":c}</span>`).join("")}</h1>
  <p class="description sub">akuuu buatt sesuatu yang spesial untukk kamuu ehehe ♡</p></section>`);
  [...word].forEach((_,i) => tone(600+i*60,.1,.04,"sine",i*.14));
  setTimeout(() => { sparkle(); burst(.5,.4,40); }, 1600);
  setTimeout(() => {
    const h = window.confetti && confetti.shapeFromText ? confetti.shapeFromText({text:"💛",scalar:2}) : "circle";
    cf({particleCount:30,spread:110,origin:{y:.65},shapes:[h],scalar:2,gravity:.6,ticks:160});
  }, 2300);
  setTimeout(countdown, 4600);
}
function countdown(){
  play("intro");
  go(`<section class="page"><div class="countdown" id="cd">3</div></section>`);
  let n = 3; tone(500,.1);
  const t = setInterval(() => { n--; if(n>0){ $("#cd").textContent=n; tone(500+(3-n)*150,.1); } else { clearInterval(t); sparkle(); eits(); } }, 1000);
}
function eits(){
  go(`<section class="page"><div class="ornament">✦ · ☾ · ✦</div><h1>eeeeits, <em>nungguin</em> yahhh?</h1>
  <p class="description">something special is orbiting your way...</p><p class="hint blink">CLICK ANYWHERE TO CONTINUE</p></section>`);
  waitClick(wkwk);
}
function wkwk(){
  tone(300,.1,.1,"square"); tone(400,.1,.1,"square",.1);
  go(`<section class="page"><h1 class="wkwk"><em>WKWKWK.</em></h1><p class="description">berharapp muncul apa tuhh? blumm yahhh sabarrr.</p>
  <p class="hint blink">CLICK ANYWHERE TO CONTINUE</p></section>`);
  waitClick(flowers);
}

// ---- 01 bouquet mini game
function flowers(){
  let c = 0; const pos = [];
  [[6,250,42],[5,190,34],[3,130,20]].forEach(([n,R,s]) => { for(let k=0;k<n;k++){ const a=(-s+2*s*k/(n-1))*Math.PI/180; pos.push([160+Math.sin(a)*R*.9, 335-Math.cos(a)*R]); } });
  const em = ["🌷","🌸","🌼","🌻"];
  go(`<section class="page"><div class="eyebrow">YOUR FIRST LITTLE QUEST</div><h1>Pick your <em>flowers.</em></h1>
  <p class="description">kaloo mau lanjut, pungut bunganya duluuu. wajib 14 tangkai! jangan kurangggg.</p>
  <div class="bq" id="bq"><svg viewBox="0 0 320 370">${pos.map((p,i)=>`<line id="s${i}" x1="160" y1="345" x2="${p[0]}" y2="${p[1]}"/>`).join("")}</svg>
  ${pos.map((p,i)=>`<button class="flower" data-i="${i}" style="left:${p[0]-24}px;top:${p[1]-24}px">${em[i%4]}</button>`).join("")}<div class="bow">🎀</div></div>
  <div class="counter" id="fc">0 / 14 FLOWERS COLLECTED</div><div class="progress"><div class="progress-fill" id="fp"></div></div>
  <p class="hint" id="fh">Pick every flower to unlock the next universe.</p><button class="button" id="fn" disabled>CONTINUE</button></section>`);
  document.querySelectorAll(".flower").forEach(b => b.onclick = () => {
    if(b.classList.contains("picked")) return;
    b.classList.add("picked"); $("#s"+b.dataset.i).classList.add("gone"); reflow($("#bq"),"shake");
    pluk(); c++;
    $("#fc").textContent = `${c} / 14 FLOWERS COLLECTED`; $("#fp").style.width = c/14*100+"%";
    if(c===14){ sparkle(); $("#fn").disabled=false; $("#fh").textContent="Yay! 14 tangkai bunga sudah di tanganmu 💐"; }
  });
  $("#fn").onclick = door;
}

// ---- 02 tok tok tok
function door(){
  let k = 0;
  go(`<section class="page"><div class="eyebrow">YOU'REEEE HOLDING 14 FLOWERS YIPPIEEE</div><h1>Knock, <em>knock.</em></h1>
  <p class="description">adaaa sesuatuu yang nungguu km di balik pintuuu. ketuk tiga kali.</p>
  <div class="doorframe" id="fr"><div class="light"></div><button class="door" id="door" aria-label="Pintu"><span class="knob"></span></button></div>
  <div class="held" id="held">💐<b>14</b></div><div class="counter" id="kc">KNOCKS: 0 / 3</div></section>`);
  $("#door").onclick = () => {
    if(k>=3) return; k++; reflow($("#door"),"shake"); tok();
    $("#kc").textContent = `KNOCKS: ${k} / 3`;
    if(k===3){ setTimeout(() => { $("#fr").classList.add("open"); $("#held").classList.add("pop"); horn(); party(); }, 400); setTimeout(birthday, 1500); }
  };
}

// ---- 03 surprise
function birthday(){
  go(`<section class="page"><div class="eyebrow">SURPRISEEEEEEEE!</div><div class="ornament">✦ ✧ ☾ ✧ ✦</div>
  <h1 class="birthday-title">HAPPiESSTTT<br><em>19TH</em><br>BIRTHDAYYYY YAYYY!</h1><div class="bname">Gibran Arbi Saputra</div>
  <p class="description">14 Desember 2026<br><br>happy birthday, my roman empire, my love.<br>welcome to your nineteenth chapter.</p>
  <button class="button" id="nx">ENTER OUR CONSTELLATION</button></section>`);
  $("#nx").onclick = photos;
}

// ---- 04 constellation
function photos(){
  const rev = finished, seen = new Set(); cur = "photos"; if(rev && location.hash !== "#photos") location.hash = "photos"; play("photos");
  go(`<section class="page">${rev?nav("photos"):""}<div class="eyebrow">A SKY FULL OF MEMORIES</div><h1>Our <em>Constellation.</em></h1>
  <p class="description">setiap bintang punya cerita. klik semua foto yang goyang-goyang minta dibuka ini.</p>
  <div class="counter" id="pc">${rev?memories.length:0} / ${memories.length} MEMORIES DISCOVERED</div>
  <div class="photo-grid">${memories.map((m,i)=>`<article class="polaroid${rev?" open":""}" data-i="${i}">${imgTag(m,i)}<div class="photo-title">${m.title}</div><div class="photo-note">${m.note}</div></article>`).join("")}</div>
  <button class="button" id="wrap" ${rev?"":"disabled"}>${rev?"KEMBALI KE CHAPTERS":"WRAP ALL OUR MEMORIES"}</button><p class="hint">${rev?"semuaaa keanangann awall kita masih di sinii ✦":"jangann lupa buka semua fotooo yakkk."}</p></section>`);
  document.querySelectorAll(".polaroid").forEach(card => card.onclick = () => {
    if(card.classList.contains("open")) return;
    card.classList.add("open"); seen.add(card.dataset.i); tone(650,.1);
    $("#pc").textContent = `${seen.size} / ${memories.length} MEMORIES DISCOVERED`;
    if(seen.size===memories.length){ sparkle(); $("#wrap").disabled=false; }
  });
  $("#wrap").onclick = rev ? () => location.hash = "map" : wrapBox;
}

// ---- 05 box -> envelope
function wrapBox(){
  let n = 0;
  go(`<section class="page"><div class="eyebrow">WRAP THEM UP</div><h1>masukin ke <em>kotak.</em></h1>
  <p class="description">Klik setiap foto untuk memasukkannya ke dalam kotak.</p>
  <div class="tray">${memories.map((m,i)=>`<button class="thumb" aria-label="Foto ${i+1}">${imgTag(m,i)}</button>`).join("")}</div>
  <div class="box" id="box"><div class="lid"></div><div class="base"><i class="rib"></i></div></div>
  <div class="counter" id="bc">0 / ${memories.length} DIMASUKKAN</div><p class="hint" id="bh"></p><div id="slot"></div></section>`);
  const box = $("#box");
  document.querySelectorAll(".thumb").forEach(t => t.onclick = () => {
    t.classList.add("in"); n++; pluk();
    $("#bc").textContent = `${n} / ${memories.length} DIMASUKKAN`;
    if(n===memories.length) setTimeout(() => {
      box.classList.add("closed"); sparkle(); $("#bh").textContent = "semua sudah kebungkus. klik kotaknya untuk dibukaa!";
      box.onclick = () => {
        box.onclick = null; box.classList.remove("closed"); box.classList.add("opened"); play("letter"); sparkle(); party();
        $("#bh").textContent = "waduhh adaaa surat di dalamnya... klik suratnyaaa.";
        $("#slot").innerHTML = `<button class="env" id="env" aria-label="buka surat">💌</button>`;
        $("#env").onclick = letter;
      };
    }, 900);
  });
}

// ---- 06 letter
function letter(){
  const rev = finished; cur = "letter"; if(rev && location.hash !== "#letter") location.hash = "letter"; play("letter");
  go(`<section class="page">${rev?nav("letter"):""}<div class="eyebrow">A LETTER UNDER THE SAME SKY</div><div class="paper"><div class="letter" id="letter">
  <h2>my roman empire,</h2><p>teruntuk kekasihku, Gibran.</p>
  <p>selamattt ulang tahun yang ke-19 sayanggg. hari iniii aku ingin merayakan bukann hanya bertambahnya usiamuu, tapii juga semuaaa hal kecil yang membentuk dirimu menjadi seseorang yang begitu berartiii, berartiii terhadap semuaa orangg yang ada disekitarmuu, termasukk akuuu.</p>
  <p>terimaaa kasiihhh sudaaaa menjadi bagian dari cerita yang sedang kita tulissss. dimulaiii dari hal-hal yangg sederhanaaa, seperti kamuu yang bawainn hansaplast ketikaa kakikuu lecett, and momen ketika u hold my hand in Blok M ehehehe. akuuu menyimpan semuanya sebagai bagian dari semestaaaku, memori di dalam ingatan terdalamku.</p>
  <p>bismillahh di usia yang baru ini, kamu diberi banyak alasan untuk bertumbuhhh, keberanian untuk mengejar hal-hal yang kamu inginkann, dan ketenangan saat dunia terasa terlalu ramai.</p>
  <p>i hope you always find your light, even on the longest nights.</p>
  <p>and if life is a universe full of endless possibilities, i hope we get to make many more beautiful memories along the wayy.</p>
  <p>happy 19th birthday, Gibran Arbi Saputra, kasihku, duniaku. this is your chapter, and i hope you make it wonderfulll!!! yeayyy. uu alwayss made butterfly in my stomach, aku memiliki hadiah untuk kamu, sayangnya kita jarang bertemu. aku tidak tahuu kapan pastinya hadiah itu akan sampai di tangan kamu, semoga hadiah itu bisa sampai ke tangan pemiliknya hehehe..</p>
  <p class="signature">dengan sepenuh hati,<br>Nazwa Shakila, perempuanmu. ✦</p></div></div>
  <p class="hint" id="lh">${rev?"surat ini selalu ada di sini ♡":"bacaaa sampai paling bawah dulu ya. ↓"}</p>${rev?`<button class="button" id="bk">KEMBALI KE CHAPTERS</button>`:""}</section>`);
  if(rev) return void ($("#bk").onclick = () => location.hash = "map");
  const l = $("#letter"); let ready = false;
  l.onscroll = () => {
    if(ready || l.scrollTop + l.clientHeight < l.scrollHeight - 10) return;
    ready = true; l.classList.add("ready"); sparkle(); $("#lh").textContent = "sekaranggg klik kertas suratnya untuk membaliknya ✦";
    l.onclick = () => { l.classList.add("flip"); tone(300,.3,.1,"triangle"); setTimeout(() => { localStorage.setItem("mu_done","1"); finished = true; map(); }, 900); };
  };
}

// ---- 07 chapters (multi-page, only after the journey is finished)
const unlocked = c => c.unlocked || new Date() >= new Date(c.date + "T00:00:00+07:00");
const fmt = d => new Date(d + "T00:00:00").toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"});
function map(){
  cur = "map"; if(location.hash !== "#map") location.hash = "map";
  play("map");
  go(`<section class="page">${nav("map")}<div class="eyebrow">TURN THE PAGE. THE STORY CONTINUES.</div>
  <h1>The Chapters <em>of Us.</em></h1>${LYRIC ? `<div class="lyric">♪ ${LYRIC} ♪</div>` : ""}
  <p class="description">every birthday is a new orbit. some chapters have already become memories, while others are still waiting to unfold..</p>
  <div class="chapter-map">${CHAPTERS.map((c,i) => {
    const u = unlocked(c), first = i===0;
    return (i?`<div class="connector"></div>`:"") + `<button class="chapter ${u?"active":"locked"}" data-n="${c.n}"><div class="chapter-number">${c.n}</div><h3>Chapter ${c.n}</h3>
    <small>${u ? (first?"RIGHT NOW · UNLOCKED":"UNLOCKED") : "COMING SOON, BABEEEEE 🔒"}</small></button>`; }).join("")}</div>
  <p class="hint" id="mh">Klik Chapter 19 untuk membukanya. Website ini akan bertambah setiap 14 Desember ✦</p></section>`);
  document.querySelectorAll(".chapter").forEach(b => b.onclick = () => {
    const c = CHAPTERS.find(x => x.n == b.dataset.n);
    if(unlocked(c)){ sparkle(); location.hash = "chapter-" + c.n; }
    else { reflow(b,"shake"); tok(); $("#mh").textContent = `belum waktunyaa, sayanggg. Chapter ${c.n} terbuka pada ${fmt(c.date)}.`; }
  });
}
function chapterPage(n){
  const c = CHAPTERS.find(x => x.n === n); if(!c || !unlocked(c)) return map();
  cur = "chapter-" + n;
  go(`<section class="page">${nav("chapter")}<div class="eyebrow">${fmt(c.date).toUpperCase()}</div><div class="ornament">✦ ☾ ✦</div><h1>Chapter <em>${n}.</em></h1>
  <p class="description">${c.text || "halaman ini sedang ditulis. Tunggu ya ✦"}</p>
  <div class="chapter-content"><h2>A note from Shakila</h2><p class="description">Teruntuk kekasihku, Gibran.<br><br>${c.note || "..."}<br><br>dengan kasih,<br>Nazwa Shakila, perempuanmu. ✦</p></div>
  <button class="button" id="back">BACK TO CHAPTER MAP</button></section>`);
  party(); $("#back").onclick = () => location.hash = "map";
}
function route(){
  if(!done()) return;
  const h = location.hash.slice(1); if(h === cur) return;
  if(!/^(map|photos|letter|chapter-\d+)$/.test(h)) return;
  finished = true;
  h.startsWith("chapter-") ? chapterPage(+h.slice(8)) : h === "map" ? map() : h === "photos" ? photos() : letter();
}
addEventListener("hashchange", route);

// ---- stars
const cv = $("#starCanvas"), x = cv.getContext("2d"); let stars = [];
function resize(){
  cv.width = innerWidth*devicePixelRatio; cv.height = innerHeight*devicePixelRatio;
  stars = Array.from({length:130}, () => ({x:Math.random()*cv.width,y:Math.random()*cv.height,s:Math.random()*2,o:Math.random(),v:Math.random()*.01+.002}));
}
(function tick(){
  x.clearRect(0,0,cv.width,cv.height);
  stars.forEach(s => { s.o += s.v; if(s.o>1||s.o<.15) s.v*=-1; x.beginPath(); x.arc(s.x,s.y,s.s*devicePixelRatio,0,7); x.fillStyle=`rgba(255,235,190,${s.o})`; x.fill(); });
  requestAnimationFrame(tick);
})();
addEventListener("resize", resize); resize();

// ---- go!
if(/[?&]check/.test(location.search)){
  go(`<section class="page"><h1>Cek <em>File</em></h1><p class="description">Protokol: ${location.protocol}${location.protocol==="file:" ? " ⚠ jangan klik dua kali index.html; buka lewat Live Server atau link online." : ""}<br>✅ = ketemu, ❌ = nama/lokasi file salah.</p><div id="ck" style="text-align:left;max-width:560px;margin:auto;font:13px/2 monospace"></div></section>`);
  (async () => { for(const p of [...Object.values(tracks), ...memories.map(m => m.image)]){ let ok = false; try{ ok = (await fetch(p,{method:"HEAD"})).ok; }catch(e){} $("#ck").insertAdjacentHTML("beforeend", `<div>${ok?"✅":"❌"} ${p}</div>`); } })();
} else /^#(map|photos|letter|chapter-\d+)$/.test(location.hash) && done() ? route() : (location.hash = "", showStart());
