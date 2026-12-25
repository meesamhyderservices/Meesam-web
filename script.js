(()=>{const o=document.getElementById('num'),p=document.getElementById('pre'),t0=performance.now();o.textContent='0%';
p.addEventListener('animationstart',e=>{if(e.animationName==='up2')p.classList.add('go')});
(function f(t){const k=Math.max(0,Math.min(1,(t-t0)/3000));o.textContent=Math.round(k*k*(3-2*k)*100)+'%';if(k<1)requestAnimationFrame(f)})(t0)})();

document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const bar=document.getElementById('bar');
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.transform=`scaleX(${h.scrollTop/(h.scrollHeight-h.clientHeight||1)})`},{passive:true});

(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const cards=[...document.querySelectorAll('.p')],cl=v=>Math.max(0,Math.min(1,v));
const parts=cards.map(c=>({h:c.querySelector('h2'),list:[...c.querySelectorAll('li')],art:c.children[1].firstElementChild}));
let wait=false;
function draw(){wait=false;const H=innerHeight,tops=cards.map(c=>c.getBoundingClientRect().top);
cards.forEach((c,i)=>{const inn=cl((H-tops[i])/(H*.85)),e=1-Math.pow(1-inn,3),over=i+1<cards.length?cl((H-tops[i+1])/H):0,o=parts[i],side=i%2?-1:1;
c.style.transformOrigin=`50% ${c.offsetHeight-H/2}px`;
c.style.transform=over?`perspective(1200px) translateY(${-40*over}px) scale(${1-.12*over}) rotateX(${7*over}deg)`:'';
c.style.filter=over?`brightness(${1-.55*over})`:'';
o.h.style.transform=`translateX(${-90*(1-e)}px)`;o.h.style.opacity=e;
o.list.forEach((li,n)=>{const k=cl(inn*1.8-.4-n*.15);li.style.transform=`translateX(${-40*(1-k)}px)`;li.style.opacity=k});
o.art.style.transform=`translateY(${140*(1-e)}px) rotate(${9*side*(1-e)}deg) scale(${.82+.18*e})`;});}
const ask=()=>{if(!wait){wait=true;requestAnimationFrame(draw)}};
function size(){cards.forEach(c=>c.style.setProperty('--top',Math.min(0,innerHeight-c.offsetHeight)+'px'));ask()}
addEventListener('scroll',ask,{passive:true});addEventListener('resize',size);addEventListener('load',size);document.fonts&&document.fonts.ready.then(size);size();})();

