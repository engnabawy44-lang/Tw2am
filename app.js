const $=s=>document.querySelector(s);
const screens=[...document.querySelectorAll('.screen')];
let selected='',character='الروبوت',friend='توأم',subject='القراءة';
const avatars={'الولد':'👦🏻','البنت':'👧🏻','القطة':'🐱','الروبوت':'🤖'};
function show(id){screens.forEach(x=>x.classList.toggle('active',x.id===id));window.scrollTo(0,0)}
function updateHome(){ $('#friendNameLabel').textContent=friend;$('#homeAvatar').textContent=avatars[character];$('#learnAvatar').textContent=avatars[character]; }
document.querySelectorAll('.character').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.character').forEach(x=>x.classList.remove('selected'));btn.classList.add('selected');selected=btn.dataset.character;$('#continueBtn').disabled=false;}));
$('#continueBtn').onclick=()=>{character=selected;$('#chosenAvatar').textContent=avatars[character];$('#friendName').value='';show('nameScreen');};
$('#saveName').onclick=()=>{const v=$('#friendName').value.trim();if(!v){$('#friendName').focus();return;}friend=v;localStorage.setItem('tw2am-profile',JSON.stringify({character,friend}));updateHome();show('home');};
const saved=localStorage.getItem('tw2am-profile');if(saved){try{const p=JSON.parse(saved);character=p.character||character;friend=p.friend||friend;updateHome();show('home');}catch{}}
document.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>show(b.dataset.back));
$('#lessonChoice').onclick=()=>{$('#uploadPanel').classList.remove('hidden');$('#practicePanel').classList.add('hidden');$('#learnTitle').textContent='أذاكر درس عندي';show('learn');};
$('#newChoice').onclick=()=>{$('#uploadPanel').classList.add('hidden');$('#practicePanel').classList.add('hidden');$('#learnTitle').textContent='أتعلم حاجة جديدة';show('learn');};
document.querySelectorAll('[data-subject]').forEach(b=>b.onclick=()=>{subject=b.dataset.subject;$('#subjectName').textContent=subject;$('#practicePanel').classList.remove('hidden');$('#feedback').textContent='';$('#answer').value='';$('#taskTitle').textContent=subject==='القراءة'?'اقرأ واختر الكلمة الصحيحة':'اكتب الحرف المطلوب';$('#taskPrompt').textContent=subject==='القراءة'?'أي كلمة تبدأ بحرف ب؟':'اكتب حرف الباء: ب';$('#readingOptions').classList.toggle('hidden',subject!=='القراءة');$('#answer').classList.toggle('hidden',subject==='القراءة');$('#sendAnswer').classList.toggle('hidden',subject==='القراءة');});
document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{const ok=b.dataset.answer==='باب';$('#feedback').textContent=ok?'أحسنت! 👏 كلمة «باب» تبدأ بحرف الباء.':'محاولة جميلة! خلينا نفكر: «باب» تبدأ بحرف ب.';});
$('#lessonFile').onchange=e=>{$('#fileName').textContent=e.target.files[0]?`تم اختيار: ${e.target.files[0].name} — لم يتم تحليل محتواه في هذه النسخة.`:'';};
$('#sendAnswer').onclick=()=>{const a=$('#answer').value.trim();if(!a){$('#feedback').textContent='اكتب إجابتك الأول يا بطل.';return;}const ok=subject==='الكتابة'&&(a==='ب'||a==='الباء');$('#feedback').textContent=ok?'ممتاز! كتبت حرف الباء صح. ⭐':'شاطر إنك حاولت. جرّب تكتب الحرف ده: ب';};
$('#changeCharacter').onclick=()=>{show('welcome');$('#continueBtn').disabled=true;document.querySelectorAll('.character').forEach(x=>x.classList.remove('selected'));};
$('#renameFriend').onclick=()=>{$('#chosenAvatar').textContent=avatars[character];$('#friendName').value=friend;show('nameScreen');};
$('#resetBtn').onclick=()=>show('home');
if('serviceWorker'in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}

// Voice prototype: uses browser speech APIs when the device supports them.
const voiceStatus=$('#voiceStatus'),micBtn=$('#micBtn'),speakBtn=$('#speakBtn');
const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
let recognition=null,listening=false;
function say(text){
  if(!('speechSynthesis' in window)){voiceStatus.textContent='النطق الصوتي غير مدعوم في المتصفح ده.';return;}
  window.speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(text);utterance.lang='ar-EG';utterance.rate=.88;
  utterance.onstart=()=>{voiceStatus.textContent='توأم بيتكلم دلوقتي…'};
  utterance.onend=()=>{voiceStatus.textContent='اضغط على الميكروفون واتكلم'};
  window.speechSynthesis.speak(utterance);
}
function stopListening(){if(recognition&&listening){recognition.stop();}listening=false;micBtn.classList.remove('listening');micBtn.textContent='🎤 ابدأ الكلام';}
if(!SpeechRecognition){micBtn.disabled=true;micBtn.textContent='الميكروفون غير مدعوم';voiceStatus.textContent='المتصفح لا يدعم تحويل الكلام إلى كتابة. جرّب Chrome.';}
else{
  recognition=new SpeechRecognition();recognition.lang='ar-EG';recognition.interimResults=false;recognition.maxAlternatives=1;
  recognition.onstart=()=>{listening=true;micBtn.classList.add('listening');micBtn.textContent='⏹ إيقاف التسجيل';voiceStatus.textContent='سامعك… اتكلم دلوقتي';};
  recognition.onresult=e=>{
    const spoken=e.results[0][0].transcript;voiceStatus.textContent='سمعتك بتقول: '+spoken;
    if(subject==='الكتابة'){$('#answer').value=spoken;$('#feedback').textContent='وصلت إجابتك بالصوت. اضغط إرسال الإجابة.';}
    else{const normalized=spoken.replace(/[ًٌٍَُِّْـ]/g,'').trim();$('#feedback').textContent=normalized.includes('باب')?'أحسنت! 👏 قلت كلمة باب صح.':'سمعتك! قلت: «'+spoken+'». جرّب تقول كلمة تبدأ بحرف الباء.';}
  };
  recognition.onerror=e=>{voiceStatus.textContent=e.error==='not-allowed'?'لازم تسمح للمتصفح باستخدام الميكروفون.':'حصلت مشكلة في التسجيل. جرّب تاني.';stopListening();};
  recognition.onend=()=>{listening=false;micBtn.classList.remove('listening');micBtn.textContent='🎤 ابدأ الكلام';};
  micBtn.onclick=()=>{if(listening){stopListening();return;}try{recognition.start();}catch{voiceStatus.textContent='استنى لحظة وجرب تاني.';}};
}
speakBtn.onclick=()=>{const prompt=$('#taskPrompt').textContent||'أهلاً بيك في توأم، يلا نتعلم سوا.';say('يلا يا بطل. '+prompt);};
