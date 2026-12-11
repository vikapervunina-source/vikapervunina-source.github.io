const A=new URL('./grow-food/',import.meta.url).href;
const gfData={"GF_SERIES": [["gf-story-hd-0-0.webp", "gf-story-hd-0-1.webp", "gf-story-hd-0-2.webp"], ["gf-story-hd-1-0.webp", "gf-story-hd-1-1.webp", "gf-story-hd-1-2.webp", "gf-story-hd-1-3.webp", "gf-story-hd-1-4.webp"], ["gf-story-hd-2-0.webp", "gf-story-hd-2-1.webp", "gf-story-hd-2-2.webp"], ["gf-story-hd-3-0.webp", "gf-story-hd-3-1.webp", "gf-story-hd-3-2.webp", "gf-story-hd-3-3.webp", "gf-story-hd-3-4.webp"], ["gf-story-hd-4-0.webp", "gf-story-hd-4-1.webp", "gf-story-hd-4-2.webp"], ["gf-story-hd-5-0.webp", "gf-story-hd-5-1.webp", "gf-story-hd-5-2.webp", "gf-story-hd-5-3.webp"], ["gf-story-hd-6-0.webp", "gf-story-hd-6-1.webp", "gf-story-hd-6-2.webp"], ["gf-story-hd-7-0.webp", "gf-story-hd-7-1.webp", "gf-story-hd-7-2.webp"]], "GF_EMAIL": ["letter-view-source-0.png", "letter-view-source-1.png", "letter-view-source-2.png"], "GF_EMAIL_PREVIEWS": ["letter-preview-source-0.png", "letter-preview-source-1.png", "letter-preview-source-2.png"], "GF_SOCIAL": [{"src": "publication-layout-hd-0.webp", "d": [54, 846, 965, 1428], "m": [19, 402, 369, 626], "label": "Подборка публикаций в соцсетях"}, {"src": "publication-layout-hd-1.webp", "d": [54, 1714, 965, 2353], "m": [19, 1015, 369, 1261], "label": "Примеры публикаций и карусель"}, {"src": "publication-layout-hd-2-revised.webp", "d": [54, 2378, 965, 3217], "m": [19, 1270, 369, 1592], "label": "Карусели Grow Food"}], "GF_STATIC_ART": {"role": {"src": "role-hd.webp", "label": "Моя роль в Grow Food", "d": [54, 226, 965, 808], "m": [19, 166, 369, 389]}, "guides": {"src": "guides-hd.webp", "label": "Гайды и шаблоны", "d": [54, 272, 965, 853], "m": [19, 284, 369, 507]}}};
const strings={"en": {"email": "Email", "reset": "Reset zoom", "zoom": "Enlarge image", "viewEmail": "View email campaigns", "viewSocial": "View social media work", "social": ["Social media highlights", "Example posts and carousel", "Grow Food carousels"], "openCollection": "Open collection", "openEmail": "Open email", "story": "Story", "openSeries": "Open series", "frame": "slide", "of": "of", "storySection": "In-app Stories", "covers": "Series covers", "prevStory": "Previous story", "nextStory": "Next story", "hintMobile": "Tap a cover and use the arrows to browse", "hintDesktop": "Click a cover to view the series", "video": "Custom Grow Food Telegram emoji", "role": "My role and areas of work at Grow Food. Original Russian artwork.", "guides": "Grow Food guidelines and templates", "close": "Close image viewer", "prev": "Previous", "next": "Next"}, "ru": {"email": "Письмо", "reset": "Вернуть исходный размер", "zoom": "Увеличить изображение", "viewEmail": "Просмотр рассылок", "viewSocial": "Просмотр публикаций", "social": ["Подборка публикаций в соцсетях", "Примеры публикаций и карусель", "Карусели Grow Food"], "openCollection": "Открыть подборку", "openEmail": "Открыть письмо", "story": "Сторис", "openSeries": "Открыть серию", "frame": "кадр", "of": "из", "storySection": "Сторис в приложении", "covers": "Обложки серий", "prevStory": "Предыдущая сторис", "nextStory": "Следующая сторис", "hintMobile": "Нажми на обложку и листай стрелками", "hintDesktop": "Нажми на обложку, чтобы посмотреть серию", "video": "Фирменные эмодзи Grow Food", "role": "Моя роль: дизайн коммуникаций Grow Food. Публикации в соцсетях, сторис в приложении, email-рассылки, фирменные эмодзи, гайды и шаблоны.", "guides": "Гайды и шаблоны", "close": "Закрыть просмотр", "prev": "Назад", "next": "Дальше"}};
const englishCopy={"social": ["social media|posts", "The designs use clean compositions with a single focal point, bold headlines and realistic imagery of food and people. I use AI to explore ideas and create visuals, then refine the design and assemble the final layouts. The brand palette, expressive typography and simple graphics tie together posts, carousels and Stories. Recurring design elements make each content series recognisable while leaving room for different ideas and stories.", "AI tools: ChatGPT, Nano Banana and Soul 2.0, with Kling and Seedance 2.5 for selected video projects."], "stories": ["in-app Stories", "Stories for the Grow Food app, from product offers to useful content. Bold headlines, realistic imagery and brand colours help the key message stand out. Consistent composition and typography make the slides read as one story."], "email": ["email campaigns", "Email designs and visuals for Grow Food. A clear structure, prominent headlines and contrasting buttons help readers spot the offer and see what to do next. The brand palette, typography and imagery keep the emails visually consistent."], "emoji": ["custom Telegram|emoji", "Custom emoji in Grow Food’s visual style for the team’s internal channels and the brand’s public Telegram channel. The icons add emphasis, break up messages and highlight key information while keeping a consistent look."], "guides": ["guidelines and|templates", "I developed guidelines and templates for in-app Stories, push notifications, email banners and campaigns, as well as video guidelines covering typography, subtitles, graphics and safe areas. I also contributed to Grow Food’s visual communications guide.", "These materials bring together requirements for different formats and help the team create consistent content."], "role": ["my role", "I designed social posts, in-app Stories, email campaigns and custom emoji. I also developed guidelines and templates for the team and contributed to Grow Food’s visual system."]};
export function mountGrowFood(host,locale='ru'){
const t=strings[locale]||strings.ru;
const root=host.attachShadow({mode:'open'});
const style=document.createElement('link');style.rel='stylesheet';
style.href=new URL('./grow-food.css?v=1',import.meta.url);
const lightTemplate=document.createElement('template');
lightTemplate.innerHTML="<dialog id=\"lightbox\" aria-label=\"Просмотр работ\"><button class=\"close\" type=\"button\" aria-label=\"Закрыть\">×</button><button class=\"light-scale\" type=\"button\" aria-label=\"Увеличить изображение\" aria-pressed=\"false\">+</button><button class=\"light-arrow light-prev\" type=\"button\" aria-label=\"Назад\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><polyline points=\"15 5 8 12 15 19\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></button><button class=\"light-arrow light-next\" type=\"button\" aria-label=\"Дальше\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><polyline points=\"9 5 16 12 9 19\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></button><div class=\"light-scroll\"><div class=\"light-content\"></div></div><output class=\"light-index\" aria-live=\"polite\"></output></dialog>";
root.append(style,lightTemplate.content);
root.querySelector('.close').setAttribute('aria-label',t.close);
root.querySelector('.light-prev').setAttribute('aria-label',t.prev);
root.querySelector('.light-next').setAttribute('aria-label',t.next);
const titles=locale==='en'?['21-day cashback challenge','Lunar New Year','Give the gift of feeling lighter','Spring menu additions','Holiday menu','#Худею_с_GF challenge','Mindful eating playlist','₽500 off a getaway']:['21 день и кэшбэк','Китайский Новый год','Дарите лёгкость','Весенние новинки','Новогоднее меню','#Худею_с_GF','Плейлист осознанного питания','Скидка 500 ₽ на отдых'];
const series=gfData.GF_SERIES, mail=gfData.GF_EMAIL.map((src,i)=>({src,label:`${t.email} ${i+1}`}));
const make=(name,cls,text)=>{const e=document.createElement(name);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
const img=(src,alt='',cls)=>{const e=make('img',cls);e.src=A+src;e.alt=alt;e.draggable=false;return e;};
const button=(cls,label)=>{const b=make('button',cls);b.type='button';b.setAttribute('aria-label',label);return b;};
const dialog=root.querySelector('#lightbox'), lightScroll=dialog.querySelector('.light-scroll'), lightContent=dialog.querySelector('.light-content'), lightIndex=dialog.querySelector('.light-index');
const pButton=dialog.querySelector('.light-prev'),nButton=dialog.querySelector('.light-next'),xButton=dialog.querySelector('.close');
const scaleButton=dialog.querySelector('.light-scale');
let state, opener;
function setMagnified(on){
  dialog.toggleAttribute('data-magnified',on);
  scaleButton.setAttribute('aria-pressed',String(on));
  scaleButton.textContent=on?'−':'+';
  scaleButton.setAttribute('aria-label',on?t.reset:t.zoom);
  lightScroll.scrollTo(0,0);
}
scaleButton.onclick=()=>setMagnified(!dialog.hasAttribute('data-magnified'));
const pageZoomed=()=> (window.visualViewport?.scale??1)>1.02;
function renderLight(){
  const {items,i,kind}=state;
  dialog.dataset.kind=kind;
  dialog.setAttribute('aria-label',kind==='series'?state.title:kind==='email'?t.viewEmail:t.viewSocial);
  lightContent.replaceChildren(...(kind==='series'?items:[items[i]]).map(({src,label})=>img(src,label,'light-art')));
  const gallery=kind==='email';
  lightIndex.hidden=!gallery;
  lightIndex.textContent=gallery?`${i+1} / ${items.length}`:'';
  pButton.hidden=!gallery||i===0;nButton.hidden=!gallery||i===items.length-1;
  setMagnified(false);
}
function zoom(items,i,kind,b,title=''){
  state={items,i,kind,title};opener=b;
  renderLight();dialog.showModal();lightScroll.scrollTop=0;xButton.focus();
}
function lightStep(delta){
  if(state?.kind!=='email')return;
  const i=state.i+delta;if(i<0||i>=state.items.length)return;
  state.i=i;renderLight();
  if(root.activeElement===pButton&&pButton.hidden)(nButton.hidden?xButton:nButton).focus();
  if(root.activeElement===nButton&&nButton.hidden)(pButton.hidden?xButton:pButton).focus();
}
pButton.onclick=()=>lightStep(-1);nButton.onclick=()=>lightStep(1);xButton.onclick=()=>dialog.close();
lightScroll.onclick=e=>{if(e.target===lightScroll)dialog.close();};
dialog.addEventListener('keydown',e=>{if(state?.kind==='email'&&!dialog.hasAttribute('data-magnified')&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();lightStep(e.key==='ArrowLeft'?-1:1);}});
dialog.addEventListener('close',()=>{state=null;opener?.focus({preventScroll:true});});
function swipe(node,action){
  let start;
  node.addEventListener('touchstart',e=>{const t=e.changedTouches[0];start=e.touches.length===1&&!pageZoomed()?[t.clientX,t.clientY]:null;},{passive:true});
  node.addEventListener('touchend',e=>{if(!start||e.touches.length||pageZoomed()){start=null;return;}const t=e.changedTouches[0], dx=t.clientX-start[0],dy=t.clientY-start[1];start=null;if(Math.abs(dx)>30&&Math.abs(dx)>Math.abs(dy)*1.4)action(dx<0?1:-1);},{passive:true});
  node.addEventListener('touchcancel',()=>{start=null;},{passive:true});
}
swipe(lightScroll,delta=>{if(!dialog.hasAttribute('data-magnified'))lightStep(delta);});
const social=gfData.GF_SOCIAL.map((item,i)=>({...item,label:t.social[i]}));
const staticArt=gfData.GF_STATIC_ART;
const sectionCopy={
  social:['публикации|в соцсетях',
    'В основе — чистая композиция с одним главным акцентом, крупные заголовки и реалистичные изображения еды и людей. Для разработки идей и создания визуалов я использую ИИ, дополняя его возможности дизайнерской проработкой и финальной сборкой макетов. Фирменная палитра, выразительная типографика и лаконичная графика объединяют посты, карусели и сторис. Повторяющиеся приёмы сохраняют узнаваемость рубрик, оставляя пространство для разных идей и сюжетов.',
    'AI-инструменты: ChatGPT, Nano Banana, Soul 2.0; для отдельных видеозадач — Kling и Seedance 2.5.'],
  stories:['сторис|в приложении',
    'Серии сторис для приложения Grow Food: от продуктовых предложений до полезного контента. Крупные заголовки, реалистичные изображения и фирменные цветовые акценты помогают быстро передать основное сообщение. Единые принципы композиции и типографики связывают слайды в последовательную историю.'],
  email:['email-рассылки',
    'Дизайн писем и визуалов для email-коммуникаций Grow Food. Чёткая структура, заметные заголовки и акцентные кнопки помогают выделить предложение и направить внимание к действию. Фирменная палитра, типографика и изображения поддерживают единый стиль бренда.'],
  emoji:['фирменные эмодзи|для telegram',
    'Набор эмодзи в визуальном стиле Grow Food для внутренних каналов команды и публичного канала бренда. Иконки помогают расставлять акценты, разделять смысловые блоки и выделять важную информацию, сохраняя единый стиль оформления сообщений.'],
  guides:['гайды и шаблоны',
    'Разработала гайды и шаблоны для сторис в приложении, пушей, email-баннеров и рассылок, а также правила оформления видео: типографики, субтитров, графики и безопасных зон. Участвовала в создании гайда по визуальным коммуникациям Grow Food.',
    'Материалы объединяют требования к разным форматам и помогают команде создавать контент в едином стиле.']
};
function sectionIntro(key){
  const [title,...paras]=(locale==='en'?englishCopy:sectionCopy)[key];
  const block=make('div','case-inset case-section-intro');
  const h=make('h2');
  title.split('|').forEach((line,i)=>{if(i)h.append(' ',make('br'));h.append(line);});
  const copy=make('div','case-copy');
  copy.append(...paras.map(text=>make('p','',text)));
  block.append(h,copy);return block;
}
function caseImage(src,label,width,height,lazy=true){
  const node=img(src,label);
  node.width=width;node.height=height;
  if(lazy)node.loading='lazy';
  return node;
}
function staticFigure(key){
  const item=staticArt[key], figure=make('figure','case-inset case-figure');
  const label=t[key];
  figure.append(caseImage(item.src,label,2048,1305,key!=='role'));
  return figure;
}
function socialFigure(i){
  const item=social[i], figure=make('figure','case-inset case-figure');
  const b=button('case-art-button',`${t.openCollection} ${i+1}: ${item.label}`);
  b.append(caseImage(item.src,'',i===2?2048:2144,[1367,1502,1883][i]));
  b.onclick=()=>zoom([item],0,'social',b);
  figure.append(b);return figure;
}
function emailGallery(){
  const gallery=make('div','case-inset case-email-grid');
  gfData.GF_EMAIL_PREVIEWS.forEach((src,i)=>{
    const b=button('case-art-button',`${t.openEmail} ${i+1}`);
    b.append(caseImage(src,'',[1035, 967, 1081][i],3843));
    b.onclick=()=>zoom(mail,i,'email',b);
    gallery.append(b);
  });
  return gallery;
}
function tapIcon(){
  const template=make('template');
  template.innerHTML='<svg class="tap-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 13V6.5a1.5 1.5 0 0 1 3 0V12l1.1-.7a1.5 1.5 0 0 1 2 .4l.1.2.8-.4a1.5 1.5 0 0 1 2 .8l.1.3.7-.1a1.5 1.5 0 0 1 1.7 1.5v2.2a6.1 6.1 0 0 1-11 3.7l-3.3-4.4a1.5 1.5 0 0 1 2.1-2.1L9 14M10.5 1v1M5.6 3l.8.8M3.5 7h1.2M15.4 3l-.8.8"/></svg>';
  return template.content.firstElementChild;
}
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function fade(container,newLayer,ms=250){
  const old=container.lastElementChild;
  container.querySelectorAll('.leaving').forEach(e=>e.remove());
  container.append(newLayer);
  if(!old)return;
  old.classList.add('leaving');old.setAttribute('aria-hidden','true');old.inert=true;
  if(reduce()){old.remove();return;}
  if(container.classList.contains('desktop-stage'))old.animate([{opacity:1},{opacity:0}],{duration:ms,easing:'ease-in-out'});
  const enter=newLayer.animate([{opacity:0},{opacity:1}],{duration:ms,easing:'ease-in-out'});
  enter.finished.then(()=>old.remove(),()=>old.remove());
}
function stories(key){
  const mobile=key==='m';
  const block=make('section','stories');block.id=mobile?'stories-mobile':'stories';
  block.setAttribute('aria-label',t.storySection);
  const hint=make('p','hint');
  hint.append(tapIcon(),make('span','',mobile?t.hintMobile:t.hintDesktop));
  const coverRow=make('div','covers');coverRow.setAttribute('aria-label',t.covers);
  const stage=make('div',mobile?'phone-stage':'desktop-stage');
  stage.setAttribute('aria-live','polite');
  let group=0, slide=0, counter=0;
  const covers=titles.map((title,i)=>{
    const b=button('cover',`${t.story}: ${title}`);b.title=title;
    b.append(caseImage(`story-cover-source-${i}.webp`,'',192,327,false));coverRow.append(b);
    b.onclick=()=>mobile?renderMobile(i,0):renderDesktop(i);
    return b;
  });
  const toggle=i=>covers.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  const labels=i=>series[i].map((src,k)=>({src,label:`${titles[i]}, ${t.frame} ${k+1}`}));
  function renderDesktop(i){
    toggle(i);const slides=make('div','series-grid'),items=labels(i);
    items.forEach(({src,label})=>{
      const b=button('slide-button',`${t.openSeries}: ${titles[i]}`);
      b.append(img(src,label));b.onclick=()=>zoom(items,0,'series',b,titles[i]);slides.append(b);
    });
    fade(stage,slides);
  }
  const view=make('div','phone-view'), screen=make('div','phone-screen');
  const bezel=img('phone-bezel-clean.png','','phone-bezel');bezel.setAttribute('aria-hidden','true');const notch=make('span','phone-notch');notch.setAttribute('aria-hidden','true');view.append(screen,bezel,notch);
  function arrow(dir){
    const b=button(`arrow ${dir}`,dir==='back'?t.prevStory:t.nextStory);
    const path=dir==='back'?'M15 10l-5 5 5 5':'M13 10l5 5-5 5';
    b.innerHTML=`<svg aria-hidden="true" viewBox="0 0 30 30"><circle cx="15" cy="15" r="14" fill="#ededed"/><path d="${path}" fill="none" stroke="#414641" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    b.onclick=()=>step(dir==='back'?-1:1);return b;
  }
  const prev=arrow('back'),next=arrow('forward');
  function renderMobile(i,j){
    group=i;slide=j;toggle(i);prev.hidden=j===0;next.hidden=j===series[i].length-1;
    if(root.activeElement===prev&&prev.hidden)next.focus();
    if(root.activeElement===next&&next.hidden)prev.focus();
    const token=++counter, src=series[i][j];
    const card=img(src,`${titles[i]}, ${t.frame} ${j+1} ${t.of} ${series[i].length}`,'phone-slide phone-slide--bleed');
    if(!screen.firstChild){screen.append(card);return;}
    card.decode().then(()=>{if(token===counter)fade(screen,card,210);},()=>{if(token===counter)fade(screen,card,210);});
    for(const k of [j-1,j+1])if(series[i][k]) img(series[i][k]);
  }
  function step(delta){const j=slide+delta;if(j>=0&&j<series[group].length)renderMobile(group,j);}
  if(mobile){
    stage.append(prev,view,next);renderMobile(0,0);swipe(stage,step);
    block.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1);}});
  }else renderDesktop(0);
  block.append(hint,coverRow,stage);return block;
}
function mount(key){
  const wrapper=make('article',`layout ${key==='m'?'mobile':'desktop'}`);
  const videoBox=make('div','emoji'),frame=make('iframe');
  videoBox.id=key==='m'?'emoji-mobile':'emoji-desktop';
  frame.title=t.video;frame.width='1072';frame.height='800';
  frame.allow='autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer; clipboard-write; screen-wake-lock';
  frame.allowFullscreen=true;
  frame.loading='eager';
  videoBox.append(frame);
  wrapper.append(staticFigure('role'));
  if(locale==='en')wrapper.append(sectionIntro('role'));
  wrapper.append(socialFigure(0),
    sectionIntro('social'),socialFigure(1),socialFigure(2),
    sectionIntro('stories'),stories(key),
    sectionIntro('email'),emailGallery(),
    sectionIntro('emoji'),videoBox,
    sectionIntro('guides'),staticFigure('guides'));
  root.append(wrapper);return frame;
}
const desktopVideo=mount('d'),mobileVideo=mount('m');
const mobileViewport=matchMedia('(max-width:700px)');
const videoUrl='https://kinescope.io/embed/ngyybVEBMZdjjMRnAY9MKB?autoplay=1&muted=1&loop=1&playsinline=1';
function loadVideo(){
  if(!host.isConnected){mobileViewport.removeEventListener('change',loadVideo);return;}
  const [active,inactive]=mobileViewport.matches?[mobileVideo,desktopVideo]:[desktopVideo,mobileVideo];
  if(inactive.hasAttribute('src'))inactive.removeAttribute('src');
  if(!active.hasAttribute('src'))active.src=videoUrl;
}
loadVideo();
mobileViewport.addEventListener('change',loadVideo);
// Pair this listener with the case's lifecycle so closing or changing language releases it.
const enclosingDialog=host.closest('dialog');
const cleanup=new MutationObserver(()=>{
  if(host.isConnected)return;
  mobileViewport.removeEventListener('change',loadVideo);
  cleanup.disconnect();
});
if(enclosingDialog)cleanup.observe(enclosingDialog,{childList:true,subtree:true});
}