(()=>{
const L={
en:{code:'en-US',t:'Sara',ph:'Type your question…',chips:['Show projects','Work with Meesam','Book a meeting','Price?'],wa:'Chat with Meesam on WhatsApp',msg:'Hi Meesam, I saw your portfolio and want to discuss a project.',
hi:'Hello sir! Meesam is not available right now. I am Sara, his AI assistant, and I can discuss the projects he has done with you. If you want to take a project further with him, I can connect you directly. Shall we start with his projects?',
services:'Meesam does website and app design and full stack development, from the first design to the working product.',
projects:'Meesam has worked on projects like Indus Services, Indus Express, Urge of Immigration, NexGen Corporation and Tee’s Hair Oil. You can see each one on this website. Would you like to do a project with him? I can connect you or arrange a meeting.',
web:'Yes. Meesam can design and build it. Your business can have a site like the live projects on this page, shaped around what your customers need. What is your business?',
work:'Great, sir. Meesam is a developer. I can connect you with him directly, or arrange a meeting. Just say “book a meeting”.',
meet:'Sure, sir. Which day and time suit you for a meeting with Meesam?',
booked:'Thank you, sir. Tap the button to send your meeting request to Meesam. He will confirm the time.',
price:'Please hold on, sir. Let me connect you with Meesam himself for pricing.',
time:'The timeline depends on your project. Let me connect you with Meesam to confirm it.',
contact:'You can reach Meesam on WhatsApp +92 305 3831593 or at meesamhyder.services@gmail.com.',
other:'Good question. I can tell you about Meesam’s services and projects. For anything else, talk to Meesam directly.',
nomic:'I cannot use the microphone here. Please allow mic access, or open the live website in Chrome. You can also type.',novoice:'This device has no voice for this language, so I will reply in text.'},
ur:{code:'ur-PK',t:'سارہ',ph:'اپنا سوال لکھیں…',chips:['پروجیکٹس','میثم کے ساتھ کام','میٹنگ رکھیں','قیمت؟'],wa:'واٹس ایپ پر میثم سے بات کریں',msg:'السلام علیکم میثم، میں نے آپ کا پورٹ فولیو دیکھا، ایک پروجیکٹ پر بات کرنی ہے۔',
hi:'السلام علیکم سر! میثم ابھی دستیاب نہیں ہیں۔ میں سارہ ہوں، ان کی اے آئی اسسٹنٹ، اور ان کے کیے ہوئے پروجیکٹس پر آپ سے بات کر سکتی ہوں۔ اگر آپ آگے ان کے ساتھ کوئی پروجیکٹ کرنا چاہیں تو میں آپ کا براہ راست رابطہ کروا سکتی ہوں۔ کیا ہم ان کے پروجیکٹس سے شروع کریں؟',
services:'میثم ویب سائٹ اور ایپ کی ڈیزائننگ اور فل اسٹیک ڈویلپمنٹ کرتے ہیں، ڈیزائن سے لے کر تیار پروڈکٹ تک۔',
projects:'میثم نے انڈس سروسز، انڈس ایکسپریس، ارج آف امیگریشن، نیکسجن کارپوریشن اور ٹیز ہیئر آئل جیسے پروجیکٹس کیے ہیں، جو اس ویب سائٹ پر موجود ہیں۔ کیا آپ ان کے ساتھ پروجیکٹ کرنا چاہیں گے؟ میں رابطہ یا میٹنگ کروا سکتی ہوں۔',
web:'جی بالکل۔ میثم اسے ڈیزائن اور تیار کر سکتے ہیں، اس صفحے کے لائیو پروجیکٹس کی طرح، آپ کے گاہکوں کی ضرورت کے مطابق۔ آپ کا کاروبار کیا ہے؟',
work:'بہت خوب سر۔ میثم ڈویلپر ہیں۔ میں آپ کا براہ راست رابطہ کروا سکتی ہوں یا میٹنگ رکھوا سکتی ہوں۔',
meet:'جی ضرور سر۔ میثم کے ساتھ میٹنگ کے لیے کون سا دن اور وقت مناسب رہے گا؟',
booked:'شکریہ سر۔ بٹن دبا کر میٹنگ کی درخواست میثم کو بھیج دیں، وہ وقت کنفرم کریں گے۔',
price:'ذرا رکیے سر، قیمت کے لیے میں آپ کا رابطہ خود میثم سے کرواتی ہوں۔',
time:'وقت کا انحصار پروجیکٹ پر ہے۔ میں آپ کا رابطہ میثم سے کرواتی ہوں۔',
contact:'آپ میثم سے واٹس ایپ +92 305 3831593 یا meesamhyder.services@gmail.com پر رابطہ کر سکتے ہیں۔',
other:'میں میثم کی سروسز اور پروجیکٹس کے بارے میں بتا سکتی ہوں۔ باقی باتوں کے لیے براہ راست میثم سے بات کریں۔',
nomic:'یہاں مائیک دستیاب نہیں، براہ کرم لکھیں۔',novoice:'اس ڈیوائس میں اردو آواز نہیں ہے، اس لیے میں لکھ کر جواب دوں گی۔'},
ar:{code:'ar-AE',t:'سارة',ph:'اكتب سؤالك…',chips:['المشاريع','العمل مع ميثم','حجز اجتماع','السعر؟'],wa:'تواصل مع ميثم على واتساب',msg:'مرحباً ميثم، شاهدت أعمالك وأريد مناقشة مشروع.',
hi:'مرحباً سيدي! ميثم غير متاح حالياً. أنا سارة، مساعدته الذكية، ويمكنني أن أناقش معك المشاريع التي أنجزها. وإذا أردت تنفيذ مشروع معه، يمكنني أن أوصلك به مباشرة. هل نبدأ بمشاريعه؟',
services:'يقدّم ميثم تصميم المواقع والتطبيقات وتطويرها بالكامل، من التصميم حتى المنتج الجاهز.',
projects:'أنجز ميثم مشاريع مثل Indus Services وIndus Express وUrge of Immigration وNexGen Corporation وTee’s Hair Oil، وتجدها في هذا الموقع. هل تود تنفيذ مشروع معه؟ يمكنني أن أوصلك به أو أرتب اجتماعاً.',
web:'نعم، يمكن لميثم تصميمه وتطويره، مثل المشاريع المنشورة في هذه الصفحة وبما يناسب عملاءك. ما هو نشاطك التجاري؟',
work:'ممتاز سيدي. ميثم مطوّر، ويمكنني أن أوصلك به مباشرة أو أرتب اجتماعاً.',
meet:'بكل سرور سيدي. ما اليوم والوقت المناسبان لك للاجتماع مع ميثم؟',
booked:'شكراً سيدي. اضغط الزر لإرسال طلب الاجتماع إلى ميثم، وسيؤكد لك الموعد.',
price:'لحظة من فضلك، سأوصلك بميثم شخصياً لمعرفة السعر.',
time:'المدة تعتمد على المشروع. سأوصلك بميثم لتأكيدها.',
contact:'يمكنك التواصل مع ميثم على واتساب +92 305 3831593 أو meesamhyder.services@gmail.com',
other:'يمكنني إخبارك عن خدمات ميثم ومشاريعه. لأي شيء آخر تحدّث مع ميثم مباشرة.',
nomic:'الميكروفون غير متاح هنا، يرجى الكتابة.',novoice:'لا يوجد صوت عربي على هذا الجهاز، لذلك سأرد كتابةً.'}};
const intents=[
['meet',/meeting|meet\b|schedule|appointment|book|mulaqat|میٹنگ|ملاقات|اجتماع|موعد/i],
['work',/work with|hire|start a project|go ahead|interested|aage|kaam karwa|کام کروا|میثم کے ساتھ|العمل مع|أريد مشروع/i],
['price',/price|cost|charge|budget|rate|quot|money|pay|how much|paisa|paise|kitn[ae] ka|qeemat|kharch|قیمت|پیس|خرچ|بجٹ|سعر|تكلف|كلفة|بكم|ميزانية/i],
['time',/how long|timeline|deadline|how many days|kab tak|kitne din|کتنے دن|کب تک|مدة|كم يوم|متى/i],
['contact',/contact|whats ?app|email|phone|number|call|talk to|rabta|رابطہ|نمبر|تواصل|رقم|اتصال/i],
['projects',/project|portfolio|sample|example|previous|work you|پروجیکٹ|کام دکھا|مشاريع|المشاريع|أعمال/i],
['services',/service|what do you|what.*do\b|skill|offer|kya kaam|kaam karte|کیا کام|سروس|خدمات|ماذا تعمل|ماذا تقدم/i],
['web',/web|site|app\b|apps|design|develop|shop|store|chahiye|banwa|banana|ویب|ایپ|بنوا|چاہیے|موقع|تطبيق|تصميم/i],
['hi',/^\s*(hi|hello|hey|salam|assalam|aoa|سلام|السلام|مرحبا|اهلا|أهلا)/i]];
const $=id=>document.getElementById(id),box=$('ag'),btn=$('ag-b'),log=$('ag-log'),inp=$('ag-i'),sel=$('ag-l');
let asked=false,lang='en',voice=false,rec=null;
const synth=window.speechSynthesis;
function add(text,cls){const d=document.createElement('div');d.textContent=text;d.dir='auto';if(cls)d.className=cls;log.appendChild(d);log.scrollTop=log.scrollHeight;return d}
let warned={};
function say(text){if(!voice||!synth)return;synth.cancel();const want=L[lang].code.slice(0,2),all=synth.getVoices(),mine=all.filter(x=>x.lang.toLowerCase().startsWith(want)),
score=x=>(/female|sara|samantha|zira|jenny|aria|sonia|libby|susan|karen|moira|uzma|gul|fatima|salma|hala|zariyah|hoda|laila|mariam/i.test(x.name)?4:0)+(/natural|neural|enhanced|premium|online/i.test(x.name)?2:0)-(/\bmale\b|david|mark|guy|ryan|daniel|asad|salman|hamdan|naayf|maged|tarik/i.test(x.name)?5:0),
v=mine.sort((a,b)=>score(b)-score(a))[0];
if(!v&&all.length&&want!=='en'){if(!warned[want]){warned[want]=1;add(L[lang].novoice)}return}
const u=new SpeechSynthesisUtterance(text);u.lang=L[lang].code;u.pitch=1.08;u.rate=.96;if(v)u.voice=v;u.onstart=()=>btn.classList.add('talk');u.onend=u.onerror=()=>btn.classList.remove('talk');synth.speak(u)}
function handoff(extra){const a=document.createElement('a');a.textContent=L[lang].wa;a.href='https://wa.me/923053831593?text='+encodeURIComponent(L[lang].msg+(extra?' | Meeting: '+extra:''));a.target='_blank';a.rel='noopener';log.appendChild(a);log.scrollTop=log.scrollHeight}
function setLang(l,greet){lang=l;sel.value=l;const t=L[l];$('ag-t').textContent=t.t;inp.placeholder=t.ph;box.dir=l==='en'?'ltr':'rtl';
$('ag-q').replaceChildren(...t.chips.map((c,i)=>{const b=document.createElement('button');b.type='button';b.textContent=c;b.onclick=()=>ask(c,['projects','work','meet','price'][i]);return b}));
if(greet){add(t.hi);say(t.hi)}}
function ask(q,k){add(q,'me');
if(/[\u0600-\u06ff]/.test(q)){const urdu=/[ٹڈڑںھہےۓگچپژکی]/.test(q);const l=urdu?'ur':'ar';if(l!==lang)setLang(l)}
k=k||(intents.find(x=>x[1].test(q))||['other'])[0];
const when=asked&&!['price','projects','services','meet'].includes(k)?q:'';if(when)k='booked';asked=k==='meet';
setTimeout(()=>{const r=L[lang][k];add(r);say(r);if(['price','time','contact','other','work','booked'].includes(k))handoff(when)},450)}
function toggle(open){box.hidden=!open;btn.setAttribute('aria-expanded',open);if(open){if(!log.children.length)setLang(lang,true)}else{synth&&synth.cancel();btn.classList.remove('talk');rec&&rec.abort()}}
btn.onclick=()=>toggle(box.hidden);$('ag-x').onclick=()=>toggle(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)toggle(false)});
sel.onchange=()=>setLang(sel.value,true);
$('ag-s').onclick=e=>{voice=!voice;e.currentTarget.classList.toggle('muted',!voice);if(!voice){synth&&synth.cancel();btn.classList.remove('talk')}};
$('ag-f').onsubmit=e=>{e.preventDefault();const q=inp.value.trim();if(q){inp.value='';ask(q)}};
$('ag-m').onclick=()=>{const R=window.SpeechRecognition||window.webkitSpeechRecognition,m=$('ag-m');if(rec){rec.stop();return}if(!R){add(L[lang].nomic);return}
synth&&synth.cancel();btn.classList.remove('talk');rec=new R();rec.lang=L[lang].code;rec.onresult=e=>(voice=true,$('ag-s').classList.remove('muted'),ask)(e.results[0][0].transcript);rec.onerror=e=>{if(e.error!=='aborted'&&e.error!=='no-speech')add(L[lang].nomic)};rec.onend=()=>{rec=null;m.classList.remove('on')};
try{rec.start();m.classList.add('on')}catch(x){rec=null;add(L[lang].nomic)}};
setLang('en');
})();
