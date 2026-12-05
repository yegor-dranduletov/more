const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./BreastWorld-6ZJzyta_.js","./breast.display-C3pcM77y.js","./JiggleBreasts-DaVVdTq5.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();const Zi="modulepreload",Qi=function(n,e){return new URL(n,e).href},us={},ma=function(e,t,a){let s=Promise.resolve();if(t&&t.length>0){let h=function(c){return Promise.all(c.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),r=l?.nonce||l?.getAttribute("nonce");s=h(t.map(c=>{if(c=Qi(c,a),c in us)return;us[c]=!0;const d=c.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(a)for(let p=o.length-1;p>=0;p--){const m=o[p];if(m.href===c&&(!d||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${u}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":Zi,d||(f.as="script"),f.crossOrigin="",f.href=c,r&&f.setAttribute("nonce",r),document.head.appendChild(f),d)return new Promise((p,m)=>{f.addEventListener("load",p),f.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${c}`)))})}))}function i(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return s.then(o=>{for(const l of o||[])l.status==="rejected"&&i(l.reason);return e().catch(i)})},mt={daySeconds:240,startAt:.15,sunRadius:.035,moonRadius:.026},eo={SKY_DAY_SECONDS:mt.daySeconds,SKY_START:mt.startAt,SUN_RADIUS:mt.sunRadius,MOON_RADIUS:mt.moonRadius},to=n=>Math.min(1,Math.max(0,n)),ga=(n,e,t)=>{const a=to((t-n)/(e-n));return a*a*(3-2*a)},ut=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t];function Ua(n){return Math.sin(2*Math.PI*n)}function ja(n){return ga(-.12,.4,Ua(n))}function Ga(n){const e=Ua(n);return Math.exp(-e*e/.0784)}function no(n){return ut(ut([.16,.24,.5],[1,1,1],ja(n)),[1,.64,.44],Ga(n)*.85)}function ao(n,e){const t=ja(n),a=Ga(n),s=Math.sqrt(Math.min(e,1)),i=ut([.7,.86,.94],[.3,.55,.84],s),o=ut([.05,.08,.17],[.01,.02,.07],s),l=ut([1,.5,.22],ut([.85,.3,.45],[.3,.2,.52],ga(.3,1,e)),ga(0,.45,e));return ut(ut(o,i,t),l,a*.9)}const xt=10,Ha=5,Pa=24;function Ps(n){return Number.isFinite(n)?Math.min(Pa,Math.max(Ha,Math.round(n))):xt}const so=.61,io=.35;function qs(){return{autoDay:!0,day:mt.startAt,clouds:so,stream:0,waves:io,segments:xt}}const oa=(n,e,t)=>Math.min(t,Math.max(e,n));function Fs(n){return{autoDay:n.autoDay,day:(n.day%1+1)%1,clouds:oa(n.clouds,0,1),stream:oa(n.stream,-1,1),waves:oa(n.waves,0,1),segments:Ps(n.segments)}}function oo(n,e){return((n+e/mt.daySeconds)%1+1)%1}function ro(n){const e=[[0,"sunrise"],[.12,"morning"],[.25,"noon"],[.4,"afternoon"],[.5,"sunset"],[.6,"dusk"],[.75,"midnight"],[.9,"before dawn"]];let t=e[0][1];for(const[a,s]of e)n>=a&&(t=s);return t}const lo=[{id:"pond",name:"Pond"},{id:"breasts",name:"Air",workInProgress:!0},{id:"shore",name:"Shore",workInProgress:!0},{id:"jiggle",name:"Jiggle",workInProgress:!0}],ho={pond:{loops:!0,waterShare:1,adultWorms:2,playerHead:0,organelles:3,crabs:0,jellies:0,tubes:4,tubeTilt:0,fatties:[],extraSand:.9,cave:!0,platforms:[]},breasts:{loops:!0,waterShare:1,adultWorms:2,organelles:3,crabs:5,jellies:0,tubes:4,tubeTilt:0,fatties:[],platforms:[]},jiggle:{loops:!1,waterShare:1,adultWorms:4,smallWorms:2,organelles:0,crabs:0,jellies:0,tubes:2,tubeX:[1.5,1.5],tubeTilt:0,fatties:[],airHeight:1,waterHeight:2.9,view:1.5,room:!0,ceilingTubes:[0],breastClit:!0,platforms:[]},shore:{loops:!1,waterShare:.68,adultWorms:6,smallWorms:5,organelles:0,crabs:0,jellies:0,tubes:1,tubeX:[2],tubeTilt:Math.PI/4,fatties:[1.1],playsFatty:!0,platforms:[]}};function zs(n,e=qa()){return Js(e).find(t=>t.id===n)?.id}const Ys="pond";function qa(){return!0}function Js(n=qa()){return lo.filter(e=>!(n&&e.workInProgress))}function co(n,e=qa()){return zs(n,e)??Ys}const Ks="yeichko.environment";function fo(n){const e=qs();try{const t=(n??globalThis.localStorage)?.getItem(Ks);if(!t)return e;const a=JSON.parse(t),s=(o,l)=>typeof o=="number"&&Number.isFinite(o)?o:l,i=typeof a.autoDay=="boolean"?a.autoDay:e.autoDay;return Fs({autoDay:i,day:i?e.day:s(a.day,e.day),clouds:s(a.clouds,e.clouds),stream:s(a.stream,e.stream),waves:s(a.waves,e.waves),segments:s(a.segments,e.segments)})}catch{return e}}function uo(n,e){try{(e??globalThis.localStorage)?.setItem(Ks,JSON.stringify(n))}catch{}}const Gn="yeichko.world";function Vs(n){try{const e=zs(new URLSearchParams(globalThis.location?.search).get("world"));if(e)return e;const t=globalThis.sessionStorage?.getItem(Gn);return co(t??globalThis.localStorage?.getItem(Gn))}catch{return Ys}}function po(n,e){try{globalThis.sessionStorage?.setItem(Gn,n),globalThis.localStorage?.setItem(Gn,n)}catch{}}const $s="yeichko.muted";function _o(n){try{return(n??globalThis.localStorage)?.getItem($s)==="1"}catch{return!1}}function mo(n,e){try{(e??globalThis.localStorage)?.setItem($s,n?"1":"0")}catch{}}const ps="yeichko.free-camera";function go(n,e=!0,t){try{const a=t??globalThis.localStorage,s=a?.getItem(ps);if(!s)return;const i=JSON.parse(s);if(e&&i.world===n&&typeof i.x=="number"&&Number.isFinite(i.x)&&typeof i.y=="number"&&Number.isFinite(i.y))return{x:i.x,y:i.y};a.removeItem(ps)}catch{}}const un=Vs(),W=ho[un],G=3,Et=G*W.waterShare,nt=W.room===!0,rt=384,Te=G/rt,wo=W.waterHeight??1,Xs=1.05+(W.extraSand??0),Zs=W.airHeight??.9,Qs=Math.round((Xs+wo)/Te),yo=Math.round(Zs/Te),Xt=Qs+yo,it=Qs*Te,Xn=Xt*Te,Ye=rt*Xt,Zn=it+.02,$e=1/60,bo=20,Fa=.05,za=Math.ceil(G/Fa),Ya=Math.ceil(Xn/Fa),ei=96,ti=12,ni=8,ai=24,vo=4+ei+ti+ni+ai,_s=za*Ya*vo,xo={AIR_HEIGHT:Zs,WORLD_TOP:Xn,BIN_SIZE:Fa,BIN_COLS:za,BIN_ROWS:Ya,BIN_FIBERS:ei,BIN_MICROBES:ti,BIN_GRAINS:ni,BIN_BUBBLES:ai,GRID_W:rt,GRID_H:Xt,NCELL:Ye,CELL:Te,WORLD_W:G,WORLD_ROOM:nt?1:0,WORLD_ROOF:Zn,WORLD_WATER_W:Et,WORLD_H:it,DT:$e},Dt=W.loops,Eo=W.loopsY===!0;function ko(n){return Dt?n-Math.floor(n/G)*G:n}function To(n){return Dt?n-Math.round(n/G)*G:n}const So={WRAP_X:Dt?1:0,WRAP_Y:Eo?1:0},Qe={radius:.0133,spriteShare:1.05,give:.8,pull:1500,maxForce:200,damping:80,stir:.35,stirReach:3},Ro={BALL_RADIUS:Qe.radius,BALL_SPRITE:Qe.radius*Qe.spriteShare,BALL_GIVE:Qe.give,BALL_PULL:Qe.pull,BALL_MAX_FORCE:Qe.maxForce,BALL_DAMP:Qe.damping,BALL_STIR:Qe.stir,BALL_STIR_REACH:Qe.radius*Qe.stirReach};function Zt(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}const ce={base:Xs+.085,a1:nt?0:.012,k1:2*Math.PI*3/G,p1:.7,a2:nt?0:.008,k2:2*Math.PI*6/G,p2:2.1,shoreFrom:.567*G,shoreTo:.867*G,shoreRise:Dt||nt?0:1};function Ao(n,e,t){const a=Math.min(1,Math.max(0,(t-n)/(e-n)));return a*a*(3-2*a)}function Z(n){return ce.base+ce.a1*Math.sin(n*ce.k1+ce.p1)+ce.a2*Math.sin(n*ce.k2+ce.p2)+ce.shoreRise*Ao(ce.shoreFrom,ce.shoreTo,n)}const Lo={FLOOR_BASE:ce.base,FLOOR_A1:ce.a1,FLOOR_K1:ce.k1,FLOOR_P1:ce.p1,FLOOR_A2:ce.a2,FLOOR_K2:ce.k2,FLOOR_P2:ce.p2,FLOOR_SHORE_FROM:ce.shoreFrom,FLOOR_SHORE_TO:ce.shoreTo,FLOOR_SHORE_RISE:ce.shoreRise},wa=nt?0:Math.round(24*Et),si=3,He=wa*(1+si),K=8,Io=.012*(11/(K-1)),Bo=.019*(11/(K-1)),Oo=(K-1)*Bo+.02,ms=.1,ra=G/2,yt={drag:4,buoyancy:.4,restoring:2.5,current:.6,coupling:.22};function ii(){const n=Zt(7),e=[];for(let t=0;t<wa;t++){let a=(t+.5)/wa*Et+(n()-.5)*.12;Math.abs(a-ra)<ms&&(a=ra+Math.sign(a-ra||1)*ms),a=Math.min(Et,(a%G+G)%G);const s=(n()-.5)*.9,i=Io*(.55+n()*.95),o=Z(a)-.004,l=e.length;e.push({rootX:a,rootY:o,lean:s,segment:i,parentPoint:-1});const r=new Set;for(;r.size<si;)r.add(2+Math.floor(n()*(K-3)));for(const h of[...r].sort((c,d)=>c-d)){const c=n()<.5?-1:1;e.push({rootX:a+Math.sin(s)*i*h,rootY:o+Math.cos(s)*i*h,lean:c*(.35+n()*.95),segment:i*(.4+n()*.5),parentPoint:l*K+h})}}return e}function Wo(){const n=new Float32Array(He*K*4);let e=0;for(const t of ii())for(let a=0;a<K;a++)n[e++]=t.rootX+Math.sin(t.lean)*t.segment*a,n[e++]=t.rootY+Math.cos(t.lean)*t.segment*a,n[e++]=0,n[e++]=0;return n}function Mo(){const n=new Float32Array(He*K*8);let e=0;for(const t of ii())for(let a=0;a<K;a++){const s=a===0;n[e++]=s?0:yt.coupling,n[e++]=1.6*Te,n[e++]=yt.buoyancy,n[e++]=t.parentPoint,n[e++]=Math.sin(t.lean),n[e++]=Math.cos(t.lean),n[e++]=t.segment,n[e++]=0}return n}const No={FIBERS:He,FIBER_POINTS:K,FIBER_DRAG:yt.drag,FIBER_REST:yt.restoring,FIBER_CURRENT:yt.current,FIBER_REACH:Oo},bt=W.adultWorms,Co=W.tubes+W.fatties.length,oi=2,be=bt+Co*oi,Ge={pregnancySeconds:60,conceptionReach:1.6,babyScale:.4,growthSeconds:60,growthSteps:5,growthSmoothing:1,parked:-50},ve=Pa,Nt=.028,Qn=.028,ri=1.15,Do=1.7,Uo=.04,jo=ve*Nt/2+.05,Go=0,Ho=1,Po=1,qo=2.5,Fo=60,zo=.35,Yo=1.6,Jo=4,Ko=.5,ya=.4,oe={waveTurns:1,idleRipple:.008,swimRipple:.014,idleHz:.7,swimHz:1.4,idleSpeed:.06,swimSpeed:.3,power:2,acceleration:3,turnGain:6,turnMax:5,turnSmoothing:14,coupling:.35,influence:.034,reserveRegen:.12,squeeze:{shorten:.22,widen:.18,seconds:.25}},L={emission:100,decay:.1,viscosity:.8,drag:14,sharpen:6,threshold:.4,melt:.22,stickReach:.03,lifetime:30,fadeFrom:18,fadeRate:3,clearSeconds:6,stick:.35,tether:{length:.4,rest:.1,seconds:4,cooldown:2.5,pull:1,emission:8},squirtSeconds:.12,period:.55,cost:.12,kick:.7,speed:2,length:.13,halfWidth:.011,coupling:.9,mushroom:{seconds:.5,headStart:.05,headSpeed:.35,startHalfGap:.012,spread:.1,circulation:.28,coreStart:.02,coreGrow:.03,capEmission:70,capSeconds:.35},structure:{frequency:55,holeLow:.2,holeHigh:.4,filaments:.25,flicker:40,turbulence:.35,turbulenceZone:.08}},ba=300,Fe={life:12,sink:.35,tau:.5,damping:2,spawn:.015,airSpawn:.12,airGravity:3,airSpeed:.6,airSize:1.8,minSize:.002,sizeRange:.003},Ht=5+Math.ceil(ve/2)+1,Vo=be*Ht,li=[{x:1.5,y:W.room?Zn-.55:Z(1.5)+.35,heading:0},{x:2.3,y:Z(2.3)+.5,heading:Math.PI},{x:.6,y:Z(.6)+.45,heading:.4},{x:.9,y:Z(.9)+.6,heading:Math.PI},{x:1.3,y:Z(1.3)+.75,heading:-.5},{x:1.7,y:Z(1.7)+.55,heading:2.6},{x:1.9,y:Z(1.9)+.7,heading:.2}],$o=W.smallWorms??0,Xo=.7;function hi(n){return n>=bt?Ge.babyScale:n>=bt-$o?Xo:1}function ci(n){if(n>=bt)return Array.from({length:ve},()=>[0,Ge.parked]);const e=li[n],t=Math.cos(e.heading);return Array.from({length:ve},(a,s)=>[e.x-t*Math.min(s,xt-1)*Nt*hi(n),e.y])}function Zo(){const n=new Float32Array(be*ve*4);let e=0;for(let t=0;t<be;t++)for(const[a,s]of ci(t))n[e++]=a,n[e++]=s,n[e++]=0,n[e++]=0;return n}function Qo(){const n=new Float32Array(be*ve*8);for(let e=0;e<be*ve;e++)n[e*8]=oe.coupling,n[e*8+1]=oe.influence,n[e*8+2]=3;return n}function er(){const n=new Float32Array(be*Ht*4);for(let e=0;e<be;e++){const t=ci(e),a=e*Ht*4,s=e<bt?li[e].heading:0;n.set([t[0][0],t[0][1],s,0,0,0,1,0,0,e<bt?1:1e3,0,0,0,oe.idleRipple,0,0,0,0,1,0],a),t.forEach(([i,o],l)=>n.set([i,o],a+20+l*2)),e<bt&&n.set([1,0,0,0],a+(Ht-1)*4)}return n}function tr(){const n=new Float32Array(16);for(let e=0;e<be;e++)n[e]=hi(e);return n}const nr=W.playerHead??1,ar={PLAYER_HEAD:nr,WORMS:be,WORM_ADULTS:bt,WORM_BABIES_PER_TUBE:oi,WORM_TUBE_STATE:Vo,BIRTH_PREGNANCY_SECONDS:Ge.pregnancySeconds,BIRTH_CONCEPTION_REACH:Ge.conceptionReach,BIRTH_BABY_SCALE:Ge.babyScale,BIRTH_GROWTH_SECONDS:Ge.growthSeconds,BIRTH_GROWTH_STEPS:Ge.growthSteps,BIRTH_GROWTH_SMOOTHING:Ge.growthSmoothing,WORM_POINTS:ve,WORM_DEFAULT_POINTS:xt,WORM_MIN_POINTS:Ha,WORM_SEGMENT:Nt,WORM_RADIUS:Qn,WORM_HEAD_WIDTH:ri,WORM_BOUNCE:Go,WORM_KNOCK_GAIN:Ho,WORM_GRAVITY:Po,WORM_KNOCK_FADE:qo,WORM_CUSHION:Fo,WORM_KNOCK_MAX:Yo,WORM_PUSH_MAX:zo,WORM_NECK_SEGMENTS:Jo,WORM_NECK_STIFFNESS:Ko,WORM_MAX_BEND:ya,WORM_HEAD_BRIM:Do,WORM_HEAD_LENGTH:Uo,WORM_REACH:jo,WORM_WAVE_TURNS:oe.waveTurns,WORM_IDLE_RIPPLE:oe.idleRipple,WORM_SWIM_RIPPLE:oe.swimRipple,WORM_IDLE_SPEED:oe.idleSpeed,WORM_SWIM_SPEED:oe.swimSpeed,WORM_POWER:oe.power,WORM_ACCEL:oe.acceleration,WORM_IDLE_HZ:oe.idleHz,WORM_SWIM_HZ:oe.swimHz,WORM_TURN_GAIN:oe.turnGain,WORM_TURN_MAX:oe.turnMax,WORM_TURN_SMOOTH:oe.turnSmoothing,WORM_STRIDE:Ht,WORM_RESERVE_REGEN:oe.reserveRegen,WORM_SHORTEN:oe.squeeze.shorten,WORM_WIDEN:oe.squeeze.widen,WORM_SQUEEZE_SECONDS:oe.squeeze.seconds,WHITE_EMIT:L.emission,WHITE_DECAY:L.decay,WHITE_SHARPEN:L.sharpen,WHITE_THRESHOLD:L.threshold,WHITE_MELT:L.melt,WHITE_LIFETIME:L.lifetime,WHITE_FADE_FROM:L.fadeFrom,WHITE_FADE_RATE:L.fadeRate,WHITE_CLEAR_SECONDS:L.clearSeconds,WHITE_STICK:L.stick,WHITE_TETHER_LENGTH:L.tether.length,WHITE_TETHER_REST:L.tether.rest,WHITE_TETHER_SECONDS:L.tether.seconds,WHITE_TETHER_COOLDOWN:L.tether.cooldown,WHITE_TETHER_PULL:L.tether.pull,WHITE_TETHER_EMIT:L.tether.emission,WHITE_STICK_REACH:L.stickReach,WHITE_VISC:L.viscosity,WHITE_DRAG:L.drag,WHITE_SQUIRT_SECONDS:L.squirtSeconds,WHITE_SQUIRT_PERIOD:L.period,WHITE_SQUIRT_COST:L.cost,WHITE_KICK:L.kick,WHITE_JET_SPEED:L.speed,WHITE_JET_LENGTH:L.length,WHITE_JET_WIDTH:L.halfWidth,WHITE_MUSH_SECONDS:L.mushroom.seconds,WHITE_MUSH_HEAD0:L.mushroom.headStart,WHITE_MUSH_HEAD_SPEED:L.mushroom.headSpeed,WHITE_MUSH_H0:L.mushroom.startHalfGap,WHITE_MUSH_SPREAD:L.mushroom.spread,WHITE_MUSH_GAMMA:L.mushroom.circulation,WHITE_MUSH_CORE0:L.mushroom.coreStart,WHITE_MUSH_CORE_GROW:L.mushroom.coreGrow,WHITE_MUSH_CAP_EMIT:L.mushroom.capEmission,WHITE_MUSH_CAP_SECONDS:L.mushroom.capSeconds,WHITE_STRUCT_FREQ:L.structure.frequency,WHITE_STRUCT_HOLE_LO:L.structure.holeLow,WHITE_STRUCT_HOLE_HI:L.structure.holeHigh,WHITE_STRUCT_FIL:L.structure.filaments,WHITE_STRUCT_FLICKER:L.structure.flicker,WHITE_TURB:L.structure.turbulence,WHITE_TURB_ZONE:L.structure.turbulenceZone,WHITE_JET_COUPLING:L.coupling,GRAINS:ba,GRAIN_LIFE:Fe.life,GRAIN_SINK:Fe.sink,GRAIN_TAU:Fe.tau,GRAIN_DAMP:Fe.damping,GRAIN_SPAWN:Fe.spawn,GRAIN_AIR_SPAWN:Fe.airSpawn,GRAIN_AIR_GRAVITY:Fe.airGravity,GRAIN_AIR_SPEED:Fe.airSpeed,GRAIN_AIR_SIZE:Fe.airSize,GRAIN_MIN:Fe.minSize,GRAIN_RANGE:Fe.sizeRange},sr={title:"Червь",own:[],shared:[{key:"WORM_SWIM_SPEED",label:"Скорость плавания",range:[0,1.2]},{key:"WORM_IDLE_SPEED",label:"Скорость без плавания",range:[0,.4]},{key:"WORM_POWER",label:"Сила гребка (обе кнопки)",range:[1,5],step:.1},{key:"WORM_ACCEL",label:"Разгон, 1/с",range:[.2,12]},{key:"WORM_TURN_GAIN",label:"Резкость поворота",range:[0,10]},{key:"WORM_TURN_MAX",label:"Макс. скорость поворота",range:[0,8]},{key:"WORM_SWIM_RIPPLE",label:"Размах волны (плывёт)",range:[0,.05],step:5e-4},{key:"WORM_IDLE_RIPPLE",label:"Размах волны (дрейф)",range:[0,.05],step:5e-4},{key:"WORM_SWIM_HZ",label:"Частота волны (плывёт)",range:[0,5]},{key:"WORM_IDLE_HZ",label:"Частота волны (дрейф)",range:[0,5]},{key:"WORM_RESERVE_REGEN",label:"Восстановление белой жидкости",range:[0,1],step:.01},{key:"WORM_GRAVITY",label:"Гравитация в воздухе",range:[0,5]},{key:"WORM_BOUNCE",label:"Упругость ударов",range:[0,1],step:.01},{key:"WORM_KNOCK_MAX",label:"Макс. толчок",range:[0,5]},{key:"WORM_PUSH_MAX",label:"Макс. толчок от червяков",range:[0,2],step:.05}]},Oe=W.tubes+W.fatties.length,gs=3,X=W.fatties.length,kt=128,Hn=X>0&&W.playsFatty===!0,te={size:.5,mouthRadius:.03,chamberRadius:.1*.5,halfHeight:.22*.5,exponent:2.8,sunk:.08,skin:.035*.5,inset:.025,contact:.7,give:.15,stiff:.58,home:300,damping:3.5,along:.8,bend:.6,across:.25},S={breathHz:.3,narrow:.95,mouthFlare:.7,mouthFlareZone:.12,mouthHairExtra:.75,fattyMouthHairCut:.55,fattyHairScale:.8,wall:.011,funnelFrom:.5,ridges:30,hairsFrom:0,hairSpacing:.0052,hairLength:.052,hairMouthZone:.12,hairRoot:.008,hairWallGap:.005,hairVariety:.08,hairStiffness:1,hairStiffnessBottom:9,hairResist:.01,periWaves:3,periHz:.45,periDepth:.12,periPush:.04};function ir(){const n=Zt(23),e=.3,t=((Dt?G-e:Et-.4)-e)/W.tubes,a=Array.from({length:W.tubes},(s,i)=>{const o=W.tubeX?W.tubeX[i]:e+(i+.5+(n()-.5)*.5)*t;return{x:o,depth:gs*xt*Nt*(.95+n()*.1),mouthRadius:.045+n()*.005,chamberRadius:.15+n()*.04,bend:(n()-.5)*.1,phase:n(),tilt:W.tubeTilt,mouthY:Z(o),bodyLength:0,bodyHalf:0}});for(const s of W.ceilingTubes??[])a[s].tilt=Math.PI,a[s].mouthY=Zn;if(W.cave&&!W.tubeX&&a.length>=2){const s=a.map((h,c)=>c).sort((h,c)=>a[h].x-a[c].x);let i=1,o=0;for(let h=1;h<s.length;h++){const c=a[s[h]].x-a[s[h-1]].x;c>o&&(o=c,i=h)}const l=a[s[i-1]],r=a[s[i]];l.x-=.08,r.x+=.08,l.mouthY=Z(l.x),r.mouthY=Z(r.x)}for(const s of W.fatties){const i=gs*xt*Nt*te.size,o=i+.8*te.chamberRadius+.08;a.push({x:s,depth:i,mouthRadius:te.mouthRadius,chamberRadius:te.chamberRadius,bend:0,phase:.37,tilt:-Math.PI/2,mouthY:Z(s-o/2)+te.halfHeight*(1-te.sunk),bodyLength:o,bodyHalf:te.halfHeight})}return a}function di(n,e,t){const a=n.x,s=n.mouthY,i=e-a,o=t-s,l=Math.cos(n.tilt),r=Math.sin(n.tilt);return[a+i*l+o*r,s-(i*r-o*l)]}function fi(n,e,t){const a=n.x,s=n.mouthY,i=Math.cos(n.tilt),o=Math.sin(n.tilt),l=e-a,r=t-s;return[a+l*i-r*o,s+l*o+r*i]}function or(n){return fi(n,n.x+n.bend*Math.sin(2.4),n.mouthY-n.depth)}function va(n,e){return n.x+n.bend*Math.sin(2.4*Math.min(1,Math.max(0,e)))}function rr(n,e){const t=Math.min(1,Math.max(0,e/.6));return n.mouthRadius*(1+(S.narrow-1)*t*t*(3-2*t))}function lr(n){return 1+S.mouthFlare*(1-Ea(n/S.mouthFlareZone))}function xa(n,e){const t=n.mouthY,a=(t-e)/n.depth;if(a<=1){const i=Math.min(1,Math.max(0,(a-S.funnelFrom)/(1-S.funnelFrom))),o=i*i*(3-2*i),l=rr(n,a)*lr(a);return l+(n.chamberRadius-l)*o}const s=(e-(t-n.depth))/(.8*n.chamberRadius);return n.chamberRadius*(Math.sqrt(Math.max(1-s*s,0))-3*Math.max(Math.abs(s)-1,0))}function hr(n,e,t){const a=n.mouthY,s=a-S.hairsFrom*n.depth,i=a-n.depth-.8*n.chamberRadius,o=2e-4,l=[];let r=s;for(;r>i;r-=o){const p=xa(n,r);if(p<.002)break;l.push([va(n,(a-r)/n.depth)-p,r])}const h=r;for(r=h;r<=s;r+=o){const p=xa(n,r);p<.002||l.push([va(n,(a-r)/n.depth)+p,r])}const c=[0];for(let p=1;p<l.length;p++)c.push(c[p-1]+Math.hypot(l[p][0]-l[p-1][0],l[p][1]-l[p-1][1]));const d=Math.max(1,Math.floor(c[c.length-1]/S.hairSpacing)),u=[];let f=1;for(let p=0;p<d;p++){const m=(p+.5)*c[c.length-1]/d;for(;f<c.length-1&&c[f]<m;)f++;const[w,y]=l[f-1],[k,x]=l[f],g=c[f]>c[f-1]?(m-c[f-1])/(c[f]-c[f-1]):0,b=k-w,A=x-y,O=Math.hypot(b,A)||1,F=-A/O,z=b/O,D=(a-(y+A*g))/n.depth,U=D<1,j=U?1-Ea(D/S.hairMouthZone):0,P=U?.15*(1-j)-.3*j:0,re=F,_e=z-P,ne=Math.hypot(re,_e),xe=Ea((a-(y+A*g))/(n.depth+.8*n.chamberRadius)),[Ne,We]=fi(n,w+b*g-F*S.hairRoot,y+A*g-z*S.hairRoot),[Se,Ce]=cr(n,re/ne,_e/ne);u.push({x:Ne,y:We,dirX:Se,dirY:Ce,stiffness:S.hairStiffness+(S.hairStiffnessBottom-S.hairStiffness)*xe*xe,host:t,length:S.hairLength*(n.bodyLength>0?S.fattyHairScale*te.size:1)*(1+S.hairVariety*(2*e()-1))*(n.bodyLength>0?1-S.fattyMouthHairCut*j:1+S.mouthHairExtra*j)+S.hairRoot})}return u}function cr(n,e,t){const a=Math.cos(n.tilt),s=Math.sin(n.tilt);return[e*a-t*s,e*s+t*a]}function Ea(n){const e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)}const Ja=ir(),dr=Zt(57),ui=Ja.map((n,e)=>hr(n,dr,n.bodyLength>0?e:-1)),fr=Ja.map((n,e)=>({...n,ribs:ui[e].length}));function Pe(){return fr.map(n=>({...n}))}function Ka(){return ui.flat()}const Pt=Ka().length,la=2,ws=1/3;function pi(n,e){return e<=la?n*ws/la:n*(1-ws)/(K-1-la)}function ys(n=Ka()){const e=new Float32Array(n.length*K*4);let t=0;for(const a of n){let s=0;for(let i=0;i<K;i++)i>0&&(s+=pi(a.length,i)),e[t++]=a.x+a.dirX*s,e[t++]=a.y+a.dirY*s,e[t++]=0,e[t++]=0}return e}function bs(n=Ka()){const e=new Float32Array(n.length*K*8);let t=0;for(const a of n)for(let s=0;s<K;s++)e[t++]=s===0?0:yt.coupling,e[t++]=1.6*Te,e[t++]=-8,e[t++]=-1,s===0&&a.host>=-2&&a.host!==-1?(e[t++]=a.x,e[t++]=a.y,e[t++]=a.host===-2?-1:a.host+1,e[t++]=0):(e[t++]=a.dirX,e[t++]=a.dirY,e[t++]=pi(a.length,s),e[t++]=a.stiffness);return e}function ur(n,e){for(const t of Ja){const[a,s]=di(t,n,e);if(Math.abs(a-t.x)>t.chamberRadius+.12)continue;const o=(t.mouthY-s)/t.depth;if(Math.abs(a-va(t,o))<xa(t,s))return!0}return!1}function pr(n){return 1+.07*Math.sin(9*n)+.05*Math.sin(17*n+1.3)}function _r(n,e,t){if(n.bodyLength<=0)return 1e3;const[a,s]=di(n,e,t),i=n.mouthY-s,o=a-n.x,l=.5*n.bodyLength,r=n.bodyHalf*pr(i),h=te.exponent,c=Math.abs((i-l)/l),d=Math.abs(o/r),u=Math.pow(Math.pow(c,h)+Math.pow(d,h),1/h),f=Math.pow(Math.max(u,.001),1-h)*Math.sqrt(Math.pow(c,2*(h-1))/(l*l)+Math.pow(d,2*(h-1))/(r*r));return(u-1)/Math.max(f,.5)}function ze(n){return n.toFixed(5)}function mr(){const n=Pe(),e=n.map(s=>`vec4f(${ze(s.x)}, ${ze(s.depth)}, ${ze(s.mouthRadius)}, ${ze(s.chamberRadius)})`),t=n.map(s=>`vec4f(${ze(s.bend)}, ${ze(s.ribs)}, ${ze(s.phase)}, ${ze(s.tilt)})`),a=n.map(s=>`vec4f(${ze(s.mouthY)}, ${ze(s.bodyLength)}, ${ze(s.bodyHalf)}, 0.0)`);return[`var<private> TUBE_C_REST: array<vec4f, ${Oe}> = array<vec4f, ${Oe}>(${a.join(", ")});`,`var<private> TUBE_A_REST: array<vec4f, ${Oe}> = array<vec4f, ${Oe}>(${e.join(", ")});`,`var<private> TUBE_B_REST: array<vec4f, ${Oe}> = array<vec4f, ${Oe}>(${t.join(", ")});`].join(`
`)}const gr={TUBES:Oe,RIB_WALL_GAP:S.hairWallGap,FATTY_EXPONENT:te.exponent,FATTY_RING:kt,FATTY_PLAYER:Hn?1:0,FATTY_SUNK:te.sunk,PLAIN_TUBES:W.tubes,FATTY_SKIN:te.skin,FATTY_INSET:te.inset,FATTY_CONTACT:te.contact,FATTY_GIVE:te.give,FATTY_STIFF:te.stiff,FATTY_HOME:te.home,FATTY_DAMP:te.damping,FATTY_ALONG:te.along,FATTY_BEND:te.bend,FATTY_ACROSS:te.across,TUBE_BREATH_HZ:S.breathHz,TUBE_NARROW:S.narrow,TUBE_WALL:S.wall,TUBE_FUNNEL:S.funnelFrom,TUBE_FLARE:S.mouthFlare,TUBE_FLARE_ZONE:S.mouthFlareZone,TUBE_RIDGES:S.ridges,TUBE_HAIR_RESIST:S.hairResist,TUBE_PERI_WAVES:S.periWaves,TUBE_PERI_HZ:S.periHz,TUBE_PERI_DEPTH:S.periDepth,TUBE_PERI_PUSH:S.periPush,RIB_FIBERS:Pt},wr={title:"Fatty",own:[],shared:[{key:"FATTY_SKIN",label:"Толщина мягкого слоя",range:[0,.1],step:.001},{key:"FATTY_INSET",label:"Заглубление контакта",range:[0,.08],step:.001},{key:"FATTY_CONTACT",label:"Контакт",range:[0,1.5],step:.05},{key:"FATTY_GIVE",label:"Податливость сверху",range:[0,1],step:.01},{key:"FATTY_STIFF",label:"Жёсткость в глубине",range:[0,1],step:.01},{key:"FATTY_HOME",label:"Возврат кожи к форме, 1/с²",range:[0,300]},{key:"FATTY_DAMP",label:"Затухание, 1/с",range:[0,15]},{key:"FATTY_ALONG",label:"Растяжение кожи",range:[0,1],step:.01},{key:"FATTY_BEND",label:"Изгиб кожи",range:[0,1],step:.01},{key:"FATTY_ACROSS",label:"Перетекание (через мешок)",range:[0,1],step:.01}]},Pn=3;function _i(){const n=Pe().find(t=>t.bodyLength>0);if(!n||X===0)return;const e={x:-Math.sin(n.tilt),y:Math.cos(n.tilt)};return{x:n.x-e.x*.5*n.bodyLength,y:n.mouthY-e.y*.5*n.bodyLength}}const Jt=W.view??.85,Q={height:Jt,goal:Jt},yr=.3,br=1.5;function vr(n){Q.goal=Math.min(Jt*br,Math.max(Jt*yr,Q.goal*Math.exp(n*.0012)))}function xr(){Q.height+=(Q.goal-Q.height)*.16,Math.abs(Q.goal-Q.height)<1e-5&&(Q.height=Q.goal)}const Tn=!1,Er=W.room===!0,kr={VIEW_HEIGHT:Jt,FREE_CAMERA:0,CPU_CAMERA:Er?1:0},vs=.7,It=class It{constructor(){this.x=It.START.x,this.y=It.START.y}place(e,t){this.x=e,this.y=t,this.keep()}reset(){this.x=It.START.x,this.y=It.START.y}dragBy(e,t,a){this.x-=e/a*Q.height,this.y+=t/a*Q.height,this.keep()}nudge(e,t,a){this.x+=e*vs*Q.height*a,this.y+=t*vs*Q.height*a,this.keep()}keep(){Dt?this.x-=Math.floor(this.x/G)*G:this.x=Math.min(Math.max(this.x,0),G),this.y=Math.min(Math.max(this.y,0),Xn)}};It.START={x:G/2,y:nt?(Z(G/2)+Zn)/2:it};let ka=It;class Tr{constructor(e,t,a,s=()=>!1){this.camera=e,this.screenHeight=a,this.ignore=s,this.keys=new Set,this.dragButtons=2,t.addEventListener("pointerdown",i=>{const{button:o,clientX:l,clientY:r}=i;o!==2&&o!==1||this.ignore(i.target)||(this.dragButtons=o===2?2:4,this.last={x:l,y:r})}),t.addEventListener("pointermove",i=>{const{buttons:o,clientX:l,clientY:r}=i;if(this.last){if(!(o&this.dragButtons)){this.last=void 0;return}this.camera.dragBy(l-this.last.x,r-this.last.y,this.screenHeight()),this.last={x:l,y:r}}}),t.addEventListener("mousedown",i=>{i.button===1&&!this.ignore(i.target)&&i.preventDefault()});for(const i of["pointerup","pointercancel"])t.addEventListener(i,()=>this.last=void 0);t.addEventListener("keydown",i=>{const{code:o,target:l}=i;l instanceof HTMLInputElement||((o==="Home"||o==="KeyR")&&this.camera.reset(),this.keys.add(o))}),t.addEventListener("keyup",i=>this.keys.delete(i.code)),t.addEventListener("blur",()=>this.keys.clear())}update(e){const t=(...a)=>a.some(s=>this.keys.has(s))?1:0;this.camera.nudge(t("KeyD","ArrowRight")-t("KeyA","ArrowLeft"),t("KeyW","ArrowUp")-t("KeyS","ArrowDown"),e)}}const Sr=/swiftshader|llvmpipe|lavapipe|softpipe|software|\bcpu\b|\bwarp\b|basic render/i;function mi(n){return[n.vendor,n.architecture,n.device,n.description].filter(Boolean).join(" / ")||"unknown adapter"}function Rr(n){return n.isFallbackAdapter===!0||Sr.test(mi(n))}function Ar(n){return/android/i.test(n)?"other":/windows/i.test(n)?"windows":/mac os x|macintosh/i.test(n)?"mac":/linux|x11|cros/i.test(n)?"linux":"other"}async function Lr(){if(!navigator.gpu)return{kind:"no-webgpu"};const n=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!n)return{kind:"no-adapter"};const e={...n.info,isFallbackAdapter:n.isFallbackAdapter};if(Rr(e))return{kind:"software",adapter:mi(e)}}function Ir(n){return"Эта игра требует высокой производительности"}function Br(n,e){return e==="linux"?"Откройте страницу флагов в Chrome и включите флаги производительности":"Пожалуйста, включите эти настройки Chrome"}function Or(n,e){const t=[];return e==="linux"?(t.push({text:"WebGPU: поставьте Enabled.",bold:"WebGPU",address:"chrome://flags/#enable-unsafe-webgpu"}),t.push({text:"Vulkan: поставьте Enabled.",bold:"Vulkan",address:"chrome://flags/#enable-vulkan"})):(t.push({text:"Графическое ускорение: включите «Использовать аппаратное ускорение, если оно доступно».",address:"chrome://settings/system"}),n.kind!=="software"&&t.push({text:"WebGPU: поставьте Enabled.",bold:"WebGPU",address:"chrome://flags/#enable-unsafe-webgpu"}),t.push({text:"Обновите драйверы видеокарты."})),t.push({text:"Потом перезапустите Chrome."}),t}const Wr=3;function Mr(n){return((mt.startAt+n*Wr/mt.daySeconds)%1+1)%1}const we=(n,e=1)=>`rgba(${Math.round(n[0]*255)}, ${Math.round(n[1]*255)}, ${Math.round(n[2]*255)}, ${e})`,ha=(n,e)=>[n[0]*e[0],n[1]*e[1],n[2]*e[2]],Je=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t];function Nr(n){let e=n>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function gi(n,e=()=>performance.now()){const t=n.getContext("2d");if(!t)return()=>{};const a=t,s=Nr(11),i=Array.from({length:260},()=>({x:s(),y:Math.pow(s(),.8),size:.4+1.3*Math.pow(s(),3),twinkle:1+3*s(),warmth:s()})),o=Array.from({length:8},(m,w)=>{const y=.05+.07*s(),k=[],x=24+Math.floor(s()*10);for(let g=0;g<x;g++){const b=(s()+s()-1)*1.1,A=Math.sqrt(Math.max(0,1-b*b*.8)),O=y*(.1+.2*A*(.4+.6*s()));k.push({dx:b*y,dy:O*.7+y*.45*A*A*s(),r:O,squash:.85+.15*s()})}return{x:(w+s()*.8)/8,height:.12+.4*s(),puffs:k,originX:0,originY:0,bakedAt:-w*.07,bakedWidth:0}}),l=e();let r=0,h=0;const c=()=>{const m=window.devicePixelRatio||1;r=Math.max(1,window.innerWidth),h=Math.max(1,window.innerHeight),n.width=Math.ceil(r*m),n.height=Math.ceil(h*m),a.setTransform(m,0,0,m,0,0)};c(),window.addEventListener("resize",c);let d=!0,u=0;const f=()=>{if(!d)return;const m=(e()-l)/1e3;p(m),u=requestAnimationFrame(f)};function p(m){const w=Mr(m),y=ja(w),k=Ga(w),x=Ua(w),g=1-y,b=h*.62,A=h*.9,O=a.createLinearGradient(0,b,0,0);for(let E=0;E<=8;E++)O.addColorStop(E/8,we(ao(w,E/8)));if(a.fillStyle=O,a.fillRect(-2,0,r+4,b+4),g>.02)for(const E of i){const C=b*(1-E.y)*.97,q=g*Sn((b-C)/b,.05,.4);if(q<=.01)continue;const Re=.85+.15*Math.sin(m*E.twinkle+E.x*40),Ee=Je([.8,.87,1],[1,.9,.75],E.warmth);a.fillStyle=we(Ee,Math.min(1,q*Re*(.5+E.size*.4))),a.beginPath(),a.arc(E.x*r,C,E.size,0,2*Math.PI),a.fill()}const F=E=>(E%1+1)%1*r,z=F(w*2),D=b-(.03+.42*Math.max(x,-.12))*A*.8+.03*A*.8,U=Math.max(8,.035*A),j=Sn(x,-.2,.15);if(j>0){const E=a.createRadialGradient(z,D,0,z,D,.24*A);E.addColorStop(0,we([1,.62,.3],.55*j)),E.addColorStop(1,we([1,.62,.3],0)),a.fillStyle=E,a.fillRect(0,0,r,b),a.fillStyle=we([1,.95,.75],Sn(x,-.2,-.02)),a.beginPath(),a.arc(z,D,U,0,2*Math.PI),a.fill()}const P=F(w*2-1),re=b-(.03+.42*Math.max(-x,-.12))*A*.8+.03*A*.8,_e=Sn(-x,-.2,-.02);_e>0&&(a.fillStyle=we([.88,.92,1],_e),a.beginPath(),a.arc(P,re,Math.max(6,.026*A),0,2*Math.PI),a.fill());const ne=Je([.74,.78,.88],[.99,.995,1],y),xe=Je([.3,.36,.52],[.58,.67,.84],y),Ne=Je(ne,[1,.66,.48],k),We=Je(xe,[.55,.3,.38],k);for(const E of o){const C=((E.x+m*.006)%1*r+r)%r,q=b-E.height*b*.8;(!E.sprite||E.bakedWidth!==r||m-E.bakedAt>.5)&&(Cr(E,Ne,We,Math.max(-1,Math.min(1,(z-C)/(.5*r))),r),E.bakedAt=m);const Re=E.sprite;if(Re)for(const Ee of[-r,0,r]){const Tt=C+Ee-E.originX;Tt+Re.width<0||Tt>r||a.drawImage(Re,Tt,q-E.originY)}}const Se=no(w),Ce=.012*A,qe=E=>b+Ce*(.55*Math.sin(E*.011+m*1.1)+.3*Math.sin(E*.027-m*1.7+1.3)+.2*Math.sin(E*.061+m*2.3+2.1)+.1*Math.sin(E*.13-m*3.1)),Me=E=>{const C=[];for(let q=-8;q<r+8;q+=E)C.push([q,qe(q)]);return C.push([r+8,qe(r+8)]),C},De=a.createLinearGradient(0,b-Ce,0,h);for(let E=0;E<=8;E++){const C=1-E/8,q=Je([.01,.07,.13],[.08,.38,.5],C*C*.6+C*.4);De.addColorStop(E/8,we(ha(q,Je([1,1,1],Se,1))))}a.fillStyle=De,a.beginPath(),a.moveTo(-8,h);for(const[E,C]of Me(4))a.lineTo(E,C);a.lineTo(r+8,h),a.closePath(),a.fill(),a.save(),a.beginPath(),a.moveTo(-8,h);for(const[E,C]of Me(8))a.lineTo(E,C);a.lineTo(r+8,h),a.closePath(),a.clip();for(let E=0;E<9;E++){const C=(((E+.5)/9+.03*Math.sin(m*.25+E*1.7))*r+r)%r,q=a.createLinearGradient(0,b,0,h);q.addColorStop(0,we(ha([.2,.45,.45],Se),.16*(.5+.5*Math.sin(m*.4+E*2.3))*(.3+.7*y))),q.addColorStop(1,we([0,0,0],0)),a.fillStyle=q,a.beginPath(),a.moveTo(C-10,b),a.lineTo(C+10,b),a.lineTo(C+70,h),a.lineTo(C-50,h),a.closePath(),a.fill()}a.restore();const dt=Math.max(j*.9,_e*.5);if(dt>.02){const E=j>_e?z:P,C=a.createLinearGradient(0,b,0,h*.9);C.addColorStop(0,we(j>_e?[1,.9,.7]:[.85,.9,1],.45*dt)),C.addColorStop(1,we([1,1,1],0)),a.fillStyle=C;for(let q=0;q<26;q++){const Re=b+q/26*(h-b)*.6,Ee=(6+q*5)*(.5+.5*Math.sin(m*2+q*1.9));a.globalAlpha=.5*(1-q/26),a.fillRect(E-Ee/2+6*Math.sin(m+q),Re,Ee,2)}a.globalAlpha=1}a.strokeStyle=we(ha([.9,.97,1],Je([1,1,1],Se,.6)),.55),a.lineWidth=2,a.beginPath(),Me(4).forEach(([E,C],q)=>q===0?a.moveTo(E,C):a.lineTo(E,C)),a.stroke()}return u=requestAnimationFrame(f),()=>{d=!1,cancelAnimationFrame(u),window.removeEventListener("resize",c)}}function Sn(n,e,t){const a=Math.min(1,Math.max(0,(n-e)/(t-e)));return a*a*(3-2*a)}function Cr(n,e,t,a,s){let i=0,o=0,l=0,r=0;for(const g of n.puffs)i=Math.min(i,(g.dx-g.r)*s),o=Math.max(o,(g.dx+g.r)*s),l=Math.max(l,(g.dy+g.r*g.squash)*s),r=Math.min(r,(g.dy-g.r*g.squash)*s);const h=3,c=Math.ceil(o-i)+2*h,d=Math.ceil(l-r)+2*h,u=n.sprite??document.createElement("canvas");(u.width!==c||u.height!==d)&&(u.width=c,u.height=d);const f=u.getContext("2d");if(!f)return;n.sprite=u,n.originX=-i+h,n.originY=l+h,n.bakedWidth=s,f.clearRect(0,0,c,d);const p=(g,b,A,O,F,z,D)=>{f.save(),f.translate(g,b),f.scale(1,O);const U=f.createRadialGradient(0,0,A*.05,0,0,A);U.addColorStop(0,we(F,D)),U.addColorStop(.55,we(Je(F,z,.5),D*.85)),U.addColorStop(1,we(z,0)),f.fillStyle=U,f.beginPath(),f.arc(0,0,A,0,2*Math.PI),f.fill(),f.restore()},m=g=>({x:n.originX+g.dx*s,y:n.originY-g.dy*s,r:g.r*s}),w=Je(e,t,.55);for(const g of n.puffs){const b=m(g);p(b.x,b.y,b.r,g.squash,w,t,.95)}f.globalCompositeOperation="source-atop";for(const g of n.puffs){if(g.squash<.6)continue;const b=m(g);p(b.x+a*b.r*.3,b.y-b.r*.38,b.r*.8,g.squash,e,w,.95)}const y=n.originY+1,k=f.createLinearGradient(0,y-7,0,y+1);k.addColorStop(0,"rgba(0,0,0,0)"),k.addColorStop(1,"rgba(0,0,0,1)"),f.globalCompositeOperation="destination-out",f.fillStyle=k,f.fillRect(0,y-7,c,8),f.fillStyle="#000",f.fillRect(0,y+1,c,d),f.globalCompositeOperation="source-atop";const x=f.createLinearGradient(0,n.originY-.1*s*.4,0,d);x.addColorStop(0,we(t,0)),x.addColorStop(1,we(Je(t,[.2,.25,.4],.5),.55)),f.fillStyle=x,f.fillRect(0,0,c,d),f.globalCompositeOperation="source-over"}function Dr(n){const e=Ar(navigator.userAgent),t=Or(n,e),a=document.createElement("div");a.className="card",a.append(dn("h1",Ir()),dn("p",Br(n,e),"lead"));for(const o of t){const l=document.createElement("p"),r=o.bold?o.text.indexOf(o.bold):-1;o.bold&&r>=0?l.append(o.text.slice(0,r),dn("strong",o.bold),o.text.slice(r+o.bold.length)):l.append(o.text),o.address&&l.append(jr(o.address)),a.append(l)}const s=document.createElement("canvas");s.id="sea",gi(s);const i=document.createElement("div");i.id="requirements",i.append(s,a),document.body.append(i)}function dn(n,e,t){const a=document.createElement(n);return a.textContent=e,t&&(a.className=t),a}function Ur(){const n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("width","1.1em"),n.setAttribute("height","1.1em"),n.setAttribute("fill","none"),n.setAttribute("stroke","currentColor"),n.setAttribute("stroke-width","2"),n.setAttribute("stroke-linecap","round"),n.setAttribute("stroke-linejoin","round"),n.setAttribute("aria-hidden","true");const e=document.createElementNS("http://www.w3.org/2000/svg","rect");for(const[a,s]of[["x","9"],["y","9"],["width","12"],["height","12"],["rx","2"]])e.setAttribute(a,s);const t=document.createElementNS("http://www.w3.org/2000/svg","path");return t.setAttribute("d","M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"),n.append(e,t),n}function jr(n){const e=document.createElement("div");e.className="address";const t=dn("span","Копировать"),a=document.createElement("button");return a.append(Ur(),t),a.addEventListener("click",()=>{navigator.clipboard?.writeText(n).then(()=>t.textContent="Скопировано",()=>{})}),e.append(dn("code",n),a),e}const me={visc:5e-4,friction:.15,current:.12,flow:.4,flowPull:1.2,gravity:1.5,airDamping:3,phaseSharpen:12,phaseRestore:.15,waveHeight:.04,ventBuoyancy:.35,waver:.0022,dyeDecay:.25,dyeEmission:2,vents:[.225,.725,.89].map(n=>n*Et)},Gr={VISC:me.visc,FRICTION:me.friction,CURRENT:me.current,FLOW:me.flow,FLOW_PULL:me.flowPull,GRAVITY:me.gravity,AIR_DAMP:me.airDamping,PHASE_SHARPEN:me.phaseSharpen,PHASE_RESTORE:me.phaseRestore,WAVE_HEIGHT:me.waveHeight,WATER_WAVER:me.waver,VENT_BUOY:me.ventBuoyancy,DYE_DECAY:me.dyeDecay,EMIT:me.dyeEmission,VENT0:me.vents[0],VENT1:me.vents[1],VENT2:me.vents[2]};function xs(){const n=new Float32Array(Ye);for(let e=0;e<Xt;e++)for(let t=0;t<rt;t++)n[e*rt+t]=(e+.5)*Te<(nt?Xn:it)?1:0;return n}const Cn=.06;function qt(){return W.platforms.map(n=>({x:n.x,y:Z(n.x)+n.height,halfWidth:n.halfWidth,halfHeight:n.halfHeight}))}function Hr(n,e,t){const a=Math.abs(e-n.x)-(n.halfWidth-Cn),s=Math.abs(t-n.y)-(n.halfHeight-Cn);return Math.hypot(Math.max(a,0),Math.max(s,0))+Math.min(Math.max(a,s),0)-Cn}function an(n){return n.toFixed(5)}function Pr(){const n=qt(),e=n.length>0?n:[{x:0,y:-10,halfWidth:0,halfHeight:0}],t=e.map(a=>`vec4f(${an(a.x)}, ${an(a.y)}, ${an(a.halfWidth)}, ${an(a.halfHeight)})`);return[`const PLATFORMS: u32 = ${n.length}u;`,`const PLATFORM_ROUND: f32 = ${an(Cn)};`,`var<private> PLATFORM: array<vec4f, ${e.length}> = array<vec4f, ${e.length}>(${t.join(", ")});`].join(`
`)}const Wt={tunnelHalf:.085,clearance:.1,halfHeight:.5,overhang:.35};function ct(){if(!W.cave)return;const n=Pe().filter(r=>r.bodyLength===0);if(n.length<2)return;const e=n.map(r=>r.x).sort((r,h)=>r-h);let t=e[0],a=0;for(let r=1;r<e.length;r++)e[r]-e[r-1]>a&&(a=e[r]-e[r-1],t=(e[r]+e[r-1])/2);const i=Math.min(...n.map(r=>r.mouthY-r.depth-1.05*r.chamberRadius))-Wt.clearance,o=Math.min(Wt.halfHeight,(i-.08)/2.2),l=(e[0]+e[e.length-1])/2;return{tunnelX:t,tunnelMouth:Z(t),tunnelTop:Z(t)+.4,x:l,y:i-o*1.1,halfWidth:Math.min((e[e.length-1]-e[0])/2+Wt.overhang,G/2-.05),halfHeight:o}}function wi(n,e){const t=ct();if(!t)return 1e3;const a=1+.05*Math.sin(n*7+1)+.035*Math.sin(n*19+2)+.04*Math.sin(e*11),s=(n-t.x)/t.halfWidth,i=(e-t.y)/t.halfHeight;return(Math.hypot(s,i)-a)*t.halfHeight}function pt(n,e){const t=ct();if(!t)return 1e3;const a=wi(n,e),s=Math.max(0,Math.min(1,1-(t.tunnelMouth-e)/.25))**2,i=Wt.tunnelHalf*(1+.12*Math.sin(e*17+1))+.07*s,o=Math.abs(n-t.tunnelX)-i,l=Math.max(e-t.tunnelTop,t.y-e),r=Math.hypot(Math.max(o,0),Math.max(l,0))+Math.min(Math.max(o,l),0);return Math.min(a,r)}function et(n){return n.toFixed(5)}function qr(){const n=ct();return n?["// the big room of the cave alone, without the tunnel","fn cave_room_distance(p: vec2f) -> f32 {","  let wobble = 1.0 + 0.05 * sin(p.x * 7.0 + 1.0) + 0.035 * sin(p.x * 19.0 + 2.0) + 0.04 * sin(p.y * 11.0);",`  let q = vec2f((p.x - ${et(n.x)}) / ${et(n.halfWidth)}, (p.y - ${et(n.y)}) / ${et(n.halfHeight)});`,`  return (length(q) - wobble) * ${et(n.halfHeight)};`,"}","fn cave_distance(p: vec2f) -> f32 {","  let in_cave = cave_room_distance(p);",`  let flare = pow(clamp(1.0 - (${et(n.tunnelMouth)} - p.y) / 0.25, 0.0, 1.0), 2.0);`,`  let width = ${et(Wt.tunnelHalf)} * (1.0 + 0.12 * sin(p.y * 17.0 + 1.0)) + 0.07 * flare;`,`  let dx = abs(p.x - ${et(n.tunnelX)}) - width;`,`  let dy = max(p.y - ${et(n.tunnelTop)}, ${et(n.y)} - p.y);`,"  let in_tunnel = length(max(vec2f(dx, dy), vec2f(0.0))) + min(max(dx, dy), 0.0);","  return min(in_cave, in_tunnel);","}"].join(`
`):`fn cave_distance(p: vec2f) -> f32 { return 1000.0; }
fn cave_room_distance(p: vec2f) -> f32 { return 1000.0; }`}function Es(){const n=new Float32Array(Ye),e=qt();for(let t=0;t<Xt;t++)for(let a=0;a<rt;a++){const s=(a+.5)*Te,i=(t+.5)*Te;(i<Z(s)&&!ur(s,i)&&pt(s,i)>=0||e.some(o=>Hr(o,s,i)<0))&&(n[t*rt+a]=1)}return n}const pn=.035,st=W.organelles,Bt=st,he={tau:.25,gravity:.015,coupling:.6,eatRadius:.058,eatCooldown:.3,eatFlash:.4,sight:1.5,stopAt:.6,wanderSeconds:4,heading:{naturalFrequency:2.2,dampingRatio:.9,maxRate:3},skin:.02,cushion:160,knockShare:.7,speedMax:.6,mouth:{openRate:13,closeRate:7,turnRate:16}},Va=(()=>{const n=[],e=(t,a,s)=>{for(let i=0;i<t;i++){const o=s+i/t*Math.PI*2;n.push([Math.cos(o)*a,Math.sin(o)*a])}};return e(18,pn*.92,0),e(10,pn*.58,.3),n.push([0,0]),n})(),yn=Va.length,Fr=[{x:.7,rise:.35,heading:.3},{x:2.3,rise:.22,heading:2.6},{x:1.9,rise:.6,heading:-1.2}];function $a(n){const e=Fr[n];if(!e)throw new Error(`There is no organelle ${n}`);return{x:e.x,y:Z(e.x)+e.rise,heading:e.heading}}function zr(n){const{x:e,y:t,heading:a}=$a(n);return new Float32Array([e,t,0,0,0,0,0,0,0,0,0,0,Math.cos(a),Math.sin(a),0,0,0,1,0,0])}function Yr(n){const{x:e,y:t}=$a(n),a=new Float32Array(yn*4);return Va.forEach(([s,i],o)=>{a[o*4]=e+s,a[o*4+1]=t+i}),a}function Jr(){const n=new Float32Array(yn*8);return Va.forEach(([e,t],a)=>{n[a*8]=he.coupling,n[a*8+1]=1.5*Te,n[a*8+2]=1,n[a*8+4]=e,n[a*8+5]=t}),n}const Kr={ORGANELLES:st,ORGANELLES_ACTIVE:Bt,BODY_POINTS:yn,BODY_RADIUS:pn,TAU:he.tau,GRAV:he.gravity,EAT_RADIUS:he.eatRadius,EAT_COOLDOWN:he.eatCooldown,EAT_FLASH:he.eatFlash,ORGANELLE_SIGHT:he.sight,ORGANELLE_SKIN:he.skin,ORGANELLE_CUSHION:he.cushion,ORGANELLE_KNOCK_SHARE:he.knockShare,ORGANELLE_SPEED_MAX:he.speedMax,ORGANELLE_STOP_AT:he.stopAt,ORGANELLE_WANDER:he.wanderSeconds,HEADING_STIFFNESS:he.heading.naturalFrequency**2,HEADING_DAMPING:2*he.heading.dampingRatio*he.heading.naturalFrequency,HEADING_MAX_RATE:he.heading.maxRate,MOUTH_OPEN_RATE:he.mouth.openRate,MOUTH_CLOSE_RATE:he.mouth.closeRate,MOUTH_TURN_RATE:he.mouth.turnRate},yi=3,bn=2*yi,lt=18,qn=.0098,Vr=(lt-1)*qn+.04,de={drag:6,idlePull:1.6,swimPull:4.5,strokeHz:.625,sweep:.5,waveAngle:1.15,waveTurns:2.2,idleRelax:.65,swimRelax:.35,idleCurl:.5,idleSway:.75,idleHz:.9,powerShare:.35,thrust:.25,coupling:.25,sink:.12,floorGap:.003},ks=[1.57,1.92,2.27],bi=[...ks,...ks.map(n=>-n)],$r=.08;function Xr(n,e){return n+(Math.PI-n)*e}function Ts(n,e,t){const a=Math.cos(t),s=Math.sin(t);return[a*n-s*e,s*n+a*e]}function Zr(n){const{x:e,y:t,heading:a}=$a(n),s=[Math.cos(a),Math.sin(a)],i=new Float32Array(bn*lt*4);let o=0;for(const l of bi){const r=Math.sign(l),[h,c]=Ts(s[0],s[1],l);let d=e+h*pn*.95,u=t+c*pn*.95;for(let f=0;f<lt;f++){if(f>0){const p=f/(lt-1),[m,w]=Ts(s[0],s[1],r*(Xr(Math.abs(l),de.idleRelax)+de.idleCurl*p));d+=m*qn,u+=w*qn}i[o++]=d,i[o++]=u,i[o++]=0,i[o++]=0}}return i}function Qr(){const n=new Float32Array(bn*lt*8);let e=0;return bi.forEach((t,a)=>{for(let s=0;s<lt;s++)n[e++]=s===0?0:de.coupling,n[e++]=1.6*Te,n[e++]=2,n[e++]=t,n[e++]=0,n[e++]=0,n[e++]=qn,n[e++]=a%yi*$r}),n}const el={TAILS:bn,TAIL_POINTS:lt,TAIL_REACH:Vr,TAIL_DRAG:de.drag,TAIL_IDLE_PULL:de.idlePull,TAIL_SWIM_PULL:de.swimPull,TAIL_STROKE_HZ:de.strokeHz,TAIL_SWEEP:de.sweep,TAIL_WAVE_ANGLE:de.waveAngle,TAIL_WAVE_TURNS:de.waveTurns,TAIL_IDLE_RELAX:de.idleRelax,TAIL_SWIM_RELAX:de.swimRelax,TAIL_IDLE_CURL:de.idleCurl,TAIL_IDLE_SWAY:de.idleSway,TAIL_IDLE_HZ:de.idleHz,TAIL_POWER_SHARE:de.powerShare,TAIL_THRUST:de.thrust,TAIL_SINK:de.sink,TAIL_FLOOR_GAP:de.floorGap},ue={speed:.3,height:.33,sway:.4,size:2.2,flapHz:2.2,waitSeconds:12,waitRange:6,diveSpeed:1.3,climbSpeed:.8,diveDepth:.1,reach:.07,carrySeconds:10,carryRise:.2,lookReach:1.3,chaseSpeed:1.8,lookDelay:2.5,lookAbove:.3,lookBelow:.12},tl={BIRD_SPEED:ue.speed,BIRD_HEIGHT:ue.height,BIRD_SWAY:ue.sway,BIRD_SIZE:ue.size,BIRD_FLAP_HZ:ue.flapHz,BIRD_WAIT:ue.waitSeconds,BIRD_WAIT_RANGE:ue.waitRange,BIRD_DIVE_SPEED:ue.diveSpeed,BIRD_CLIMB_SPEED:ue.climbSpeed,BIRD_DIVE_DEPTH:ue.diveDepth,BIRD_REACH:ue.reach,BIRD_CARRY_SECONDS:ue.carrySeconds,BIRD_CARRY_RISE:ue.carryRise,BIRD_LOOK:ue.lookReach,BIRD_CHASE_SPEED:ue.chaseSpeed,BIRD_LOOK_DELAY:ue.lookDelay,BIRD_LOOK_ABOVE:ue.lookAbove,BIRD_LOOK_BELOW:ue.lookBelow},vi=20,Ke={size:1.4,glowRadius:.22,glowStrength:.18,suck:.3,spitAfter:1.5,spitSpeed:.4,squirtSpeed:.55},nl=11,Ta={ANGLER_SIZE:Ke.size,ANGLER_MASK_W:Math.ceil(.6*Ke.size/Te)+2,ANGLER_GLOW_RADIUS:Ke.glowRadius,ANGLER_GLOW_STRENGTH:Ke.glowStrength,ANGLER_SUCK:Ke.suck,ANGLER_SPIT_AFTER:Ke.spitAfter,ANGLER_SPIT_SPEED:Ke.spitSpeed,ANGLER_SQUIRT_SPEED:Ke.squirtSpeed,BIRD_FLOATS:vi};function Ss(n){return n.toFixed(5)}function al(){const n=ct();return n?["fn angler_auto(t: f32) -> vec4f {",`  return vec4f(${Ss(n.x)}, ${Ss(n.y)}, 1.0, 0.0);`,"}"].join(`
`):"fn angler_auto(t: f32) -> vec4f { return vec4f(-10.0, -10.0, 1.0, 0.0); }"}const Y={reach:.045,hold:.34,hertz:1.25,sharp:1.8,follow:9,tubeBones:4,depth:.45,swing:.22,boneSpacing:.24,spring:150,rail:600,wall:.55,wormShare:.15,stroke:.2,fix:60,baseAt:0,pull:60,fillRate:.12,back:.25,tail:8,advance:.5,mouthDepth:.35,openRate:7,turnRate:2},sl=2,il=W.breastClit===!0?1:0,Sa={SUCK_REACH:Y.reach,SUCK_HOLD:Y.hold,SUCK_HZ:Y.hertz,SUCK_SHARP:Y.sharp,SUCK_FOLLOW:Y.follow,SUCK_WORM_SHARE:Y.wormShare,SUCK_STROKE:Y.stroke,SUCK_FIX:Y.fix,SUCK_ADVANCE:Y.advance,SUCK_BASE_AT:Y.baseAt,SUCK_MASK_W:Math.ceil(2*(Y.tubeBones+2)*Nt/Te)+2,SUCK_PULL:Y.pull,SUCK_FILL_RATE:Y.fillRate,SUCK_BACK:Y.back,SUCK_TUBE_BONES:Y.tubeBones,SUCK_DEPTH:Y.depth,SUCK_SWING:Y.swing,SUCK_BONE_SPACING:Y.boneSpacing,SUCK_SPRING:Y.spring,SUCK_RAIL:Y.rail,SUCK_WALL:Y.wall,SUCK_MOUTH:Y.mouthDepth,SUCK_OPEN_RATE:Y.openRate,SUCK_TURN_RATE:Y.turnRate,SUCK_NIPPLES:il,SUCK_CLIT_BREAST:sl},ol=.0065,rl=.0065,Rs=.03,ca=.35,Rn=[.12,-.011],An=[-.06,0],As=.023,Ln=.019;function ll(){const n=ct();if(!n)return[];const e=Zt(91),t=Ke.size,a=An[0]-Rn[0],s=An[1]-Rn[1],i=Math.hypot(a,s),o=a/i,l=s/i,r=Math.max(1,Math.floor(i*t/ol)),h=[];for(let d=-1;d<=1;d+=2){const u=-l*d,f=o*d;for(let p=0;p<r;p++){const m=ca+(1-ca)*(p+.5)/r,w=As+(Ln-As)*m,y=Rn[0]+a*m+u*w,k=Rn[1]+s*m+f*w;let x=-u+.15*o,g=-f+.15*l;const b=Math.hypot(x,g);x/=b,g/=b,h.push({x:n.x+y*t+u*S.hairRoot,y:n.y+k*t+f*S.hairRoot,dirX:x,dirY:g,length:Rs*(.1+.9*Math.min(1,(m-ca)/.1))*(1-.45*Math.min(1,Math.max(0,(m-.7)/.3)))*(1+S.hairVariety*(2*e()-1))+S.hairRoot,stiffness:f<0?S.hairStiffnessBottom*1.3:S.hairStiffness*1.8,host:-2})}}const c=Math.max(1,Math.floor(Math.PI*Ln*t/rl));for(let d=0;d<c;d++){const u=Math.PI*(d+.5)/c,f=l*Math.cos(u)+o*Math.sin(u),p=-o*Math.cos(u)+l*Math.sin(u);let m=-f,w=-p;const y=Math.hypot(m,w);m/=y,w/=y,h.push({x:n.x+(An[0]+f*Ln)*t+f*S.hairRoot,y:n.y+(An[1]+p*Ln)*t+p*S.hairRoot,dirX:m,dirY:w,length:Rs*.55*(1+S.hairVariety*(2*e()-1))+S.hairRoot,stiffness:p<0?S.hairStiffnessBottom*1.3:S.hairStiffness*1.8,host:-2})}return h}const xi=ll();function Ls(){return xi}const Fn=xi.length,ye={hairs:32,points:21,length:.15*te.size,width:.0049,tipWidth:.35,kernel:.02,buoyancy:.05,drag:.4,restoring:.35,maxBend:.28,stiffness:.25,mouthGap:7},Ei=.0034,Xa=Math.max(0,...Pe().filter(n=>n.bodyLength>0).map(n=>.5*n.bodyLength+n.bodyHalf+1.3*ye.length)),_n=Math.ceil(2*Xa/Ei),Ra=Math.ceil(2*Xa/Te)+2,ki=_n*_n*4,Is=X*ki,Ti=X*ye.hairs,gt=Ti*ye.points,hl={FATTY_MASK_W:Ra,FUR_FATTIES:X,FUR_HAIRS:ye.hairs,FUR_POINTS:ye.points,FUR_LENGTH:ye.length,FUR_WIDTH:ye.width,FUR_TIP_WIDTH:ye.tipWidth,FUR_KERNEL:ye.kernel,FUR_BUOYANCY:ye.buoyancy,FUR_CELL:Ei,FUR_REACH:Xa,FUR_FIELD_W:_n,FUR_FIELD_FLOATS:ki,FUR_DRAG:ye.drag,FUR_RESTORING:ye.restoring,FUR_MOUTH_GAP:ye.mouthGap,FUR_MAX_BEND:ye.maxBend,FUR_STIFFNESS:ye.stiffness},cl=.05,dl=.78;function fl(){const n=Pe().find(c=>c.bodyLength>0);if(!n)return[];const e=.5*n.bodyLength,t=2/te.exponent,a=kt*16,s=c=>{const d=2*Math.PI*c/a,u=Math.cos(d),f=Math.sin(d),p=e+e*Math.sign(u)*Math.abs(u)**t,m=n.bodyHalf*(1+.07*Math.sin(9*p)+.05*Math.sin(17*p+1.3));return{v:p,u:m*Math.sign(f)*Math.abs(f)**t}},i=c=>c>=cl*n.bodyLength&&c<=dl*n.bodyLength,o=[];let l=0,r=s(0);for(let c=1;c<=a;c++){const d=s(c%a);i(d.v)&&i(r.v)&&(l+=Math.hypot(d.v-r.v,d.u-r.u),o.push({s:c,at:l})),r=d}const h=[];for(let c=0;c<ye.hairs;c++){const d=(c+.5)/ye.hairs*l,u=o.find(f=>f.at>=d)??o[o.length-1];h.push(u.s/a*kt)}return h}function ul(){const n=fl(),e=n.length>0?n:[0];return`var<private> FUR_RING_AT: array<f32, ${e.length}> = array<f32, ${e.length}>(${e.map(t=>t.toFixed(4)).join(", ")});`}const Bs=[.034,.056],In=[.15,1],pl=.25,_l=.026,ml=-1.45;function Za(){const n=ct();if(!n)return;const e=Math.hypot(In[0],In[1]);return{normalX:0,normalY:1,x:n.x+Bs[0]*Ke.size,y:n.y+Bs[1]*Ke.size,dirX:In[0]/e,dirY:In[1]/e,length:pl,width:_l,fullness:0,bend:ml,held:!1,steady:!0,host:-1,segments:8}}const At={touchRadius:.07,releaseRadius:.13,fromWall:.035,stiffness:900,damping:22,flickerSeconds:.5};function Si(){const n=ct();if(!n)return;const e=n.y;let t=n.x,a=n.x-n.halfWidth*3;for(let d=0;d<40;d++){const u=(t+a)/2;pt(u,e)<0?t=u:a=u}const s=(t+a)/2,i=.001,o=pt(s+i,e)-pt(s-i,e),l=pt(s,e+i)-pt(s,e-i),r=Math.hypot(o,l)||1,h=-o/r,c=-l/r;return{x:s,y:e,nx:h,ny:c,touchX:s+h*At.fromWall,touchY:e+c*At.fromWall}}function gl(){const n=Si();if(!n)return`const SWITCH_AT: vec2f = vec2f(-10.0, -10.0);
const SWITCH_UP: vec2f = vec2f(0.0, 1.0);`;let e=-n.ny,t=n.nx;return t<0&&(e=-e,t=-t),`const SWITCH_AT: vec2f = vec2f(${n.x.toFixed(5)}, ${n.y.toFixed(5)});
const SWITCH_UP: vec2f = vec2f(${e.toFixed(5)}, ${t.toFixed(5)});`}class wl{constructor(){this.on=!0,this.lever=1,this.lamp=1,this.leverSpeed=0,this.touching=!1,this.sinceOn=0,this.place=Si()}touch(e){if(!this.place)return!1;const t=Math.hypot(e.x-this.place.touchX,e.y-this.place.touchY);return!this.touching&&t<At.touchRadius?(this.touching=!0,this.on=!this.on,this.sinceOn=0,!0):(this.touching&&t>At.releaseRadius&&(this.touching=!1),!1)}advance(e){const t=Math.min(e,.05),a=(this.on?1:0)-this.lever;if(this.leverSpeed+=(a*At.stiffness-this.leverSpeed*At.damping)*t,this.lever+=this.leverSpeed*t,this.on){this.sinceOn+=t;const s=this.sinceOn<At.flickerSeconds&&Math.sin(this.sinceOn*55)<0;this.lamp=s?.15:1}else this.lamp*=Math.exp(-14*t),this.lamp<.001&&(this.lamp=0)}}const ot={length:.13,width:.019,bend:.25},yl=.014,Qt=8,Ri=3+Qt,Ai=3,bl=1.2,Li=.017,Kt=Ri+1;function Ii(n){return[[0,2],[1,2],...Array.from({length:n-3},(e,t)=>[2+t,3+t])]}const je={home:16,damping:4,bend:.006,contact:.7,gravity:0,legHome:60,legStiff:.8,legHeight:.025,legWidth:.55,legReach:.008},vl=[{key:"CLIT_LEG_REACH",label:"Ножки уходят в поверхность",range:[0,.15],step:.005},{key:"CLIT_LEG_WIDTH",label:"Толщина ножек (доля стержня)",range:[.1,1.2],step:.01},{key:"CLIT_LEG_HOME",label:"Жёсткость ножек: возврат, 1/с²",range:[0,200]},{key:"CLIT_LEG_STIFF",label:"Жёсткость ножек: длина",range:[0,1],step:.01},{key:"CLIT_HOME",label:"Жёсткость стержня: возврат, 1/с²",range:[0,60]},{key:"CLIT_BEND",label:"Жёсткость стержня: изгиб",range:[0,.03],step:5e-4},{key:"CLIT_DAMP",label:"Затухание, 1/с",range:[0,15]},{key:"CLIT_CONTACT",label:"Толщина контакта",range:[0,1.5],step:.05},{key:"CLIT_GRAVITY",label:"Вес",range:[0,5]},{key:"CLIT_RISE",label:"Время наполнения, с",range:[.2,10]},{key:"CLIT_DELAY",label:"Задержка спада, с",range:[0,10]},{key:"CLIT_FALL",label:"Время спада, с",range:[.5,20]}],xl=[{key:"length",label:"Длина (полная)",range:[.03,.4],step:.005},{key:"width",label:"Ширина (полная)",range:[.005,.06],step:.001},{key:"fullness",label:"Налитость",range:[0,1],step:.01},{key:"bend",label:"Изгиб",range:[-.6,.6],step:.01},{key:"held",label:"Налитость зафиксирована",toggle:!0},{key:"legHeight",label:"Высота схождения ножек",range:[.005,.1],step:.001},{key:"spread",label:"Расстояние между ножками (×)",range:[.2,3],step:.01},{key:"segments",label:"Сегментов в стержне",range:[1,Qt],step:1}],vn=22,Bi=7,J={active:8,footLeft:9,footRight:11,dir:13,normal:15,host:17,squeeze:18,steady:19,quick:20,stiff:21},Oi=0,El={title:"Клит",shared:vl,own:xl,actions:[{id:"contract",label:"Сократиться"}]},Gt={draw:.03,release:.07};function kl(n){if(n<=0)return 0;if(n<Gt.draw)return 1-(1-n/Gt.draw)**2;const e=(n-Gt.draw)/Gt.release;return e>=1?0:1-e*e*(3-2*e)}const Tl=Gt.draw+Gt.release;function Wi(n){const e={x:(n.footLeft.x+n.footRight.x)/2,y:(n.footLeft.y+n.footRight.y)/2},t={x:n.joint.x-e.x,y:n.joint.y-e.y},a=Math.hypot(t.x,t.y)||je.legHeight,s=new Array(vn).fill(0);return s[0]=n.length,s[1]=n.width,s[2]=n.fullness,s[3]=n.bend,s[4]=n.held?1:0,s[5]=a,s[6]=1,s[7]=n.segments,s[J.active]=1,s[J.footLeft]=n.footLeft.x,s[J.footLeft+1]=n.footLeft.y,s[J.footRight]=n.footRight.x,s[J.footRight+1]=n.footRight.y,s[J.dir]=t.x/a||0,s[J.dir+1]=t.y/a||-1,s[J.normal]=n.normal.x,s[J.normal+1]=n.normal.y,s[J.host]=n.host,s[J.steady]=n.steady?1:0,s[J.quick]=n.quick?1:0,s[J.stiff]=n.stiff??1,s}function Sl(n,e,t){const a={x:(n.x+e.x)/2,y:(n.y+e.y)/2},s={x:e.x-n.x,y:e.y-n.y},i=Math.hypot(s.x,s.y)||1;let o={x:-s.y/i,y:s.x/i};o.x*(t.x-a.x)+o.y*(t.y-a.y)<0&&(o={x:-o.x,y:-o.y});let l=-1,r=.08;for(const[h,c]of Pe().entries()){if(c.bodyLength<=0)continue;const d=Math.abs(_r(c,a.x,a.y));d<r&&(r=d,l=h)}return{footLeft:n,footRight:e,joint:t,normal:o,host:l,length:ot.length,width:ot.width,fullness:1,bend:ot.bend,held:!0,segments:Ai}}function Rl(){return[...xn().flatMap(e=>{const t={x:-e.normalY,y:e.normalX},a=e.width*bl;return Wi({footLeft:{x:e.x-t.x*a-e.normalX*.004,y:e.y-t.y*a-e.normalY*.004},footRight:{x:e.x+t.x*a-e.normalX*.004,y:e.y+t.y*a-e.normalY*.004},joint:{x:e.x+e.dirX*je.legHeight,y:e.y+e.dirY*je.legHeight},normal:{x:e.normalX,y:e.normalY},host:e.host,length:e.length,width:e.width,fullness:e.fullness,bend:e.bend,held:e.held,segments:e.segments??Ai,steady:e.steady,quick:e.quick,stiff:e.stiff})}),...new Array(Oi*vn).fill(0)]}function xn(){const n=[],e=Pe();for(const[a,s]of e.entries())s.bodyLength<=0;for(const[a,s]of qt().entries()){const i=W.platforms[a].clits;for(const[o,l]of i.entries()){const r=i.length>1?o/(i.length-1):.5,h=s.x+(r*2-1)*s.halfWidth*.8,c=(o%2===0?1:-1)*.08,d=Math.hypot(c,1);n.push({normalX:0,normalY:-1,x:h,y:s.y-s.halfHeight,dirX:c/d,dirY:-1/d,length:ot.length,width:ot.width,fullness:l,bend:.1*(o%2===0?1:-1),held:!0,host:-1})}}for(const[a,s]of qt().entries())for(const{share:i,length:o}of W.platforms[a].squirters){const l=s.x+(i*2-1)*s.halfWidth;n.push({normalX:0,normalY:-1,x:l,y:s.y-s.halfHeight,dirX:0,dirY:-1,length:o,width:yl,fullness:1,bend:0,held:!0,host:-1,segments:Qt})}for(const[a,s]of qt().entries()){const i=W.platforms[a].topClits;for(const[o,l]of i.entries()){const r=i.length>1?o/(i.length-1):.5,h=s.x+(r*2-1)*s.halfWidth*.75,c=[.18,-.1,.3,-.25,.05][o%5],d=Math.hypot(c,1);n.push({normalX:0,normalY:1,x:h,y:s.y+s.halfHeight,dirX:c/d,dirY:1/d,length:ot.length,width:ot.width,fullness:l,bend:.12*(o%2===0?-1:1),held:!0,host:-1})}}W.breastClit&&n.push({normalX:0,normalY:-1,x:0,y:0,dirX:0,dirY:-1,length:.11,width:Li,fullness:.55,bend:.1,held:!0,host:-1,segments:6,stiff:4,breast:!0});const t=Za();return t&&n.push(t),n}const Ze=xn().length+Oi,Aa=xn().findIndex(n=>n.breast===!0),Al=Za()?xn().length-1:0,Ll=Za()?1:0;function Il(n){const e=vn,t=a=>`tun(clit_slot(i) + ${a}u)`;return[`const CLITS: u32 = ${Ze}u;`,`const CLIT_FATTIES: u32 = ${X}u;`,`const CLIT_OWN: u32 = ${n}u;`,`fn clit_slot(i: u32) -> u32 { return CLIT_OWN + i * ${e}u; }`,`fn clit_b(i: u32) -> vec4f { return vec4f(${t(0)}, ${t(1)}, ${t(2)}, ${t(3)}); }`,`fn clit_held(i: u32) -> f32 { return ${t(4)}; }`,`fn clit_leg_base(i: u32) -> f32 { return ${t(5)}; }`,`fn clit_spread_scale(i: u32) -> f32 { return ${t(6)}; }`,`fn clit_segments(i: u32) -> u32 { return u32(clamp(round(${t(7)}), 1.0, ${Qt}.0)); }`,"fn clit_points(i: u32) -> u32 { return 3u + clit_segments(i); }",`fn clit_squeeze(i: u32) -> f32 { return ${t(J.squeeze)}; }`,`fn clit_active(i: u32) -> bool { return ${t(J.active)} > 0.5; }`,`fn clit_foot_at(i: u32, k: u32) -> vec2f { let s = clit_slot(i) + ${J.footLeft}u + 2u * k; let q = vec2f(tun(s), tun(s + 1u)) + select(vec2f(0.0), vec2f(angler_lunge(), 0.0), clit_steady(i) > 0.5); if (clit_host(i) >= 0.0) { return fatty_carry(u32(clit_host(i)), q); } return q; }`,`fn clit_dir_at(i: u32) -> vec2f { let v = vec2f(${t(J.dir)}, ${t(J.dir+1)}); if (clit_host(i) >= 0.0) { return fatty_carry_dir(u32(clit_host(i)), v); } return v; }`,`fn clit_normal(i: u32) -> vec2f { let v = vec2f(${t(J.normal)}, ${t(J.normal+1)}); if (clit_host(i) >= 0.0) { return fatty_carry_dir(u32(clit_host(i)), v); } return v; }`,`fn clit_host(i: u32) -> f32 { return ${t(J.host)}; }`,`fn clit_steady(i: u32) -> f32 { return ${t(J.steady)}; }`,`fn clit_quick(i: u32) -> f32 { return ${t(J.quick)}; }`,`fn clit_stiff(i: u32) -> f32 { return max(${t(J.stiff)}, 0.0001); }`,"fn clit_root_at(i: u32) -> vec2f { return 0.5 * (clit_foot_at(i, 0u) + clit_foot_at(i, 1u)); }"].join(`
`)}const da={rise:2.5,delay:2,fall:6},Bl={BREAST_CLIT_AT:Aa>=0?Aa:1e5,ANGLER_CLIT:Al,ANGLER_HAS_CLIT:Ll,CLIT_RISE:da.rise,CLIT_DELAY:da.delay,CLIT_FALL:da.fall,CLIT_POINTS:Ri,CLIT_HOME:je.home,CLIT_DAMP:je.damping,CLIT_BEND:je.bend,CLIT_CONTACT:je.contact,CLIT_GRAVITY:je.gravity,CLIT_LEG_HOME:je.legHome,CLIT_LEG_STIFF:je.legStiff,CLIT_LEG_REACH:je.legReach,CLIT_LEG_WIDTH:je.legWidth},at=W.crabs,Vt=3,ie={radius:.03,speed:.045,sight:.5,reachHeight:.09,clawAhead:.05,clawUp:.02,catchRadius:.03,catchCooldown:.8,snapSeconds:.7,restSeconds:5,hopSeconds:.5,hopHeight:.5,curlRate:14,uncurlRate:2.5,tubeGuard:.06,wanderSeconds:20,heaviness:.12,friction:6,gravity:1.5};function Ol(){return Pe().map(n=>n.mouthRadius+ie.tubeGuard)}function Wl(n){const e=Pe(),t=Ol();let a=(n+.5)/at*G;for(let s=0;s<4;s++){e.forEach((o,l)=>{const r=a-o.x;Math.abs(r)<t[l]+.05&&(a=o.x+(r<0?-1:1)*(t[l]+.05))});const i=ct();if(i){const o=a-i.tunnelX,l=Wt.tunnelHalf+.25;Math.abs(o)<l&&(a=i.tunnelX+(o<0?-1:1)*l)}}return a}function Ml(){const n=new Float32Array(at*Vt*4);for(let e=0;e<at;e++){const t=Wl(e);n.set([t,0,e%2===0?1:-1,0,ie.restSeconds,0,0,0,0,0,Z(t)+ie.radius*.95,0],e*Vt*4)}return n}const Nl={CRABS:at,CRAB_VEC4:Vt,CRAB_TUNNEL_X:ct()?.tunnelX??-100,CRAB_TUNNEL_KEEP:Wt.tunnelHalf+.25,CRAB_RADIUS:ie.radius,CRAB_SPEED:ie.speed,CRAB_SIGHT:ie.sight,CRAB_REACH:ie.reachHeight,CRAB_CLAW_AHEAD:ie.clawAhead,CRAB_CLAW_UP:ie.clawUp,CRAB_CATCH:ie.catchRadius,CRAB_COOLDOWN:ie.catchCooldown,CRAB_SNAP:ie.snapSeconds,CRAB_REST:ie.restSeconds,CRAB_HOP:ie.hopSeconds,CRAB_HOP_HEIGHT:ie.hopHeight,CRAB_CURL_RATE:ie.curlRate,CRAB_UNCURL_RATE:ie.uncurlRate,CRAB_WANDER:ie.wanderSeconds,CRAB_GUARD:ie.tubeGuard,CRAB_SHARE:ie.heaviness,CRAB_FRICTION:ie.friction,CRAB_GRAVITY:ie.gravity},ke=W.jellies,mn=2,La=8,ea=ke*La,Cl=52,Dl=6,I={halfWidth:.19,chamberWidth:.15,chamberHeight:.08,chamberDrop:.1,bagShape:2.6,pulseSeconds:4.5,tubeRadius:.046,wall:.009,tubeLength:.32,flare:.45,flareZone:.14,ribPitch:.03,sway:.012,drift:.03,streamDrift:.02,squeezeFrom:.6,gripStiffness:2,squeezeDepth:.75,squeezeWaves:2,squeezeSpeed:.9,squeezeOn:3,squeezeOff:1.2,bagHold:7,neckHold:2,lipHold:.4,roofHold:7,roofGive:1,alongStiffness:.55,acrossStiffness:.3,cornerStiffness:.2,bendStiffness:.2,weight:.5,dragRate:2.5,cushion:.02,tentacleSegment:.027,tentacleCoupling:.12,wiggle:.045,wiggleSpeed:3.2,restShare:.45};function Ul(n){const e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)}function ta(){return-.1-.8*I.chamberHeight}function jl(){const{chamberWidth:n,chamberHeight:e,bagShape:t}=I,a=-.1,s=[],i=300;for(let h=0;h<=i;h++){const c=Math.PI/2*(1-h/i);s.push([n*Math.pow(Math.cos(c),2/t),a+e*Math.pow(Math.sin(c),2/t)])}const o=ta(),l=o-I.tubeLength,r=(h,c,d)=>Math.max(h,c)+Math.max(d-Math.abs(h-c),0)**2/(4*d);for(let h=a-4e-4;h>=l;h-=4e-4){const c=(a-h)/e,d=c<1?n*Math.pow(1-Math.pow(c,t),1/t):0,u=Math.min(1,Math.max(0,(o-h)/I.tubeLength)),f=I.tubeRadius*(1+I.flare*Ul((u-(1-I.flareZone))/I.flareZone));s.push([r(d,f,.03),h])}return s}function Gl(){const n=jl(),e=ta(),t=(c,d)=>{const u=[n[0]];for(const f of n){const p=u[u.length-1],m=p[1]>=e?d:c;Math.hypot(f[0]-p[0],f[1]-p[1])>=m&&u.push(f)}return u};let a=.005,s=.06;for(let c=0;c<50;c++){const d=(a+s)/2,u=t(d,d),f=n[n.length-1],p=u[u.length-1];u.length-1+Math.hypot(f[0]-p[0],f[1]-p[1])/d>Cl-1?a=d:s=d}const i=(a+s)/2,o=i/Dl,l=t(i,o),r=n[n.length-1],h=l[l.length-1];return Math.hypot(r[0]-h[0],r[1]-h[1])>.3*i?l.push(r):l[l.length-1]=r,{points:l,spacing:i,bagSpacing:o}}const en=Gl(),ht=en.points.length,$t=ke*2*ht,Hl=en.spacing,Pl=en.bagSpacing,Ft=en.points.findIndex(n=>n[1]<ta()),Qa=en.points.findIndex(n=>n[1]<-.1+.5*I.chamberHeight);function es(n,e){const[t,a]=en.points[e];return[n===0?-t:t,a]}function ql(n){if(n<Qa)return I.roofHold;if(n<Ft)return I.bagHold;const e=(n-Ft)/(ht-1-Ft);return I.neckHold+(I.lipHold-I.neckHold)*e}function Fl(){const n=new Float32Array($t*4);let e=0;for(let t=0;t<ke;t++)for(let a=0;a<2;a++)for(let s=0;s<ht;s++){const[i,o]=es(a,s);n[e++]=ts(t)+i,n[e++]=it-.002+o,n[e++]=0,n[e++]=0}return n}function zl(){const n=new Float32Array($t*8);let e=0;for(let t=0;t<ke;t++)for(let a=0;a<2;a++)for(let s=0;s<ht;s++){const[i,o]=es(a,s);n.set([0,0,0,0,i,o,s<Ft?1:0,ql(s)],e),e+=8}return n}function Mi(){const n=Zt(91),e=[],t=La/2;for(let a=0;a<ke;a++)for(let s=0;s<La;s++){const i=Math.floor(s/2),o=Qa+2,l=Ft-2;e.push({jelly:a,side:s%2,index:Math.round(o+(l-o)*(i+.5)/t),lean:(n()-.5)*.2,segment:I.tentacleSegment*(.8+n()*.4),phase:n()*6.2831853})}return e}function ts(n){return(n+.5)/ke*Et+.2*Math.sin(n*2.7)}function Yl(){const n=new Float32Array(ke*mn*4);for(let e=0;e<ke;e++)n.set([ts(e),0,it-.002,0,0,0,0,0],e*mn*4);return n}function Jl(){const n=new Float32Array(ea*K*4);let e=0;for(const t of Mi()){const[a,s]=es(t.side,t.index),i=ts(t.jelly)+a,o=it-.002+s;for(let l=0;l<K;l++)n[e++]=i+Math.sin(t.lean)*t.segment*l,n[e++]=o-Math.cos(t.lean)*t.segment*l,n[e++]=0,n[e++]=0}return n}function Kl(){const n=new Float32Array(ea*K*8);let e=0;for(const t of Mi())for(let a=0;a<K;a++)n[e++]=a===0?0:I.tentacleCoupling,n[e++]=1.6*Te,n[e++]=-.2,n[e++]=-1,a===0?(n.set([t.jelly,t.side,t.index,t.phase],e),e+=4):(n[e++]=Math.sin(t.lean),n[e++]=-Math.cos(t.lean),n[e++]=t.segment,n[e++]=.2);return n}const Vl={JELLIES:ke,JELLY_VEC4:mn,JELLY_WALL_N:ht,JELLY_WALL_TOTAL:$t,JELLY_WALL_PER:2*ht,JELLY_NECK:Ft,JELLY_ROOF_GIVE:I.roofGive,JELLY_GRIP:I.gripStiffness,JELLY_SEG:Hl,JELLY_SEG_BAG:Pl,JELLY_HALF_WIDTH:I.halfWidth,JELLY_CW:I.chamberWidth,JELLY_CH:I.chamberHeight,JELLY_DROP:I.chamberDrop,JELLY_TUBE_TOP:ta(),JELLY_PULSE_S:I.pulseSeconds,JELLY_CEILING:Qa,JELLY_SQ_FROM:I.squeezeFrom,JELLY_SQ_DEPTH:I.squeezeDepth,JELLY_SQ_WAVES:I.squeezeWaves,JELLY_SQ_SPEED:I.squeezeSpeed,JELLY_SQ_ON:I.squeezeOn,JELLY_SQ_OFF:I.squeezeOff,JELLY_WALL:I.wall,JELLY_TUBE_LEN:I.tubeLength,JELLY_RIB_PITCH:I.ribPitch,JELLY_SWAY:I.sway,JELLY_DRIFT:I.drift,JELLY_STREAM_DRIFT:I.streamDrift,JELLY_ALONG:I.alongStiffness,JELLY_ACROSS:I.acrossStiffness,JELLY_CORNER:I.cornerStiffness,JELLY_BEND:I.bendStiffness,JELLY_WEIGHT:I.weight,JELLY_DRAG:I.dragRate,JELLY_CUSHION:I.cushion,TENT_WIGGLE:I.wiggle,TENT_WIGGLE_SPEED:I.wiggleSpeed,TENT_REST:I.restShare},$l={title:"Медуза",own:[],shared:[{key:"JELLY_PULSE_S",label:"Период пульсации, с",range:[.5,15]},{key:"JELLY_SWAY",label:"Покачивание"},{key:"JELLY_DRIFT",label:"Дрейф"},{key:"JELLY_STREAM_DRIFT",label:"Увлечение течением"},{key:"JELLY_ALONG",label:"Жёсткость вдоль стенки"},{key:"JELLY_ACROSS",label:"Жёсткость поперёк"},{key:"JELLY_CORNER",label:"Жёсткость углов"},{key:"JELLY_BEND",label:"Жёсткость изгиба"},{key:"JELLY_WEIGHT",label:"Вес"},{key:"JELLY_DRAG",label:"Сопротивление воды"},{key:"JELLY_CUSHION",label:"Мягкость контакта"},{key:"JELLY_GRIP",label:"Хватка трубкой"},{key:"JELLY_ROOF_GIVE",label:"Податливость потолка"},{key:"TENT_WIGGLE",label:"Извивание щупалец"},{key:"TENT_WIGGLE_SPEED",label:"Скорость извивания"}]},Ie=un==="jiggle"?6:0,Ia=Ie>0,Ct=48,gn=1+Ct,sn=.25,V={radius:.84*sn,height:.6*sn,nippleRadius:.085*sn,nippleLength:.17*sn,swellHeight:.05*sn,swellWidth:.55,nippleAngle:2*Math.PI*20/48,areolaReach:2.6,shapeStiffness:600,skinStiffness:300,damping:22,pressure:500,gravity:3,poke:80,kick:1.4,flowSeconds:2.2,beatHz:2.4,shorten:.06,beatShorten:.2,beamLength:.05,beamSpeed:.9};function Xl(){const n=Pe().filter(s=>s.bodyLength===0),e=s=>s-Math.round(s/G)*G;let t=G*.5,a=1/0;for(let s=0;s<G;s+=.01){if(Math.min(...n.map(r=>Math.abs(e(s-r.x))-r.mouthRadius))<V.radius+.1)continue;let o=1/0,l=-1/0;for(let r=-4;r<=4;r++){const h=Z(s+r/4*V.radius);o=Math.min(o,h),l=Math.max(l,h)}l-o<a&&(a=l-o,t=s)}return t}const ns=Xl(),Ni=Math.min(...Array.from({length:9},(n,e)=>Z(ns+(e-4)/4*V.radius)))-.004,Zl=Math.round(Ct*V.nippleAngle/(2*Math.PI));function Ba(n){const{radius:e,height:t,swellHeight:a,swellWidth:s,nippleAngle:i}=V,o=2*Math.PI*n/Ct,l=Math.exp(-(((o-i)/s)**2)),r=Math.cos(o)*e*(1-.03*l)*(1-.16*Math.max(0,Math.sin(o))**2),h=Math.max(Math.sin(o)*t+a*l,-t*.45);return{x:r,y:h+t*.45,pinned:h<=-t*.45+1e-6}}const Ql=(()=>{let n=0;for(let e=0;e<Ct;e++){const t=Ba(e),a=Ba((e+1)%Ct);n+=t.x*a.y-a.x*t.y}return n/2})();function eh(){const n=new Float32Array(Ie*gn*4);for(let e=0;e<Ie;e++){const t=e*gn*4;for(let a=0;a<Ct;a++){const s=Ba(a);n.set([ns+s.x,Ni+s.y,0,0],t+4*(1+a))}}return n}const Ci={BREASTS:Ie,BREASTS_DRAWN:Ia?0:Ie,BREAST_POINTS:Ct,BREAST_VEC4:gn,BREAST_X:ns,BREAST_FLOOR:Ni,BREAST_NIPPLE_INDEX:Zl,BREAST_REST_AREA:Ql,BREAST_RADIUS:V.radius,BREAST_HEIGHT:V.height,BREAST_NIPPLE_RADIUS:V.nippleRadius,BREAST_NIPPLE_LENGTH:V.nippleLength,BREAST_SWELL_HEIGHT:V.swellHeight,BREAST_SWELL_WIDTH:V.swellWidth,BREAST_NIPPLE_ANGLE:V.nippleAngle,BREAST_AREOLA:V.areolaReach,BREAST_SHAPE:V.shapeStiffness,BREAST_SKIN:V.skinStiffness,BREAST_DAMPING:V.damping,BREAST_PRESSURE:V.pressure,BREAST_GRAVITY:V.gravity,BREAST_POKE:V.poke,BREAST_KICK:V.kick,BREAST_FLOW:V.flowSeconds,BREAST_BEAT_HZ:V.beatHz,BREAST_SHORTEN:V.shorten,BREAST_BEAT_SHORTEN:V.beatShorten,BREAST_BEAM:V.beamLength,BREAST_BEAM_SPEED:V.beamSpeed},Xe={halfWidth:2.4,depth:1.4,worms:8,spread:2},th=2.8,Di=th/Jt,Bn=Di,H={points:xt,segment:Nt*Ge.babyScale*Bn,radius:Qn*Ge.babyScale*Bn,headWidth:ri,speed:.3,mass:4,squirtSeconds:.12,kick:.7*Bn,poolSquirtEvery:7,poolSquirtRange:9,rippleHz:oe.idleHz*2,ripple:oe.swimRipple*Ge.babyScale*Bn,stuckNear:.3,stuckGain:.015,stuckSeconds:1,turn:1.4},fa=.06,nh=.04;function Os(n){const e=n.inward??{x:-n.dir.x,y:-n.dir.y},t=Math.hypot(n.mouth.x-n.anchor.x,n.mouth.y-n.anchor.y),a=Math.max(.05,n.channel-t),s={x:n.anchor.x+e.x*(a+.04),y:n.anchor.y+e.y*(a+.04)},i={x:n.mouth.x+n.dir.x*.06,y:n.mouth.y+n.dir.y*.06},o={x:n.anchor.x+e.x*(a+.1),y:n.anchor.y+e.y*(a+.1)};return{gate:s,foot:n.anchor,footAlong:t,distance:l=>{const r=zn(l.x,l.y,i,n.anchor),h=zn(l.x,l.y,n.anchor,o);return r.d<=h.d?r:h}}}function On(n,e,t){let a=!1;for(let s=0,i=t.length-1;s<t.length;i=s++){const o=t[s],l=t[i];o.y>e!=l.y>e&&n<(l.x-o.x)*(e-o.y)/(l.y-o.y)+o.x&&(a=!a)}return a}function zn(n,e,t,a){const s=a.x-t.x,i=a.y-t.y,o=Math.max(0,Math.min(1,((n-t.x)*s+(e-t.y)*i)/(s*s+i*i||1))),l=t.x+s*o,r=t.y+i*o;return{x:l,y:r,d:Math.hypot(n-l,e-r)}}function Ws(n,e,t){let a={x:0,y:0,d:1/0};for(let s=0;s<t.length;s++){const i=zn(n,e,t[s],t[(s+1)%t.length]);i.d<a.d&&(a=i)}return a}class ah{constructor(e,t,a,s,i=1){this.body=[],this.wander=0,this.mode="pool",this.target=0,this.stay=0,this.cooldown=3,this.squirtIn=3,this.squirting=!1,this.nippleSquirtIn=0,this.recoil=0,this.tug={x:0,y:0},this.squirtedInPool=!1,this.squirtedInNipple=!1,this.aimed=!1,this.trying=0,this.deepest=-1/0,this.stuck=0,this.power=1,this.bump=0,this.bumpAngle=0,this.angle=a,this.phase=s,this.speedScale=i,this.squirtIn=3+s%5;for(let o=0;o<H.points;o++)this.body.push({x:e-Math.cos(a)*o*H.segment,y:t-Math.sin(a)*o*H.segment})}get head(){return this.body[0]}rippled(e){return this.body.map((t,a)=>{const s=this.body[Math.min(a+1,this.body.length-1)],i=this.body[Math.max(a-1,0)],o=Math.hypot(i.x-s.x,i.y-s.y)||1,l=-(i.y-s.y)/o,r=(i.x-s.x)/o,h=H.ripple*Math.sin(this.phase+e*H.rippleHz*2*Math.PI-a*.7)*Math.min(1,.3+a/5);return{x:t.x+l*h,y:t.y+r*h}})}turnAwayFrom(e,t){this.bump=t,this.bumpAngle=e}steerTo(e,t,a,s=H.turn*1.8){let o=Math.atan2(t-this.head.y,e-this.head.x)-this.angle;o=Math.atan2(Math.sin(o),Math.cos(o)),this.angle+=Math.max(-s*a,Math.min(s*a,o*4*a*2))}step(e,t,a){const s=this.head,i=s.x,o=s.y,l=H.speed*this.speedScale,r=a?.nipples[this.target];if(a&&r&&this.mode!=="pool"){const f=r.mouth,p=r.dir,m=-((s.x-f.x)*p.x+(s.y-f.y)*p.y),w=Os(r),y=m>0?w.distance(s).d:Math.abs((s.x-f.x)*-p.y+(s.y-f.y)*p.x),k={x:f.x+p.x*.4,y:Math.min(f.y+p.y*.4,a.level-H.radius*2)},x=w.gate,g=m<w.footAlong*.8?w.foot:x,b=m>w.footAlong*1.1?w.foot:k,A=On(s.x,s.y,r.cavity);let O=1;if(this.mode==="entering")this.trying+=e,A?(this.mode="inside",this.stay=6+t()*9,this.squirtIn=1.2+t()*2):(m>-.1&&m<r.channel?(this.nippleSquirtIn-=e,this.nippleSquirtIn<=0&&(this.nippleSquirtIn=.15,this.fire(!1),this.squirtedInPool=!1,this.squirtedInNipple=!0)):this.nippleSquirtIn=0,!this.aimed&&Math.hypot(s.x-k.x,s.y-k.y)<.14&&(this.aimed=!0),this.aimed&&(y>.22||m<-.7)&&(this.aimed=!1),this.aimed?this.steerTo(g.x,g.y,e,6):this.steerTo(k.x,k.y,e,3),O=1.1,m>this.deepest+H.stuckGain?(this.deepest=m,this.stuck=0):(Math.hypot(s.x-f.x,s.y-f.y)<H.stuckNear||m>0)&&(this.stuck+=e),(this.trying>9||this.stuck>H.stuckSeconds)&&(this.mode="pool",this.cooldown=5+t()*6,this.bump=2.5,this.bumpAngle=Math.atan2(s.y-f.y,s.x-f.x)+(t()<.5?-1:1)*(.6+t()*.6)));else if(this.mode==="inside"){this.wander+=(t()-.5)*6*e,this.wander*=1-Math.min(1,1.5*e);let z=this.wander;const D=r.cavity,U={x:s.x+Math.cos(this.angle)*.3,y:s.y+Math.sin(this.angle)*.3};if(!On(U.x,U.y,D)||!A){let j=0,P=0;for(const re of D)j+=re.x,P+=re.y;this.steerTo(j/D.length,P/D.length,e,4),z=0}this.angle+=Math.max(-1.4,Math.min(H.turn,z))*e,O=.8,this.stay-=e,this.squirtIn-=e,this.squirtIn<=0&&(this.fire(),this.squirtedInPool=!1,this.squirtIn=2.2+t()*3.5),this.stay<=0&&(this.mode="leaving",this.aimed=!1,this.trying=0,this.nippleSquirtIn=0)}else this.trying+=e,!this.aimed&&Math.hypot(s.x-x.x,s.y-x.y)<.14&&y<.12&&(this.aimed=!0),this.aimed&&m>r.channel+.25&&(this.aimed=!1),this.aimed?this.steerTo(b.x,b.y,e,6):this.steerTo(x.x,x.y,e,4),m>0&&m<r.channel?(this.nippleSquirtIn-=e,this.nippleSquirtIn<=0&&(this.nippleSquirtIn=.15,this.fire(!1),this.squirtedInPool=!1,this.squirtedInNipple=!0)):m<=0&&this.nippleSquirtIn>0&&(this.nippleSquirtIn=0,this.fire(!1),this.squirtedInPool=!0),m<-.25?(this.mode="pool",this.cooldown=12+t()*12,this.wander=0):this.trying>30&&(this.stay=3,this.mode="inside");const F=(this.mode==="entering"||this.mode==="leaving")&&this.aimed?oe.power:1;this.power+=(F-this.power)*(1-Math.exp(-3*e)),O*=this.power,this.phase+=(this.power-1)*H.rippleHz*2*Math.PI*e,s.x+=Math.cos(this.angle)*l*O*e,s.y+=Math.sin(this.angle)*l*O*e,this.thrownBack(e)}else this.mode="pool",this.power+=(1-this.power)*(1-Math.exp(-3*e)),this.swimInPool(e,t,a);s.x+=this.tug.x*e,s.y+=this.tug.y*e,a&&(s.y=Math.min(s.y,a.level-H.radius));const h=Math.max(0,1-2*e);if(this.tug.x*=h,this.tug.y*=h,!a){this.follow();return}const c=s.x-i,d=s.y-o,u=Math.max(1,Math.ceil(Math.hypot(c,d)/(H.radius*.5)));s.x=i,s.y=o;for(let f=0;f<u;f++)s.x+=c/u,s.y+=d/u,this.follow(),this.collide(a,e/u)}expel(e,t){this.tug.x+=e,this.tug.y+=t,this.mode==="entering"&&(this.mode="pool",this.aimed=!1,this.cooldown=4+this.phase%3,this.angle=Math.atan2(t,e))}pull(e,t,a){this.tug.x+=e*a,this.tug.y+=t*a}collide(e,t){const a=H.radius;for(let s=0;s<2;s++)this.body.forEach((i,o)=>{e.nipples.forEach((l,r)=>{const h=this.pushFor(i,l,a);h&&(i.x+=h.x*h.depth,i.y+=h.y*h.depth,s===0&&(e.poke?.(r,i.x,i.y,-h.x,-h.y,Math.min(1.5,h.depth/Math.max(t,.001)),H.mass),o===0&&this.mode==="pool"&&(this.bump=.6,this.bumpAngle=Math.atan2(h.y,h.x))))})}),this.follow()}pushFor(e,t,a){const s=Math.hypot(e.x-t.anchor.x,e.y-t.anchor.y),i=Os(t).distance(e),o=-((e.x-t.mouth.x)*t.dir.x+(e.y-t.mouth.y)*t.dir.y),l=fa+nh*Math.max(0,Math.min(1,1-o/.08)),r=i.d<l;if(On(e.x,e.y,t.cavity))return;const c=Ws(e.x,e.y,t.skin);if(!(c.d>1.3&&s>.5)){if(On(e.x,e.y,t.skin)){if(r)return;const d=Ws(e.x,e.y,t.cavity),u=Math.min(d.d,i.d-fa);if(u<c.d){const w=d.d<=i.d-fa?d:i,y=w.x-e.x,k=w.y-e.y,x=Math.hypot(y,k)||1;return{x:y/x,y:k/x,depth:u+.01}}const f=c.x-e.x,p=c.y-e.y,m=Math.hypot(f,p)||1;return{x:f/m,y:p/m,depth:c.d+a}}if(!r){const d=zn(e.x,e.y,t.anchor,t.tip);if(d.d<t.radius+a){const u=e.x-d.x,f=e.y-d.y,p=Math.hypot(u,f),m=p>1e-6?u/p:t.dir.x,w=p>1e-6?f/p:t.dir.y;return{x:m,y:w,depth:t.radius+a-d.d}}}if(c.d<a&&!r){const d=e.x-c.x,u=e.y-c.y,f=Math.hypot(d,u)||1;return{x:d/f,y:u/f,depth:a-c.d}}}}get breastIndex(){return this.mode==="pool"?void 0:this.target}fire(e=!0){this.squirting=!0,this.squirtedInNipple=!1,this.recoil=e?H.squirtSeconds:0}thrownBack(e){this.recoil<=0||(this.recoil-=e,this.head.x-=Math.cos(this.angle)*H.kick*e,this.head.y-=Math.sin(this.angle)*H.kick*e)}takeSquirt(){if(this.squirting)return this.squirting=!1,{x:this.head.x,y:this.head.y,angle:this.angle,inPool:this.squirtedInPool,inNipple:this.squirtedInNipple}}swimInPool(e,t,a){this.cooldown-=e;const s=this.head;a&&this.cooldown<=0&&a.nipples.forEach((d,u)=>{this.mode==="pool"&&d.mouth.y<a.level&&Math.hypot(s.x-d.mouth.x,s.y-d.mouth.y)<1.3&&t()<.7*e&&(this.mode="entering",this.target=u,this.aimed=!1,this.nippleSquirtIn=0,this.trying=0,this.deepest=-1/0,this.stuck=0)}),this.wander+=(t()-.5)*6*e,this.wander*=1-Math.min(1,1.5*e);let i=this.wander;const o=H.radius*1.6,l=Math.min(Xe.depth,a?a.level:Xe.depth)-H.radius*2,r=s.y<o+H.radius?1:s.y>l-H.radius?-1:0,h={x:Math.cos(this.angle),y:Math.sin(this.angle)};if(r!==0&&h.y*r<.3&&(i+=r*3*Math.sign(h.x||1)),this.bump>0){this.bump-=e;let d=this.bumpAngle-this.angle;d=Math.atan2(Math.sin(d),Math.cos(d)),i+=Math.sign(d)*3}this.angle+=Math.max(-1.4,Math.min(H.turn,i))*e;const c=H.speed*this.speedScale;s.x+=Math.cos(this.angle)*c*e,s.y+=Math.sin(this.angle)*c*e,this.squirtIn-=e,this.squirtIn<=0&&(this.fire(),this.squirtedInPool=!0,this.squirtIn=H.poolSquirtEvery+t()*H.poolSquirtRange),this.thrownBack(e),s.y=Math.max(o,Math.min(l,s.y))}follow(){const e=this.head,t=2*Xe.halfWidth;if(e.x>=Xe.halfWidth||e.x<-Xe.halfWidth){const a=e.x>=Xe.halfWidth?-t:t;for(const s of this.body)s.x+=a}for(let a=1;a<this.body.length;a++){const s=this.body[a],i=this.body[a-1],o=Math.hypot(i.x-s.x,i.y-s.y)||1e-9;let l=(s.x-i.x)/o,r=(s.y-i.y)/o;if(a>=2){const h=this.body[a-2],c=Math.hypot(i.x-h.x,i.y-h.y)||1e-9,d=(i.x-h.x)/c,u=(i.y-h.y)/c,f=Math.atan2(d*r-u*l,d*l+u*r),p=Math.max(-ya,Math.min(ya,f));l=Math.cos(p)*d-Math.sin(p)*u,r=Math.sin(p)*d+Math.cos(p)*u}s.x=i.x+l*H.segment,s.y=i.y+r*H.segment}}}function Qc(n){const e=[];for(let t=0;t<Xe.worms;t++){const a=Math.min(Xe.spread,Xe.halfWidth*.85),s=-a+2*a/(Xe.worms-1)*t,i=H.radius*2+n()*(Xe.depth-H.radius*7),o=(n()<.5?0:Math.PI)+(n()-.5)*.8;e.push(new ah(s,i,o,n()*Math.PI*2,.8+n()*.5))}return e}function ed(n){const e=H.radius*1.7;for(let t=0;t<n.length;t++)for(let a=t+1;a<n.length;a++)for(const s of n[t].body)for(const i of n[a].body){const o=s.x-i.x,l=s.y-i.y,r=Math.hypot(o,l);if(r>=e)continue;const h=(e-r)/2,c=r>1e-6?o/r:1,d=r>1e-6?l/r:0;s.x+=c*h,s.y+=d*h,i.x-=c*h,i.y-=d*h}for(const t of n)t.follow()}const tt=1/60,Ve=Di,Be={points:K,spacing:S.hairSpacing*Ve/.7,length:S.hairLength*Ve*.55,root:S.hairRoot*Ve,stiffer:2.5,rootRadius:.0075*Ve*1.6,tipRadius:.004*Ve*1.6,wormGap:.003*Ve,wallGap:.002*Ve};function sh(n){const e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)}function ih(n,e,t){let a=!1;for(let s=0,i=t.length-1;s<t.length;i=s++){const o=t[s],l=t[i];o.y>e!=l.y>e&&n<(l.x-o.x)*(e-o.y)/(l.y-o.y)+o.x&&(a=!a)}return a}class oh{constructor(e,t){this.hairs=[],this.clock=0;const a=e.length,s=e.map((d,u)=>Math.hypot(e[(u+1)%a].x-d.x,e[(u+1)%a].y-d.y)),i=s.reduce((d,u)=>d+u,0),o=Math.max(8,Math.floor(i/Be.spacing)),l=Math.max(...e.map(d=>d.y)),r=Math.min(...e.map(d=>d.y));let h=0,c=0;for(let d=0;d<o;d++){const u=(d+.5)/o*i;for(;h<a-1&&c+s[h]<u;)c+=s[h],h++;const f=(u-c)/(s[h]||1),p=e[h],m=e[(h+1)%a],w=p.x+(m.x-p.x)*f,y=p.y+(m.y-p.y)*f,k=sh((l-y)/(l-r||1)),x=Be.length*(1+S.hairVariety*(2*t()-1))+Be.root,g=[];for(let b=0;b<Be.points;b++)g.push({x:w,y,vx:0,vy:0});this.hairs.push({edge:h,at:f,length:x,stiffness:(S.hairStiffness+(S.hairStiffnessBottom-S.hairStiffness)*k*k)*Be.stiffer,chain:g})}this.place(e,!0)}frame(e,t,a){const s=e.length,i=e[t.edge],o=e[(t.edge+1)%s],l=o.x-i.x,r=o.y-i.y,h=Math.hypot(l,r)||1;let c=-r/h,d=l/h;const u=i.x+l*t.at,f=i.y+r*t.at;return c*(a.x-u)+d*(a.y-f)<0&&(c=-c,d=-d),{x:u-c*Be.root,y:f-d*Be.root,dx:c,dy:d}}place(e,t){const a={x:e.reduce((s,i)=>s+i.x,0)/e.length,y:e.reduce((s,i)=>s+i.y,0)/e.length};for(const s of this.hairs){const i=this.frame(e,s,a),o=s.length/(Be.points-1);s.chain.forEach((l,r)=>{(t||r===0)&&(l.x=i.x+i.dx*o*r,l.y=i.y+i.dy*o*r,l.vx=0,l.vy=0)})}}step(e,t,a=[],s){this.clock+=e;const i={x:t.reduce((o,l)=>o+l.x,0)/t.length,y:t.reduce((o,l)=>o+l.y,0)/t.length};for(let o=0;o<4&&this.clock>=tt;o++){this.clock-=tt;for(const l of this.hairs)this.advance(l,t,i,a,s)}this.clock=Math.min(this.clock,tt)}advance(e,t,a,s,i){const o=this.frame(t,e,a),l=e.chain[0];l.x=o.x,l.y=o.y;const r=e.length/(Be.points-1),h=-8*Ve;let c=l.x,d=l.y;for(let u=1;u<Be.points;u++){const f=e.chain[u];let p=f.vx,m=f.vy;const w=i?i(f.x,f.y):{x:0,y:0},y=Math.min(1,yt.drag*tt);p+=(w.x-p)*y,m+=(w.y-m)*y+h*tt;const k=Math.hypot(p,m);k>1.5*Ve&&(p*=1.5*Ve/k,m*=1.5*Ve/k);let x=f.x+p*tt,g=f.y+m*tt;const b=u/(Be.points-1),A=Math.min(1,yt.restoring*(1+e.stiffness)*(1-.8*b/(1+e.stiffness))*tt);x+=(l.x+o.dx*r*u-x)*A,g+=(l.y+o.dy*r*u-g)*A;for(const D of s){const U=x-D.x,j=g-D.y,P=Math.hypot(U,j),re=D.r+Be.wormGap;P<re&&(x+=U/Math.max(P,1e-5)*re-U,g+=j/Math.max(P,1e-5)*re-j)}if(u>3&&!ih(x,g,t)){let D=1/0,U=x,j=g;for(let ne=0;ne<t.length;ne++){const xe=t[ne],Ne=t[(ne+1)%t.length],We=Ne.x-xe.x,Se=Ne.y-xe.y,Ce=Math.max(0,Math.min(1,((x-xe.x)*We+(g-xe.y)*Se)/(We*We+Se*Se||1))),qe=xe.x+We*Ce,Me=xe.y+Se*Ce,De=(x-qe)**2+(g-Me)**2;De<D&&(D=De,U=qe,j=Me)}const P=a.x-U,re=a.y-j,_e=Math.hypot(P,re)||1;x=U+P/_e*Be.wallGap,g=j+re/_e*Be.wallGap}const O=x-c,F=g-d,z=Math.max(Math.hypot(O,F),1e-5);x=c+O/z*r,g=d+F/z*r,f.vx=(x-f.x)/tt,f.vy=(g-f.y)/tt,f.x=x,f.y=g,c=x,d=g}}}const T={radius:.84,height:.6,points:36,bodyMass:14.6,pointMass:.45,shapeStiffness:280,damping:.55,pressure:2800,skinStiffness:190,gravity:9.8,nippleRadius:.085,nippleLength:.17,swellHeight:.05,swellWidth:.55,hollow:.64,hollowRounding:30,channel:.49,nippleAngle:Math.PI/2-.5,swing:{damping:7,limit:.3,push:.8},squeeze:{shorten:.06,pulseShorten:.2,hz:2.4,push:7,throw:2.4}},td={dark:[88,56,54],light:[138,92,84]},Ui=1/240;class Oa{constructor(e,t,a=1){this.skin=[],this.rest=[],this.milk=.8,this.cream=0,this.nippleBend=0,this.nippleBendSpeed=0,this.nippleFootSpeed={x:0,y:0},this.squeezing=0,this.squeezeClock=0,this.pinned=[],this.restArea=0,this.facing=a,this.platformY=t,this.body={x:e,y:t+T.height*.45,vx:0,vy:0};const{radius:s,height:i,points:o}=T,l=a===1?T.nippleAngle:Math.PI-T.nippleAngle;for(let h=0;h<o;h++){const c=2*Math.PI*h/o,d=Math.exp(-(((c-l)/T.swellWidth)**2)),u=Math.cos(c)*s*(1-.03*d)*(1-.16*Math.max(0,Math.sin(c))**2),f=Math.max(Math.sin(c)*i+T.swellHeight*d,-i*.45);this.rest.push({x:u,y:f}),this.pinned.push(f<=-i*.45+1e-9),this.skin.push({x:e+u,y:this.body.y+f,vx:0,vy:0})}this.restArea=Oa.area(this.rest);let r=a===1?17:29;this.hairs=new oh(this.cavityOutline(),()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296))}static area(e){let t=0;for(let a=0;a<e.length;a++){const s=e[a],i=e[(a+1)%e.length];t+=s.x*i.y-i.x*s.y}return t/2}nippleAnchor(){const e=T.nippleAngle,t=this.facing===1?e:Math.PI-e,a=Math.round(t/(2*Math.PI)*T.points)%T.points,s=this.skin[a],i=this.skin[(a+1)%T.points],o=this.skin[(a+T.points-1)%T.points],l={x:.75*s.x+.125*(i.x+o.x),y:.75*s.y+.125*(i.y+o.y)},r=this.skin[(a+T.points-3)%T.points],h=this.skin[(a+3)%T.points];let c=h.y-r.y,d=-(h.x-r.x);const u=Math.hypot(c,d)||1;return c/=u,d/=u,c*(l.x-this.body.x)+d*(l.y-this.body.y)<0&&(c=-c,d=-d),{x:l.x,y:l.y,nx:c,ny:d,index:a}}nippleDirection(){const e=this.nippleAnchor(),t=Math.tan(this.nippleBend);return{x:e.nx-e.ny*t,y:e.ny+e.nx*t}}nippleNormal(){const e=this.nippleAnchor();return{x:e.nx,y:e.ny}}holds(e,t){if(this.nearNipple(e,t)>.5)return!0;let a=!1;const s=this.skin;for(let i=0,o=s.length-1;i<s.length;o=i++){const l=s[i],r=s[o];l.y>t!=r.y>t&&e<(r.x-l.x)*(t-l.y)/(r.y-l.y)+l.x&&(a=!a)}return a}nippleAcross(){const e=this.nippleAnchor();return{x:-e.ny,y:e.nx}}nearNipple(e,t){const{base:a,tip:s}=this.nipplePose(),i=s.x-a.x,o=s.y-a.y,l=Math.max(0,Math.min(1,((e-a.x)*i+(t-a.y)*o)/(i*i+o*o))),r=Math.hypot(e-a.x-i*l,t-a.y-o*l);return Math.exp(-((r/(T.nippleRadius*2))**2))*l}swingNipple(e){if(e<=0)return;const t=this.nippleAnchor(),a=this.skin[t.index],s=(a.vx-this.nippleFootSpeed.x)/e,i=(a.vy-this.nippleFootSpeed.y)/e;this.nippleFootSpeed={x:a.vx,y:a.vy};const o=this.nippleAcross(),{damping:l,limit:r}=T.swing,h=-(s*o.x+i*o.y)/(T.nippleLength*.6),c=-70*this.nippleBend-l*this.nippleBendSpeed+Math.max(-60,Math.min(60,h));this.nippleBendSpeed+=c*e,this.nippleBend+=this.nippleBendSpeed*e,Math.abs(this.nippleBend)>r&&(this.nippleBend=Math.sign(this.nippleBend)*r,this.nippleBendSpeed*=-.3)}nipplePose(){const e=this.nippleAnchor(),t=this.nippleDirection();return{base:{x:e.x,y:e.y},tip:{x:e.x+t.x*this.nippleLength,y:e.y+t.y*this.nippleLength}}}cavityOutline(){const e=T.hollow;let t=this.skin.map(a=>({x:this.body.x+(a.x-this.body.x)*e,y:this.body.y+(a.y-this.body.y)*e}));for(let a=0;a<T.hollowRounding;a++)t=t.map((s,i)=>{const o=t[(i+t.length-1)%t.length],l=t[(i+1)%t.length];return{x:.5*s.x+.25*(o.x+l.x),y:.5*s.y+.25*(o.y+l.y)}});return t}nippleMouth(){const e=this.nippleAnchor(),t=this.nippleDirection(),a=this.nippleLength+T.nippleRadius*.095,s=Math.hypot(t.x,t.y);return{x:e.x+t.x*a,y:e.y+t.y*a,dx:t.x/s,dy:t.y/s}}get nipple(){return this.nipplePose().tip}drag(e,t,a,s,i,o=5){const l=Math.min(1,o*i);for(let c=0;c<this.skin.length;c++){if(this.pinned[c])continue;const d=this.skin[c],u=Math.exp(-(((d.x-e)**2+(d.y-t)**2)/.35**2));d.vx+=(a-d.vx)*l*u*.5,d.vy+=(s-d.vy)*l*u*.5}const r=this.nearNipple(e,t);if(r>.01){const c=this.nippleAcross();this.nippleBendSpeed+=(a*c.x+s*c.y)/T.nippleLength*l*r*T.swing.push*.3}const h=Math.exp(-(((this.body.x-e)**2+(this.body.y-t)**2)/.8**2));this.body.vx+=(a-this.body.vx)*l*h*.15,this.body.vy+=(s-this.body.vy)*l*h*.15}poke(e,t,a,s,i,o){for(let c=0;c<this.skin.length;c++){if(this.pinned[c])continue;const d=this.skin[c],u=Math.exp(-(((d.x-e)**2+(d.y-t)**2)/.22**2)),f=o*u/(o*u+T.pointMass*3);d.vx+=a*i*f*.5,d.vy+=s*i*f*.5}const l=this.nearNipple(e,t);if(l>.01){const c=this.nippleAcross();this.nippleBendSpeed+=(a*c.x+s*c.y)*i*l*T.swing.push*o/((o+2)*T.nippleLength)}const r=Math.exp(-(((this.body.x-e)**2+(this.body.y-t)**2)/.9**2)),h=o*r/(o*r+T.bodyMass);this.body.vx+=a*i*h,this.body.vy+=s*i*h}contractNipple(e,t){this.squeezing+=(e-this.squeezing)*Math.min(1,10*t),this.squeezing<.001&&(this.squeezing=0),this.squeezing>0?this.squeezeClock+=T.squeeze.hz*t:this.squeezeClock=0}nipplePulse(){return this.squeezing<=0?0:Math.sin(Math.PI*this.squeezeClock)**2}get nippleLength(){if(this.squeezing<=0)return T.nippleLength;const{shorten:e,pulseShorten:t}=T.squeeze;return T.nippleLength*(1-this.squeezing*(e+t*this.nipplePulse()))}kick(e,t=0){for(const a of[this.body,...this.skin.filter((s,i)=>!this.pinned[i])])a.vy+=e,a.vx+=t}isPinned(e){return this.pinned[e]}top(){return Math.max(...this.skin.map(e=>e.y))}bottom(){return Math.min(...this.skin.map(e=>e.y))}step(e){let t=e;for(;t>1e-9;){const a=Math.min(Ui,t);this.substep(a),t-=a}}substep(e){const{body:t,skin:a}=this,s=T.gravity,i=a.length,o=2*T.damping*Math.sqrt(T.shapeStiffness*T.pointMass),l=Oa.area(a),r=Math.sign(this.restArea)||1,h=T.pressure*(Math.abs(this.restArea)-Math.abs(l))/Math.abs(this.restArea);let c=0,d=-s*T.bodyMass;const u=[];for(let f=0;f<i;f++){const p=a[f],m=this.rest[f];let w=T.shapeStiffness*(t.x+m.x-p.x)-o*(p.vx-t.vx),y=T.shapeStiffness*(t.y+m.y-p.y)-o*(p.vy-t.vy);c-=w,d-=y;for(const O of[(f+1)%i,(f+i-1)%i]){const F=a[O],z=p.x-F.x-(m.x-this.rest[O].x),D=p.y-F.y-(m.y-this.rest[O].y);w-=T.skinStiffness*z,y-=T.skinStiffness*D}const k=a[(f+i-1)%i],x=a[(f+1)%i],g=x.x-k.x,b=x.y-k.y,A=Math.sign(l)||r;w+=.5*h*b*A,y-=.5*h*g*A,y-=s*T.pointMass,u.push({x:w,y})}t.vx+=c/T.bodyMass*e,t.vy+=d/T.bodyMass*e,t.x+=t.vx*e,t.y+=t.vy*e;for(let f=0;f<i;f++){if(this.pinned[f])continue;const p=a[f];p.vx+=u[f].x/T.pointMass*e,p.vy+=u[f].y/T.pointMass*e,p.x+=p.vx*e,p.y+=p.vy*e,p.y<this.platformY&&(p.y=this.platformY,p.vy<0&&(p.vy=0))}}}function rh(n,e,t){let a=!1;for(let s=0,i=t.length-1;s<t.length;i=s++){const o=t[s],l=t[i];o.y>e!=l.y>e&&n<(l.x-o.x)*(e-o.y)/(l.y-o.y)+o.x&&(a=!a)}return a}function lh(n,e){const t=e.skin,a=t.length;for(let s=0;s<n.skin.length;s++){if(n.isPinned(s))continue;const i=n.skin[s];if(!rh(i.x,i.y,t))continue;let o=1/0,l={x:0,y:0,t:0,k:0};for(let g=0;g<a;g++){const b=t[g],A=t[(g+1)%a],O=A.x-b.x,F=A.y-b.y,z=Math.max(0,Math.min(1,((i.x-b.x)*O+(i.y-b.y)*F)/(O*O+F*F||1))),D=b.x+O*z,U=b.y+F*z,j=(i.x-D)**2+(i.y-U)**2;j<o&&(o=j,l={x:D,y:U,t:z,k:g})}const r=Math.sqrt(o),h=r>1e-9?(l.x-i.x)/r:0,c=r>1e-9?(l.y-i.y)/r:0,d=t[l.k],u=t[(l.k+1)%a],f=e.isPinned(l.k),p=e.isPinned((l.k+1)%a),m=(f?0:1-l.t)+(p?0:l.t),w=m>0?.5:1;if(i.x+=h*r*w,i.y+=c*r*w,m>0){const g=(1-w)*r;f||(d.x-=h*g*((1-l.t)/m),d.y-=c*g*((1-l.t)/m)),p||(u.x-=h*g*(l.t/m),u.y-=c*g*(l.t/m))}const y=d.vx*(1-l.t)+u.vx*l.t,k=d.vy*(1-l.t)+u.vy*l.t,x=(i.vx-y)*-h+(i.vy-k)*-c;if(x<0){const g=m>0?.5:1;if(i.vx-=-h*x*g,i.vy-=-c*x*g,m>0){const b=-x*(1-g);f||(d.vx+=-h*b*((1-l.t)/m),d.vy+=-c*b*((1-l.t)/m)),p||(u.vx+=-h*b*(l.t/m),u.vy+=-c*b*(l.t/m))}}}}function nd(n,e){let t=e;for(;t>1e-9;){const a=Math.min(Ui,t);for(const s of n)s.substep(a);for(const s of n)for(const i of n)s!==i&&lh(s,i);t-=a}for(const a of n)a.swingNipple(e)}function zt(n,e,t=1){return{x:n,y:e,vx:0,vy:0,w:t}}function Dn(n,e,t,a,s){const i=1/(1+a/(s*s));n.x+=(e-n.x)*i,n.y+=(t-n.y)*i}function Un(n,e,t,a,s){const i=e.x-n.x,o=e.y-n.y,l=Math.hypot(i,o),r=n.w+e.w;if(l<1e-9||r===0)return;const h=(l-t)/(r+a/(s*s)),c=i/l,d=o/l;n.x+=n.w*h*c,n.y+=n.w*h*d,e.x-=e.w*h*c,e.y-=e.w*h*d}const fe={rise:T.nippleRadius*1.2,reach:T.nippleRadius*4.6,sunk:T.nippleRadius*.4,crown:25e-5,crownReach:.2,pressDepth:.45};class ad{constructor(e,t,a){this.body=e,this.at=t,this.params=a,this.pressed=0,this.pressGoal=0;const s=e.normalAt(t),i=e.skinAt(t);this.anchor=zt(i.x+s.x*fe.rise,i.y+s.y*fe.rise,0),this.normal={x:s.x,y:s.y},this.crown=zt(this.anchor.x,this.anchor.y),this.nodes=[this.crown]}follow(){const e=this.body.skinAt(this.at),t=this.body.normalAt(this.at);this.anchor.x=e.x+t.x*fe.rise,this.anchor.y=e.y+t.y*fe.rise;const a=Math.hypot(t.x,t.y)||1;this.normal.x=t.x/a,this.normal.y=t.y/a}constrain(e){this.pressed+=(this.pressGoal-this.pressed)*(1-Math.exp(-e/.08));const t=fe.rise*fe.pressDepth*this.pressed,a={x:this.anchor.x-this.normal.x*t,y:this.anchor.y-this.normal.y*t};Dn(this.crown,a.x,a.y,this.params.crown,e);const s=this.crown.x-a.x,i=this.crown.y-a.y,o=fe.rise*fe.crownReach,l=Math.hypot(s,i);l>o&&(this.crown.x=a.x+s/l*o,this.crown.y=a.y+i/l*o)}get shift(){const e=this.normal,t=this.crown.x-this.anchor.x,a=this.crown.y-this.anchor.y;return{x:t*e.x+a*e.y,y:t*e.y-a*e.x}}mound(e){const t=fe.rise+fe.sunk+fe.reach*fe.reach/(2*this.body.halfWidth);return Math.max(0,t*Math.sqrt(Math.max(0,1-e*e))-(t-fe.rise))}}const Yt={halfWidth:1.15,height:1.05,rings:[1,.64,.3],segments:16,skin:1e-4,inside:3e-4,curve:8e-4,volume:5e-5};class hh{constructor(e){this.params=e,this.nodes=[],this.outline=[],this.halfWidth=Yt.halfWidth,this.links=[];const{halfWidth:t,height:a,rings:s,segments:i}=Yt,o=(r,h)=>r*(i+1)+h;for(let r=0;r<s.length;r++)for(let h=0;h<=i;h++){const c=Math.PI*h/i;this.nodes.push(zt(s[r]*t*Math.cos(c),s[r]*a*Math.sin(c)**.8,h===0||h===i?0:1)),r===0&&this.outline.push(o(0,h))}const l=(r,h,c)=>{const d=this.nodes[r],u=this.nodes[h];this.links.push({a:r,b:h,length:Math.hypot(d.x-u.x,d.y-u.y),kind:c})};for(let r=0;r<s.length;r++){for(let h=0;h<i;h++)l(o(r,h),o(r,h+1),r===0?"skin":"inside"),h+2<=i&&l(o(r,h),o(r,h+2),r===0?"curve":"inside"),r+1<s.length&&(l(o(r,h),o(r+1,h),"inside"),l(o(r,h),o(r+1,h+1),"inside"),l(o(r,h+1),o(r+1,h),"inside"));r+1<s.length&&l(o(r,i),o(r+1,i),"inside"),r+1<s.length&&l(o(r,0),o(r+1,0),"inside")}for(let r=1;r<i;r++)l(o(0,r),o(s.length-1,r),"inside");this.restArea=this.area()}linkTable(){return this.links.map(e=>[e.a,e.b,e.length,e.kind==="skin"?0:e.kind==="inside"?1:2])}get rest(){return this.restArea}bones(){return this.links.map(e=>[e.a,e.b])}constrain(e){for(const r of this.links)Un(this.nodes[r.a],this.nodes[r.b],r.length,this.params[r.kind],e);const t=this.outline.length,a=Math.sign(this.restArea)||1,s=this.area()-this.restArea;let i=0;const o=[];for(let r=0;r<t;r++){const h=this.nodes[this.outline[(r+t-1)%t]],c=this.nodes[this.outline[(r+1)%t]],d={x:.5*(c.y-h.y),y:-.5*(c.x-h.x)};o.push(d),i+=this.nodes[this.outline[r]].w*(d.x*d.x+d.y*d.y)}const l=-a*s/(i+this.params.volume/(e*e));for(let r=0;r<t;r++){const h=this.nodes[this.outline[r]];h.x+=h.w*l*o[r].x*a,h.y+=h.w*l*o[r].y*a}}area(){let e=0;for(let t=0;t<this.outline.length;t++){const a=this.nodes[this.outline[t]],s=this.nodes[this.outline[(t+1)%this.outline.length]];e+=a.x*s.y-s.x*a.y}return e/2}normalAt(e){const t=this.nodes[this.outline[Math.max(0,e-2)]],a=this.nodes[this.outline[Math.min(this.outline.length-1,e+2)]],s=a.x-t.x,i=a.y-t.y,o=Math.hypot(s,i)||1;return{x:i/o,y:-s/o}}skinAt(e){return this.nodes[this.outline[e]]}centre(){let e=0,t=0;for(const a of this.outline)e+=this.nodes[a].x,t+=this.nodes[a].y;return{x:e/this.outline.length,y:t/this.outline.length}}contains(e,t){let a=!1;for(let s=0,i=this.outline.length-1;s<this.outline.length;i=s++){const o=this.nodes[this.outline[s]],l=this.nodes[this.outline[i]];o.y>t!=l.y>t&&e<(l.x-o.x)*(t-o.y)/(l.y-o.y)+o.x&&(a=!a)}return a}}const $={length:T.nippleLength,radius:T.nippleRadius,shares:[.3,.35,.35],boneFirst:4e-5,boneSecond:.0014,damping:14,shown:1.2,narrowed:.6,maxTurn:Math.PI/3};class sd{constructor(e,t,a){this.params=a,this.stretchy=!1,this.pulse=0;const[s,i]=$.shares;this.mid=zt(e.x+t.x*$.length*s,e.y+t.y*$.length*s),this.mid2=zt(e.x+t.x*$.length*(s+i),e.y+t.y*$.length*(s+i)),this.tip=zt(e.x+t.x*$.length,e.y+t.y*$.length),this.nodes=[this.mid,this.mid2,this.tip]}get extraDamping(){return this.params.nippleDamping}constrain(e,t,a,s=!1){this.stretchy=s;const i=s?1+$.shown*this.pulse*this.pulse*(3-2*this.pulse):1,o=$.shares.map(f=>$.length*f*i),l={...e,w:0};Un(l,this.mid,o[0],this.params.boneFirst*.1,a),Un(this.mid,this.mid2,o[1],this.params.boneSecond*.02,a),Un(this.mid2,this.tip,o[2],this.params.boneSecond*.02,a),Dn(this.mid,e.x+t.x*o[0],e.y+t.y*o[0],s?this.params.boneSecond*3:this.params.boneFirst,a);const r=(f,p)=>{const m=p.x-f.x,w=p.y-f.y,y=Math.hypot(m,w)||1;return{x:m/y,y:w/y}},h=r(e,this.mid);Dn(this.mid2,this.mid.x+h.x*o[1],this.mid.y+h.y*o[1],this.params.boneSecond,a);const c=r(this.mid,this.mid2);Dn(this.tip,this.mid2.x+c.x*o[2],this.mid2.y+c.y*o[2],this.params.boneSecond,a);const d=(f,p,m)=>{const w=p.x-f.x,y=p.y-f.y,k=Math.hypot(w,y);if(k<1e-9)return;const x=Math.atan2(m.x*y-m.y*w,m.x*w+m.y*y);if(Math.abs(x)<=$.maxTurn)return;const g=Math.sign(x)*$.maxTurn,b=Math.atan2(m.y,m.x);p.x=f.x+Math.cos(b+g)*k,p.y=f.y+Math.sin(b+g)*k},u=Math.hypot(t.x,t.y)||1;d(e,this.mid,{x:t.x/u,y:t.y/u}),d(this.mid,this.mid2,r(e,this.mid)),d(this.mid2,this.tip,r(this.mid,this.mid2))}keepOut(e,t,a,s){const i=s+$.radius*.6,o=(r,h,c,d)=>{const u=c-r,f=d-h,p=Math.max(0,Math.min(1,((t-r)*u+(a-h)*f)/(u*u+f*f||1)));let m=r+u*p-t,w=h+f*p-a;const y=Math.hypot(m,w);if(!(y>=i)){if(y>1e-9)m/=y,w/=y;else{const k=Math.hypot(u,f)||1;m=-f/k,w=u/k}return{t:p,x:m*(i-y),y:w*(i-y)}}},l=o(e.x,e.y,this.mid.x,this.mid.y);if(l){const r=l.t/(l.t*l.t+.04);this.mid.x+=l.x*r,this.mid.y+=l.y*r}for(const[r,h]of[[this.mid,this.mid2],[this.mid2,this.tip]]){const c=o(r.x,r.y,h.x,h.y);if(c){const d=1/((1-c.t)**2+c.t**2);r.x+=c.x*(1-c.t)*d,r.y+=c.y*(1-c.t)*d,h.x+=c.x*c.t*d,h.y+=c.y*c.t*d}}}bend(e,t){const a=(this.tip.x-e.x)*t.x+(this.tip.y-e.y)*t.y,s=-(this.tip.x-e.x)*t.y+(this.tip.y-e.y)*t.x;return Math.max(-.6,Math.min(.6,Math.atan2(s,Math.max(a,.05))))}setStretchy(e){this.stretchy=e}stretchRatio(e){if(!this.stretchy)return 1;const t=Math.hypot(this.mid.x-e.x,this.mid.y-e.y)+Math.hypot(this.mid2.x-this.mid.x,this.mid2.y-this.mid.y)+Math.hypot(this.tip.x-this.mid2.x,this.tip.y-this.mid2.y);return Math.max(1,Math.min(1+$.shown,t/$.length))}narrowRatio(e){return 1+$.narrowed*(this.stretchRatio(e)-1)/$.shown}drawnLength(e){return $.length*this.stretchRatio(e)}pose(e,t){const a=Math.tan(this.bend(e,t)),s=this.drawnLength(e);return{base:{x:e.x,y:e.y},tip:{x:e.x+(t.x-t.y*a)*s,y:e.y+(t.y+t.x*a)*s}}}touches(e,t){return Math.hypot(e-this.tip.x,t-this.tip.y)<$.radius*1.6}}const Wn=.25,ji=3*(Yt.segments+1),Gi=ji+1+3,as=8,wt=as+Gi,ss=new hh({skin:0,inside:0,curve:0,volume:0}).linkTable(),ch=Ie>0?Ie*wt+ss.length:0,dh=1.6,fh=30,uh=2*Math.ceil(fe.reach/.03),ph={JG_NODES:Gi,JG_MESH:ji,JG_SEG:Yt.segments,JG_AT:Yt.segments/2,JG_HEADER:as,JG_STRIDE:wt,JG_LINKS:ss.length,JG_SUBSTEPS:10,JG_UPM:Wn,JG_HEAD_PUSH:dh,JG_PUSH_RATE:fh,JG_CLIT_BREAST:Aa>=0?2:99,JG_ROD_LENGTH:.09/Wn,JG_ROD_THICKNESS:Li/Wn,JG_NIPPLE_RADIUS:$.radius,JG_NIPPLE_LENGTH:$.length,JG_NIPPLE_SHARE0:$.shares[0],JG_NIPPLE_SHARE1:$.shares[1],JG_NIPPLE_SHARE2:$.shares[2],JG_NIPPLE_SHOWN:$.shown,JG_NIPPLE_TURN:$.maxTurn,JG_RISE:fe.rise,JG_REACH:fe.reach,JG_SUNK:fe.sunk,JG_CROWN_REACH:fe.crownReach,JG_PRESS_DEPTH:fe.pressDepth,JG_HALF_WIDTH:Yt.halfWidth,JG_DOME_STEPS:uh,JG_AREOLA_COLLISION:.6,JG_SUCK_PULL:Y.pull,JG_SUCK_RAIL:Y.rail,JG_SUCK_TAIL:Y.tail,JG_RADIUS_M:.028/Wn,JG_BREAST_NIPPLE:T.nippleRadius};function id(){return new Float32Array(ss.flat())}function od(n){const e=new Float32Array(n.length*wt*4);return n.forEach(({breast:t,x:a,y:s,angle:i},o)=>{const l=o*wt*4;e.set(_h(t,a,s,i),l),e.set([0,t.breastBody.rest,0,0],l+16),t.nodeList().forEach((r,h)=>e.set([r.x,r.y,r.vx,r.vy],l+(as+h)*4))}),e}function _h(n,e,t,a){const s=n.params;return[e,t,a,n.hasNipple?1:0,n.down.x,n.down.y,s.gravity,s.damping,s.skin,s.inside,s.curve,s.volume,s.crown,s.boneFirst,s.boneSecond,s.nippleDamping]}const Le={perOrganelle:12,bitesPerLoad:12,pelletsPerLoad:3,minRadius:.006,radiusRange:.004,lifeSeconds:40,fadeSeconds:6,sink:.05,tau:.8,eject:.07,jetSeconds:.7,jetSpeed:.3,runnyEmission:45,runnyDecay:.5},jn=st*Le.perOrganelle,mh={PELLETS:jn,PELLETS_PER_ORG:Le.perOrganelle,WASTE_BITES:Le.bitesPerLoad,WASTE_PELLETS:Le.pelletsPerLoad,WASTE_MIN:Le.minRadius,WASTE_RANGE:Le.radiusRange,WASTE_LIFE:Le.lifeSeconds,WASTE_FADE:Le.fadeSeconds,WASTE_SINK:Le.sink,WASTE_TAU:Le.tau,WASTE_EJECT:Le.eject,WASTE_JET_SECONDS:Le.jetSeconds,WASTE_JET_SPEED:Le.jetSpeed,WASTE_RUNNY_EMIT:Le.runnyEmission,WASTE_RUNNY_DECAY:Le.runnyDecay},ge={perOrganelle:16,perWorm:16,squirtFewest:5,squirtRange:7,perTube:64,tubeEvery:.3,fewest:3,minRadius:.004,radiusRange:.003,rise:.12,tau:.5,wobble:.025,popSeconds:.28,life:40},Yn=st*ge.perOrganelle+be*ge.perWorm+Oe*ge.perTube,gh={BUBBLES:Yn,BUBBLES_PER_ORG:ge.perOrganelle,BUBBLES_PER_WORM:ge.perWorm,BUBBLES_PER_TUBE:ge.perTube,BUBBLE_TUBE_EVERY:ge.tubeEvery,BUBBLE_SQUIRT_FEWEST:ge.squirtFewest,BUBBLE_SQUIRT_RANGE:ge.squirtRange,BUBBLE_FEWEST:ge.fewest,BUBBLE_MIN:ge.minRadius,BUBBLE_RANGE:ge.radiusRange,BUBBLE_RISE:ge.rise,BUBBLE_TAU:ge.tau,BUBBLE_WOBBLE:ge.wobble,BUBBLE_LIFE:ge.life,BUBBLE_POP:ge.popSeconds},wn=Math.round(30*G*it),Jn=nt?0:wn,St={opacity:.5,speed:.03,respawnSeconds:6,swallowSeconds:.35,knockoutAt:.05,knockoutSeconds:2.5,driftTau:.6};function wh(){const n=Zt(11),e=new Float32Array(wn*8);for(let t=0;t<wn;t++){const a=.1+n()*(Et-.2),s=Z(a)+.05+n()*(it-Z(a)-.1);e.set([a,s,0,0,0,n()*Math.PI*2,n(),.0035+n()*.0025],t*8)}return e}const yh={MICROBES:wn,MICROBES_ACTIVE:Jn,MICROBE_SPEED:St.speed,MICROBE_ALPHA:St.opacity,MICROBE_RESPAWN:St.respawnSeconds,MICROBE_SWALLOW:St.swallowSeconds,MICROBE_KNOCKOUT_AT:St.knockoutAt,MICROBE_KNOCKOUT:St.knockoutSeconds,MICROBE_DRIFT_TAU:St.driftTau};async function bh(n,e=!1){if(!navigator.gpu)throw new Error("WebGPU is not available in this browser.");const t=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!t)throw new Error("No WebGPU adapter found.");const a=e&&t.features.has("timestamp-query"),s=await t.requestDevice({requiredFeatures:a?["timestamp-query"]:[]});s.addEventListener("uncapturederror",u=>{const f=u.error.message;console.error("WebGPU error:",f),window.dispatchEvent(new CustomEvent("gpu-problem",{detail:`WebGPU: ${f}`}))}),s.lost.then(u=>{console.error("WebGPU device lost:",u.message),window.dispatchEvent(new CustomEvent("gpu-problem",{detail:`Видеокарта отключилась: ${u.message||u.reason}`}))});const i=n.getContext("webgpu");if(!i)throw new Error("Could not get a WebGPU canvas context.");const o=navigator.gpu.getPreferredCanvasFormat();i.configure({device:s,format:o,alphaMode:"opaque"});const{vendor:l,architecture:r,device:h,description:c}=t.info,d=[l,r,h,c].filter(Boolean).join(" / ")||"unknown adapter";return{device:s,context:i,format:o,adapterInfo:d,timestamps:a}}async function Ms(n,e,t){const a=n.createShaderModule({label:e,code:t}),s=await a.getCompilationInfo();for(const o of s.messages){const l=t.split(`
`)[o.lineNum-1]??"",r=`[${e}] ${o.type} ${o.lineNum}:${o.linePos} ${o.message}
    ${l.trim()}`;o.type==="error"?console.error(r):console.warn(r)}const i=s.messages.find(o=>o.type==="error");if(i)throw new Error(`Shader ${e} failed to compile.
${i.lineNum}:${i.linePos} ${i.message}
${(t.split(`
`)[i.lineNum-1]??"").trim()}`);return a}class vh{constructor(e,t,a=512){this.device=e,this.onReport=t,this.capacity=a,this.labels=[],this.pending=[],this.busy=!1,this.resolvedNow=!1,this.totals=new Map,this.counts=new Map,this.frames=0,this.lastReport=performance.now(),this.querySet=e.createQuerySet({type:"timestamp",count:a*2});const s=a*2*8;this.resolveBuffer=e.createBuffer({size:s,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),this.staging=e.createBuffer({size:s,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST})}pass(e){if(this.labels.length>=this.capacity)return;const t=this.labels.length*2;return this.labels.push(e),{querySet:this.querySet,beginningOfPassWriteIndex:t,endOfPassWriteIndex:t+1}}resolve(e){if(this.busy||this.labels.length===0){this.labels=[];return}const t=this.labels.length*2*8;e.resolveQuerySet(this.querySet,0,this.labels.length*2,this.resolveBuffer,0),e.copyBufferToBuffer(this.resolveBuffer,0,this.staging,0,t),this.pending=this.labels,this.labels=[],this.busy=!0,this.resolvedNow=!0}collect(){if(!this.resolvedNow)return;this.resolvedNow=!1;const e=this.pending;this.staging.mapAsync(GPUMapMode.READ).then(()=>{const t=new BigUint64Array(this.staging.getMappedRange().slice(0,e.length*16));this.staging.unmap(),e.forEach((a,s)=>{const i=Number(t[2*s+1]-t[2*s]);i<0||(this.totals.set(a,(this.totals.get(a)??0)+i),this.counts.set(a,(this.counts.get(a)??0)+1))}),this.frames++,this.busy=!1,this.report()})}report(){const e=performance.now();if(e-this.lastReport<2e3||this.frames===0)return;const t=o=>(this.totals.get(o)??0)/Math.max(this.counts.get(o)??1,1)/1e6,a=[...this.totals.keys()].filter(o=>!o.startsWith("layer:")).map(o=>[o,t(o)]);a.sort((o,l)=>l[1]-o[1]);const s=a.reduce((o,l)=>o+l[1],0),i=a.slice(0,14).map(([o,l])=>`${o.padEnd(16)} ${l.toFixed(2).padStart(6)} ms ${(100*l/s).toFixed(0).padStart(3)}%`);if(i.push(`${"all".padEnd(16)} ${s.toFixed(2).padStart(6)} ms  (${this.frames} frames)`),this.totals.has("layer:whole")){const o=t("layer:whole"),l=[...this.totals.keys()].filter(r=>r.startsWith("layer:")&&r!=="layer:whole").map(r=>[r.slice(6),o-t(r)]);l.sort((r,h)=>h[1]-r[1]),i.push("",`draw by layer (of ${o.toFixed(2)} ms):`);for(const[r,h]of l.slice(0,10))i.push(`${r.padEnd(16)} ${h.toFixed(2).padStart(6)} ms ${(100*h/o).toFixed(0).padStart(3)}%`)}this.onReport(i.join(`
`)),this.totals.clear(),this.counts.clear(),this.frames=0,this.lastReport=e}}const Ae={darkFrom:.1,deepSeeing:.1,deepReach:.42,depthDimming:.45,chamberGlow:.35,chamberReach:1.25,chamberColor:[.8,.2,.38],glowRiseSeconds:.4,glowHoldSeconds:.4,glowFadeSeconds:.6,darkness:[.004,.009,.018]},xh={LIGHT_FROM:Ae.darkFrom,LIGHT_SEEING:Ae.deepSeeing,LIGHT_REACH:Ae.deepReach,LIGHT_DIMMING:Ae.depthDimming,LIGHT_CHAMBER:Ae.chamberGlow,LIGHT_CHAMBER_REACH:Ae.chamberReach,LIGHT_CHAMBER_R:Ae.chamberColor[0],LIGHT_CHAMBER_G:Ae.chamberColor[1],LIGHT_CHAMBER_B:Ae.chamberColor[2],LIGHT_RISE:Ae.glowRiseSeconds,LIGHT_HOLD:Ae.glowHoldSeconds,LIGHT_FADE:Ae.glowFadeSeconds,LIGHT_DARK_R:Ae.darkness[0],LIGHT_DARK_G:Ae.darkness[1],LIGHT_DARK_B:Ae.darkness[2]},on={brightness:.22,moonShare:.45,depthFade:2.2,streakScale:11,drift:.05},Eh={SHAFTS:on.brightness,SHAFTS_MOON:on.moonShare,SHAFTS_FADE:on.depthFade,SHAFTS_SCALE:on.streakScale,SHAFTS_DRIFT:on.drift};function Hi(n,e,t={}){return n.replace(/@([A-Z][A-Z0-9_]*)@(u?)/g,(a,s,i)=>{if(s in t){if(i)throw new Error(`WGSL constant @${s}@u is tunable, and a tunable is a float`);return`tun(${t[s]}u)`}if(!(s in e))throw new Error(`WGSL constant @${s}@ is not defined`);const o=e[s];return i?`${o}u`:Number.isInteger(o)?`${o}.0`:String(o)})}const kh=`// The topology of the world (see Topology.ts): each axis wraps round or has walls. These bring a coordinate into the world, and a difference of two coordinates to the short way round (the nearest copy);
// and for the axes that do not wrap there are walls: how far a point is from them, and the push that holds a round thing in.
// (A world that does not wrap round has walls instead: a coordinate is kept in the world, and a difference is just the difference.)
const WRAP_X: bool = @WRAP_X@ > 0.5;
const WRAP_Y: bool = @WRAP_Y@ > 0.5;

fn wrap_x(x: f32) -> f32 {
  if (!WRAP_X) { return clamp(x, 0.0, WORLD_W); }
  return x - floor(x / WORLD_W) * WORLD_W;
}
fn wrap_y(y: f32) -> f32 {
  if (!WRAP_Y) { return y; }
  return y - floor(y / WORLD_TOP) * WORLD_TOP;
}
fn wrap_dx(dx: f32) -> f32 {
  if (!WRAP_X) { return dx; }
  return dx - round(dx / WORLD_W) * WORLD_W;
}
fn wrap_dy(dy: f32) -> f32 {
  if (!WRAP_Y) { return dy; }
  return dy - round(dy / WORLD_TOP) * WORLD_TOP;
}
fn wrap_delta(d: vec2f) -> vec2f {
  return vec2f(wrap_dx(d.x), wrap_dy(d.y));
}

// How far p is from the nearest wall of the world (a big number in a world that has none): the walls at the sides of an axis that does not wrap, and the roof of a closed room.
fn wall_distance(p: vec2f) -> f32 {
  var d = 1000.0;
  if (!WRAP_X) { d = min(d, min(p.x, WORLD_W - p.x)); }
  if (WORLD_ROOM > 0.5 && !WRAP_Y) { d = min(d, WORLD_ROOF - p.y); }
  return d;
}
`,Th=`// What is solid. Every solid thing of the world has a \`*_push(p, radius)\` that says how far a round thing of this radius at p must be moved to be clear of it (zero when it is clear), and this is
// the one place that lists them: whatever asks the ground (a worm, a bubble, a hair, a crab, a waste...) is held out of all of them, so a new kind of solid is added here and nowhere else.
// The walls of the world are in the sand (see wall_distance, concepts/topology), and the floor, the walls of the tubes and the platforms too.

// What is solid, without the ball (the ball itself is held back by these).
fn solid_push(p: vec2f, radius: f32) -> vec2f {
  return sand_push(p, radius) + jelly_push(p, radius) + fatty_push(p, radius) + clit_push(p, radius) + angler_push(p, radius) + breast_shove(p, radius);
}

// All that is solid, the ball too.
// A thing is never asked for more room than the passage has: see sand_push.
fn ground_push(p: vec2f, radius: f32) -> vec2f {
  return solid_push(p, radius) + ball_push(p, radius);
}

// The bodies that move about the world (the crabs and the breasts) give the place a thing is moved to, not the way (their pushes are done a body at a time, and the thing is moved by one body
// before the next is looked at). This is the point q moved clear of all of them.
fn bodies_clear(q: vec2f, radius: f32) -> vec2f {
  return breast_push(crab_push(q, radius), radius);
}
`,Sh=`// The chain: the skeleton most things of the world are made on (a worm, a hair, an alga, a tail, a tentacle): points one after another, each kept at a length from the one before it (follow the
// leader), with the angle at each joint limited (stiffness), and what is left after that held to its place by springs and moved by the water. These are the steps every such thing is made of, so
// that each kind says only what is its own (where its rest shape is, what moves it, how stiff it is), and not how a chain is kept in one piece.

// The vector v, no longer than cap (its direction as it was).
fn limit_length(v: vec2f, cap: f32) -> vec2f {
  let l = length(v);
  if (l > cap) { return v * (cap / l); }
  return v;
}

// The point x put at the length seg from the point before it, on the line between them: the length of the segment is kept (the chain follows its leader).
fn chain_follow(prev: vec2f, x: vec2f, seg: f32) -> vec2f {
  return prev + (x - prev) / max(length(x - prev), 0.00001) * seg;
}

// The direction \`dir\` of a segment, turned back to within max_bend (radians) of the direction \`ahead\` of the segment before it (a unit vector): no joint kinks more than that.
fn chain_bend(ahead: vec2f, dir: vec2f, max_bend: f32) -> vec2f {
  let bend = atan2(ahead.x * dir.y - ahead.y * dir.x, dot(ahead, dir));
  let kept = clamp(bend, -max_bend, max_bend);
  let c = cos(kept);
  let s = sin(kept);
  return vec2f(c * ahead.x - s * ahead.y, s * ahead.x + c * ahead.y);
}

// The point x, if it is inside the round thing of this radius at c, put out of it (the nearest way): what a thing that is only moved aside by another (a hair by a worm) does.
fn clear_of_circle(x: vec2f, c: vec2f, reach: f32) -> vec2f {
  let away = wrap_delta(x - c);
  let dist = length(away);
  if (dist < reach) { return x + away / max(dist, 0.00001) * reach - away; }
  return x;
}
`,Rh=`// The sucker of a worm's head (see Sucker.ts): what it has hold of, and the forces between it and the worm. What it has hold of is kept in the body data (SUCKER_BASE, in ball.shared.wgsl):
// x what kind (0 nothing, 1 a nipple, 2 a clit), y which (the breast, or the clit), z the beat now (-1 to 1), w how open the mouth is (0 to 1).
// Its tube goes from the lip back along the first bones of the body (\`@SUCK_TUBE_BONES@\` of them). What it holds is drawn into the tube by its last bones, to a place that moves in and out with the beat.

// The beat of the pull and push: a square wave a little smoothed, -1 to 1. Positive: the two are drawn together.
fn sucker_wave() -> f32 {
  return tanh(@SUCK_SHARP@ * sin(6.2831853 * @SUCK_HZ@ * params.time)) / tanh(@SUCK_SHARP@);
}

// Which way the head of the first worm points, and the lip of its sucker.
fn sucker_dir() -> vec2f {
  return normalize(wrap_delta(pts[WORM_START].xy - pts[WORM_START + 1u].xy) + vec2f(0.0000001, 0.0));
}
fn sucker_lip() -> vec2f {
  return pts[WORM_START].xy + sucker_dir() * 0.8 * @WORM_RADIUS@ * worm_scale(0u);
}
// The middle of its mouth, a little inside the lip (what it takes hold of is looked for there).
fn sucker_mouth() -> vec2f {
  return pts[WORM_START].xy + sucker_dir() * (0.8 - @SUCK_MOUTH@) * @WORM_RADIUS@ * worm_scale(0u);
}

// A point of the chain of the tube: the lip, and then the first points of the body.
fn sucker_chain(i: u32) -> vec2f {
  return select(pts[WORM_START + i - 1u].xy, sucker_lip(), i == 0u);
}

// A place in the tube, t from the lip (0) to its far end (1); in front of the lip, if less than 0.
fn sucker_channel(t: f32) -> vec2f {
  let bones = f32(@SUCK_TUBE_BONES@);
  if (t < 0.0) { return sucker_lip() + sucker_dir() * (-t * bones * @WORM_SEGMENT@ * worm_scale(0u)); }
  let u = min(t, 1.0) * bones;
  let i = u32(min(floor(u), bones - 1.0));
  let a = sucker_chain(i);
  return a + wrap_delta(sucker_chain(i + 1u) - a) * (u - f32(i));
}

// Where in the tube the bone of what it holds that is \`k\` bones from its end is drawn to now: the end in the middle of the tube, swinging in and out with the beat; the others behind it.
fn sucker_bone_place(k: u32) -> vec2f {
  return sucker_channel(@SUCK_DEPTH@ + @SUCK_SWING@ * body[SUCKER_BASE].z - @SUCK_BONE_SPACING@ * f32(k));
}

// Whether it has hold of the nipple of breast b, and of clit i.
fn sucker_has_nipple(b: u32) -> bool {
  let s = body[SUCKER_BASE];
  return s.x > 0.5 && s.x < 1.5 && u32(s.y + 0.5) == b;
}
fn sucker_has_clit(i: u32) -> bool {
  let s = body[SUCKER_BASE];
  return s.x > 1.5 && u32(s.y + 0.5) == i;
}

// Which way the tube goes at the place of the bone \`k\` of what it holds, into it (from the lip towards the far end).
fn sucker_bone_axis(k: u32) -> vec2f {
  let t = @SUCK_DEPTH@ + @SUCK_SWING@ * body[SUCKER_BASE].z - @SUCK_BONE_SPACING@ * f32(k);
  return normalize(sucker_channel(t + 0.06) - sucker_channel(t - 0.06) + vec2f(0.0000001, 0.0));
}

// The far end of the tube, the second of its two points that matter (the first is its lip, which snaps to the base of what it holds): the fifth point of the body, drawn out further back with the pull of the beat, as the
// drawing of the tube has it (worm_head_pulse; see worm-head.wgsl).
fn sucker_tube_end() -> vec2f {
  // (the end of the hollow inside the head: as deep as the mouth is open, and deeper with the pull, as worm_sucker_hole has it; measured in bones from the lip along the chain of the tube)
  let u = mix(0.7, f32(@SUCK_TUBE_BONES@) - 0.4, body[SUCKER_BASE].w) + 1.6 * worm_head_pulse(0u);
  let i = u32(floor(u));
  let a = sucker_chain(i);
  return a + wrap_delta(sucker_chain(i + 1u) - a) * (u - f32(i));
}

// The acceleration on the end of what it holds (\`k\` is 0), that is at \`at\`: it is directed at the far end of the tube, from the end itself, and as strong as the pull of the beat is, from nothing (the beat is out) to the most
// (it is in); and across the line from the lip to there it is held (the tube is a pair of rails).
fn sucker_force_on_held(at: vec2f, k: u32) -> vec2f {
  // (it comes on gently, as the mouth opens: the pull is the weaker the less open it is, and so is the hold)
  let open = body[SUCKER_BASE].w;
  let lip = sucker_lip();
  let finish = sucker_tube_end();
  let axis = normalize(wrap_delta(finish - lip) + vec2f(0.0000001, 0.0));
  let off = wrap_delta(at - lip);
  let lateral = off - axis * dot(off, axis);
  let toward = normalize(wrap_delta(finish - at) + vec2f(0.0000001, 0.0));
  return toward * @SUCK_PULL@ * worm_head_pulse(0u) - lateral * @SUCK_RAIL@ * open;
}

// The walls of the tube against the central bone of what it holds (not the whole thick body of the thing): how far a point of that bone is to be moved to be inside them, nothing if it is not in the tube
// (in front of the lip, past the far end, or far off to the side).
fn sucker_wall_fix(p: vec2f) -> vec2f {
  let radius = @SUCK_WALL@ * @WORM_RADIUS@ * worm_scale(0u);
  var best = 1000.0;
  var lat = vec2f(0.0);
  for (var i = 0u; i < @SUCK_TUBE_BONES@u; i += 1u) {
    let a = sucker_chain(i);
    let ab = wrap_delta(sucker_chain(i + 1u) - a);
    let rel = wrap_delta(p - a);
    let t = dot(rel, ab) / max(dot(ab, ab), 0.00000001);
    if ((t < 0.0 && i == 0u) || (t > 1.0 && i + 1u == @SUCK_TUBE_BONES@u)) { continue; }
    let off = rel - ab * clamp(t, 0.0, 1.0);
    if (length(off) < best) {
      best = length(off);
      lat = off;
    }
  }
  if (best <= radius || best > 2.5 * radius) { return vec2f(0.0); }
  return lat * ((radius - best) / best);
}

// The milk of a nipple that is drawn at (G held, the mouth on a nipple, the pull on): from the end of the nipple the white fluid streams in a narrow beam into the tube, towards the far end of it, as long as it is drawn. The same
// white fluid as the pond's milk (see milk_emit): what is put into the water, and how the water is driven on along the beam.
fn sucker_milk_flowing() -> bool {
  let held = body[SUCKER_BASE];
  return held.x > 0.5 && held.x < 1.5 && params.suck > 0.5 && held.z > 0.3;
}

// How deep in the tube a place is, in bones from the lip along the chain, and how far from the line of it (so far as the hollow goes).
fn sucker_depth_at(p: vec2f) -> f32 {
  var best = 1000.0;
  var depth = 0.0;
  for (var i = 0u; i <= @SUCK_TUBE_BONES@u + 1u; i += 1u) {
    let a = sucker_chain(i);
    let ab = wrap_delta(sucker_chain(i + 1u) - a);
    let h = clamp(dot(wrap_delta(p - a), ab) / max(dot(ab, ab), 0.00000001), 0.0, 1.0);
    let d = length(wrap_delta(p - a) - ab * h);
    if (d < best) {
      best = d;
      depth = f32(i) + h;
    }
  }
  return depth;
}

// The hollow is filled from its far end towards the lip, as much as it is full (SUCKER_FILL): the fluid is put in the whole of the part of the hollow that is full, the rest is not yet.
fn sucker_fill_emit(p: vec2f) -> f32 {
  let full = body[SUCKER_FILL].x;
  if (full <= 0.0 || body[SUCKER_BASE].x < 0.5 || body[SUCKER_BASE].x > 1.5) { return 0.0; }
  if (length(wrap_delta(p - pts[WORM_START].xy)) > 0.4) { return 0.0; }
  let hole = worm_sucker_hole(p, WORM_START);
  if (hole > 0.5 * CELL) { return 0.0; }
  let end = mix(0.7, f32(@SUCK_TUBE_BONES@) - 0.4, body[SUCKER_BASE].w) + 1.6 * worm_head_pulse(0u);
  let front = end - full * (end - 0.5);
  return @WHITE_EMIT@ * 0.5 * smoothstep(front - 0.15, front + 0.15, sucker_depth_at(p));
}

fn sucker_milk_emit(p: vec2f) -> f32 {
  if (!sucker_milk_flowing()) { return sucker_fill_emit(p); }
  let nipple_end = sucker_bone_place(0u);
  let dir = normalize(wrap_delta(sucker_tube_end() - nipple_end) + vec2f(0.0000001, 0.0));
  let rel = wrap_delta(p - nipple_end);
  let along = dot(rel, dir);
  let side = dot(rel, vec2f(-dir.y, dir.x));
  if (along < 0.0 || along >= 0.04) { return sucker_fill_emit(p); }
  // (a stream, a little ragged: it does not beat, it is steady, and flickers a little)
  let flicker = 0.8 + 0.2 * sin(params.time * 23.0 + along * 90.0);
  return @WHITE_EMIT@ * 0.6 * flicker * clamp(1.0 - abs(side) / (0.7 * @BREAST_NIPPLE_RADIUS@), 0.0, 1.0) + sucker_fill_emit(p);
}

fn sucker_milk_jet(p: vec2f, u: vec2f) -> vec2f {
  if (!sucker_milk_flowing()) { return u; }
  let nipple_end = sucker_bone_place(0u);
  let dir = normalize(wrap_delta(sucker_tube_end() - nipple_end) + vec2f(0.0000001, 0.0));
  let rel = wrap_delta(p - nipple_end);
  let along = dot(rel, dir);
  let side = dot(rel, vec2f(-dir.y, dir.x));
  if (along < -0.01 || along > @BREAST_BEAM@) { return u; }
  let k = clamp(1.0 - abs(side) / (1.6 * @BREAST_NIPPLE_RADIUS@), 0.0, 1.0);
  return u + (dir * (@BREAST_BEAM_SPEED@ * 0.8) - u) * (0.6 * k * k);
}

// The sucking with nothing held (G, the mouth open): the water in front of the lip is drawn into it, in a little cone, the more the nearer the lip: the water takes the fluid with it.
fn sucker_inflow(p: vec2f, u: vec2f) -> vec2f {
  if (params.suck < 0.5 || body[SUCKER_BASE].w < 0.3) { return u; }
  let lip = sucker_lip();
  let dir = sucker_dir();
  let rel = wrap_delta(p - lip);
  let ahead = dot(rel, dir);
  let across = abs(dot(rel, vec2f(-dir.y, dir.x)));
  let reach = 0.16;
  if (ahead < 0.0 || ahead > reach || across > 0.5 * ahead + 0.03) { return u; }
  let k = (1.0 - ahead / reach) * (1.0 - across / (0.5 * ahead + 0.03));
  return u + (-dir * 0.6 - u) * (0.5 * k * k);
}
`,Ah=`// Constants and data layout shared by every shader of the pond.
// Tokens written between two at-signs are filled from the TypeScript constants of the concepts.

const GW: i32 = i32(@GRID_W@);
const GH: i32 = i32(@GRID_H@);
const NCELL: u32 = @NCELL@u;
const CELL: f32 = @CELL@;
const WORLD_W: f32 = @WORLD_W@;
// 1 in a world that is a closed room (flesh walls, no sky), else 0.
const WORLD_ROOM: f32 = @WORLD_ROOM@;
const WORLD_ROOF: f32 = @WORLD_ROOF@;
const WORLD_H: f32 = @WORLD_H@;
const DT: f32 = @DT@;
// The water's surface, at rest, is at WORLD_H; over it is the air, up to WORLD_TOP, the lid of the grid.
const AIR_HEIGHT: f32 = @AIR_HEIGHT@;
const WORLD_TOP: f32 = @WORLD_TOP@;

// Soft fibers: the algae, ALGAE_N of them, then the ribs that line the tubes (up to RIB_END), then the tentacles of the jellyfish, FIBERS in all.
const FIBERS: u32 = @FIBERS@u;
const ALGAE_N: u32 = @ALGAE@u;
const RIB_END: u32 = @RIB_END@u;
// where the hairs of the anglerfish's passage begin among the fibers (after those of the tubes, up to RIB_END)
const ANGLER_RIBS_AT: u32 = @ANGLER_RIBS_AT@u;
const SEGS: u32 = @FIBER_POINTS@u;
// MICROBES_ALL microbes have room in the data; MICROBES of them are alive, and every loop is over those.
const MICROBES_ALL: u32 = @MICROBES@u;
const MICROBES: u32 = @MICROBES_ACTIVE@u;
const GRAINS: u32 = @GRAINS@u;
// The worm's grains are kept in the microbes' buffer, after all the room for microbes, in the same layout.
const GRAIN_BASE: u32 = 2u * MICROBES_ALL;
// The bubbles are kept after the grains, in the same layout, BUBBLES of them.
const BUBBLES: u32 = @BUBBLES@u;
const BUBBLES_PER_ORG: u32 = @BUBBLES_PER_ORG@u;
const BUBBLES_PER_WORM: u32 = @BUBBLES_PER_WORM@u;
const BUBBLES_PER_TUBE: u32 = @BUBBLES_PER_TUBE@u;
const BUBBLE_BASE: u32 = GRAIN_BASE + 2u * GRAINS;
// The waste is after the bubbles, PELLETS of them.
const PELLETS: u32 = @PELLETS@u;
const PELLETS_PER_ORG: u32 = @PELLETS_PER_ORG@u;
const POOP_BASE: u32 = BUBBLE_BASE + 2u * BUBBLES;
// After the pellets: how many of them are alive (x of the first), then the slots of those that are, one each (see waste_live), so that the display looks at those only.
const LIVE_BASE: u32 = POOP_BASE + 2u * PELLETS;
const R: f32 = @BODY_RADIUS@;

// Points (Lagrangian points: pos.xy, vel.zw): the algae fibers first; then, for each organelle in
// turn, its body points followed by its tails; then the worms.
// ORGS_ALL organelles have room in the data; ORGS of them are alive, and every loop is over those.
const ORGS_ALL: u32 = @ORGANELLES@u;
const ORGS: u32 = @ORGANELLES_ACTIVE@u;
const BODY_N: u32 = @BODY_POINTS@u;
const TAILS: u32 = @TAILS@u;
const TAIL_SEGS: u32 = @TAIL_POINTS@u;
const ORG_START: u32 = FIBERS * SEGS;
const ORG_POINTS: u32 = BODY_N + TAILS * TAIL_SEGS;
const WORMS: u32 = @WORMS@u;
// The first this many are the grown worms, the player's and the others'; the rest are places for young worms to be born in.
const WORM_ADULTS: u32 = @WORM_ADULTS@u;
// Room for this many points in each worm's place in the buffers; how many it really has is worm_points (the points past that
// lie on top of its tail, and do nothing).
const WORM_N: u32 = @WORM_POINTS@u;
// What is on the end of worm s (see worm-heads/worm-head.wgsl): 0 the glans, 1 the sucker; the player's worm has the one that the game gives it. And how open the mouth of the sucker is, 0 to 1 (kept in the body data).
fn worm_head_kind(s: u32) -> u32 { return select(0u, @PLAYER_HEAD@u, s == 0u); }
// Whether the hollow of the sucker is shown solid and not see-through (H).
fn worm_head_opaque() -> f32 { return params.opaque; }
fn worm_head_open(s: u32) -> f32 { return select(0.0, body[SUCKER_BASE].w, s == 0u); }
// The end of what the sucker has hold of (x, y), and whether it has hold of anything (z, 1 or 0): the back of its tube goes to it.
fn worm_head_tip(s: u32) -> vec3f {
  if (s != 0u) { return vec3f(0.0); }
  let held = body[SUCKER_BASE];
  if (held.x > 1.5) {
    let i = u32(held.y + 0.5);
    return vec3f(body[CLIT_BASE + i * CLIT_STRIDE + clit_points(i) - 1u].xy, 1.0);
  }
  if (held.x > 0.5) { return vec3f(breast_nipple_tip(u32(held.y + 0.5)), 1.0); }
  return vec3f(0.0);
}
// How far the pull of the sucking is now, 0 to 1, while it holds something: the back of its tube is drawn out with it. A smooth wave, in step with the beat of the pull (which is the same wave, squared up): the shape of the tube goes in and out smoothly.
fn worm_head_pulse(s: u32) -> f32 {
  if (s != 0u) { return 0.0; }
  let held = body[SUCKER_BASE];
  // (what is held is stretched by the beat; the tube is a function of how stretched it is now: the nipple's stretch is given by the page, in its breast's data, the clit's is drawn from the same beat)
  let beat = clamp(0.5 + 0.5 * held.z, 0.0, 1.0);
  var eased = beat * beat * (3.0 - 2.0 * beat);
  if (held.x > 0.5 && held.x < 1.5) {
    let stretch = body[BREAST_BASE + u32(held.y + 0.5) * BREAST_VEC4].w;
    eased = clamp((max(stretch, 1.0) - 1.0) / 1.2, 0.0, 1.0);
  }
  return held.w * eased;
}
// State per worm in the \`npc\` buffer: this many vec4 (its state, then its spine).
const WORM_STRIDE: u32 = @WORM_STRIDE@u;
const WORM_START: u32 = ORG_START + ORGS_ALL * ORG_POINTS;
// After the worms come the points of the skins of the jellyfish: two walls of JELLY_WALL_N points for each.
const JELLY_WALL_START: u32 = WORM_START + WORMS * WORM_N;
const N_POINTS: u32 = JELLY_WALL_START + @JELLY_WALL_TOTAL@u;

// Offsets into the \`vel\` buffer (three velocity fields) and the \`scal\` buffer (scalar fields).
const VA: u32 = 0u;
const VB: u32 = NCELL;
const VC: u32 = 2u * NCELL;
const PA: u32 = 0u;
const PB: u32 = NCELL;
const DIV: u32 = 2u * NCELL;
const DA: u32 = 3u * NCELL;
const DB: u32 = 4u * NCELL;
// 1.0 in cells inside the floor; filled once on the CPU from the floor shape.
const MASK: u32 = 5u * NCELL;
// White fluid A/B, squirted from the worm's tail end.
const WA: u32 = 6u * NCELL;
const WB: u32 = 7u * NCELL;
// Which fluid is where: 1.0 in the water, 0.0 in the air, A/B.
const PHA: u32 = 8u * NCELL;
const PHB: u32 = 9u * NCELL;
// The runny brown fluid the organelles let out with their waste, A/B: thin, it is carried by the water and thins out.
const LA: u32 = 10u * NCELL;
const LB: u32 = 11u * NCELL;
// Where the fluid in a cell of the runny brown fluid comes from, A/B: the place it was at when it began (x, y), carried along with the
// fluid, so a texture that is a function of it moves with the fluid and stretches as it does.
const TXA: u32 = 12u * NCELL;
const TXB: u32 = 13u * NCELL;
const TYA: u32 = 14u * NCELL;
const TYB: u32 = 15u * NCELL;
// How long the white fluid in a cell has been there, seconds, A/B: carried with it, and back to nothing where fresh fluid is squirted.
const AGA: u32 = 16u * NCELL;
const AGB: u32 = 17u * NCELL;
// The size of each worm (1 for a grown one): a few floats, written by the worms, read by all that draw or touch them.
const WORM_SCALE_BASE: u32 = 18u * NCELL;

// (how the world wraps round, or has walls, is in concepts/topology)
const WORLD_WATER_W: f32 = @WORLD_WATER_W@;

// The bins live in the \`scal\` buffer after the scalar fields: for each bin, the fibers in it (a count, then
// their numbers), the microbes in it, and the grains in it; and after all the bins the box of every fiber.
const BIN_SIZE: f32 = @BIN_SIZE@;
const BIN_COLS: u32 = @BIN_COLS@u;
const BIN_ROWS: u32 = @BIN_ROWS@u;
const BIN_F: u32 = @BIN_FIBERS@u;
const BIN_M: u32 = @BIN_MICROBES@u;
const BIN_G: u32 = @BIN_GRAINS@u;
const BIN_B: u32 = @BIN_BUBBLES@u;
const BIN_STRIDE: u32 = 4u + BIN_F + BIN_M + BIN_G + BIN_B;
const BIN_BASE: u32 = WORM_SCALE_BASE + 16u;
const BOX_BASE: u32 = BIN_BASE + BIN_COLS * BIN_ROWS * BIN_STRIDE;
fn worm_scale(s: u32) -> f32 {
  return scal[WORM_SCALE_BASE + s];
}
// where a bin's data starts in \`scal\`: its fibers at +0, its microbes at +1+BIN_F, its grains at +2+BIN_F+BIN_M, its bubbles at +3+BIN_F+BIN_M+BIN_G
fn bin_of(p: vec2f) -> u32 {
  let cx = u32(clamp(wrap_x(p.x) / BIN_SIZE, 0.0, f32(BIN_COLS) - 1.0));
  let cy = u32(clamp(p.y / BIN_SIZE, 0.0, f32(BIN_ROWS) - 1.0));
  return BIN_BASE + (cy * BIN_COLS + cx) * BIN_STRIDE;
}

struct Params {
  time: f32,
  swim: f32, // 1 while the player holds the left mouse button
  steer: f32, // 1 while the player holds A (turn left), -1 while D (turn right)
  px: f32,
  special: f32, // 1 while the player holds the right mouse button
  secrete: f32, // 1 while the player holds C
  aspect: f32,
  alpha: f32,
  aim_x: f32, // where the cursor is, seen from the worm: a unit vector, or zero when it is on the worm
  aim_y: f32,
  look_x: f32, // how far the cursor is from the middle of the screen, as a share of the screen's width
  look_y: f32, // and of its height, up positive
  day: f32, // where in the day it is, 0 to 1 (the player's setting, or the day going round)
  clouds: f32, // how much of the sky the clouds cover, 0 to 1
  stream: f32, // the current of the water, -1 (strongest to the left) to 1 (strongest to the right)
  waves: f32,  // how rough the sea is, 0 (a mirror) to 1
  segments: f32, // how many points the player's worm has, the player's setting
  press: f32, // 1 while the player holds Z: the breast is pressed
  forward: f32, // 1 while the player holds W: swim forward
  lamp: f32, // how bright the light of the cave is, 0 (dark) to 1: the switch on its wall (see LightSwitch.ts)
  cam_x: f32, // where the free camera is looking (see FREE_CAMERA)
  cam_y: f32,
  ball_x: f32, // where the cursor is in the pond while the left mouse button is held: the ball is pulled towards it
  ball_y: f32,
  ball_dot: f32, // the radius of the white dot that is the cursor while the ball is there, in the pond's units
  lever: f32, // how far the lever of that switch has gone, 0 (off) to 1 (on)
  ball_on: f32, // how big the ball is: 0 when it is not there, 1 when it has grown to its size
  layers_off: f32, // the layers of the display that are left out, as the bits of a u32 (see PondLayers.ts)
  squirt_soft: f32, // how shut the anglerfish's eyes are: the same as smile_soft (see PondSimulation.ts)
  smile_soft: f32, // the same, but it stays at 1 for two seconds after the button is let go (the anglerfish smiles)
  view: f32, // how tall a piece of the pond the screen shows now: the wheel of the mouse changes it (see Camera.ts)
  snap: f32, // F: 1 for a moment when the player asks the sucker to take hold of what is in reach, -1 when it asks it to let go, 0 otherwise
  suck: f32, // 1 while the player holds G: the sucker pulls
  opaque: f32, // 1 after H: the worm is not see-through in the hollow of its sucker
}

// How many points worm s has now: the player's worm (the first) as many as the player has set, the others the usual number.
fn worm_points(s: u32) -> u32 {
  return select(@WORM_DEFAULT_POINTS@u, u32(clamp(round(params.segments), f32(@WORM_MIN_POINTS@u), f32(WORM_N))), s == 0u);
}
`,Lh=`// The boxes round the fibers, and then the bins: for every bin of the world, which fibers, microbes and
// grains reach into it, so the display need not look at all of them for each pixel.

// One thread per fiber: the box round it.
@compute @workgroup_size(64)
fn fiber_boxes(@builtin(global_invocation_id) gid: vec3u) {
  let f = gid.x;
  if (f >= FIBERS) { return; }
  var low = vec2f(1000.0);
  var high = vec2f(-1000.0);
  for (var j = 0u; j < SEGS; j += 1u) {
    let q = pts[f * SEGS + j].xy;
    low = min(low, q);
    high = max(high, q);
  }
  // the fibers are drawn thick: up to this far from the line of their points
  let margin = 0.03;
  scal[BOX_BASE + 4u * f] = low.x - margin;
  scal[BOX_BASE + 4u * f + 1u] = low.y - margin;
  scal[BOX_BASE + 4u * f + 2u] = high.x + margin;
  scal[BOX_BASE + 4u * f + 3u] = high.y + margin;
  // (the width of each alga at each of its points: the table that the display reads, see algae.shared.wgsl)
  if (f < ALGAE_N) {
    let seed = f32(f % 997u) * 0.37;
    for (var j = 0u; j < SEGS; j += 1u) { scal[RAD_BASE + f * SEGS + j] = alga_half_width(f32(j), seed); }
  }
}

// What each of the bins looks through is the same for all of them: the microbes, the grains, the bubbles and the boxes of the algae. The 64 threads of a group (64 bins) read them from memory once together, into the memory of the
// group, and look through that, and not each through all of it in the big memory: it is 64 times fewer reads. (A grain or a bubble that is not there is put far below the pond, where nothing reaches.)
var<workgroup> sh_microbes: array<vec2f, MICROBES + 1u>;
var<workgroup> sh_grains: array<vec2f, GRAINS + 1u>;
var<workgroup> sh_bubbles: array<vec2f, BUBBLES + 1u>;
var<workgroup> sh_algae: array<vec4f, ALGAE_N + 1u>;
// what the camera shows: where, and how far it reaches each way (the bins that are not in it are not made: nothing looks at them)
var<workgroup> bin_view: vec4f;
// The hairs (the ribs of the tubes and of the fish) whose boxes reach into the bins of this group, one bit for each, in order of their numbers: found once for the group, and each bin looks through only these
const RIB_MASK_WORDS: u32 = (RIB_END + 31u) / 32u + 1u;
var<workgroup> rib_mask: array<atomic<u32>, RIB_MASK_WORDS>;
var<workgroup> group_low: vec2f;
var<workgroup> group_high: vec2f;

// The hairs from \`start\` up to \`end\` that are marked for the group and whose boxes reach into the bin, put in its list in order of their numbers.
fn bin_add_ribs(start: u32, end: u32, low: vec2f, high: vec2f, base: u32, fibers: ptr<function, u32>) {
  if (end <= start) { return; }
  for (var w = start / 32u; w <= (end - 1u) / 32u; w += 1u) {
    var bits = atomicLoad(&rib_mask[w]);
    let word_low = w * 32u;
    if (start > word_low) { bits &= ~((1u << (start - word_low)) - 1u); }
    if (end < word_low + 32u) { bits &= (1u << (end - word_low)) - 1u; }
    while (bits != 0u) {
      let f = word_low + firstTrailingBit(bits);
      bits &= bits - 1u;
      let b = BOX_BASE + 4u * f;
      if (scal[b + 2u] < low.x || scal[b] > high.x || scal[b + 3u] < low.y || scal[b + 1u] > high.y) { continue; }
      if (*fibers < BIN_F) {
        scal[base + 1u + *fibers] = f32(f);
        *fibers += 1u;
      }
    }
  }
}

// One thread per bin: the things whose reach overlaps it, in order of their numbers.
@compute @workgroup_size(64)
fn bin_objects(@builtin(global_invocation_id) gid: vec3u, @builtin(local_invocation_index) li: u32) {
  if (li == 0u) {
    let camera = camera_center();
    bin_view = vec4f(camera, 0.5 * params.view * params.aspect + 0.15, 0.5 * params.view + 0.15);
  }
  for (var i = li; i < MICROBES; i += 64u) { sh_microbes[i] = mic[2u * i].xy; }
  for (var i = li; i < GRAINS; i += 64u) {
    let slot = GRAIN_BASE + 2u * i;
    sh_grains[i] = select(vec2f(0.0, -1000.0), mic[slot].xy, mic[slot + 1u].x > 0.0);
  }
  for (var i = li; i < BUBBLES; i += 64u) {
    let slot = BUBBLE_BASE + 2u * i;
    sh_bubbles[i] = select(vec2f(0.0, -1000.0), mic[slot].xy, mic[slot + 1u].x > 0.0);
  }
  for (var f = li; f < ALGAE_N; f += 64u) {
    let b = BOX_BASE + 4u * f;
    sh_algae[f] = vec4f(scal[b], scal[b + 1u], scal[b + 2u], scal[b + 3u]);
  }
  if (li == 0u) {
    let first = (gid.x - li) / 4u;
    var group_lo = vec2f(1000000.0);
    var group_hi = vec2f(-1000000.0);
    for (var k = 0u; k < 16u; k += 1u) {
      let cc = min(first + k, BIN_COLS * BIN_ROWS - 1u);
      let corner = vec2f(f32(cc % BIN_COLS), f32(cc / BIN_COLS)) * BIN_SIZE;
      group_lo = min(group_lo, corner);
      group_hi = max(group_hi, corner + vec2f(BIN_SIZE));
    }
    group_low = group_lo;
    group_high = group_hi;
  }
  for (var w = li; w < RIB_MASK_WORDS; w += 64u) { atomicStore(&rib_mask[w], 0u); }
  workgroupBarrier();
  for (var f = ALGAE_N + li; f < RIB_END; f += 64u) {
    let b = BOX_BASE + 4u * f;
    if (!(scal[b + 2u] < group_low.x || scal[b] > group_high.x || scal[b + 3u] < group_low.y || scal[b + 1u] > group_high.y)) {
      atomicOr(&rib_mask[f / 32u], 1u << (f % 32u));
    }
  }
  workgroupBarrier();
  // (four threads to a bin, one for each kind of thing: the fibers, the microbes, the grains and the bubbles, so that the longest of the four is all that the bin waits for)
  let c = gid.x / 4u;
  let part = gid.x % 4u;
  if (c >= BIN_COLS * BIN_ROWS) { return; }
  let low = vec2f(f32(c % BIN_COLS), f32(c / BIN_COLS)) * BIN_SIZE;
  let high = low + vec2f(BIN_SIZE);
  let base = BIN_BASE + c * BIN_STRIDE;
  let middle = 0.5 * (low + high);
  let half = 0.5 * BIN_SIZE;
  // (only the bins that are in the view, and a little round it: nothing is drawn from the others)
  if (abs(wrap_dx(middle.x - bin_view.x)) > bin_view.z + half || abs(middle.y - bin_view.y) > bin_view.w + half) { return; }

  if (part == 0u) {
  // the fibers, in order of their numbers: the algae, then the ribs of each tube; a tube's ribs are looked at
  // only for the bins near that tube
  var fibers = 0u;
  for (var f = 0u; f < ALGAE_N; f += 1u) {
    let box = sh_algae[f];
    // (an alga can reach over the edge of the pond, and then it is in the bins on the other side too)
    let box_middle = 0.5 * (box.x + box.z);
    let box_half = 0.5 * (box.z - box.x);
    if (abs(wrap_dx(box_middle - middle.x)) > box_half + half || box.w < low.y || box.y > high.y) { continue; }
    if (fibers < BIN_F) {
      scal[base + 1u + fibers] = f32(f);
      fibers += 1u;
    }
  }
  var rib_index = ALGAE_N;
  for (var t = 0u; t < TUBES; t += 1u) {
    let count = u32(TUBE_B[t].y);
    let start = rib_index;
    rib_index += count;
    let a = TUBE_A[t];
    let top = tube_top(t);
    // (a tube may lean: the box round its mouth and its chamber)
    let far = tube_chamber(t);
    let reach = a.w + 0.15;
    if (high.x < min(a.x, far.x) - reach || low.x > max(a.x, far.x) + reach || high.y < min(top, far.y) - reach || low.y > max(top, far.y) + reach) { continue; }
    bin_add_ribs(start, start + count, low, high, base, &fibers);
  }
  // the hairs in the passage of the anglerfish, after those of the tubes: only for the bins near it
  let fish_at = angler_pose(params.time).xy;
  if (abs(wrap_dx(fish_at.x - middle.x)) < 0.26 * @ANGLER_SIZE@ + half && abs(fish_at.y - middle.y) < 0.26 * @ANGLER_SIZE@ + half) {
    bin_add_ribs(ANGLER_RIBS_AT, RIB_END, low, high, base, &fibers);
  }
  // the tentacles of the jellyfish, last; they move with them across the seam of the pond, like the algae
  for (var f = RIB_END; f < FIBERS; f += 1u) {
    let b = BOX_BASE + 4u * f;
    let box_middle = 0.5 * (scal[b] + scal[b + 2u]);
    let box_half = 0.5 * (scal[b + 2u] - scal[b]);
    if (abs(wrap_dx(box_middle - middle.x)) > box_half + half || scal[b + 3u] < low.y || scal[b + 1u] > high.y) { continue; }
    if (fibers < BIN_F) {
      scal[base + 1u + fibers] = f32(f);
      fibers += 1u;
    }
  }
  scal[base] = f32(fibers);
    return;
  }

  // a microbe is drawn within this far of its middle, its tail and all
  let microbe_reach = 0.05;
  let microbe_at = base + 1u + BIN_F;
  let grain_at = microbe_at + 1u + BIN_M;
  let bubble_at = grain_at + 1u + BIN_G;
  if (part == 1u) {
  var microbes = 0u;
  for (var i = 0u; i < MICROBES; i += 1u) {
    let m = sh_microbes[i];
    if (abs(wrap_dx(m.x - middle.x)) > microbe_reach + half || m.y + microbe_reach < low.y || m.y - microbe_reach > high.y) { continue; }
    if (microbes < BIN_M) {
      scal[microbe_at + 1u + microbes] = f32(i);
      microbes += 1u;
    }
  }
  scal[microbe_at] = f32(microbes);
    return;
  }

  let grain_reach = 0.012;
  if (part == 2u) {
  var grains = 0u;
  for (var i = 0u; i < GRAINS; i += 1u) {
    let g = sh_grains[i];
    if (abs(wrap_dx(g.x - middle.x)) > grain_reach + half || g.y + grain_reach < low.y || g.y - grain_reach > high.y) { continue; }
    if (grains < BIN_G) {
      scal[grain_at + 1u + grains] = f32(i);
      grains += 1u;
    }
  }
  scal[grain_at] = f32(grains);
    return;
  }

  // a bubble is drawn within this far of its middle, with the droplets of its bursting
  let bubble_reach = 0.03;
  var bubbles = 0u;
  for (var i = 0u; i < BUBBLES; i += 1u) {
    let g = sh_bubbles[i];
    if (abs(wrap_dx(g.x - middle.x)) > bubble_reach + half || g.y + bubble_reach < low.y || g.y - bubble_reach > high.y) { continue; }
    if (bubbles < BIN_B) {
      scal[bubble_at + 1u + bubbles] = f32(i);
      bubbles += 1u;
    }
  }
  scal[bubble_at] = f32(bubbles);
}
`,Ih=`// Bindings of the simulation (compute) shaders.
//   vel     three collocated velocity fields: A (current), B (advected), C (scratch for viscosity)
//   scal    pressure A/B, divergence, dye A/B, floor mask, white fluid A/B, phase A/B (water 1, air 0), then the bins
//   pts     Lagrangian points: pos.xy, vel.zw (algae fibers first, then each organelle's body and tails, then the worms)
//   ptStatic  two vec4 per point: (beta, rho, kind, lean) and (restDir.xy, segLen, _) or (offset.xy, _, _)
//   sampled fluid velocity at each point
//   body    the organelles, five vec4 each: (c.xy, v.xy), (theta, omega, _, grounded), (eaten, flash, eat cooldown, _),
//           (heading.xy, swimming, _), (mouth openness, mouth direction xy, turning rate of the heading)
//   npc     the worms, ten vec4 each: (head.xy, heading, turning rate), (speed, _, reserve, _), (_, time since the
//           last squirt, _, _), (phase of the ripple, how much it ripples, _, _), (where the last squirt began xy,
//           and which way it went xy), then its spine, two points to a vec4, then (alive, when born, pregnancy it was born of, _);
//           after all the worms, one vec4 for each tube: (when its young are due, or 0, _, _)
//   mic     microbes, two vec4 each: (pos.xy, vel.zw) and (respawn timer, heading, seed, size);
//           then the worm's grains, also two vec4: (pos.xy, vel.zw) and (life left, size, seed, _)

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read_write> vel: array<vec2f>;
@group(0) @binding(2) var<storage, read_write> scal: array<f32>;
@group(0) @binding(3) var<storage, read_write> pts: array<vec4f>;
@group(0) @binding(4) var<storage, read> ptStatic: array<vec4f>;
@group(0) @binding(5) var<storage, read_write> sampled: array<vec2f>;
@group(0) @binding(6) var<storage, read_write> body: array<vec4f>;
@group(0) @binding(7) var<storage, read_write> mic: array<vec4f>;
@group(0) @binding(8) var<storage, read_write> npc: array<vec4f>;
// the numbers that can be changed while it runs (see tunables.wgsl)
@group(0) @binding(9) var<uniform> tunables: array<vec4f, @TUNABLE_VEC4S@u>;
`,Bh=`// Bindings of the display (fragment) shader and the pond's composition: back to front,
// water, algae, the sand with the tubes in it and the soft ribs lining them, then everything that moves over it: the white fluid, its
// grains, microbes, the crabs, the worm (so that it shows inside a tube), the jellyfish over it (so that it shows through them), then the walls, the organelles' tails and
// the organelles, the bubbles, and over all the darkness of the deep. Seen through the camera.

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> vel: array<vec2f>;
@group(0) @binding(2) var<storage, read> scal: array<f32>;
@group(0) @binding(3) var<storage, read> pts: array<vec4f>;
@group(0) @binding(4) var<storage, read> ptStatic: array<vec4f>;
@group(0) @binding(6) var<storage, read> body: array<vec4f>;
@group(0) @binding(7) var<storage, read> mic: array<vec4f>;
// the numbers that can be changed while it runs (see tunables.wgsl)
@group(0) @binding(8) var<uniform> tunables: array<vec4f, @TUNABLE_VEC4S@u>;

struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
  // what is the same for every pixel of the frame, worked out here, three times, and not by each pixel (see shafts_frame): how strongly the sun and the moon shine for the shafts of light (x, y) and how much the moon shines on things (z)
  @location(1) @interpolate(flat) sky: vec4f,
  // where the camera is (the same for every pixel: see camera_now)
  @location(2) @interpolate(flat) cam: vec2f,
}

@vertex
fn vs(@builtin(vertex_index) vi: u32) -> VOut {
  var corners = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
  let c = corners[vi];
  var out: VOut;
  out.pos = vec4f(c, 0.0, 1.0);
  out.uv = c * 0.5 + vec2f(0.5);
  out.sky = vec4f(shafts_frame(), moonlight(), 0.0);
  out.cam = camera_center();
  return out;
}

// (whether a layer is drawn: see PondLayers.ts)
fn layer(bit: u32) -> bool { return ((@LAYERS_CUT@u >> bit) & 1u) == 0u && (bitcast<u32>(params.layers_off) & (1u << bit)) == 0u; }

// The inside of the closed room (the fourth world): dark wine-red flesh, lit from the middle, wet, as the inside of a tube of the pond; and outside it, dark solid flesh.
fn room_backdrop(p: vec2f) -> vec3f {
  let floor_y = floor_height(WORLD_W * 0.5);
  let mid = vec2f(WORLD_W * 0.5, 0.5 * (floor_y + WORLD_ROOF));
  let d = length((p - mid) / vec2f(WORLD_W * 0.62, (WORLD_ROOF - floor_y) * 0.62));
  var wall = mix(vec3f(0.30, 0.10, 0.20), vec3f(0.19, 0.065, 0.13), smoothstep(0.0, 1.0, d));
  // the flesh of the inside of a tube, with its folds, veins and wet glints, as fine on the screen as it is there (the view here is wider, so it is looked up on a coarser scale)
  let flesh = flesh_light(p * (0.85 / @VIEW_HEIGHT@));
  // (a little less contrast than in a tube's passage: the whole room is of it, and the dark hollows would run together into black)
  wall = wall * mix(vec3f(1.0), flesh.xyz * 1.7, 0.55) + vec3f(0.9, 0.55, 0.6) * flesh.w * 0.4;
  let edge = min(min(p.x, WORLD_W - p.x), WORLD_ROOF - p.y);
  wall = wall * (0.55 + 0.45 * smoothstep(0.0, 0.08, edge));
  let inside = p.x > 0.0 && p.x < WORLD_W && p.y < WORLD_ROOF;
  return select(vec3f(0.06, 0.02, 0.04), wall, inside);
}

// The clit on the breast of the fourth world, by itself, on a canvas over the breasts (which are over the pond): colour already multiplied by its alpha, and the alpha.
@fragment
fn fs_clit(in: VOut) -> @location(0) vec4f {
  frame_cam = in.cam;
  let seen = view_to_world(in.uv);
  let p = seen + water_distortion(seen);
  var over = clit_breast_shade(vec2f(wrap_x(p.x), p.y), params.px);
  // The worm is drawn here too, over the clit and over the breasts (it is a layer above the areola): worked out over black and over white to have what it covers, and what it is itself (premultiplied, over what is below it).
  // Where it is clear, as in the mouth of a sucker, it covers what is under it only as much as it covers it, and the clit is seen through.
  if (layer(16)) {
    let on_black = worm_shade(p, vec3f(0.0), params.px);
    let on_white = worm_shade(p, vec3f(1.0), params.px);
    let diff = on_white - on_black;
    let covered = clamp(1.0 - (diff.x + diff.y + diff.z) / 3.0, 0.0, 1.0);
    // (the clit is over the worm, all of it, as the nipple is: the worm is what is under it)
    over = vec4f(over.rgb + on_black * (1.0 - over.a), over.a + covered * (1.0 - over.a));
    // (and the fluid in the hollow of a sucker is over the worm, in it: it is a container)
    let milk_black = hollow_fluid(p, vec3f(0.0), params.px);
    let milk_white = hollow_fluid(p, vec3f(1.0), params.px);
    let milk = clamp(1.0 - (milk_white.x - milk_black.x), 0.0, 1.0);
    over = vec4f(milk_black + over.rgb * (1.0 - milk), milk + over.a * (1.0 - milk));
  }
  return over;
}

@fragment
fn fs(in: VOut) -> @location(0) vec4f {
  frame_cam = in.cam;
  // The pond wraps round sideways: where the camera is is any x, and what is fixed in the pond is looked up at
  // the same place inside it, pw; what moves works out for itself which copy of it is nearest.
  let seen = view_to_world(in.uv);
  // under the water the picture wavers
  let p = seen + water_distortion(seen);
  let pw = vec2f(wrap_x(p.x), p.y);
  let px = params.px;
  // Well under the sand the sea, the sky and the algae are all covered by it: there they are not worked out at all (it is half of the screen, down on the floor).
  // (a tube, a worm, the white fluid and the rest are still drawn over it)
  let hidden = pw.y < floor_height(pw.x) - 0.03;
  var backdrop = vec3f(0.0);
  if (!hidden && layer(0)) {
    if (WORLD_ROOM > 0.5) { backdrop = room_backdrop(pw); } else { backdrop = shafts_shade(pw, sky_and_water(pw), in.sky.xy); }
  }
  var col = backdrop;
  // (the bird flies in the sky, over it and under all the rest)
  if (!hidden && layer(0) && WORLD_ROOM < 0.5) { col = bird_shade(pw, col, px); }
  if (!hidden && layer(1)) { col = algae_shade(pw, col, px); }
  if (layer(2)) { col = cave_shade(pw, floor_shade(pw, col, px), px); }
  if (layer(3)) { col = fatty_shade(pw, col, px); }
  if (layer(4)) { col = platform_shade(pw, col, px); }
  if (layer(5)) { col = tube_shade(pw, col, px); }
  if (layer(6)) { col = clit_shade(pw, col, px); }
  if (layer(8)) { col = hole_shade(pw, col, px, false); }
  if (layer(9)) { col = white_shade(pw, col); }
  if (layer(10)) { col = grit_shade(p, col, px); }
  if (layer(11)) { col = microbes_shade(p, col, px); }
  if (layer(12)) { col = runny_shade(p, col); }
  // (the near lip of the holes is over the fluid that pours out of them)
  if (layer(8)) { col = hole_shade(pw, col, px, true); }
  if (layer(13)) { col = waste_shade(p, col, px); }
  if (layer(14)) { col = crab_shade(p, col, px); }
  if (layer(15)) { col = breast_shade(p, col, px); }
  if (layer(16)) { col = hollow_fluid(p, worm_shade(p, col, px), px); }
  if (layer(17)) { col = jelly_shade(p, col, px); }
  if (layer(18)) { col = rib_shade(pw, col, px); }
  // (the fur of a fatty is over the hairs that line it: it is the outside, they are the inside)
  if (layer(7)) { col = fur_shade(pw, col, px); }
  if (layer(19)) { col = walls_shade(pw, col, px); }
  if (layer(20)) { col = tails_shade(p, col, px); }
  if (layer(21)) { col = organelle_shade(p, col, px); }
  if (layer(22)) { col = bubbles_shade(p, col, px); }
  if (layer(23)) { col = ball_shade(p, col, px); }
  // (the anglerfish of the cave, with all the characters: the darkness of the deep hides it as it hides them)
  col = angler_body(pw, col, px);
  // (the rod grows from its head, over it)
  if (layer(6)) { col = clit_rod_shade(pw, col, px); }
  col = switch_shade(pw, col, px);
  // at night things, in the water and above it, are lit by the moon: all of it when it is clear, much less behind a
  // cloud; the sky and the clouds themselves keep their brightness
  let bare_sky = (1.0 - smoothstep(0.3, 0.7, scalar_smooth(PHA, pw))) * (1.0 - smoothstep(0.0, 0.004, length(col - backdrop)));
  if (WORLD_ROOM < 0.5) { col = mix(col * in.sky.z, col, bare_sky); }
  // last of all: the deeper the player is, the less is seen
  if (layer(24) && WORLD_ROOM < 0.5) { col = light_shade(p, col); }
  // the eyes of the tube the player is in are outside all of that: neither the night nor the depth darkens them, they are always to be seen (the eyes of the other tubes are not drawn at all)
  // (the lantern of the anglerfish of the cave is a light: it is seen in the dark, and is not dimmed by it; the fish itself is, like all the rest)
  col = angler_lantern(pw, col, px);
  // (the little light of the switch of the cave burns in the dark; the switch itself is drawn with the characters, and is as dark as they are)
  col = switch_lamp(pw, col, px);
  col = tube_eyes_shade(pw, col, px);
  return vec4f(col, 1.0);
}
`,Oh=`// The camera is always on the worm, the player's character: on the middle of its body, which does
// not wobble as the worm ripples. It is moved ahead by the part of a step that has passed since the
// last one (params.alpha, 0..1), so it glides at any frame rate.
// The middle of the player's worm's body: what the camera follows.
fn worm_middle() -> vec2f {
  var centre = vec2f(0.0);
  let n = worm_points(0u);
  for (var i = 0u; i < n; i += 1u) { centre += pts[WORM_START + i].xy; }
  return centre / f32(n);
}

// The camera's x kept inside a world that has walls; where the view is wider than the world it is on the middle of it.
fn keep_x(x: f32, half: f32) -> f32 {
  if (WORLD_W < 2.0 * half) { return 0.5 * WORLD_W; }
  return clamp(x, half, WORLD_W - half);
}

// How deep in the passage of a tube p is: x is the share of its depth, 0 at the mouth to 1 at the end, or -1 where it is in none of them; y is which tube. (The same passage as passage_room has.)
fn passage_depth(at: vec2f) -> vec2f {
  let at_here = vec2f(wrap_x(at.x), at.y);
  for (var i = 0u; i < TUBES; i += 1u) {
    if (tube_is_fatty(i)) { continue; }
    let p = tube_frame(i, at_here);
    let a = TUBE_A[i];
    if (abs(p.x - a.x) > a.w + 0.12) { continue; }
    let s = (tube_top(i) - p.y) / a.y;
    if (s <= 0.0 || s >= 1.0) { continue; }
    let w = tube_half_width(i, p.y, 1.0);
    if (abs(p.x - (a.x + TUBE_B[i].x * sin(2.4 * s))) < w + 0.05) { return vec2f(s, f32(i)); }
  }
  return vec2f(-1.0, 0.0);
}

fn camera_center() -> vec2f {
  // (the camera of a closed room is the page's: it follows the player's worm, but the page says where)
  if (@CPU_CAMERA@ > 0.5) { return vec2f(keep_x(params.cam_x, 0.5 * params.view * params.aspect), params.cam_y); }
  // (the free camera is where the page says, and no worm is followed)
  if (@FREE_CAMERA@ > 0.5) {
    var free = vec2f(params.cam_x, params.cam_y);
    let free_half = 0.5 * params.view * params.aspect;
    if (!WRAP_X) { free.x = keep_x(free.x, free_half); }
    return free;
  }
  // (a world with a fatty to swim: the camera is on the sack, the middle of it)
  if (FATTY_PLAYER > 0.5) {
    let pose = fatty_pose(@PLAIN_TUBES@u);
    var on_fatty = pose.xy;
    let fatty_half = 0.5 * params.view * params.aspect;
    if (!WRAP_X) { on_fatty.x = keep_x(on_fatty.x, fatty_half); }
    return on_fatty;
  }
  var centre = vec2f(0.0);
  var velocity = vec2f(0.0);
  let n = worm_points(0u);
  // (the camera is on the tip of the head, its first point, and not on the middle of the body)
  centre = pts[WORM_START].xy;
  velocity = pts[WORM_START].zw;
  // (only the character's own movement moves it: the cursor does not)
  var seen = centre + velocity * params.alpha * DT;
  // (the screen is wide and not high: with the cursor in its upper or lower part, the camera goes a little that way, up or down, to show more of the place the worm is swimming to. Nothing in the middle
  // of the screen; it comes in as the cursor goes towards the top or the bottom, and is most at the edge. The worm steers by where the cursor really is, camera and all: see worm.wgsl)
  // (look_y is the cursor's height from the middle as a share of the screen's, -0.5 to 0.5: it is nothing over the middle 40% and comes in slowly, squared, so that near the middle it is hardly more than nothing; at the very edge it is as much as it was)
  let toward_edge = smoothstep(0.2, 0.5, abs(params.look_y));
  seen.y = seen.y + sign(params.look_y) * toward_edge * toward_edge * 0.38 * params.view;
  // (while the worm is climbing into a tube, its head in the passage and its tail not yet, the camera goes a little towards the end of the tube, to show where it is going; when the whole of the worm is in, it is on the worm again, and the way on is seen from the middle)
  let head_depth = passage_depth(pts[WORM_START].xy);
  if (head_depth.x >= 0.0) {
    let tube = u32(head_depth.y);
    let tail_depth = passage_depth(pts[WORM_START + n - 1u].xy);
    let climbing = smoothstep(0.0, 0.15, head_depth.x) * (1.0 - smoothstep(0.0, 0.1, tail_depth.x));
    let far_end = tube_world(tube, vec2f(TUBE_A[tube].x + TUBE_B[tube].x * sin(2.4), tube_top(tube) - TUBE_A[tube].y));
    seen = seen + limit_length(wrap_delta(far_end - seen) * 0.3, 0.14) * climbing;
  }
  // (while the worm is in the passage of the anglerfish the camera goes smoothly to the fish, and not to the worm; and back when it is out)
  let on_fish = smoothstep(0.0, 1.0, scal[ANGLER_BASE + 4u]);
  if (on_fish > 0.0) { seen = seen + wrap_delta(angler_pose(params.time).xy - seen) * on_fish; }
  // (without wrapping round the camera does not go past the edges of the world)
  let half = 0.5 * params.view * params.aspect;
  if (!WRAP_X) { seen.x = keep_x(seen.x, half); }
  return seen;
}
`,Wh=`// The point of the pond at a point of the screen; uv runs 0..1, y up.
// Where the camera is, worked out once for the frame by the vertex shader and given to every pixel (camera_center looks at the worm, the tubes, the fish... it was worked out again by each pixel, several times: for where the pixel is in the pond, for the shafts of light, for the eyes of the tubes).
var<private> frame_cam: vec2f;
fn camera_now() -> vec2f {
  return frame_cam;
}

fn view_to_world(uv: vec2f) -> vec2f {
  let size = vec2f(params.view * params.aspect, params.view);
  return camera_now() + (uv - vec2f(0.5)) * size;
}

// How far worm s has gone since the last step, as the camera has (for the player's worm, which the camera
// follows): the worm is drawn shifted by it, so it keeps still on the screen as the camera glides and does
// not double when it swims fast.
fn worm_drift(s: u32) -> vec2f {
  var velocity = vec2f(0.0);
  let n = worm_points(s);
  for (var i = 0u; i < n; i += 1u) { velocity += pts[WORM_START + s * WORM_N + i].zw; }
  return velocity / f32(n) * params.alpha * DT;
}
`,Mh=`fn floor_height(x: f32) -> f32 {
  return @FLOOR_BASE@ + @FLOOR_A1@ * sin(x * @FLOOR_K1@ + @FLOOR_P1@) + @FLOOR_A2@ * sin(x * @FLOOR_K2@ + @FLOOR_P2@) + @FLOOR_SHORE_RISE@ * smoothstep(@FLOOR_SHORE_FROM@, @FLOOR_SHORE_TO@, x);
}
`,Nh=`// The skin of a fatty is a skeleton that moves: a closed ring of points round the sack's outline, one thread for the whole ring (like the jellyfish's skin). Each point is
// drawn back towards its place at rest softly, and slowed, so that it swings about it; the distances between neighbours, between points two apart and between a point
// on one side and the one opposite are kept a few times, so a push at one point is carried to the others and runs along the skin as a wave, and the sack bulges
// elsewhere when it is pushed in somewhere; and the worms push the points out of their way. Only worms outside the sack count: one in its passage does not.

// Where point j of the ring of fatty i is at rest: on the outline of its sack, spread evenly round it by angle.
fn fatty_ring_home(i: u32, j: u32) -> vec2f {
  let c = TUBE_C[i];
  let angle = 6.2831853 * f32(j) / f32(FATTY_RING);
  let cs = cos(angle);
  let sn = sin(angle);
  let e = 2.0 / @FATTY_EXPONENT@;
  let a = 0.5 * c.y;
  let v = a + a * sign(cs) * pow(abs(cs), e);
  let b = c.z * (1.0 + 0.07 * sin(9.0 * v) + 0.05 * sin(17.0 * v + 1.3));
  let u = b * sign(sn) * pow(abs(sn), e);
  // (and it sways as it swims: a wave that runs from the head to the tail, more and more towards the tail)
  let ripple = fatty_ripple(i);
  let sway = 0.004 * ripple.y * sin(6.2831853 * (v / (0.5 * c.y) - ripple.x)) * smoothstep(0.0, 0.6, v / c.y);
  return tube_world(i, vec2f(TUBE_A[i].x + u + sway, c.x - v));
}

fn fatty_link(skin: ptr<function, array<vec2f, @FATTY_RING@u>>, a: u32, b: u32, rest: f32, give: f32) {
  let d = (*skin)[b] - (*skin)[a];
  let len = max(length(d), 0.00001);
  let fix = d / len * ((len - rest) * 0.5 * give);
  (*skin)[a] = (*skin)[a] + fix;
  (*skin)[b] = (*skin)[b] - fix;
}

@compute @workgroup_size(1)
fn fatty_update(@builtin(workgroup_id) wid: vec3u) {
  let i = @PLAIN_TUBES@u + wid.x;
  let base = fatty_slot(i);
  let c = TUBE_C[i];
  let n = FATTY_RING;
  let middle = tube_world(i, vec2f(TUBE_A[i].x, c.x - 0.5 * c.y));

  var skin: array<vec2f, @FATTY_RING@u>;
  var home: array<vec2f, @FATTY_RING@u>;
  var was: array<vec2f, @FATTY_RING@u>;
  for (var j = 0u; j < n; j += 1u) {
    home[j] = fatty_ring_home(i, j);
    let old = body[base + j];
    var at = old.xy;
    var v = old.zw;
    // (the data begins as zeros: the skin starts at rest)
    if (old.x == 0.0 && old.y == 0.0) {
      at = home[j];
      v = vec2f(0.0);
    }
    was[j] = at;
    v += (home[j] - at) * @FATTY_HOME@ * DT;
    v = v * exp(-@FATTY_DAMP@ * DT);
    skin[j] = at + v * DT;
  }

  // the worms that are near, and not in the passage: xy, and how far the skin keeps from them
  var near: array<vec3f, 24>;
  var count = 0u;
  // the ball pushes it too: three round things along its way
  for (var b = 0u; b < 3u; b += 1u) {
    if (params.ball_on < 0.001) { break; }
    let q = ball_at(b);
    if (length(q - middle) > 0.5 * c.y + c.z + 0.2) { continue; }
    if (tube_geometry(i, q, 1.0).cavity < 0.04) { continue; }
    near[count] = vec3f(q, @BALL_RADIUS@ * params.ball_on);
    count += 1u;
  }
  for (var w = 0u; w < WORMS * WORM_N; w += 1u) {
    let s = w / WORM_N;
    let point = w % WORM_N;
    if (point >= worm_points(s) || point % 2u == 1u || count >= 24u) { continue; }
    let q = pts[WORM_START + w].xy;
    if (length(q - middle) > 0.5 * c.y + c.z + 0.2) { continue; }
    if (tube_geometry(i, q, 1.0).cavity < 0.04) { continue; }
    near[count] = vec3f(q, @FATTY_CONTACT@ * @WORM_RADIUS@ * worm_scale(s));
    count += 1u;
  }

  for (var it = 0u; it < 10u; it += 1u) {
    for (var j = 0u; j < n; j += 1u) {
      let j1 = (j + 1u) % n;
      let j2 = (j + 2u) % n;
      fatty_link(&skin, j, j1, length(home[j1] - home[j]), @FATTY_ALONG@);
      fatty_link(&skin, j, j2, length(home[j2] - home[j]), @FATTY_BEND@);
    }
    // across: a point and the one opposite it (the same place along the sack, on the other side)
    for (var j = 1u; j < n / 2u; j += 1u) {
      fatty_link(&skin, j, n - j, length(home[n - j] - home[j]), @FATTY_ACROSS@);
    }
    // the worms push the skin out of their way: the points either side of the nearest place, in proportion
    for (var k = 0u; k < count; k += 1u) {
      let q = near[k].xy;
      for (var j = 0u; j < n; j += 1u) {
        let b = (j + 1u) % n;
        let ab = skin[b] - skin[j];
        let t = clamp(dot(q - skin[j], ab) / max(dot(ab, ab), 0.00000001), 0.0, 1.0);
        let closest = skin[j] + ab * t;
        let away = closest - q;
        let dist = length(away);
        if (dist >= near[k].z) { continue; }
        // (a worm that is outside the skin; one that has got inside it is left to the solid core, which pushes it out)
        var outward = normalize(vec2f(ab.y, -ab.x) + vec2f(0.0000001, 0.0));
        if (dot(outward, closest - middle) < 0.0) { outward = -outward; }
        if (dot(q - closest, outward) <= 0.0) { continue; }
        let wa = 1.0 - t;
        let wb = t;
        let weight = wa * wa + wb * wb;
        let shove = away / max(dist, 0.00001) * min((near[k].z - dist) / weight, 0.05);
        skin[j] = skin[j] + shove * wa;
        skin[b] = skin[b] + shove * wb;
      }
    }
  }

  for (var j = 0u; j < n; j += 1u) {
    // (the speed that is kept is cut down and held in, so that the skin does not rattle)
    body[base + j] = vec4f(skin[j], clamp((skin[j] - was[j]) / DT * 0.8, vec2f(-1.0), vec2f(1.0)));
  }
}

// The sack of a fatty is solid for the water too: the white fluid squirted into it does not go through its walls. The solid mask of the water (MASK) is the floor's (MASK_STATIC), and, in
// a square round each fatty, wide enough that it is in it however it is turned, the sack as it is drawn now, less its passage and its chamber. Each cell is written whole from what it should
// be, so nothing needs clearing: the fatty moves by far less than the margin round it in a step.
@compute @workgroup_size(8, 8)
fn fatty_mask(@builtin(global_invocation_id) gid: vec3u) {
  let f = gid.z;
  if (f >= FUR_FATTIES || gid.x >= @FATTY_MASK_W@u || gid.y >= @FATTY_MASK_W@u) { return; }
  let i = @PLAIN_TUBES@u + f;
  let origin = vec2i(floor((fur_middle(i) - vec2f(@FUR_REACH@)) / CELL));
  let cell = origin + vec2i(gid.xy);
  if (cell.y < 0 || cell.y >= GH) { return; }
  var column = cell.x;
  if (WRAP_X) { column = ((cell.x % GW) + GW) % GW; } else if (column < 0 || column >= GW) { return; }
  let at = (vec2f(cell) + vec2f(0.5)) * CELL;
  let solid = fatty_body(i, at) < 0.0 && tube_geometry(i, at, 1.0).cavity >= 0.0;
  let k = idx(column, cell.y);
  scal[MASK + k] = max(scal[MASK_STATIC + k], select(0.0, 1.0, solid));
}
`,Ch=`// The shape of the tubes: shared by the drawing and by the things that move in the sand's cavities.
// TUBE_A = (x, depth, mouth radius, chamber radius), TUBE_B = (bend, ribs, phase, tilt), TUBE_C = (height of the mouth, length of the sack round it, half its height, _), written before this.
// A fatty is a tube too (the last ones), lying level inside a big leather sack: its sack is solid, drawn by fatty_shade.
const TUBES: u32 = @TUBES@u;

// A tube is worked out as if it stood straight down from its mouth; one that leans (tilt, radians, going down towards the right) is that, turned about its mouth.
// These take a point to its place in the tube's own frame, a direction of that frame back to the world, and a point of the frame back to the world.
fn tube_top(i: u32) -> f32 {
  return TUBE_C[i].x;
}
fn tube_is_fatty(i: u32) -> bool {
  return TUBE_C[i].y > 0.0;
}
fn tube_frame(i: u32, p: vec2f) -> vec2f {
  let t = TUBE_B[i].w;
  let m = vec2f(TUBE_A[i].x, tube_top(i));
  let q = p - m;
  return vec2f(m.x + q.x * cos(t) + q.y * sin(t), m.y - (q.x * sin(t) - q.y * cos(t)));
}
fn tube_world_dir(i: u32, v: vec2f) -> vec2f {
  let t = TUBE_B[i].w;
  return vec2f(v.x * cos(t) - v.y * sin(t), v.x * sin(t) + v.y * cos(t));
}
// And a direction of the world in the tube's frame.
fn tube_local_dir(i: u32, v: vec2f) -> vec2f {
  let t = TUBE_B[i].w;
  return vec2f(v.x * cos(t) + v.y * sin(t), -v.x * sin(t) + v.y * cos(t));
}
fn tube_world(i: u32, v: vec2f) -> vec2f {
  let m = vec2f(TUBE_A[i].x, tube_top(i));
  return m + tube_world_dir(i, v - m);
}
// The middle of the chamber at the end of tube i, in the world.
fn tube_chamber(i: u32) -> vec2f {
  let a = TUBE_A[i];
  return tube_world(i, vec2f(a.x + TUBE_B[i].x * sin(2.4), tube_top(i) - a.y));
}

struct TubeGeometry {
  tissue: f32,    // signed distance to the tube's tissue, passage walls and all: negative inside
  cavity: f32,    // signed distance to its cavity, the passage and the big chamber: negative inside
  chamber_d: f32, // signed distance to the chamber alone
  chamber_r: f32, // how far from the chamber's middle, 1 at its membrane
  ridge: f32,     // 1 on a ridge of the tissue, 0 between: only for shading it
  breath: f32,    // 0 to 1, round and round
}

// The contraction of the passage's wall at depth s (0 at the mouth, 1 at the cavity), now, 0 to 1: waves
// that run down the passage towards the cavity, one after another, fading in at the mouth and out at the
// cavity.
fn tube_contraction(s: f32, phase: f32) -> f32 {
  let wave = pow(0.5 + 0.5 * cos(6.2831853 * (s * @TUBE_PERI_WAVES@ - params.time * @TUBE_PERI_HZ@ + phase)), 2.0);
  return wave * smoothstep(0.0, 0.08, s) * (1.0 - smoothstep(0.82, 0.96, s));
}

// How wide the cavity of tube i is at height y, half of it from its middle line, now. One shape, a burrow:
// the narrow passage, squeezed by the waves of contraction, widening smoothly from partway down to the
// widest place at the middle of the end, and closing round below that. Negative where there is no cavity.
fn tube_half_width(i: u32, y: f32, squeeze: f32) -> f32 {
  let a = TUBE_A[i];
  let top = tube_top(i);
  let s = (top - y) / a.y;
  if (s <= 1.0) {
    let flare = 1.0 + @TUBE_FLARE@ * (1.0 - smoothstep(0.0, @TUBE_FLARE_ZONE@, clamp(s, 0.0, 1.0)));
    let radius = a.z * mix(1.0, @TUBE_NARROW@, smoothstep(0.0, 0.6, clamp(s, 0.0, 1.0))) * flare;
    let widen = smoothstep(@TUBE_FUNNEL@, 1.0, s);
    let squeezed = 1.0 - @TUBE_PERI_DEPTH@ * squeeze * tube_contraction(s, TUBE_B[i].z) * (1.0 - widen);
    return mix(radius, a.w, widen) * squeezed;
  }
  let u = (y - (top - a.y)) / (0.8 * a.w);
  return a.w * (sqrt(max(1.0 - u * u, 0.0)) - 3.0 * max(abs(u) - 1.0, 0.0));
}

// Tube i at point p, now. The passage goes down from the mouth, bending a little and narrowing a little,
// and flows into the big cavity at its end in one smooth shape; waves of contraction run down its wall
// towards the cavity. The hairs that line it are soft fibers of their own (see the algae), not part of this.
// \`squeeze\` is how much the contraction shows: the drawing and the things that move both use all of it.
fn tube_geometry(i: u32, p_world: vec2f, squeeze: f32) -> TubeGeometry {
  let p = tube_frame(i, p_world);
  let a = TUBE_A[i];
  let b = TUBE_B[i];
  let x0 = a.x;
  let depth = a.y;
  let chamber_radius = a.w;
  let bend = b.x;
  let phase = b.z;
  let top = tube_top(i);

  // where we are along the tube: 0 at the mouth, 1 at the cavity
  let s = (top - p.y) / depth;
  let along = clamp(s, 0.0, 1.0);
  let breath = 0.5 + 0.5 * sin(6.2831853 * (params.time * @TUBE_BREATH_HZ@ + phase));
  let dx = abs(p.x - (x0 + bend * sin(2.4 * along)));

  // distance to the edge of the cavity: across, divided by how slanted the wall is there
  let e = 0.002;
  let w = tube_half_width(i, p.y, squeeze);
  let slope = (tube_half_width(i, p.y + e, squeeze) - w) / e;
  // (never much below a half: where the wall is nearly flat across, the width changes very fast with height,
  // and a small scale would make the whole inside of the cavity near its rim look like a wall)
  let scale = max(inverseSqrt(1.0 + slope * slope), 0.6);

  let chamber_centre = vec2f(x0 + bend * sin(2.4), top - depth);
  let chamber = (p - chamber_centre) / vec2f(chamber_radius, chamber_radius * 0.8);

  var g: TubeGeometry;
  g.tissue = (dx - w - @TUBE_WALL@) * scale;
  g.cavity = (dx - w) * scale;
  g.chamber_d = (length(chamber) - 1.0) * chamber_radius * 0.85;
  g.chamber_r = length(chamber);
  g.ridge = pow(0.5 + 0.5 * cos(6.2831853 * (@TUBE_RIDGES@ * s + phase)), 2.0);
  g.breath = breath;
  return g;
}

// The velocity that the contractions give what is in tube i's passage at p: along the passage, down towards
// the cavity, fastest where the wall is squeezing. Zero outside the passage.
fn tube_pull(at: vec2f) -> vec2f {
  let at_here = vec2f(wrap_x(at.x), at.y);
  var pull = vec2f(0.0);
  for (var i = 0u; i < TUBES; i += 1u) {
    let p = tube_frame(i, at_here);
    let a = TUBE_A[i];
    if (abs(p.x - a.x) > 0.2) { continue; }
    let top = tube_top(i);
    let s = (top - p.y) / a.y;
    if (s < 0.0 || s > 0.96) { continue; }
    let w = tube_half_width(i, p.y, 1.0);
    let axis = a.x + TUBE_B[i].x * sin(2.4 * s);
    let inside = 1.0 - smoothstep(0.85 * w, 1.3 * w, abs(p.x - axis));
    let down = normalize(vec2f(TUBE_B[i].x * 2.4 * cos(2.4 * s), -a.y));
    let strength = 0.35 + 0.65 * tube_contraction(s, TUBE_B[i].z);
    pull += tube_world_dir(i, down) * (@TUBE_PERI_PUSH@ * strength * inside * smoothstep(0.0, 0.08, s));
  }
  return pull;
}

// The skin of a fatty is a ring of points that move, a skeleton: see fatty_update. Its state is in the body data after the jellyfish's: for each fatty
// FATTY_RING vec4, (where a point is, how fast it is going).
const FATTY_RING: u32 = @FATTY_RING@u;
const FATTY_BASE: u32 = JELLY_BASE + JELLIES * JELLY_VEC4;

fn fatty_slot(i: u32) -> u32 {
  return FATTY_BASE + (i - @PLAIN_TUBES@u) * FATTY_RING;
}

// How far p is from the leather of fatty i at rest (negative inside it): the outline of its sack, a rounded box with the mouth at the middle of one end, bulged a
// little along its length. Like in Tube.ts. (What the soft skin is doing now is fatty_skin_at.)
fn fatty_distance(i: u32, p: vec2f) -> f32 {
  let c = TUBE_C[i];
  let l = tube_frame(i, p);
  let v = c.x - l.y;
  let u = l.x - TUBE_A[i].x;
  let b = c.z * (1.0 + 0.07 * sin(9.0 * v) + 0.05 * sin(17.0 * v + 1.3));
  let a = 0.5 * c.y;
  // the outline is F = 1, F = (|v/a|^P + |u/b|^P)^(1/P); F - 1 over the slope of F is the distance to it (right at the ends too, where the sack is longer than it is high)
  let fa = abs((v - a) / a);
  let fb = abs(u / b);
  let power = @FATTY_EXPONENT@;
  let f = pow(pow(fa, power) + pow(fb, power), 1.0 / power);
  let slope = pow(max(f, 0.001), 1.0 - power) * sqrt(pow(fa, 2.0 * (power - 1.0)) / (a * a) + pow(fb, 2.0 * (power - 1.0)) / (b * b));
  return (f - 1.0) / max(slope, 0.5);
}

// How far p is from the skin of fatty i as it is now (negative inside), and the way the skin faces there: x, the distance; yz, the unit vector pointing out.
// The skin is the polygon of the ring's points.
fn fatty_skin_at(i: u32, p: vec2f) -> vec3f {
  // (far from the sack, a good way farther than its soft skin ever swings from where it is at rest, the plain outline will do, and the polygon of the whole ring need not be walked: most of what asks is far)
  let rough = fatty_distance(i, p);
  if (rough > 0.1) { return vec3f(rough, 0.0, 1.0); }
  let base = fatty_slot(i);
  let middle = tube_world(i, vec2f(TUBE_A[i].x, TUBE_C[i].x - 0.5 * TUBE_C[i].y));
  // (until the skin has been made, in the first moment, it is the sack at rest)
  if (body[base].x == 0.0 && body[base].y == 0.0) {
    let e = 0.004;
    let slope = vec2f(fatty_distance(i, p + vec2f(e, 0.0)) - fatty_distance(i, p - vec2f(e, 0.0)), fatty_distance(i, p + vec2f(0.0, e)) - fatty_distance(i, p - vec2f(0.0, e)));
    return vec3f(fatty_distance(i, p), normalize(slope + vec2f(0.000001, 0.0)));
  }
  var best = 1000.0;
  var facing = vec2f(0.0, 1.0);
  var crossings = 0u;
  var a = body[base + FATTY_RING - 1u].xy;
  for (var j = 0u; j < FATTY_RING; j += 1u) {
    let b = body[base + j].xy;
    let ab = b - a;
    let t = clamp(dot(p - a, ab) / max(dot(ab, ab), 0.00000001), 0.0, 1.0);
    let closest = a + ab * t;
    let d = length(p - closest);
    if (d < best) {
      best = d;
      var outward = normalize(vec2f(ab.y, -ab.x) + vec2f(0.0000001, 0.0));
      if (dot(outward, closest - middle) < 0.0) { outward = -outward; }
      facing = outward;
    }
    if ((a.y > p.y) != (b.y > p.y) && a.x + (p.y - a.y) / (b.y - a.y) * (b.x - a.x) > p.x) { crossings += 1u; }
    a = b;
  }
  return vec3f(select(best, -best, (crossings & 1u) == 1u), facing);
}
fn fatty_body(i: u32, p: vec2f) -> f32 {
  return fatty_skin_at(i, p).x;
}

// How far point p is from the sand, in open space: positive in the water above the floor and inside
// the cavity of a tube, negative in the sand.
fn open_distance(at: vec2f) -> f32 {
  let p = vec2f(wrap_x(at.x), at.y);
  var d = p.y - floor_height(p.x);
  // (the walls of a world that does not wrap round, and the roof of a closed room, are as solid as the floor)
  d = min(d, wall_distance(p));
  // so is a platform
  d = min(d, platform_distance(p));
  // the sack of a fatty is as solid as the floor (its passage and chamber are carved out of it below)
  for (var i = 0u; i < TUBES; i += 1u) {
    // (only its core: its outer layer is soft, see fatty_push)
    if (tube_is_fatty(i)) { d = min(d, fatty_distance(i, p) + @FATTY_SKIN@ + @FATTY_INSET@); }
  }
  // (the cave under the tubes is open too, and so is its tunnel)
  d = max(d, -cave_distance(p));
  for (var i = 0u; i < TUBES; i += 1u) {
    let in_frame = tube_frame(i, p);
    if (abs(in_frame.x - TUBE_A[i].x) > TUBE_A[i].w + 0.12) { continue; }
    // (where a platform hangs over a tube, its passage opens only below its mouth: a tube's line carried up would cut a hole in the platform. Anywhere else the opening is carved a little above
    // the level of its mouth too, where the floor beside it is higher, the lip of the entrance, or the sand there would shut it)
    if (in_frame.y > tube_top(i) + 0.01 && platform_distance(p) < 0.3) { continue; }
    d = max(d, -tube_geometry(i, p, 1.0).cavity);
  }
  return d;
}

// How much room there is across the passage of a tube at p: the half-width of its cavity there, or a big number where p is not in a passage.
fn passage_room(at: vec2f) -> f32 {
  let at_here = vec2f(wrap_x(at.x), at.y);
  var room = 1000.0;
  for (var i = 0u; i < TUBES; i += 1u) {
    let p = tube_frame(i, at_here);
    let a = TUBE_A[i];
    if (abs(p.x - a.x) > a.w + 0.12) { continue; }
    let s = (tube_top(i) - p.y) / a.y;
    if (s <= 0.0 || s >= 1.0) { continue; }
    let w = tube_half_width(i, p.y, 1.0);
    if (abs(p.x - (a.x + TUBE_B[i].x * sin(2.4 * s))) < w + 0.05) { room = min(room, w); }
  }
  return room;
}

// (the pushes of all that is solid, the sand, the fatties, the clits and the rest, are put together in concepts/solids: ground_push; the way sand_push holds a thing in a passage is below)

// The outer layer of a fatty's sack is soft, like fat: a worm goes into it, pushed out only a little, harder the deeper it is (and a thing as small as a bubble is
// not let in). The skin goes in round it: see fatty_update. Under that layer the sack is solid (see open_distance).
fn fatty_push(p: vec2f, radius: f32) -> vec2f {
  var push = vec2f(0.0);
  for (var i = 0u; i < TUBES; i += 1u) {
    if (!tube_is_fatty(i)) { continue; }
    // (what is bumped into is a little inside what is drawn)
    let d = fatty_distance(i, p) + @FATTY_INSET@;
    if (d >= radius || d < -@FATTY_SKIN@) { continue; }
    if (tube_geometry(i, p, 1.0).cavity < 0.04) { continue; }
    let e = 0.004;
    let gradient = vec2f(
      fatty_distance(i, p + vec2f(e, 0.0)) - fatty_distance(i, p - vec2f(e, 0.0)),
      fatty_distance(i, p + vec2f(0.0, e)) - fatty_distance(i, p - vec2f(0.0, e)),
    );
    let deep = radius - d;
    let soft = smoothstep(0.015, 0.025, radius);
    let gain = mix(1.0, mix(@FATTY_GIVE@, @FATTY_STIFF@, smoothstep(0.03, 0.09, deep)), soft);
    push += normalize(gradient + vec2f(0.000001, 0.0)) * min(deep * gain, 0.02);
  }
  return push;
}

// A clit is solid, but gives: what touches it is pushed out of it only a part of the way (it is pushed out of the way by the thing too: see clit_update).
fn clit_push(p: vec2f, radius: f32) -> vec2f {
  var push = vec2f(0.0);
  for (var i = 0u; i < CLITS; i += 1u) {
    let base = CLIT_BASE + i * CLIT_STRIDE;
    if (body[base].x == 0.0 && body[base].y == 0.0) { continue; }
    // (the ones on the walls of the tunnel do not hold a worm back: it goes on past them, and through them, and they only bend aside)
    if (clit_quick(i) > 0.5) { continue; }
    if (length(p - body[base + CLIT_JOINT].xy) > clit_len(i) + radius + 0.05) { continue; }
    // (the head of a sucker does not push it off while it has it, or is bringing it into its mouth: the mouth is for it to go into. What is behind the head still does)
    if (@PLAYER_HEAD@u == 1u && clit_steady(i) < 0.5) {
      let tip = body[base + clit_points(i) - 1u].xy;
      let near_mouth = length(wrap_delta(tip - sucker_mouth())) < 3.0 * @SUCK_REACH@;
      if ((sucker_has_clit(i) || near_mouth) && length(wrap_delta(p - pts[WORM_START].xy)) < 6.0 * @WORM_SEGMENT@ * worm_scale(0u)) { continue; }
    }
    for (var s = 0u; s + 1u < clit_points(i); s += 1u) {
      // (the base of the clit on a breast, its two legs and its first bone, is not solid for the worms: it stands on the areola, and what leans on that is the areola's)
      if (i == @BREAST_CLIT_AT@u && s < 3u) { continue; }
      let bone = clit_bone(s);
      let a = body[base + bone.x].xy;
      let ab = body[base + bone.y].xy - a;
      let t = clamp(dot(p - a, ab) / max(dot(ab, ab), 0.00000001), 0.0, 1.0);
      let away = p - (a + ab * t);
      let d = length(away) - mix(clit_thick(i, bone.x), clit_thick(i, bone.y), t) * @CLIT_CONTACT@ * select(1.0, 0.8, clit_steady(i) > 0.5);
      if (d >= radius) { continue; }
      push += away / max(length(away), 0.00001) * min((radius - d) * 0.6, 0.02);
    }
  }
  return push;
}

fn sand_push(p: vec2f, radius: f32) -> vec2f {
  let d = open_distance(p);
  let wanted = min(radius, 0.55 * passage_room(p));
  if (d >= wanted) { return vec2f(0.0); }
  let e = 0.004;
  let gradient = vec2f(
    open_distance(p + vec2f(e, 0.0)) - open_distance(p - vec2f(e, 0.0)),
    open_distance(p + vec2f(0.0, e)) - open_distance(p - vec2f(0.0, e)),
  );
  // at most a little each time: a thing that is deep in the sand is led out of it, not thrown out of it
  return normalize(gradient + vec2f(0.000001, 0.0)) * min(wanted - d, 0.02);
}
`,Dh=`// The flesh inside a tube: a height field of folds, villi and fine grain, made of value noise, lit as a normal map
// would be (its slope gives the normal), with a wet glint. Pure functions of the position: nothing is stored.
fn flesh_hash(c: vec2f) -> f32 {
  return fract(sin(dot(c, vec2f(127.1, 311.7))) * 43758.5453);
}

fn flesh_noise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(flesh_hash(i), flesh_hash(i + vec2f(1.0, 0.0)), u.x),
    mix(flesh_hash(i + vec2f(0.0, 1.0)), flesh_hash(i + vec2f(1.0, 1.0)), u.x),
    u.y,
  );
}

fn flesh_height(p: vec2f) -> f32 {
  // soft, rounded and slowly crawling: a strongly warped pattern of pillows, never sharp ridges or grain
  let t = params.time;
  let warp = vec2f(flesh_noise(p * 28.0 + vec2f(t * 0.04, 0.0)), flesh_noise(p * 28.0 + vec2f(5.2, 1.3 - t * 0.04))) - 0.5;
  let q = p + warp * 0.03;
  let pillows = 0.5 + 0.5 * sin(q.x * 380.0 + 2.5 * sin(q.y * 120.0)) * sin(q.y * 300.0 + 2.0 * sin(q.x * 140.0));
  let lumps = flesh_noise(q * 110.0);
  return smoothstep(0.0, 1.0, pillows) * 0.6 + lumps * 0.4;
}

// Thin veins: 1 on a vein, 0 off it.
fn flesh_veins(p: vec2f) -> f32 {
  let w = flesh_noise(p * 35.0) - 0.5;
  let line = abs(flesh_noise(p * 24.0 + w * 2.5) - 0.5);
  return 1.0 - smoothstep(0.0, 0.035, line);
}

// How the flesh at p takes the light: a multiplier for its colour (soft folds, red where light goes through the
// thin parts, darker in the hollows and along the veins), and the wet glint to add.
fn flesh_light(p: vec2f) -> vec4f {
  let e = 0.0006;
  let h = flesh_height(p);
  let dx = (flesh_height(p + vec2f(e, 0.0)) - h) / e;
  let dy = (flesh_height(p + vec2f(0.0, e)) - h) / e;
  let n = normalize(vec3f(-dx * 0.025, -dy * 0.025, 1.0));
  let to_light = normalize(vec3f(-0.4, 0.6, 0.7));
  // soft light that wraps round the lumps, as it does in flesh
  let diffuse = clamp((dot(n, to_light) + 0.5) / 1.5, 0.0, 1.0);
  let half_way = normalize(to_light + vec3f(0.0, 0.0, 1.0));
  let facing = clamp(dot(n, half_way), 0.0, 1.0);
  // wet: a tight bright glint on a broad soft sheen
  let glint = pow(facing, 90.0) * 1.4 + pow(facing, 14.0) * 0.18;
  let hollow = 0.6 + 0.6 * h;
  let veins = flesh_veins(p);
  let shade = (0.4 + 0.9 * diffuse) * hollow * (1.0 - 0.35 * veins);
  // the lit, thick parts glow redder, as light does in flesh
  let tint = mix(vec3f(0.9, 0.9, 1.0), vec3f(1.3, 0.75, 0.75), clamp(diffuse * h * 2.0, 0.0, 1.0));
  return vec4f(vec3f(shade) * tint, glint);
}

// The tubes, drawn as a cutaway of the sand: the passage going deep down, the tissue around it made of
// ridges, the big cavity at the end. The cavity swells and shrinks with each breath. The shape is in tube.wgsl. The ribs that line the passage are soft
// fibers, drawn separately, over the cutaway: see rib_shade.
fn tube_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  var col = base;
  for (var i = 0u; i < TUBES; i += 1u) {
    let a = TUBE_A[i];
    let x0 = a.x;
    let depth = a.y;
    let chamber_radius = a.w;
    let in_frame = tube_frame(i, p);
    if (abs(in_frame.x - x0) > chamber_radius + 0.12) { continue; }
    let top = tube_top(i);
    if (in_frame.y > top + 0.1 || in_frame.y < top - depth - chamber_radius - 0.05) { continue; }

    let g = tube_geometry(i, p, 1.0);
    // only what is under the sand's surface
    // (a tube's passage shows only under the floor; a fatty's, only inside its sack)
    var ground = p.y - floor_height(p.x);
    if (WORLD_ROOM > 0.5) { ground = min(ground, wall_distance(p)); }
    var under = smoothstep(-px, px, 0.003 - ground);
    if (tube_is_fatty(i)) { under = smoothstep(-px, px, -fatty_body(i, p)); }

    let tissue_cover = smoothstep(px, -px, g.tissue) * under;
    if (tissue_cover > 0.0) {
      let deep = clamp(-g.tissue / @TUBE_WALL@, 0.0, 1.0);
      var tissue = mix(vec3f(0.50, 0.22, 0.30), vec3f(0.88, 0.52, 0.56), 0.2 + 0.8 * g.ridge);
      tissue = tissue * (0.68 + 0.32 * smoothstep(0.0, 0.5, deep));
      col = mix(col, tissue, tissue_cover);
    }
    let cavity_cover = smoothstep(px, -px, g.cavity) * under;
    if (cavity_cover > 0.0) {
      // the passage is dark and wet, a little lighter at its walls; the cavity darkest in the middle,
      // lighter and glossy near its membrane
      let wet = smoothstep(-0.006, 0.0, g.cavity);
      let passage_color = mix(vec3f(0.03, 0.01, 0.03), vec3f(0.26, 0.09, 0.17), wet);
      // the chamber is of one flesh all over, a little lighter and glossier towards its membrane; no dark blot in the middle
      let glow = smoothstep(0.5, 1.0, g.chamber_r);
      let chamber_color = mix(vec3f(0.19, 0.065, 0.13), vec3f(0.30, 0.10, 0.20), glow) + vec3f(0.05, 0.02, 0.03) * smoothstep(0.7, 1.0, glow) * (0.5 + 0.5 * g.breath);
      // the passage turns into the cavity smoothly, colour and all
      let inside = mix(chamber_color, passage_color, smoothstep(0.9, 1.5, g.chamber_r));
      // the flesh: the same colour, but with a relief, and wet glints where the wall is alive
      // (a fatty swims: its flesh is carried with it, so the pattern is looked up in its own frame, not in the world's)
      let flesh = flesh_light(select(p, in_frame - vec2f(x0, top), tube_is_fatty(i)));
      let lively = 0.35 + 0.65 * max(wet * (1.0 - smoothstep(0.9, 1.5, g.chamber_r)), 0.5 + 0.5 * glow);
      // the passage is dark, and a texture on dark does not show: so there it is lit from its own colour, most at the
      // entrance, where the light of the day gets in, and less and less down the tube
      let in_passage = smoothstep(0.9, 1.5, g.chamber_r);
      let along = clamp((top - in_frame.y) / depth, 0.0, 1.0);
      let lit_by_mouth = in_passage * (1.0 - smoothstep(0.0, 0.85, along));
      let lift = vec3f(0.30, 0.11, 0.18) * (0.35 + 0.65 * lit_by_mouth) * in_passage;
      let textured = (inside + lift) * flesh.xyz + vec3f(0.9, 0.55, 0.6) * flesh.w * (0.5 * lively + 0.5 * lit_by_mouth);
      col = mix(col, textured, cavity_cover);
    }
  }
  return col;
}

// The hairs that line the tubes: a thick lining of fine, soft hairs like the algae, drawn as the algae
// are, but in flesh colour and over the cutaway of the sand, where they are rooted. They are the
// fibers after the algae, the ribs of tube 0 first, then of tube 1, and so on. Only the hairs of a
// pixel's bin are looked at.
fn rib_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  var col = base;
  // the hairs are in the tubes and a little way out of their mouths: anywhere else there is nothing to look for (and most of the screen is anywhere else)
  var near_tube = false;
  for (var i = 0u; i < TUBES; i += 1u) {
    let in_frame = tube_frame(i, p);
    let top = tube_top(i);
    if (abs(in_frame.x - TUBE_A[i].x) <= TUBE_A[i].w + 0.2 && in_frame.y <= top + 0.2 && in_frame.y >= top - TUBE_A[i].y - TUBE_A[i].w - 0.1) { near_tube = true; }
  }
  // (and in the passage of the anglerfish)
  let fish_at = angler_pose(params.time).xy;
  if (abs(wrap_dx(p.x - fish_at.x)) < 0.26 * @ANGLER_SIZE@ && abs(p.y - fish_at.y) < 0.26 * @ANGLER_SIZE@) { near_tube = true; }
  if (!near_tube) { return col; }
  // only the fibers in this pixel's bin, and of them the ribs, which come after the algae
  let bin = bin_of(p);
  let count = u32(scal[bin]);
  for (var n = 0u; n < count; n += 1u) {
    let f = u32(scal[bin + 1u + n]);
    if (f < ALGAE_N || f >= RIB_END) { continue; }
    let b = f * SEGS;
    let box = BOX_BASE + 4u * f;
    if (p.x < scal[box] || p.x > scal[box + 2u] || p.y < scal[box + 1u] || p.y > scal[box + 3u]) { continue; }
    for (var j = 1u; j < SEGS; j += 1u) {
      let seg_start = pts[b + j - 1u].xy;
      let seg_end = pts[b + j].xy;
      let t = f32(j) / f32(SEGS - 1u);
      let rad = mix(0.0075, 0.004, t);
      let pa = p - seg_start;
      let ba = seg_end - seg_start;
      let h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
      let d = length(pa - ba * h) - rad;
      let cover = smoothstep(px, -px, d);
      if (cover > 0.0) {
        let tone = mix(vec3f(0.50, 0.22, 0.30), vec3f(0.88, 0.52, 0.56), 0.35 + 0.4 * t);
        let edge = smoothstep(-rad, 0.0, d);
        col = mix(col, tone * (1.0 - 0.35 * edge), cover);
      }
    }
  }
  return col;
}
`,Uh=`// The clit: flesh that fills with blood, drawn round its chain of points (clit.shared.wgsl), as it is bent now: a shaft and a round tip. Its fullness (0 to 1) makes it
// longer, thicker and redder. It is lit as a round thing: bright along one side with a glossy streak, a shine on the tip,
// and a soft shadow where it joins the skin. No outline: its edge is only a little darker, where it turns away.
fn clit_shade(p: vec2f, base: vec3f, px: f32) -> vec3f { return clit_draw(p, base, px, 0u).rgb; }

// The rod of the anglerfish is drawn after the fish, over its head: its base lies on the head, in front of it.
fn clit_rod_shade(p: vec2f, base: vec3f, px: f32) -> vec3f { return clit_draw(p, base, px, 1u).rgb; }

// The clit on the breast of the fourth world is drawn on a canvas of its own, over the breasts (which are a canvas over the pond): by itself, on nothing, as colour already multiplied by its alpha, and its alpha.
fn clit_breast_shade(p: vec2f, px: f32) -> vec4f { return clit_draw(p, vec3f(0.0), px, 2u); }

// \`mode\`: 0 the clits that are drawn with the pond, 1 the rod of the anglerfish, 2 the clit on the breast. The last of the result is how much of the point is covered (what the clits drawn over \`base\` cover of it).
fn clit_draw(p: vec2f, base: vec3f, px: f32, mode: u32) -> vec4f {
  var col = base;
  var alpha = 0.0;
  for (var i = 0u; i < CLITS; i += 1u) {
    if (!clit_active(i)) { continue; }
    let own = select(select(0u, 1u, clit_steady(i) > 0.5), 2u, i == @BREAST_CLIT_AT@u);
    if (own != mode) { continue; }
    let slot = CLIT_BASE + i * CLIT_STRIDE;
    if (length(p - clit_root_at(i)) > clit_len(i) + 0.06) { continue; }
    // its points, as they are now (or, before it has been moved at all, at rest)
    let used = clit_points(i);
    var pt: array<vec2f, @CLIT_POINTS@u>;
    for (var k = 0u; k < used; k += 1u) {
      pt[k] = body[slot + k].xy;
      if (body[slot].x == 0.0 && body[slot].y == 0.0) { pt[k] = clit_home(i, k); }
    }
    // (the clit on a breast is drawn where the breast is now: the page puts its feet on the breast every frame, and the pond's step is a little behind it, so that the whole of it is carried by what the feet have gone, and the feet are
    // exactly where they are put, and it does not lag behind the breast, or swing on it)
    if (own == 2u) {
      let carried = 0.5 * (clit_foot_at(i, 0u) + clit_foot_at(i, 1u)) - 0.5 * (pt[0] + pt[1]);
      for (var k = 0u; k < used; k += 1u) { pt[k] = pt[k] + carried; }
      pt[0] = clit_foot_at(i, 0u);
      pt[1] = clit_foot_at(i, 1u);
    }
    let full = clit_full(i);
    let wid = clit_wid(i);
    let tip_r = CLIT_TIP * wid;
    let len = clit_len(i);
    let chain_end = pt[used - 1u];
    let chain_dir = normalize(pt[used - 1u] - pt[used - 2u]);

    // how far it is from its bones, and what they are like there (how far along it from the junction, which way it runs, how far to the side of it): the nearest bone, but where two
    // are almost as near (on the inside of a bend, or where the legs meet the shaft) their values are blended, so that there is no seam where it passes from one to the other
    var best = 1000.0;
    for (var s = 0u; s + 1u < used; s += 1u) {
      let bone = clit_bone(s);
      let a = pt[bone.x];
      let thick_a = clit_thick(i, bone.x);
      let ab = pt[bone.y] - a;
      let t = clamp(dot(p - a, ab) / max(dot(ab, ab), 0.00000001), 0.0, 1.0);
      best = min(best, length(p - (a + ab * t)) - mix(thick_a, clit_thick(i, bone.y), t));
    }
    var along_len = 0.0;
    var dir = vec2f(0.0);
    var across = 0.0;
    var weights = 0.0;
    // (how far along from the junction: the legs run back from it, so there it is negative; on the shaft it is the length of the bones before)
    var shaft_so_far = 0.0;
    for (var s = 0u; s + 1u < used; s += 1u) {
      let bone = clit_bone(s);
      let a = pt[bone.x];
      let thick_a = clit_thick(i, bone.x);
      let ab = pt[bone.y] - a;
      let t = clamp(dot(p - a, ab) / max(dot(ab, ab), 0.00000001), 0.0, 1.0);
      let away = p - (a + ab * t);
      let thick = mix(thick_a, clit_thick(i, bone.y), t);
      let along_here = normalize(ab);
      let weight = exp(-(length(away) - thick - best) / (0.5 * clit_wid(i)));
      let bone_len = length(ab);
      if (s < 2u) {
        along_len += weight * (-(1.0 - t) * bone_len);
      } else {
        along_len += weight * (shaft_so_far + t * bone_len);
        shaft_so_far += bone_len;
      }
      dir += weight * along_here;
      across += weight * dot(away, vec2f(-along_here.y, along_here.x)) / thick;
      weights += weight;
    }
    along_len = along_len / weights;
    dir = normalize(dir);
    across = clamp(across / weights, -1.0, 1.0);
    // the round tip, a true circle at the end of the chain, joined to the shaft smoothly
    let tip_q = p - chain_end;
    let tip = length(tip_q) - tip_r;
    let sk = 0.35 * wid;
    // The skirt: the base of the clit, a low cap on the surface: a short chord of a larger circle, the chord along the edge of what it grows from (the line of the feet, going a little into it, by the legs'
    // reach) and the arc bulging out over the foot of the shaft, as far as the junction at most, and no more than three quarters of the half width of the chord
    let joint = pt[CLIT_JOINT];
    let to_skin = normalize(0.5 * (pt[0] + pt[1]) - joint + vec2f(0.0000001, 0.0));
    let local = vec2f(dot(p - joint, vec2f(-to_skin.y, to_skin.x)), dot(p - joint, to_skin));
    let feet_at = 0.5 * (dot(pt[0] - joint, to_skin) + dot(pt[1] - joint, to_skin));
    let half_chord = 0.5 * length(pt[0] - pt[1]) + clit_thick(i, 0u);
    // (the clit on a breast has a rounded base, as a nipple has, nearly a half circle on its chord: it is round at the bottom, and not cut off flat)
    let round_base = own == 2u;
    let sagitta = max(min(feet_at, select(0.75, 0.95, round_base) * half_chord), 0.002);
    let cap_r = (half_chord * half_chord + sagitta * sagitta) / (2.0 * sagitta);
    let cap_centre = vec2f(0.0, feet_at - sagitta + cap_r);
    // (the chord is put a little into what it grows from, so that the base lies over its edge)
    let chord_at = feet_at + select(2.5 * @CLIT_LEG_REACH@, 0.7 * half_chord, round_base);
    var skirt = max(length(local - cap_centre) - cap_r, local.y - chord_at);
    // (the base of the clit on a breast is round on the other side too: it bulges out of the chord towards what it grows from, as the foot of a nipple does, an oval that goes from the shaft to a rounded end over the areola)
    var fade_from = feet_at;
    if (round_base) {
      let out_bulge = 0.7 * half_chord;
      let semi_y = 0.5 * (sagitta + out_bulge);
      let mid_y = feet_at + 0.5 * (out_bulge - sagitta);
      skirt = (length(vec2f(local.x / half_chord, (local.y - mid_y) / semi_y)) - 1.0) * min(half_chord, semi_y);
      fade_from = feet_at + out_bulge * 0.7;
    }
    var d = -log(exp(-min(best, skirt) / sk) + exp(-tip / sk)) * sk;
    // its edge is crisp all round, and where the legs are fixed to the surface the skirt is a round patch over it, in front of it, whole and not faded (as the areola of a nipple is a round mound on the breast): it does not
    // go into the surface but lies on it, and covers a little of it
    var sack_d = platform_distance(p);
    if (clit_host(i) >= 0.0) { sack_d = fatty_skin_at(u32(clit_host(i)), p).x; }
    // (the base fades through its alpha into what it grows from, evenly along the chord: by how far past the line of the feet a point is and nothing else, so that the edge of the fade is a straight clean line
    // and not a patchwork of where the cap or the shaft is the nearer; the shaft is on the other side of the junction, and keeps its whole alpha)
    let rooted = 1.0 - smoothstep(select(feet_at, fade_from, round_base), chord_at, local.y);
    let cover = smoothstep(px, -px, d) * rooted;
    // (the patch lies on the surface: a soft shadow on the surface round its edge, where it is over the surface, and not in the water)
    let on_surface = select(1.0 - smoothstep(-0.004, 0.004, sack_d), 1.0, mode > 0u);
    let shadow = 0.3 * on_surface * (1.0 - smoothstep(0.0, 0.012, skirt)) * smoothstep(-px, px, d) * (1.0 - cover) * rooted;
    col = col * (1.0 - shadow);
    alpha = alpha + shadow * (1.0 - alpha);
    if (cover <= 0.0) { continue; }

    // on the tip, or on the shaft
    // (the tip is the half of its ball that is past its middle: the rounded end of the shaft's own shape is the same circle, so which of the two is nearer would say nothing)
    // (and only near the tip itself: a plain half plane would take for the tip every point of the clit that lies behind its end, when it is bent round on itself, as the rod of the anglerfish is)
    let on_tip = dot(p - chain_end, chain_dir) > 0.0 && length(p - chain_end) < 1.6 * tip_r + 0.004;
    var local_dir = dir;
    // The skirt, the base of the clit where the legs meet it, is not a bone: past the bones' own width \`across\` is only +1 or -1, and so the cap was shaded as the very edge of a bone, flat and a deeper, redder colour of its own,
    // with a seam where it meets the shaft. It is shaded as round as the rest instead: by how far inside the whole shape the point is (its edge is dark and thin, its middle full), from the side that it is on.
    let inside_d = clamp(-d / (0.9 * wid), 0.0, 1.0);
    let side_sign = select(select(-1.0, 1.0, local.x >= 0.0), select(-1.0, 1.0, across >= 0.0), best < 0.0);
    let skirt_share = smoothstep(0.0, 0.3 * wid, best - skirt);
    var round_across = mix(across, side_sign * (1.0 - inside_d), skirt_share);
    var tip_u = 0.0;
    var tip_v = 0.0;
    var round_along = 0.0;
    let tip_side = vec2f(-chain_dir.y, chain_dir.x);
    if (on_tip) {
      local_dir = chain_dir;
      tip_u = dot(tip_q, chain_dir) / tip_r;
      tip_v = dot(tip_q, tip_side) / tip_r;
      round_across = clamp(tip_v, -1.0, 1.0);
      // (past the equator it rounds off in the other way too, as a ball does, and does not end as a cylinder cut straight across)
      round_along = clamp(tip_u, 0.0, 1.0);
    }
    let height = sqrt(max(1.0 - round_across * round_across - round_along * round_along, 0.0));
    // where on the flesh this is, in the world's units: along it from the root, and across it (as on the worm's head, which it is made like)
    var cu = along_len;
    var cv = round_across * wid;
    // (how much of the relief is shown: all of it on the shaft; on the tip it dies away towards the very end, where the lines meet and would be too close together to see)
    var relief_share = 1.0;
    var groove_share = 1.0;
    // the lines of the grooves: along the shaft they run its length; on the tip they are rays from its very end, round it
    var groove_c = cv / 0.005 + (skin_noise(vec2f(cu * 60.0, cv * 30.0)) - 0.5) * 0.9;
    if (on_tip) {
      // the tip is a ball: along it is the way round it from its equator, and across it is the angle round its axis (as a length at the equator), so that the lines
      // of the relief run along it and meet at its very end, and do not run through it side by side
      let ring = sqrt(max(1.0 - tip_u * tip_u, 0.0001));
      cu = shaft_so_far + tip_r * asin(clamp(tip_u, -1.0, 1.0));
      cv = tip_r * asin(clamp(tip_v / ring, -1.0, 1.0));
      // the rays: from the end of the tip, at the angle round it (0 straight back along the shaft), the way the lines of a palm run out from a point; none right at the
      // end, where they would crowd together, and none out at the edge of the tip, where the shaft's own lines take over
      let from_end = tip_q - chain_dir * tip_r;
      let rho = length(from_end) / tip_r;
      let angle = atan2(dot(from_end, tip_side), -dot(from_end, chain_dir));
      groove_c = angle * 9.0 + (skin_noise(vec2f(angle * 7.0, rho * 5.0)) - 0.5) * 0.9;
      groove_share = smoothstep(0.1, 0.45, rho) * (1.0 - smoothstep(1.2, 1.5, rho));
      relief_share = smoothstep(0.35, 0.85, ring);
    }
    // the relief, a normal map: the worm's skin, and fine grooves running the length of it, like the lines of its head, fainter on a full one, where it is stretched tight
    let groove_id = floor(groove_c);
    let groove_at = 0.5 + (skin_hash(vec2f(groove_id, 4.1)) - 0.5) * 0.5;
    let groove = (1.0 - smoothstep(0.05, 0.16, abs(fract(groove_c) - groove_at))) * (0.6 + 0.4 * skin_noise(vec2f(groove_id, select(cu * 40.0, groove_c * 3.0, on_tip)))) * groove_share;
    let rel = 0.0006;
    let h0 = skin_height(cu, cv) - 0.2 * groove * mix(1.0, 0.5, full);
    let h_u = skin_height(cu + rel, cv) - 0.2 * groove * mix(1.0, 0.5, full);
    let h_v = skin_height(cu, cv + rel) - 0.2 * groove * mix(1.0, 0.5, full);
    let bump_u = (h_u - h0) / rel * relief_share;
    let bump_v = (h_v - h0) / rel * relief_share;
    let n = normalize(vec3f(round_across * 0.85 - bump_v * 0.0007, round_along * 0.85 - bump_u * 0.0007, 0.45 + 0.55 * height));
    // light from the upper left, turned into the frame of this part
    let side = vec2f(-local_dir.y, local_dir.x);
    let light = normalize(vec3f(dot(vec2f(-0.45, 0.6), side), dot(vec2f(-0.45, 0.6), local_dir), 0.7));
    let lit = clamp(dot(n, light) * 0.7 + 0.45, 0.0, 1.0);
    // the colour of the worm's head: beetroot, deeper in the middle of the roundness and lighter at its edges; empty, it is paler and redder, the colour of flesh, not of skin
    var deep = mix(vec3f(0.55, 0.19, 0.22), vec3f(0.46, 0.13, 0.26), full);
    var light_tone = mix(vec3f(0.86, 0.40, 0.38), vec3f(0.74, 0.28, 0.41), full);
    // (the rod of the anglerfish, at its fullest, is a dark burgundy, the colour of flesh full of blood: from its pale flesh to that, and not to a bright red)
    if (clit_steady(i) > 0.5) {
      deep = mix(vec3f(0.55, 0.19, 0.22), vec3f(0.30, 0.03, 0.09), full);
      light_tone = mix(vec3f(0.86, 0.40, 0.38), vec3f(0.55, 0.10, 0.17), full);
    }
    let inward = smoothstep(0.0, 1.0, height);
    var flesh = mix(deep, light_tone, inward);
    flesh = flesh * (0.84 + 0.3 * lit * (1.0 - 0.5 * inward)) + vec3f(0.55, 0.38, 0.42) * pow(lit, 6.0) * 0.12 * (1.0 - inward);
    // the grooves are a little darker, and the relief shades the flesh
    flesh = flesh * (1.0 - 0.16 * groove);
    flesh = flesh * (0.88 + 0.24 * clamp(0.5 + 0.9 * dot(normalize(vec2f(-bump_v, -bump_u) + vec2f(0.00001, 0.0)) * min(length(vec2f(bump_u, bump_v)) * 0.0007, 1.0), light.xy), 0.0, 1.2));
    // light shining through the thin edge: warmer and redder
    flesh += vec3f(0.14, 0.03, 0.03) * (1.0 - smoothstep(0.0, 0.35, inward)) * lit;
    // the wet glint, as on the worm: from the tilt of the normal; fainter when it is limp
    let facing = clamp(dot(n, normalize(light + vec3f(0.0, 0.0, 1.0))), 0.0, 1.0);
    let glint = (pow(facing, 40.0) * 0.18 + pow(facing, 8.0) * 0.07) * mix(0.5, 1.0, full);
    flesh += vec3f(1.0, 0.85, 0.85) * glint * 2.2;
    col = mix(col, flesh, cover);
    alpha = alpha + cover * (1.0 - alpha);
  }
  return vec4f(col, alpha);
}
`,jh=`// How far p is from platform i (a rounded box, negative inside), and from the nearest one of all of them (far when there are none).
fn platform_distance_of(i: u32, p: vec2f) -> f32 {
  let a = PLATFORM[i];
  let q = abs(p - a.xy) - (a.zw - vec2f(PLATFORM_ROUND));
  return length(max(q, vec2f(0.0))) + min(max(q.x, q.y), 0.0) - PLATFORM_ROUND;
}

fn platform_distance(p: vec2f) -> f32 {
  var d = 1000.0;
  for (var i = 0u; i < PLATFORMS; i += 1u) { d = min(d, platform_distance_of(i, p)); }
  return d;
}
`,Gh=`// The platforms: slabs of flesh in the water, drawn as skin: lit from above, darker on the underside and at the rim, with fine grain.
fn platform_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  var col = base;
  for (var i = 0u; i < PLATFORMS; i += 1u) {
    let a = PLATFORM[i];
    if (abs(p.x - a.x) > a.z + 0.05 || abs(p.y - a.y) > a.w + 0.05) { continue; }
    let d = platform_distance_of(i, p);
    let cover = smoothstep(px, -px, d);
    if (cover <= 0.0) { continue; }
    let e = 0.004;
    let normal = normalize(vec2f(
      platform_distance_of(i, p + vec2f(e, 0.0)) - platform_distance_of(i, p - vec2f(e, 0.0)),
      platform_distance_of(i, p + vec2f(0.0, e)) - platform_distance_of(i, p - vec2f(0.0, e)),
    ) + vec2f(0.000001, 0.0));
    let roundness = clamp(-d / (0.5 * a.w), 0.0, 1.0);
    let facing = normalize(vec3f(normal * (1.0 - roundness * roundness), 0.35 + 0.65 * roundness));
    let light = normalize(vec3f(-0.4, 0.7, 0.6));
    let diffuse = clamp(dot(facing, light) * 0.6 + 0.5, 0.0, 1.0);
    let grain = flesh_noise(p * 70.0) - 0.5;
    var skin = mix(vec3f(0.74, 0.52, 0.46), vec3f(0.90, 0.70, 0.60), diffuse);
    skin = skin * (1.0 + 0.08 * grain);
    skin = mix(skin, vec3f(0.55, 0.30, 0.30), 0.5 * smoothstep(-0.03, 0.0, d));
    col = mix(col, skin, cover);
  }
  return col;
}
`,Hh=`// The clit is a skeleton of points that moves (see clit_update): two legs that are fixed to the surface a little way apart and meet in one point, the junction, and from the
// junction on, away from the legs, the shaft: a few more points, the last of them the middle of its round tip. So its points are: 0 and 1 the feet of the legs (on the skin: they
// do not move except with it), 2 the junction, and 3 to the last the shaft. Its state is in the body data after the fatties' skins: for each clit CLIT_POINTS vec4, (where a point
// is, how fast it is going), and one for how full it is. Here is what the update, the drawing and what bumps into it all need: how long and thick it is, where its points are at
// rest, and how thick it is along the skeleton.
const CLIT_POINTS: u32 = @CLIT_POINTS@u;
// (after its points, one more vec4 for each clit: how full it is, and how long ago a worm last pressed on it)
const CLIT_STRIDE: u32 = CLIT_POINTS + 1u;
const CLIT_TIP: f32 = 1.12;
const CLIT_BASE: u32 = FATTY_BASE + CLIT_FATTIES * FATTY_RING;
// The point where the legs meet. A clit has CLIT_POINTS of room for its points, but uses clit_points(i) of them: its feet, the junction, and one for each segment of its shaft; and it has
// one bone fewer than points: the two legs, then one for each segment.
const CLIT_JOINT: u32 = 2u;

// The two points that bone s joins: the first two bones are the legs (each foot to the junction), the others run along the shaft.
fn clit_bone(s: u32) -> vec2u {
  if (s == 0u) { return vec2u(0u, CLIT_JOINT); }
  if (s == 1u) { return vec2u(1u, CLIT_JOINT); }
  return vec2u(s, s + 1u);
}

// How full clit i is now, 0 to 1: it is state, kept by clit_update, which fills it while a worm presses on it and, a while after that stops, lets it empty.
fn clit_full(i: u32) -> f32 {
  // (some are held at the fullness they are made with, and nothing changes it)
  if (clit_held(i) > 0.5) { return clamp(clit_b(i).z, 0.0, 1.0); }
  return clamp(body[CLIT_BASE + i * CLIT_STRIDE + CLIT_POINTS].x, 0.0, 1.0);
}

// How full it is as far as its length and shape go: the same as clit_full, but for a steady one (the anglerfish's rod) always full, so it keeps its length, and stands, and only its
// thickness and its colour go with how full it is.
fn clit_shape_full(i: u32) -> f32 {
  return select(clit_full(i), 1.0, clit_steady(i) > 0.5);
}

// How long (to the end of the tip) and how wide (the shaft's half width) clit i is now: the fuller it is, the more of both.
fn clit_len(i: u32) -> f32 {
  // (a steady one, the rod of the anglerfish, keeps its length, whatever it is doing, and only twitches shorter for a moment when the fish spits the worm out)
  let rod = 1.0;
  return clit_b(i).x * mix(select(0.15, 0.55, clit_quick(i) > 0.5), 1.0, clit_shape_full(i)) * (1.0 - 0.04 * clit_squeeze(i)) * rod;
}

// How far the rod is drawn in by the spit, 0 to 1 (kept by clit_update in \`scal\`, see angler.shared.wgsl).
fn clit_shrink(i: u32) -> f32 {
  return clamp(scal[ANGLER_BASE + 6u], 0.0, 1.0);
}

// A twitch of the rod, 0 to 1: it comes quickly, at the moment the fish spits the worm out, and goes more slowly. It is its swelling that twitches (it is thicker for a moment), not its length. Its age is kept (plus one: 0 is none yet).
fn clit_twitch(i: u32) -> f32 {
  let kept = body[CLIT_BASE + i * CLIT_STRIDE + CLIT_POINTS].z;
  if (kept < 0.5) { return 0.0; }
  let age = kept - 1.0;
  return select(max(1.0 - (age - 0.08) / 0.3, 0.0), age / 0.08, age < 0.08);
}
fn clit_wid(i: u32) -> f32 {
  // (a steady one, the rod of the anglerfish, swells from a thin one, empty, to a much thicker one, full: a fifth less thick than the others are when full)
  return clit_b(i).y * mix(select(select(0.5, 0.7, clit_quick(i) > 0.5), 0.4, clit_steady(i) > 0.5), select(1.0, 0.8, clit_steady(i) > 0.5), clit_full(i)) * (1.0 + 0.1 * clit_squeeze(i)) * select(1.0 + mix(0.2, 0.6, body[CLIT_BASE + i * CLIT_STRIDE + CLIT_POINTS].w) * clit_twitch(i), 1.0 + 0.07 * clit_twitch(i), clit_steady(i) > 0.5);
}

// How far the junction is from the skin: the fuller it is, the more.
fn clit_leg_height(i: u32) -> f32 {
  return clit_leg_base(i) * mix(0.6, 1.0, clit_shape_full(i));
}

// Which way clit i stands at rest: away from its legs, as it was set.
fn clit_dir(i: u32) -> vec2f {
  return clit_dir_at(i);
}
// How much clit i is curled over, to one side or the other, at its squirt: each way its own, by chance, and different at each squirt. The age of its squirt is that of its twitch.
fn clit_curl(i: u32) -> f32 {
  let kept = body[CLIT_BASE + i * CLIT_STRIDE + CLIT_POINTS].z;
  if (kept < 0.5 || clit_steady(i) > 0.5 || clit_quick(i) < 0.5) { return 0.0; }
  let age = kept - 1.0;
  let strength = smoothstep(0.0, 0.12, age) * (1.0 - smoothstep(0.7, 1.5, age));
  let seed = fract(sin(f32(i) * 12.9898 + floor((params.time - age) * 10.0) * 78.233) * 43758.5453);
  return mix(0.3, 1.4, body[CLIT_BASE + i * CLIT_STRIDE + CLIT_POINTS].w) * (2.0 * seed - 1.0) * strength;
}
// How it curves at rest: more when it is limp.
fn clit_curve(i: u32) -> f32 {
  // (a steady one, the rod of the anglerfish, straightens as it fills: empty it is limp, and arched more; its arch goes out of it as it fills, down to a fifth)
  if (clit_steady(i) > 0.5) { return clit_b(i).w * mix(1.5, 0.2, clit_full(i)); }
  return clit_b(i).w * (1.0 + 0.6 * (1.0 - clit_shape_full(i))) + clit_curl(i);
}

// How long the shaft is, from the junction to the middle of the tip.
fn clit_shaft_length(i: u32) -> f32 {
  return max(clit_len(i) - CLIT_TIP * clit_wid(i) - clit_leg_height(i), 0.02);
}

// Where point k of clit i is at rest. The feet are on the skin, where they were put (the fuller it is, the further apart: the width of the base of the clit is made of how far
// apart they are and how thick the legs are); the junction is off the skin, over the middle of them; and the shaft goes on from it, away from the legs, leaning over more and
// more towards the tip.
fn clit_home(i: u32, k: u32) -> vec2f {
  let root = clit_root_at(i);
  if (k < 2u) {
    return root + (clit_foot_at(i, k) - root) * (clit_spread_scale(i) * mix(0.5, 1.0, clit_full(i)));
  }
  let len = clit_len(i);
  let dir = clit_dir(i);
  let side = vec2f(-dir.y, dir.x);
  // (a steady one, the rod of the anglerfish, is bent along a circle: empty, in a half circle, rising and arching over and coming down; it stays so, however full it is)
  if (clit_steady(i) > 0.5) {
    let turn = 3.1415927;
    let phi = turn * f32(k - CLIT_JOINT) / f32(clit_segments(i));
    return root + dir * clit_leg_height(i) + (clit_shaft_length(i) / turn) * (sin(phi) * dir - (1.0 - cos(phi)) * side);
  }
  let s = clit_leg_height(i) + clit_shaft_length(i) * f32(k - CLIT_JOINT) / f32(clit_segments(i));
  return root + dir * s + side * (clit_curve(i) * len * (s / len) * (s / len));
}

// How much narrower than at rest the clit is while the sucker has hold of it, as it is drawn out: to 80% of its width at the most, by the beat, the same function as the nipple's and the tube's (see worm_head_pulse).
fn clit_narrow(i: u32) -> f32 {
  if (!sucker_has_clit(i)) { return 1.0; }
  return 1.0 - 0.2 * worm_head_pulse(0u);
}

// Half its thickness at point k: the legs thin, the junction and the shaft as thick as it is, narrowing a little towards the tip, and the round tip at the end.
fn clit_thick(i: u32, k: u32) -> f32 {
  let len = clit_len(i);
  let wid = clit_wid(i);
  if (k < 2u) { return wid * @CLIT_LEG_WIDTH@; }
  if (k == clit_points(i) - 1u) { return CLIT_TIP * wid * clit_narrow(i); }
  let tip_at = len - CLIT_TIP * wid;
  let s = clit_leg_height(i) + clit_shaft_length(i) * f32(k - CLIT_JOINT) / f32(clit_segments(i));
  return wid * mix(1.0, 0.85, smoothstep(0.3 * len, tip_at, s)) * clit_narrow(i);
}
`,Ph=`// A clit holds its shape: its skeleton (see clit.shared.wgsl) is two legs, fixed to the surface at their feet, that meet in the junction, and from there the shaft. The junction is drawn back
// to where it is at rest (the legs' stiffness) and its legs keep their length (how stiff they are); the points of the shaft are drawn back to their places (the shaft's stiffness), more at
// its root than towards its tip, slowed, with the lengths between them kept and the bending resisted. So it is springy: a worm bends it, and it comes back. The worms push the points out
// of their way, and are pushed out by it in turn (clit_push).
@compute @workgroup_size(1)
fn clit_update(@builtin(workgroup_id) wid: vec3u) {
  let i = wid.x;
  let base = CLIT_BASE + i * CLIT_STRIDE;
  // (a clit uses as many points as it has segments, and three more; the room is for the most)
  let n = clit_points(i);
  // (a place that has no clit in it, yet: nothing there)
  if (!clit_active(i)) {
    for (var k = 0u; k <= CLIT_POINTS; k += 1u) { body[base + k] = vec4f(0.0); }
    return;
  }
  // It is fixed to the sack: where the skin is by its feet is pushed in, or bulges, so is the whole of the clit's rest shape (the skin's points near it, how far each is
  // from where it is at rest, weighted by how near it is)
  // (a clit that grows from a platform has no sack to follow)
  let has_sack = clit_host(i) >= 0.0;
  let sack = u32(max(clit_host(i), 0.0));
  let ring = fatty_slot(sack);
  var shift = vec2f(0.0);
  var shift_weight = 0.0;
  for (var j = 0u; j < FATTY_RING; j += 1u) {
    if (!has_sack) { break; }
    let rest = fatty_ring_home(sack, j);
    let at = body[ring + j].xy;
    if (at.x == 0.0 && at.y == 0.0) { continue; }
    let r = length(rest - clit_root_at(i));
    let weight = exp(-r * r / (0.05 * 0.05));
    shift += (at - rest) * weight;
    shift_weight += weight;
  }
  shift = shift / max(shift_weight, 0.0001) * min(shift_weight, 1.0);

  // how full it is, and how long ago a worm last pressed on it
  let state = body[base + CLIT_POINTS];
  var fullness = clamp(state.x, 0.0, 1.0);
  var since_pressed = state.y;
  var pressed = false;
  let full = clit_shape_full(i);
  // (a steady one, the rod of the anglerfish, keeps its shape but is soft: it gives way to a touch much more, and is felt from a little further off, and fills faster)
  let steady = clit_steady(i) > 0.5;
  // (it goes back to its shape strongly when nothing presses on it, and gives way readily to a press: see the shove below, which is more for it)
  let soft = select(select(1.0, 1.5, clit_quick(i) > 0.5), 10.0, steady);
  // (the angles between its segments are kept to their shape more than its points are kept to their places: it gives way to a worm and goes back to the bend it was made with)
  let soft_bend = select(select(1.0, 2.5, clit_quick(i) > 0.5), 24.0, steady);
  let touch_margin = 0.0;
  // (the rod's collision is a little smaller than what is drawn, a fifth less, and it grows as the rod swells, for it goes with its thickness)
  let contact = @CLIT_CONTACT@ * select(1.0, 0.8, steady);
  // (and empty it is limp: it sags a little, which goes as it fills)
  let sag = select(0.0, 0.1, steady);
  // Each point of the shaft is held to its place by a spring of its own, so the more points there are, the more springs in all, and the stiffer the shaft: so what each of them holds,
  // and how hard the bending is resisted, is shared out by how many segments there are, as against the usual three, and the stiffness is the same whatever the number.
  let share = 3.0 / f32(clit_segments(i));

  var chain: array<vec2f, @CLIT_POINTS@u>;
  var home: array<vec2f, @CLIT_POINTS@u>;
  var was: array<vec2f, @CLIT_POINTS@u>;
  for (var k = 0u; k < n; k += 1u) {
    home[k] = clit_home(i, k) + shift;
    let old = body[base + k];
    var at = old.xy;
    var v = old.zw;
    if (old.x == 0.0 && old.y == 0.0) {
      at = home[k];
      v = vec2f(0.0);
    }
    was[k] = at;
    if (k >= 2u) {
      // the junction is held by the legs; the shaft is stiff at its root, less so towards the tip
      // (the legs of the clit on a breast are fixed hard to what it stands on: the breast moves under it, and they do not stay behind or swing)
      var spring = @CLIT_LEG_HOME@ * select(1.0, 6.0, i == @BREAST_CLIT_AT@u);
      if (k > CLIT_JOINT) {
        let along = f32(k - CLIT_JOINT) / f32(n - 1u - CLIT_JOINT);
        spring = @CLIT_HOME@ * clit_stiff(i) * share * soft * mix(0.25, 1.0, full * full) * (1.0 + 0.4 * (1.0 - along));
        // (what the sucker has hold of is held by it, and keeps its shape much less)
        if (sucker_has_clit(i)) { spring = spring * 0.03; }
      }
      v += (home[k] - at) * spring * DT;
      // (held by the sucker of the worm: its last bones are drawn into its tube, to places that move in and out with the beat)
      if (sucker_has_clit(i) && k + 1u == n) { v += sucker_force_on_held(at, 0u) * DT; }
      // (an empty one is limp and heavy: it hangs)
      v.y -= @CLIT_GRAVITY@ * ((1.0 - full) + sag) * DT;
      v = v * exp(-@CLIT_DAMP@ * DT);
    }
    chain[k] = at + v * DT;
  }
  // the feet do not move: they are on the surface
  chain[0] = home[0];
  chain[1] = home[1];

  var near: array<vec3f, 64>;
  var count = 0u;
  let reach = clit_len(i) + 0.2;
  // the ball is a thing that pushes too: three round things along its way
  for (var b = 0u; b < 3u; b += 1u) {
    if (params.ball_on < 0.001) { break; }
    let q = ball_at(b);
    if (length(q - home[CLIT_JOINT]) > reach + @BALL_RADIUS@) { continue; }
    near[count] = vec3f(q, @BALL_RADIUS@ * params.ball_on);
    count += 1u;
  }
  let sucker_tip = body[CLIT_BASE + i * CLIT_STRIDE + n - 1u].xy;
  for (var w = 0u; w < WORMS * WORM_N; w += 1u) {
    let s = w / WORM_N;
    let point = w % WORM_N;
    if (point >= worm_points(s) || point % 2u == 1u || count >= 64u) { continue; }
    // (the head that has hold of it is not pushed away by it: it is in the mouth)
    if (s == 0u && point < 8u && sucker_has_clit(i)) { continue; }
    // (nor is it pushed off by the head of a sucker while it is being brought into its mouth: the head lets it come in, or it could never take hold)
    if (s == 0u && point < 8u && @PLAYER_HEAD@u == 1u && length(wrap_delta(sucker_tip - sucker_mouth())) < 3.0 * @SUCK_REACH@) { continue; }
    let q = pts[WORM_START + w].xy;
    if (length(q - home[CLIT_JOINT]) > reach) { continue; }
    near[count] = vec3f(q, @WORM_RADIUS@ * worm_scale(s));
    count += 1u;
  }

  for (var it = 0u; it < 8u; it += 1u) {
    // the legs keep their length: the feet are fixed, so it is the junction that is put right (as much as the legs are stiff)
    for (var leg = 0u; leg < 2u; leg += 1u) {
      let d = chain[CLIT_JOINT] - chain[leg];
      let len = max(length(d), 0.00001);
      chain[CLIT_JOINT] = chain[CLIT_JOINT] - d / len * ((len - length(home[CLIT_JOINT] - home[leg])) * select(@CLIT_LEG_STIFF@, 1.0, i == @BREAST_CLIT_AT@u) * 0.5);
    }
    // the shaft keeps the lengths of its bones
    for (var k = CLIT_JOINT; k + 1u < n; k += 1u) {
      let d = chain[k + 1u] - chain[k];
      let len = max(length(d), 0.00001);
      // (the bones of what the sucker holds are drawn out to 2.5 times their length at the most, by the beat of the sucking, by the same function of the same beat as the nipple's and the tube's: see worm_head_pulse)
      let drawn_out = select(1.0, 1.0 + 1.5 * worm_head_pulse(0u), sucker_has_clit(i) && !steady);
      let rest = length(home[k + 1u] - home[k]) * drawn_out;
      // (the junction of the clit on a breast is nailed to its place: it does not give, and its first bone is put right by its other end only, whole, or all the slack that the pull of the sucker draws out ends up in that bone, the one next to what is fixed)
      if (k == CLIT_JOINT && i == @BREAST_CLIT_AT@u) {
        chain[k + 1u] = chain[k + 1u] - d / len * (len - rest);
        continue;
      }
      let fix = d / len * ((len - rest) * 0.5);
      chain[k] = chain[k] + fix;
      chain[k + 1u] = chain[k + 1u] - fix;
    }
    // (and back again, to the first bone but one: the slack is shared out along the whole of the shaft, and does not pile up at the end that the sweep ended at)
    for (var kb = n - 2u; kb > CLIT_JOINT; kb -= 1u) {
      let d = chain[kb + 1u] - chain[kb];
      let len = max(length(d), 0.00001);
      let drawn_out = select(1.0, 1.0 + 1.5 * worm_head_pulse(0u), sucker_has_clit(i) && !steady);
      let rest = length(home[kb + 1u] - home[kb]) * drawn_out;
      let fix = d / len * ((len - rest) * 0.5);
      chain[kb] = chain[kb] + fix;
      chain[kb + 1u] = chain[kb + 1u] - fix;
    }
    // (stiffness against bending: points two apart along the shaft keep their distance; and the first point of the shaft keeps its distance from the feet, so that the shaft does
    // not fall over between the legs)
    for (var k = CLIT_JOINT; k + 2u < n; k += 1u) {
      let d = chain[k + 2u] - chain[k];
      let len = max(length(d), 0.00001);
      let fix = d / len * ((len - length(home[k + 2u] - home[k])) * 0.5 * @CLIT_BEND@ * clit_stiff(i) * share * soft_bend * full * select(1.0, 0.0, sucker_has_clit(i)));
      chain[k] = chain[k] + fix;
      chain[k + 2u] = chain[k + 2u] - fix;
    }
    for (var leg = 0u; leg < 2u; leg += 1u) {
      let d = chain[CLIT_JOINT + 1u] - chain[leg];
      let len = max(length(d), 0.00001);
      chain[CLIT_JOINT + 1u] = chain[CLIT_JOINT + 1u] - d / len * ((len - length(home[CLIT_JOINT + 1u] - home[leg])) * @CLIT_BEND@ * clit_stiff(i) * share * full * 4.0);
    }
    // It does not fold the wrong way: the junction must be over the line of the feet, on the side the clit stands on, at least four fifths as high as at rest, and each point of the shaft
    // farther from the skin than the one before it, at least a third of a step: where a press has bent the legs or the shaft over backwards, they are put right, hard, so that it
    // springs back the way it should and does not stay turned in.
    let feet_mid = 0.5 * (chain[0] + chain[1]);
    let up = normalize(home[CLIT_JOINT] - 0.5 * (home[0] + home[1]) + vec2f(0.0000001, 0.0));
    let rest_height = dot(home[CLIT_JOINT] - 0.5 * (home[0] + home[1]), up);
    let height = dot(chain[CLIT_JOINT] - feet_mid, up);
    if (height < 0.8 * rest_height) { chain[CLIT_JOINT] = chain[CLIT_JOINT] + up * (0.8 * rest_height - height); }
    for (var k = CLIT_JOINT + 1u; k < n; k += 1u) {
      // (not for a steady one, whose arch comes down again at its end)
      if (steady) { break; }
      let rest_step = dot(home[k] - home[k - 1u], up);
      let step_up = dot(chain[k] - chain[k - 1u], up);
      if (step_up < 0.33 * rest_step) {
        let lack = 0.33 * rest_step - step_up;
        chain[k] = chain[k] + up * (lack * 0.6);
        chain[k - 1u] = chain[k - 1u] - up * (lack * 0.4);
      }
    }
    // it hangs over the sack, not into it: what is in the sack's skin is put back outside it
    for (var k = CLIT_JOINT + 1u; k < n; k += 1u) {
      if (!has_sack) { break; }
      let room = 0.5 * clit_thick(i, k);
      let d = fatty_distance(sack, chain[k] - shift);
      if (d >= room) { continue; }
      let e = 0.004;
      let gradient = vec2f(
        fatty_distance(sack, chain[k] - shift + vec2f(e, 0.0)) - fatty_distance(sack, chain[k] - shift - vec2f(e, 0.0)),
        fatty_distance(sack, chain[k] - shift + vec2f(0.0, e)) - fatty_distance(sack, chain[k] - shift - vec2f(0.0, e)),
      );
      chain[k] = chain[k] + normalize(gradient + vec2f(0.000001, 0.0)) * min(room - d, 0.02);
    }
    // the walls of the tube of the sucker that has it keep the middle line of its bones inside (it is the bones that are kept in, not the whole of the thick shaft)
    if (sucker_has_clit(i)) {
      // (not the first point of the shaft: it is at the base, outside the mouth, and the walls do not hold it)
      for (var k = CLIT_JOINT + 2u; k < n; k += 1u) { chain[k] = chain[k] + sucker_wall_fix(chain[k]) * 0.6; }
      // (and its end, when it is outside the mouth, snaps into it: a part of the way each time round)
      let mouth_lip = sucker_channel(0.0);
      let mouth_axis = normalize(wrap_delta(sucker_channel(0.12) - mouth_lip) + vec2f(0.0000001, 0.0));
      let end_depth = dot(wrap_delta(chain[n - 1u] - mouth_lip), mouth_axis);
      if (end_depth < 0.0) { chain[n - 1u] = chain[n - 1u] - mouth_axis * (end_depth * 0.12 * body[SUCKER_BASE].w); }
    }
    for (var m = 0u; m < count; m += 1u) {
      let q = near[m].xy;
      for (var s = 0u; s + 1u < n; s += 1u) {
        // (the base of the clit on a breast, its legs and its first bone, does not collide with the worms)
        if (i == @BREAST_CLIT_AT@u && s < 3u) { continue; }
        let bone = clit_bone(s);
        let a = chain[bone.x];
        let ab = chain[bone.y] - a;
        let t = clamp(dot(q - a, ab) / max(dot(ab, ab), 0.00000001), 0.0, 1.0);
        let closest = a + ab * t;
        let away = closest - q;
        let dist = length(away);
        // (a steady one, the rod of the anglerfish, is felt from a little further off, for the worm is held off it by its own push away from it, and would not otherwise ever come to it)
        let room = near[m].z + mix(clit_thick(i, bone.x), clit_thick(i, bone.y), t) * contact + touch_margin;
        if (dist < room) { pressed = true; }
        if (dist >= room) { continue; }
        // (a foot does not move: what is pressed on a leg is taken by its junction)
        let wa = select(1.0 - t, 0.0, bone.x < 2u);
        let wb = t;
        let weight = max(wa * wa + wb * wb, 0.1);
        let shove = away / max(dist, 0.00001) * min((room - dist) / weight * select(1.0, 2.0, steady), select(0.05, 0.08, steady));
        chain[bone.x] = chain[bone.x] + shove * wa;
        chain[bone.y] = chain[bone.y] + shove * wb;
      }
    }
  }
  chain[0] = home[0];
  chain[1] = home[1];
  // (and the junction of the legs of the clit on a breast is kept to where it is at rest: it bends along its shaft, and not at the legs)
  if (i == @BREAST_CLIT_AT@u) { chain[CLIT_JOINT] = mix(chain[CLIT_JOINT], home[CLIT_JOINT], 0.85); }
  // And last of all, after everything has pushed on it, once more and for good: the legs are never bent back by any pressure, whatever it is (a worm, the ball, the skin, another clit).
  // The junction is over the line of the feet, on the side the clit stands on, and the shaft goes on from it, away from the skin.
  {
    let feet_mid = 0.5 * (chain[0] + chain[1]);
    let up = normalize(home[CLIT_JOINT] - 0.5 * (home[0] + home[1]) + vec2f(0.0000001, 0.0));
    let rest_height = dot(home[CLIT_JOINT] - 0.5 * (home[0] + home[1]), up);
    let height = dot(chain[CLIT_JOINT] - feet_mid, up);
    if (height < 0.8 * rest_height) { chain[CLIT_JOINT] = chain[CLIT_JOINT] + up * (0.8 * rest_height - height); }
    for (var k = CLIT_JOINT + 1u; k < n; k += 1u) {
      // (not for a steady one, whose arch comes down again at its end)
      if (steady) { break; }
      let rest_step = dot(home[k] - home[k - 1u], up);
      let step_up = dot(chain[k] - chain[k - 1u], up);
      if (step_up < 0.33 * rest_step) { chain[k] = chain[k] + up * (0.33 * rest_step - step_up); }
    }
  }

  // (the rod of the anglerfish swells too when the fish spits the worm out: see angler_at_end)
  if (steady && @ANGLER_HAS_CLIT@ > 0.5 && i == @ANGLER_CLIT@u && scal[ANGLER_BASE + 3u] > 0.0) { pressed = true; }
  // it fills while a worm presses on it; CLIT_DELAY seconds after that stops it begins to empty, slowly
  if (clit_held(i) > 0.5) {
    // held at its fullness: nothing fills or empties it
  } else if (pressed) {
    since_pressed = 0.0;
    fullness += DT / (@CLIT_RISE@ * select(1.0, 1.6, steady) * select(1.0, 1.0, clit_quick(i) > 0.5));
  } else {
    since_pressed += DT;
    if (since_pressed > @CLIT_DELAY@) { fullness -= DT / @CLIT_FALL@; }
  }
  // (the rod twitches, draws in and lets go, only at the moment it spits the worm out, as it is touched at the end of the passage, and at no other time: the age of the twitch, plus one,
  // and whether the worm was at the end in the step before, so that it is once for each time)
  let spitting = scal[ANGLER_BASE + 5u] > 0.5;
  var twitch_age = select(100.0, state.z - 1.0, state.z >= 0.5) + DT;
  if (steady && spitting && state.w < 0.5) { twitch_age = 0.0; }
  // (the others, those of the cave and of its tunnel: their arousal always goes out completely, in an interval of its own, between 0.5 and 0.8 seconds, by chance, unless something presses on them; and
  // each time the fish lunges forward they are swollen to the full at once, and jerk)
  let jerky = !steady && clit_quick(i) > 0.5;
  let calm_in = 0.5 + 0.3 * fract(sin(f32(i) * 78.233 + 1.7) * 43758.5453);
  if (jerky && !pressed) { fullness = max(state.x - DT / calm_in, 0.0); }
  let lunge_kept = scal[ANGLER_BASE + 7u];
  var strong = select(state.w, 0.0, steady);
  if (jerky && lunge_kept >= 0.5 && lunge_kept - 1.0 < DT * 1.5) { twitch_age = 0.0; strong = 0.0; fullness = 1.0; }
  body[base + CLIT_POINTS] = vec4f(clamp(fullness, 0.0, 1.0), since_pressed, select(0.0, 1.0 + min(twitch_age, 100.0), steady || jerky), select(select(0.0, strong, jerky), select(0.0, 1.0, spitting), steady));

  for (var k = 0u; k < n; k += 1u) {
    body[base + k] = vec4f(chain[k], clamp((chain[k] - was[k]) / DT * 0.8, vec2f(-1.0), vec2f(1.0)));
  }
}

// The squirt of the clits of the cave: how long ago it was (seconds), at the end of every 8 seconds that the fish has gone on moving, with the light on and the worm in it (see worm.wgsl); 100 when none.
fn clit_squirt_age() -> f32 {
  let kept = scal[ANGLER_BASE + 9u];
  return select(100.0, kept - 1.0, kept >= 0.5);
}
`,Mt={dye:{id:0,emission:0,speed:.55,spit:120},white:{id:1,emission:0,speed:.4,spit:600},brown:{id:2,emission:0,speed:.4,spit:700}},vt={halfWidth:.008,beam:.16,coupling:.6,splash:.2,spacing:.32},is=[{key:"HOLE_WIDTH",label:"Ширина отверстия (половина)",range:[.002,.03],step:.001},{key:"HOLE_BEAM",label:"Длина струи",range:[.02,1],step:.01},{key:"HOLE_COUPLING",label:"Сила струи",range:[0,1],step:.01},{key:"HOLE_EMISSION",label:"Расход жидкости",range:[0,300],step:1},{key:"HOLE_SPEED",label:"Скорость струи",range:[0,2.5],step:.05},{key:"HOLE_SPLASH",label:"Брызгательность",range:[0,1],step:.01},{key:"HOLE_SPIT",label:"Сила плевка (расход)",range:[0,3e3],step:10}],qh=is.length,os=is.length+1,Fh={title:"Отверстие",shared:[],own:is,actions:[{id:"spit",label:"Плюнуть"}]},fn={hold:.25,fade:.15};function zh(n){return n<0?0:n<fn.hold?1:Math.max(0,1-(n-fn.hold)/fn.fade)}function En(){const n=[];for(const[e,t]of qt().entries()){const a=W.platforms[e].holes;for(const[s,i]of a.entries())n.push({x:t.x+(s-(a.length-1)/2)*t.halfWidth*vt.spacing,y:t.y-t.halfHeight,dirX:0,dirY:-1,halfWidth:vt.halfWidth,fluid:i,clit:-1})}for(const[e,t]of xn().entries())t.host<0&&t.normalY<0&&t.length>ot.length*1.2&&n.push({clit:e,x:t.x+t.dirX*t.length,y:t.y+t.dirY*t.length,dirX:t.dirX,dirY:t.dirY,halfWidth:.01,fluid:"white",stream:{beam:.6,coupling:.7,emission:0,speed:1.4,splash:.35,spit:500}});for(const[e,t]of Pe().entries())t.bodyLength<=0||n.push({x:t.x-t.bodyLength,y:t.mouthY,dirX:-1,dirY:0,halfWidth:.016,fluid:"brown",clit:-1,fatty:e,stream:{beam:.9,coupling:1,emission:0,speed:2,splash:.75,spit:2600}});return n.push({x:0,y:0,dirX:0,dirY:-1,halfWidth:.007,fluid:"brown",clit:-1,bird:!0,stream:{beam:.7,coupling:1,emission:0,speed:1.3,splash:.15,spit:1500}}),n}const rn={every:7,give:2,hold:.3,fade:.15},ln={hold:1.3,fade:.5,every:17.5,give:1.5},Pi=En().length;function Yh(){return En().flatMap(n=>{const e=n.stream??{beam:vt.beam,coupling:vt.coupling,emission:Mt[n.fluid].emission,speed:Mt[n.fluid].speed,splash:vt.splash,spit:Mt[n.fluid].spit};return[n.halfWidth,e.beam,e.coupling,e.emission,e.speed,e.splash,e.spit,0]})}function Mn(n){return n.toFixed(5)}function Jh(n){const e=En(),t=e.length>0?e:[{x:0,y:-10,dirX:0,dirY:-1,halfWidth:0,fluid:"dye",clit:-1}],a=t.map(o=>`vec4f(${Mn(o.x)}, ${Mn(o.y)}, ${Mn(o.dirX)}, ${Mn(o.dirY)})`),s=t.map(o=>`${Mt[o.fluid].id}.0`),i=o=>`tun(${n}u + i * ${os}u + ${o}u)`;return[`const HOLES: u32 = ${e.length}u;`,`var<private> HOLE: array<vec4f, ${t.length}> = array<vec4f, ${t.length}>(${a.join(", ")});`,`var<private> HOLE_CLIT: array<f32, ${t.length}> = array<f32, ${t.length}>(${t.map(o=>`${o.clit}.0`).join(", ")});`,`var<private> HOLE_FATTY: array<f32, ${t.length}> = array<f32, ${t.length}>(${t.map(o=>`${o.fatty??-1}.0`).join(", ")});`,`var<private> HOLE_LUBE: array<f32, ${t.length}> = array<f32, ${t.length}>(${t.map(o=>o.lube?"1.0":"0.0").join(", ")});`,`var<private> HOLE_BIRD: array<f32, ${t.length}> = array<f32, ${t.length}>(${t.map(o=>o.bird?"1.0":"0.0").join(", ")});`,`var<private> HOLE_FLUID: array<f32, ${t.length}> = array<f32, ${t.length}>(${s.join(", ")});`,"fn hole_at(i: u32) -> vec4f {","  if (HOLE_LUBE[i] > 0.5) { return HOLE[i] + vec4f(angler_lunge(), 0.0, 0.0, 0.0); }","  if (HOLE_BIRD[i] > 0.5) {","    let facing = scal[BIRD_BASE + 2u];","    if (facing == 0.0) { return vec4f(0.0, -10.0, 0.0, -1.0); }","    let at = bird_world(vec2f(scal[BIRD_BASE], scal[BIRD_BASE + 1u]), facing, bird_tilt(scal[BIRD_BASE + 3u]), @BIRD_SIZE@, vec2f(-0.033, -0.0066));","    return vec4f(at, 0.0, -1.0);","  }","  if (HOLE_FATTY[i] >= 0.0) {","    let t = u32(HOLE_FATTY[i]);","    let c = TUBE_C[t];","    let middle = tube_world(t, vec2f(TUBE_A[t].x, c.x - 0.5 * c.y));","    var tip = body[fatty_slot(t)].xy;","    if (tip.x == 0.0 && tip.y == 0.0) { tip = tube_world(t, vec2f(TUBE_A[t].x, c.x - c.y)); }","    let d = normalize(tip - middle + vec2f(0.0000001, 0.0));","    return vec4f(tip - d * 0.007, d);","  }","  let c = HOLE_CLIT[i];","  if (c < 0.0) { return HOLE[i]; }","  let ci = u32(c);","  let n = clit_points(ci);","  let base = CLIT_BASE + ci * CLIT_STRIDE;","  let tip = body[base + n - 1u].xy;","  let d = tip - body[base + n - 2u].xy;","  let l = length(d);","  if ((tip.x == 0.0 && tip.y == 0.0) || l < 0.0001) { return HOLE[i]; }","  return vec4f(tip + d / l * 0.008, d / l);","}",`fn hole_half_width(i: u32) -> f32 { return ${i(0)}; }`,`fn hole_beam(i: u32) -> f32 { return ${i(1)}; }`,`fn hole_coupling(i: u32) -> f32 { return ${i(2)}; }`,`fn hole_emission(i: u32) -> f32 { return ${i(3)}; }`,`fn hole_speed(i: u32) -> f32 { return ${i(4)}; }`,`fn hole_splash(i: u32) -> f32 { return ${i(5)}; }`,"fn hole_spit_now(i: u32) -> f32 {",`  var spit = clamp(${i(7)}, 0.0, 1.0);`,"  if (HOLE_FATTY[i] >= 0.0) {","    for (var d = 0u; d < 2u; d += 1u) {",`      let k = floor(params.time / ${ln.every}) - f32(d);`,`      let start = k * ${ln.every} + ${ln.give} * (2.0 * fract(sin(k * 12.9898 + 78.233) * 43758.5453) - 1.0);`,"      let s = params.time - start;",`      spit = max(spit, select(0.0, 1.0 - clamp((s - ${ln.hold}) / ${ln.fade}, 0.0, 1.0), s >= 0.0));`,"    }","  }","  if (HOLE_BIRD[i] > 0.5) {","    for (var d = 0u; d < 2u; d += 1u) {",`      let k = floor(params.time / ${rn.every}) - f32(d);`,`      let start = k * ${rn.every} + ${rn.give} * (2.0 * fract(sin(k * 7.31 + 11.7) * 43758.5453) - 1.0);`,"      let s = params.time - start;",`      spit = max(spit, select(0.0, 1.0 - clamp((s - ${rn.hold}) / ${rn.fade}, 0.0, 1.0), s >= 0.0));`,"    }","  }","  if (HOLE_LUBE[i] > 0.5) { spit = max(spit, smoothstep(0.85, 1.0, clit_full(@ANGLER_CLIT@u))); }","  return spit;","}",`fn hole_flow(i: u32) -> f32 { return ${i(3)} + ${i(6)} * hole_spit_now(i); }`].join(`
`)}const Kh={HOLE_DYE:Mt.dye.id,HOLE_WHITE:Mt.white.id,HOLE_BROWN:Mt.brown.id},Vh=`// The bird's state is in \`scal\`, after everything else (BIRD_FLOATS of it): 0 x, 1 y, 2 which way it faces (1 right, -1 left, 0 before it has begun), 3 pitch, 4 what it is doing (0 flying, 1 diving, 2 climbing
// after a dive, 3 carrying), 5 the worm it holds (its number and one, 0 for none), 6 how long it has been doing it, 7 how far its claws are out (0 to 1), 8 and 9 its velocity, 10 and 11 where it dives at,
// 12 how many dives it has made, 13 how folded its wings are (0 to 1), 14 and 15 where its claws are, 16 the worm it is diving at (its number and one, 0 for none), 17 how fast it dives.
// (How its body is tilted by how it flies is the same in the shader that moves it and the one that draws it: see bird_tilt, and where its claws hang from it, bird_foot.)
const BIRD_BASE: u32 = MASK_STATIC + NCELL;

fn bird_held() -> u32 {
  return u32(scal[BIRD_BASE + 5u]);
}

fn bird_claws() -> vec2f {
  return vec2f(scal[BIRD_BASE + 14u], scal[BIRD_BASE + 15u]);
}

fn bird_velocity() -> vec2f {
  return vec2f(scal[BIRD_BASE + 8u], scal[BIRD_BASE + 9u]);
}

// How far the body is tilted from level, radians, counter-clockwise when it faces right: nose down in a dive, up in a climb.
fn bird_tilt(pitch: f32) -> f32 {
  return clamp(pitch, -1.2, 1.0) * 0.6;
}

// Where its feet are from its middle, with the body level and facing right, in units of its size: tucked up under the belly in flight, put out with the claws open to take something.
fn bird_foot(ext: f32) -> vec2f {
  return mix(vec2f(0.006, -0.016), vec2f(0.013, -0.036), ext);
}

// A point that is fixed to the body (in units of its size, with the body level and facing right), where it is in the world, for a bird at \`at\` that faces \`facing\`, tilted by \`tilt\`, and is \`size\` big.
fn bird_world(at: vec2f, facing: f32, tilt: f32, size: f32, local: vec2f) -> vec2f {
  let turned = vec2f(local.x * cos(tilt) - local.y * sin(tilt), local.x * sin(tilt) + local.y * cos(tilt));
  return at + vec2f(facing * turned.x, turned.y) * size;
}
`,$h=`// The bird, one thread: it flies the same way all the time, out at one edge of the world and in at the other. If a worm is ahead of it, in sight and near the surface, it dives at it at once, faster and faster, and
// follows it as it swims; every so often it dives anyway, at the nearest worm it can see or at a place just ahead. With its claws out, a worm (any point of one) that comes within reach of them is taken in them, and the
// bird climbs with it into the sky, and after a time lets go of it (at once, if the player's worm squirts). The worm that is held is moved by worm_update, to its claws.
fn bird_hash(n: f32) -> f32 {
  return fract(sin(n * 12.9898 + 78.233) * 43758.5453);
}

@compute @workgroup_size(1)
fn bird_update() {
  var x = scal[BIRD_BASE];
  var y = scal[BIRD_BASE + 1u];
  var facing = scal[BIRD_BASE + 2u];
  var pitch = scal[BIRD_BASE + 3u];
  var mode = u32(scal[BIRD_BASE + 4u]);
  var held = scal[BIRD_BASE + 5u];
  var t = scal[BIRD_BASE + 6u] + DT;
  var ext = scal[BIRD_BASE + 7u];
  var goal = vec2f(scal[BIRD_BASE + 10u], scal[BIRD_BASE + 11u]);
  var dives = scal[BIRD_BASE + 12u];
  var fold = scal[BIRD_BASE + 13u];
  var prey = scal[BIRD_BASE + 16u];
  var dive_speed = scal[BIRD_BASE + 17u];
  let size = @BIRD_SIZE@;
  let cruise_y = WORLD_H + @BIRD_HEIGHT@ * (1.0 + @BIRD_SWAY@ * sin(params.time * 0.35));
  // (before it has begun: at the left, flying right)
  if (facing == 0.0) {
    x = 0.2 * WORLD_W;
    y = cruise_y;
    facing = 1.0;
    t = 0.0;
  }
  var v = vec2f(0.0);
  var claws_out = false;
  if (mode == 0u) {
    v = vec2f(facing * @BIRD_SPEED@, (cruise_y - y) * 3.0);
    pitch = pitch * exp(-4.0 * DT);
    // what it sees ahead of it: the nearest worm that is not too far, not behind it, and near enough the surface for it to be reached
    var seen = -1.0;
    var best = @BIRD_LOOK@;
    var place = vec2f(0.0);
    if (t >= @BIRD_LOOK_DELAY@) {
      for (var w = 0u; w < WORMS; w += 1u) {
        let head = pts[WORM_START + w * WORM_N].xy;
        let to = wrap_delta(head - vec2f(x, y));
        if (head.y < WORLD_H - @BIRD_LOOK_BELOW@ || head.y > WORLD_H + @BIRD_LOOK_ABOVE@ || to.x * facing < -0.05) { continue; }
        if (length(to) < best) {
          best = length(to);
          seen = f32(w);
          place = vec2f(x + to.x, head.y);
        }
      }
    }
    if (seen >= 0.0) {
      prey = seen + 1.0;
      goal = place;
      dive_speed = @BIRD_SPEED@;
      mode = 1u;
      t = 0.0;
    } else if (t >= @BIRD_WAIT@ + @BIRD_WAIT_RANGE@ * bird_hash(dives)) {
      // (nothing in sight: it dives anyway, at a place just ahead of it)
      prey = 0.0;
      goal = vec2f(x + facing * 0.6, WORLD_H - 0.05);
      dive_speed = @BIRD_SPEED@;
      mode = 1u;
      t = 0.0;
    }
  } else if (mode == 1u) {
    // it follows the worm it is diving at, as it swims (if it has gone too deep or out of the world, it dives on at where it was)
    if (prey > 0.5) {
      let head = pts[WORM_START + u32(prey - 1.0) * WORM_N].xy;
      if (head.y < WORLD_H - @BIRD_LOOK_BELOW@ - 0.04 || head.y > WORLD_TOP) {
        prey = 0.0;
      } else {
        goal = vec2f(x + wrap_delta(head - vec2f(x, y)).x, head.y);
      }
    }
    // (its claws hang below it: so it aims to bring them, not its body, to the place)
    let aim = goal + vec2f(0.0, 0.034 * size);
    let to = aim - vec2f(x, y);
    let far = max(length(to), 0.0001);
    // it speeds up as it goes, more when it is after something
    dive_speed += (@BIRD_DIVE_SPEED@ * select(1.0, @BIRD_CHASE_SPEED@, prey > 0.5) - dive_speed) * (1.0 - exp(-3.0 * DT));
    v = to / far * dive_speed;
    pitch = atan2(v.y, max(abs(v.x), 0.01));
    claws_out = true;
    if (far < 0.05 || t > 3.0) {
      mode = 2u;
      t = 0.0;
      prey = 0.0;
    }
  } else if (mode == 2u) {
    v = vec2f(facing * 0.45, @BIRD_CLIMB_SPEED@);
    pitch = atan2(v.y, abs(v.x));
    claws_out = true;
    if (y >= cruise_y - 0.03) {
      mode = 0u;
      t = 0.0;
      dives += 1.0;
    }
  } else {
    // carrying: up into the sky, forward, and after the time it lets go
    v = vec2f(facing * 0.25, (cruise_y + @BIRD_CARRY_RISE@ - y) * 2.0);
    pitch = pitch * exp(-3.0 * DT);
    claws_out = true;
    // (a squirt from the worm in its claws, and it lets go at once)
    if (t >= @BIRD_CARRY_SECONDS@ || (held == 1.0 && params.secrete > 0.5)) {
      held = 0.0;
      mode = 0u;
      // (it does not look for the next for a while: what it let go of is just under it)
      t = -4.0;
      dives += 1.0;
    }
  }
  x += v.x * DT;
  y += v.y * DT;
  // it flies the same way all the time: out at one edge of the world, and in at the other (in a world with walls too: in the sky there is nothing to stop it)
  let round = floor(x / WORLD_W) * WORLD_W;
  x -= round;
  // (and the place it dives at goes with it, if it is in the middle of a dive)
  goal.x -= round;
  ext += (select(0.0, 1.0, claws_out) - ext) * (1.0 - exp(-6.0 * DT));
  fold += (select(0.0, 1.0, mode == 1u) - fold) * (1.0 - exp(-8.0 * DT));
  let claws = bird_world(vec2f(x, y), facing, bird_tilt(pitch), size, bird_foot(ext));
  // what is in reach of the claws, when they are out and open to it: the nearest point of any worm
  // (and only what is at the top of the water: its claws do not go in deep)
  if ((mode == 1u || mode == 2u) && held < 0.5 && claws.y > WORLD_H - @BIRD_DIVE_DEPTH@ - 0.04) {
    var best = @BIRD_REACH@;
    var taken = -1.0;
    for (var w = 0u; w < WORMS; w += 1u) {
      for (var k = 0u; k < worm_points(w); k += 1u) {
        let d = length(wrap_delta(pts[WORM_START + w * WORM_N + k].xy - claws));
        if (d < best) {
          best = d;
          taken = f32(w);
        }
      }
    }
    if (taken >= 0.0) {
      held = taken + 1.0;
      mode = 3u;
      t = 0.0;
      prey = 0.0;
    }
  }
  scal[BIRD_BASE] = x;
  scal[BIRD_BASE + 1u] = y;
  scal[BIRD_BASE + 2u] = facing;
  scal[BIRD_BASE + 3u] = pitch;
  scal[BIRD_BASE + 4u] = f32(mode);
  scal[BIRD_BASE + 5u] = held;
  scal[BIRD_BASE + 6u] = t;
  scal[BIRD_BASE + 7u] = ext;
  scal[BIRD_BASE + 8u] = v.x;
  scal[BIRD_BASE + 9u] = v.y;
  scal[BIRD_BASE + 10u] = goal.x;
  scal[BIRD_BASE + 11u] = goal.y;
  scal[BIRD_BASE + 12u] = dives;
  scal[BIRD_BASE + 13u] = fold;
  scal[BIRD_BASE + 14u] = claws.x;
  scal[BIRD_BASE + 15u] = claws.y;
  scal[BIRD_BASE + 16u] = prey;
  scal[BIRD_BASE + 17u] = dive_speed;
}
`,Xh=`// The bird: a gull, seen from the side, drawn from its state (see bird.shared.wgsl) in its own units (the length of its body is 0.072 of them, and the picture of it is \`size\` times that), with its own light from the upper left.
// Its body is a long ellipse, a pale belly and a grey back, lit round like a body; its head is white with a yellow beak with a red spot, and an eye with a yellow ring; its tail is a fan of feathers; its wings are
// built of feathers: an arm covered with soft coverts, and from it the long flight feathers fan out, white, and black at the tips of the outer ones, and beat up and down from the shoulder, the far one a little
// behind the near one and darker (swept back along the body when it dives); under it are its legs and its feet, tucked up in flight, and put out, with the toes spread and hooked into claws, when it dives for something and when it carries it.

// How far p is from a tapered stroke from a to b, whose half width goes from wa to wb (negative inside it), and how far along it p is (0 at a, 1 at b).
fn bird_stroke(p: vec2f, a: vec2f, b: vec2f, wa: f32, wb: f32) -> vec2f {
  let ab = b - a;
  let t = clamp(dot(p - a, ab) / max(dot(ab, ab), 0.0000001), 0.0, 1.0);
  return vec2f(length(p - (a + ab * t)) - mix(wa, wb, t), t);
}

fn bird_paint(col: vec3f, d: f32, color: vec3f, px: f32) -> vec3f {
  return mix(col, color, smoothstep(px, -px, d));
}

// One wing, painted over \`col\`: its feathers, then the arm and its coverts. \`tone\` is how bright (the far wing is darker), \`fold\` how swept back (0 to 1).
fn bird_wing(col_in: vec3f, q: vec2f, beat: f32, fold: f32, tone: f32, px: f32) -> vec3f {
  var col = col_in;
  let angle = mix(0.85 + 0.75 * sin(beat), 0.12, fold);
  let shoulder = vec2f(0.006, 0.006);
  let u = normalize(vec2f(-0.35 * cos(angle) - 0.1 - 0.5 * fold, sin(angle)));
  let trail = vec2f(-u.y, u.x);
  let reach = 0.075;
  let wrist = shoulder + u * reach * 0.55 + vec2f(0.0, -0.012 * sin(beat - 0.9) * (1.0 - fold));
  // the flight feathers fan out from along the arm, trailing behind the front edge of the wing: the inner ones short and white, the outer ones long, and black at the tips
  for (var k = 0; k < 7; k += 1) {
    let f = f32(k) / 6.0;
    let root = mix(shoulder, wrist, 0.25 + 0.75 * f);
    let way = normalize(u * (0.3 + 0.7 * f) + trail * (0.95 - 0.55 * f));
    let length_k = 0.020 + 0.034 * f + 0.010 * f * f;
    let s = bird_stroke(q, root, root + way * length_k, 0.0052, 0.0013);
    // (white at the root, going black at the end of the outer feathers, with a pale shaft down the middle of each)
    let dark = smoothstep(0.5, 0.95, s.y) * smoothstep(0.35, 0.8, f);
    var feather = mix(vec3f(0.95, 0.96, 0.97), vec3f(0.09, 0.09, 0.12), dark) * tone;
    feather *= 0.92 + 0.08 * sin(s.y * 14.0 + f * 3.0);
    col = bird_paint(col, s.x, feather, px);
  }
  // the long outer feather, which carries on from the arm to the tip of the wing
  let tip = wrist + u * reach * 0.5;
  let lead = bird_stroke(q, wrist, tip, 0.0068, 0.0012);
  col = bird_paint(col, lead.x, mix(vec3f(0.90, 0.91, 0.93), vec3f(0.08, 0.08, 0.11), smoothstep(0.35, 0.8, lead.y)) * tone, px);
  // the arm, with its coverts: soft grey on top, in rows of little scallops, lit from above
  let arm = bird_stroke(q, shoulder, wrist, 0.0118, 0.0086);
  let scallop = 0.5 + 0.5 * sin(arm.y * 22.0 + (q.y - q.x) * 120.0);
  var covert = mix(vec3f(0.60, 0.65, 0.72), vec3f(0.74, 0.78, 0.83), scallop) * tone;
  covert = mix(covert, vec3f(0.93, 0.95, 0.97) * tone, clamp(0.6 - 0.9 * (arm.x / 0.0118) , 0.0, 0.5));
  col = bird_paint(col, arm.x, covert, px);
  return col;
}

fn bird_shade(p: vec2f, base: vec3f, px_world: f32) -> vec3f {
  let t = params.time;
  let at = vec2f(scal[BIRD_BASE], scal[BIRD_BASE + 1u]);
  let facing = scal[BIRD_BASE + 2u];
  // (before it has begun, and so before anything of it is to be seen)
  if (facing == 0.0) { return base; }
  let pitch = scal[BIRD_BASE + 3u];
  let ext = scal[BIRD_BASE + 7u];
  let fold = scal[BIRD_BASE + 13u];
  let size = @BIRD_SIZE@;
  // the wings beat faster when it carries something
  let beat = 6.2831853 * @BIRD_FLAP_HZ@ * t * select(1.0, 1.4, u32(scal[BIRD_BASE + 4u]) == 3u);
  var o = vec2f(wrap_dx(p.x - at.x), p.y - at.y);
  // (far from the bird there is nothing to work out)
  if (abs(o.x) > 0.17 * size || abs(o.y) > 0.17 * size) { return base; }
  // its own frame, in its own units: facing the way it flies, and turned back from the tilt of its body
  let tilt = bird_tilt(pitch);
  // (the whole of it bobs a little with each beat of the wings)
  o.y -= 0.004 * size * sin(beat) * (1.0 - fold);
  var q = vec2f(o.x * facing, o.y) / size;
  q = vec2f(q.x * cos(tilt) + q.y * sin(tilt), -q.x * sin(tilt) + q.y * cos(tilt));
  let px = px_world / size;
  // the light, from the upper left, in the frame of the body
  let sun = normalize(vec2f(-0.5 * facing, 0.8));
  let sun_local = vec2f(sun.x * cos(tilt) + sun.y * sin(tilt), -sun.x * sin(tilt) + sun.y * cos(tilt));
  var col = base;

  // the far wing, behind the body and darker
  col = bird_wing(col, q + vec2f(0.011, 0.001), beat - 0.5, fold, 0.72, px);

  // the tail: a fan of feathers, white, with a thin dark band at the end of each
  for (var k = 0; k < 5; k += 1) {
    let f = f32(k) / 4.0 - 0.5;
    let s = bird_stroke(q, vec2f(-0.028, 0.0), vec2f(-0.066, 0.016 * f * 1.0 + 0.002), 0.0042, 0.0055);
    let end = bird_stroke(q, vec2f(-0.028, 0.0), vec2f(-0.028 - 0.038, 0.016 * f + 0.002), 0.0042, 0.0055);
    let band = smoothstep(0.75, 0.9, end.y) * (1.0 - smoothstep(0.93, 1.0, end.y)) * 0.55;
    col = bird_paint(col, s.x, mix(vec3f(0.93, 0.94, 0.96), vec3f(0.25, 0.26, 0.3), band), px);
  }

  // the legs: down from the belly to the foot, in two bones that bend a little at the knee, orange; the foot has three toes that spread forward and hook down into claws, and webbing between them
  let hip = vec2f(0.004, -0.010);
  let foot = bird_foot(ext);
  let knee = mix(hip, foot, 0.5) + vec2f(-0.0035, 0.0015) * (0.4 + ext);
  let leg_color = vec3f(0.96, 0.58, 0.20);
  col = bird_paint(col, bird_stroke(q, hip, knee, 0.0031, 0.0026).x, leg_color * 0.9, px);
  col = bird_paint(col, bird_stroke(q, knee, foot, 0.0026, 0.0022).x, leg_color, px);
  let open_toes = 0.25 + 0.75 * ext;
  for (var k = 0; k < 3; k += 1) {
    let side = f32(k) - 1.0;
    let toe_dir = normalize(vec2f(cos(0.45 * side * open_toes - 0.35), sin(0.45 * side * open_toes - 0.35)));
    let toe_end = foot + toe_dir * 0.0085 * (0.5 + 0.5 * ext);
    let claw_end = toe_end + vec2f(toe_dir.x * 0.3, -0.5) * 0.0045 * ext;
    col = bird_paint(col, bird_stroke(q, foot, toe_end, 0.0021, 0.0015).x, leg_color, px);
    col = bird_paint(col, bird_stroke(q, toe_end, claw_end, 0.0015, 0.0003).x, vec3f(0.10, 0.09, 0.09), px);
  }

  // the body: a long ellipse, lit round: pale belly, grey back, a little darker underneath where the light does not reach, and light at the edge
  let bq = vec2f(q.x / 0.036, q.y / 0.0145);
  let body_d = (length(bq) - 1.0) * 0.0145;
  let normal = normalize(vec2f(bq.x * 0.4, bq.y) + vec2f(0.00001, 0.0));
  let lit = 0.78 + 0.3 * dot(normal, sun_local);
  var body = mix(vec3f(0.97, 0.97, 0.96), vec3f(0.62, 0.67, 0.74), smoothstep(-0.1, 0.85, bq.y));
  body = body * lit + vec3f(0.05, 0.06, 0.08) * smoothstep(-0.012, 0.0, body_d);
  col = bird_paint(col, body_d, body, px);

  // the head: white, lit round; the beak with a red spot; the eye
  let head_c = vec2f(0.0405, 0.0075);
  let head_d = length(q - head_c) - 0.0118;
  let head_n = normalize(q - head_c + vec2f(0.00001, 0.0));
  col = bird_paint(col, head_d, vec3f(0.97, 0.97, 0.96) * (0.84 + 0.22 * dot(head_n, sun_local)), px);
  let beak_top = bird_stroke(q, vec2f(0.0475, 0.0062), vec2f(0.0665, 0.0030), 0.0036, 0.0010);
  let beak_low = bird_stroke(q, vec2f(0.0475, 0.0040), vec2f(0.0640, 0.0006), 0.0030, 0.0009);
  let beak_color = vec3f(0.97, 0.80, 0.20);
  col = bird_paint(col, beak_low.x, beak_color * 0.85, px);
  col = bird_paint(col, beak_top.x, beak_color, px);
  col = bird_paint(col, length(q - vec2f(0.0620, 0.0011)) - 0.0013, vec3f(0.86, 0.14, 0.10), px);
  let eye_c = vec2f(0.0440, 0.0105);
  col = bird_paint(col, length(q - eye_c) - 0.0028, vec3f(0.96, 0.80, 0.18), px);
  col = bird_paint(col, length(q - eye_c) - 0.0017, vec3f(0.05, 0.05, 0.06), px);
  col = bird_paint(col, length(q - eye_c - vec2f(0.0006, 0.0006)) - 0.0005, vec3f(1.0), px);

  // the vent under the end of the body (not at the end of the tail): a little dark opening that the dung comes out of, with a pale rim
  let vent_c = vec2f(-0.033, -0.0066);
  col = bird_paint(col, length((q - vent_c) * vec2f(1.0, 1.6)) - 0.0034, vec3f(0.78, 0.72, 0.70), px);
  col = bird_paint(col, length((q - vent_c) * vec2f(1.0, 1.6)) - 0.0021, vec3f(0.22, 0.12, 0.09), px);

  // the near wing, over the body
  col = bird_wing(col, q, beat, fold, 1.0, px);
  return col;
}
`,Zh=`// The anglerfish is solid for the water too: the white fluid squirted into the passage does not go through its walls. In a square of cells round the fish (it stays where it is), the cells that
// are in its body but not in its passage are marked solid in the water's mask (MASK), on top of the floor's. The fish does not move, so what is marked stays as it is; it is marked again each step, which does no harm.
@compute @workgroup_size(8, 8)
fn angler_mask(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= @ANGLER_MASK_W@u || gid.y >= @ANGLER_MASK_W@u) { return; }
  let pose = angler_pose(params.time);
  let origin = vec2i(floor((pose.xy - vec2f(0.3 * @ANGLER_SIZE@)) / CELL));
  let cell = origin + vec2i(gid.xy);
  if (cell.y < 0 || cell.y >= GH) { return; }
  var column = cell.x;
  if (WRAP_X) { column = ((cell.x % GW) + GW) % GW; } else if (column < 0 || column >= GW) { return; }
  let at = (vec2f(cell) + vec2f(0.5)) * CELL;
  if (angler_solid(at, pose) < 0.0) {
    scal[MASK + idx(column, cell.y)] = 1.0;
  }
}
`,Qh=`// Where the anglerfish is: it swims by itself along its path (angler_auto), a function of the time.
// How far the fish has lunged forward now (to the right, the way it faces), world units: a very little, at the moment it spits the worm out, and back. The rod is fixed to it, and goes with it.
fn angler_lunge() -> f32 {
  let kept = scal[ANGLER_BASE + 7u];
  if (kept < 0.5) { return 0.0; }
  let age = kept - 1.0;
  // (forward in a smooth swing, 0.2 seconds, and back in a longer one, 0.7)
  return 0.045 * select(1.0 - smoothstep(0.2, 0.9, age), smoothstep(0.0, 0.2, age), age < 0.2);
}

fn angler_pose(t: f32) -> vec4f {
  var pose = angler_auto(t);
  pose.x += angler_lunge();
  return pose;
}

// The anglerfish is solid, and hollow: a worm (or anything that is pushed out of the sand) is pushed out of its body, as it is out of the sand, but through its mouth there is a passage into it, as in a fatty,
// running the length of the body, narrowing towards the tail: a worm can swim in. Its shape is a distance in its own units (facing right, as large as it is drawn; where it is, is angler_pose of the time).
// How far p is from a tapered stroke from a to b, whose half width goes from wa to wb: negative inside it.
fn angler_stroke(p: vec2f, a: vec2f, b: vec2f, wa: f32, wb: f32) -> f32 {
  let ab = b - a;
  let t = clamp(dot(p - a, ab) / max(dot(ab, ab), 0.0000001), 0.0, 1.0);
  return length(p - (a + ab * t)) - mix(wa, wb, t);
}

// How far p is from an ellipse of these radii round c: negative inside it (roughly).
fn angler_blob(p: vec2f, c: vec2f, r: vec2f) -> f32 {
  return (length((p - c) / r) - 1.0) * min(r.x, r.y);
}

fn angler_smin(a: f32, b: f32, k: f32) -> f32 {
  let h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// The shape of the body alone (negative inside): a plump belly and a big round head joined smoothly, and the root of the tail.
fn angler_body_shape(q: vec2f) -> f32 {
  let belly_d = angler_blob(q, vec2f(-0.005, -0.006), vec2f(0.088, 0.060));
  let head_d = angler_blob(q, vec2f(0.046, 0.000), vec2f(0.046, 0.052));
  let root_d = angler_stroke(q, vec2f(-0.086, 0.0), vec2f(-0.036, 0.0), 0.026, 0.034);
  return angler_smin(angler_smin(belly_d, head_d, 0.02), root_d, 0.02);
}

// The passage in (negative inside): from the mouth into the body, wide at the mouth, for the head of a worm, narrowing a little to a rounded dead end in the middle of the body (it does not go through).
fn angler_cavity(q: vec2f) -> f32 {
  return angler_stroke(q, vec2f(0.120, -0.0110), vec2f(-0.060, 0.0), 0.023, 0.019);
}

// How the fish turns at the end of its swim: it is rolled over in the plane, half way round (facing right and upright it is 0, and it comes to face left, belly up), and keeps swimming belly up; at
// the next turn it rolls back. It is not flipped over after that. Its climb tilts it up in the way it swims.
const ANGLER_AXIS: f32 = -0.0055;

fn angler_auto_rotation(pose: vec4f) -> f32 {
  let angle = (1.0 - pose.z) * 0.5 * 3.1415927;
  return angle + pose.w * cos(angle);
}

fn angler_rotation(pose: vec4f) -> f32 {
  return angler_auto_rotation(pose);
}

// How much the fish is flipped over its middle line: always 1, not at all.
fn angler_flip(pose: vec4f) -> f32 {
  // (not flipped: it stays as it was rolled)
  return 1.0;
}

// The flip as a scale to undo, not too near zero.
fn angler_unflip(flip: f32) -> f32 {
  return select(-0.03, 0.03, flip >= 0.0) + select(0.0, flip - select(-0.03, 0.03, flip >= 0.0), abs(flip) > 0.03);
}

// Where p is in the fish's own frame: turned back from its rotation and flipped back, in its own units.
fn angler_local(p: vec2f, pose: vec4f) -> vec2f {
  let rot = angler_rotation(pose);
  let o = wrap_delta(p - pose.xy);
  let q = vec2f(o.x * cos(rot) + o.y * sin(rot), -o.x * sin(rot) + o.y * cos(rot)) / @ANGLER_SIZE@;
  return vec2f(q.x, ANGLER_AXIS + (q.y - ANGLER_AXIS) / angler_unflip(angler_flip(pose)));
}

// How far p is from the solid of the fish (its body but not the passage), in the world's units: negative inside.
fn angler_solid(p: vec2f, pose: vec4f) -> f32 {
  let q = angler_local(p, pose);
  return max(angler_body_shape(q), -angler_cavity(q)) * @ANGLER_SIZE@;
}

fn angler_push(p: vec2f, radius: f32) -> vec2f {
  let pose = angler_pose(params.time);
  // (it is somewhere in the cave: anywhere else there is nothing to push away from)
  if (length(wrap_delta(p - pose.xy)) > 0.27 * @ANGLER_SIZE@ + radius) { return vec2f(0.0); }
  // (while the player's worm has its head in the passage, whatever of any worm has got into the wall of the fish along it is put back into the passage, not out through the other side of the wall:
  // a tail that has been forced into the wall by the bends of the body would otherwise come out through it)
  let q = angler_local(p, pose);
  // (and the same for the thin things, the hairs, always, and as far as the very end of the passage, round the dead end too: a hair that a worm beating against the end has driven into the wall would
  // otherwise be pushed out of the body by the shortest way, which there is through the back of the fish)
  let head_in = angler_cavity(angler_local(pts[WORM_START].xy, pose)) < 0.0;
  if ((head_in || radius < 0.01) && q.x < 0.10 && q.x > -0.12 && angler_body_shape(q) < 0.0 && angler_cavity(q) > -radius / @ANGLER_SIZE@) {
    let a = vec2f(0.120, -0.0110);
    let ab = vec2f(-0.060, 0.0) - a;
    let t = clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0);
    let c = a + ab * t;
    let into = c - q;
    let reach = length(into);
    let room = mix(0.023, 0.019, t) - radius / @ANGLER_SIZE@;
    if (reach > room) {
      let way = (into / max(reach, 0.00001)) * (reach - room) * @ANGLER_SIZE@;
      let rot = angler_rotation(pose);
      let tilted = vec2f(way.x, way.y * angler_flip(pose));
      return vec2f(tilted.x * cos(rot) - tilted.y * sin(rot), tilted.x * sin(rot) + tilted.y * cos(rot)) * 0.8;
    }
  }
  let d = angler_solid(p, pose);
  if (d >= radius) { return vec2f(0.0); }
  // (the way out by the distance one step on: three looks at the shape, not five, as this is asked of every thing that is near it)
  let e = 0.004;
  let gradient = vec2f(angler_solid(p + vec2f(e, 0.0), pose) - d, angler_solid(p + vec2f(0.0, e), pose) - d);
  return normalize(gradient + vec2f(0.000001, 0.0)) * min((radius - d) * 0.8, 0.02);
}

// The passage draws in whatever is in it, a little, towards its end: a velocity, units a second, the same all the way in to the dead end, and fading to nothing out at the mouth.
fn angler_pull(p: vec2f) -> vec2f {
  let pose = angler_pose(params.time);
  if (length(wrap_delta(p - pose.xy)) > 0.27 * @ANGLER_SIZE@) { return vec2f(0.0); }
  let q = angler_local(p, pose);
  let inside = 1.0 - smoothstep(-0.01, 0.02, angler_cavity(q));
  let along = smoothstep(0.135, 0.105, q.x);
  let axis = normalize(vec2f(-0.180, 0.011));
  let rot = angler_rotation(pose);
  return vec2f(axis.x * cos(rot) - axis.y * sin(rot), axis.x * sin(rot) + axis.y * cos(rot)) * (@ANGLER_SUCK@ * inside * along);
}

// What is kept in \`scal\` after the bird's (ANGLER_FLOATS of it): [0] how long the player's worm has been in the passage, seconds; [1] how open the mouth has been lately (it is let go of slowly); [2] how sad
// the fish is, 0 to 1: it is when its mouth was open for the worm and the worm has gone far from it, and the mouth has shut; [3] how many seconds more the rod swells, after the worm has touched the end of the passage; [4] how much the camera is on the fish and not on the worm, 0 to 1: it goes to 1 smoothly while the worm is in the passage, and back; [5] 1 while the worm touches the end of the passage (the moment it is spat out, when the rod twitches), else 0; [6] 1 while the worm's head is past half of the passage (so that the lunge comes once for each time); [7] the age of the lunge of the whole fish forward, plus one (0 when none yet), at the moment it spits the worm out; [8] how many seconds the fish has gone on moving without a rest, towards the squirt of the clits; [9] how long ago that squirt was, plus one (0 none yet); [10] how long the fish has stood still, seconds.
const ANGLER_BASE: u32 = BIRD_BASE + @BIRD_FLOATS@u;

// Whether a worm's head is in the passage (not at its mouth: a little way in).
fn angler_in_passage(p: vec2f) -> bool {
  let pose = angler_pose(params.time);
  if (length(wrap_delta(p - pose.xy)) > 0.27 * @ANGLER_SIZE@) { return false; }
  let q = angler_local(p, pose);
  return angler_cavity(q) < -0.01 && q.x < 0.10;
}

// Whether a worm's head has gone past half the length of the passage, from the mouth.
fn angler_deep(p: vec2f) -> bool {
  let pose = angler_pose(params.time);
  if (length(wrap_delta(p - pose.xy)) > 0.27 * @ANGLER_SIZE@) { return false; }
  let q = angler_local(p, pose);
  return angler_cavity(q) < 0.0 && q.x < 0.12 - 0.5 * 0.18;
}

// Whether a worm's head touches the very end of the passage (its rounded dead end).
fn angler_at_end(p: vec2f) -> bool {
  let pose = angler_pose(params.time);
  if (length(wrap_delta(p - pose.xy)) > 0.27 * @ANGLER_SIZE@) { return false; }
  let q = angler_local(p, pose);
  return angler_cavity(q) < 0.0 && q.x < -0.055;
}

// The way out of the mouth, along the passage.
fn angler_out() -> vec2f {
  let axis = normalize(vec2f(0.180, -0.011));
  let rot = angler_rotation(angler_pose(params.time));
  return vec2f(axis.x * cos(rot) - axis.y * sin(rot), axis.x * sin(rot) + axis.y * cos(rot));
}
`,e0=`// The anglerfish of the cave, seen from the side. It is in two parts, drawn at two times. Its body is drawn with the rest of the characters, before the darkness of the depth: it is a dark fish, a round body with
// a huge pair of plump coral lips, a small eye, and fins that flutter, and from the top of its head a stalk grows out and arches over its mouth; and the darkness hides it as it hides all the others, so it is seen
// only in the light that is round the player's worm. Its lantern, on the end of the stalk, is drawn after the darkness: it is a light itself, and is seen in the dark: a faint bulb, pink, that bobs,
// with a faint glow round it on the water and the walls of the cave.
fn angler_paint(col: vec3f, d: f32, color: vec3f, px: f32) -> vec3f {
  return mix(col, color, smoothstep(px, -px, d));
}

// Where the lantern is, in the fish's own units (facing right): on the end of the stalk, in front of and above the mouth, and swinging a little.
fn angler_lure(t: f32) -> vec2f {
  return vec2f(0.112 + 0.008 * sin(t * 1.7), 0.074 + 0.010 * sin(t * 2.3 + 0.7));
}

// Where the lantern is in the world.
fn angler_lure_world(pose: vec4f, t: f32) -> vec2f {
  // (the rod is a clit, and the lantern is on the tip of it, wherever that is now)
  if (@ANGLER_HAS_CLIT@ > 0.5) {
    let i = @ANGLER_CLIT@u;
    let used = clit_points(i);
    let slot = CLIT_BASE + i * CLIT_STRIDE;
    var tip = body[slot + used - 1u].xy;
    if (body[slot].x == 0.0 && body[slot].y == 0.0) { tip = clit_home(i, used - 1u); }
    return tip;
  }
  let rot = angler_rotation(pose);
  let lure = angler_lure(t);
  let local = vec2f(lure.x, ANGLER_AXIS + (lure.y - ANGLER_AXIS) * angler_flip(pose));
  return pose.xy + vec2f(local.x * cos(rot) - local.y * sin(rot), local.x * sin(rot) + local.y * cos(rot)) * @ANGLER_SIZE@;
}

// The body of the fish: with the other characters, under the darkness. A plump cartoon fish with the face of a girl, as in the old film: a round red-brown back of scales with an orange belly, a
// gill cover, yellow fins with rays (a sail on the back, a forked tail that waves, a little side fin that flaps), a pale face with a rosy cheek, a big blue eye with long lashes that blinks and
// follows the player's worm, and great glossy red lips (no teeth, only lips); and on its forehead the rod of an anglerfish.
// A translucent coat of colour over what is there.
fn angler_glaze(col: vec3f, d: f32, color: vec3f, amount: f32, px: f32) -> vec3f {
  return mix(col, color, amount * smoothstep(px, -px, d));
}

// The fine relief of the skin, 0 to 1, as the worm's skin has it, lit as a normal map: every scale a little dome, a grain, and pores (the face has the grain and the pores only).
fn angler_height(q: vec2f, scaly: f32) -> f32 {
  var grid = q / vec2f(0.0125, 0.0105);
  let row = floor(grid.y);
  grid.x += 0.5 * (row - 2.0 * floor(row * 0.5));
  let cell = fract(grid);
  let dome = 1.0 - smoothstep(0.0, 0.95, length(cell - vec2f(0.5, 0.40)));
  let grain = skin_noise(q * 1200.0);
  let pores = 1.0 - smoothstep(0.62, 0.85, skin_noise(q * 520.0));
  return clamp(0.5 * scaly * dome + 0.28 * grain + 0.2 * pores + 0.15, 0.0, 1.0);
}

// A fin's colour with its finish: a fine grain streaked along it, a brighter middle and the thin edge glowing warm where the light comes through it.
fn angler_fin_finish(c: vec3f, d: f32, q: vec2f) -> vec3f {
  var r = c * (0.84 + 0.30 * skin_noise(q * vec2f(380.0, 760.0)));
  r *= 0.88 + 0.22 * smoothstep(0.0, 0.016, -d);
  r += vec3f(0.24, 0.11, 0.0) * 0.6 * (1.0 - smoothstep(0.0, 0.006, -d));
  return r;
}

fn angler_body(p: vec2f, base: vec3f, px_world: f32) -> vec3f {
  let t = params.time;
  let pose = angler_pose(t);
  let size = @ANGLER_SIZE@;
  let o = wrap_delta(vec2f(p.x - pose.x, p.y - pose.y));
  // (far from the fish there is nothing of it to draw)
  if (length(o) > 0.27 * size) { return base; }
  var col = base;
  // its own frame, in its own units: turned the way the fish is turned (rolled over after a turn, not mirrored: see angler_rotation)
  let rot = angler_rotation(pose);
  let turn_c = cos(rot);
  let turn_s = sin(rot);
  let flip = angler_flip(pose);
  let q_turned = vec2f(o.x * turn_c + o.y * turn_s, -o.x * turn_s + o.y * turn_c) / size;
  // (flipped over the middle line of its passage: see angler_flip)
  let q = vec2f(q_turned.x, ANGLER_AXIS + (q_turned.y - ANGLER_AXIS) / angler_unflip(flip));
  let px = px_world / size;
  let lure_local = angler_local(angler_lure_world(pose, t), pose);
  // what the lantern lights of it: a little, near it
  // (and it lights the fish more, as far as the whole of it, only when the rod is swollen)
  var rod_swell = 0.0;
  if (@ANGLER_HAS_CLIT@ > 0.5) { rod_swell = clit_full(@ANGLER_CLIT@u); }
  let lit = clamp(1.0 - length(q - lure_local) / (0.17 + 0.17 * rod_swell), 0.0, 1.0);
  let tone = 0.85 + 0.9 * lit * lit;
  // how far the player's worm has gone into the fish through its mouth: the fish is seen through, then, with the passage in it
  var inside = 0.0;
  if (@FREE_CAMERA@ < 0.5 && FATTY_PLAYER < 0.5) {
    let head_at = pose.xy + wrap_delta(pts[WORM_START].xy - pose.xy);
    // (not while it is at the mouth: only when it has gone a little way in, into the body)
    let head_q = angler_local(head_at, pose);
    inside = smoothstep(-0.004, -0.03, angler_cavity(head_q)) * smoothstep(0.0, -0.025, angler_body_shape(head_q));
  }
  // which way the light comes from, in its own frame: from the upper left of the pond
  let light_dir = vec2f(-0.6, 0.8);
  let light_turned = vec2f(light_dir.x * turn_c + light_dir.y * turn_s, -light_dir.x * turn_s + light_dir.y * turn_c);
  let light_q = normalize(vec2f(light_turned.x, light_turned.y * select(-1.0, 1.0, flip >= 0.0)) + vec2f(0.00001, 0.0));
  let outline = vec3f(0.07, 0.01, 0.02);
  let yellow = vec3f(0.95, 0.74, 0.14) * tone;
  let yellow_dark = vec3f(0.66, 0.38, 0.05) * tone;
  let orange = vec3f(0.96, 0.46, 0.08) * tone;
  let red = vec3f(0.60, 0.13, 0.06) * tone;
  let red_dark = vec3f(0.36, 0.06, 0.04) * tone;
  let cream = vec3f(0.95, 0.80, 0.55) * tone;

  // the tail: a forked fan that waves, the two lobes a little behind the middle, yellow shading to orange at the edge, with its rays
  let wag = 0.014 * sin(t * 3.2);
  let lag = 0.006 * sin(t * 3.2 - 1.0);
  let tail_root = vec2f(-0.100, 0.0);
  let tip_up = vec2f(-0.178, wag + 0.034 + lag);
  let tip_down = vec2f(-0.178, wag - 0.034 - lag);
  let tail_mid = vec2f(-0.162, wag);
  let tail_d = min(min(angler_stroke(q, tail_root, tip_up, 0.006, 0.014), angler_stroke(q, tail_root, tip_down, 0.006, 0.014)), angler_stroke(q, tail_root, tail_mid, 0.012, 0.022));
  col = angler_paint(col, tail_d - 0.0013, outline, px);
  col = angler_paint(col, tail_d, angler_fin_finish(mix(yellow, orange, smoothstep(-0.120, -0.180, q.x)), tail_d, q), px);
  for (var k = 0; k < 9; k += 1) {
    let f = f32(k) / 4.0 - 1.0;
    let end = vec2f(-0.172 - 0.006 * (1.0 - f * f), wag + f * 0.034);
    col = angler_paint(col, max(angler_stroke(q, tail_root + vec2f(-0.004, 0.0), end, 0.0005, 0.0005), tail_d + 0.0025), yellow_dark, px);
  }

  // the sail on its back: a swept yellow fin with rays
  let dorsal_d = min(angler_stroke(q, vec2f(-0.054, 0.046), vec2f(-0.024, 0.076), 0.006, 0.012), angler_stroke(q, vec2f(-0.024, 0.076), vec2f(0.018, 0.066), 0.012, 0.007));
  col = angler_paint(col, dorsal_d - 0.0013, outline, px);
  col = angler_paint(col, dorsal_d, angler_fin_finish(mix(yellow, orange, smoothstep(0.050, 0.078, q.y)), dorsal_d, q), px);
  for (var k = 0; k < 7; k += 1) {
    let f = f32(k) / 6.0;
    let root = mix(vec2f(-0.050, 0.048), vec2f(0.016, 0.054), f);
    let end = root + vec2f(-0.008 - 0.004 * f, 0.014 + 0.012 * sin(f * 3.1416));
    col = angler_paint(col, max(angler_stroke(q, root, end, 0.0005, 0.0005), dorsal_d + 0.002), yellow_dark, px);
  }
  // the fins under it: the anal fin behind, a pelvic fin in front, both flickering
  let flutter = 0.004 * sin(t * 6.0);
  let anal_d = angler_stroke(q, vec2f(-0.034, -0.044), vec2f(-0.020, -0.074 - flutter), 0.008, 0.003);
  col = angler_paint(col, anal_d - 0.0012, outline, px);
  col = angler_paint(col, anal_d, angler_fin_finish(yellow, anal_d, q), px);
  let pelvic_d = angler_stroke(q, vec2f(0.012, -0.050), vec2f(-0.004, -0.076 + flutter), 0.007, 0.002);
  col = angler_paint(col, pelvic_d - 0.0012, outline, px);
  col = angler_paint(col, pelvic_d, angler_fin_finish(yellow, pelvic_d, q), px);

  // the body: fat, a plump belly and a big round head joined smoothly; red-brown scales behind, orange below, and the pale face in front, parted from the back by the curve of the gill cover
  let body_d = angler_body_shape(q);
  let side = q.x - (0.030 - 0.35 * q.y - 2.5 * q.y * q.y);
  let face_part = smoothstep(-px, px, side);
  // (the scales: rows of arcs, each row half a scale along from the last)
  var grid = q / vec2f(0.0125, 0.0105);
  let row = floor(grid.y);
  grid.x += 0.5 * (row - 2.0 * floor(row * 0.5));
  let cell = fract(grid);
  let arc = abs(length(cell - vec2f(0.5, 1.05)) - 0.78);
  let scale_edge = smoothstep(0.10, 0.02, arc);
  let belly_share = smoothstep(0.0, -0.05, q.y);
  var scales = mix(red, orange, belly_share * 0.85) * (0.88 + 0.22 * cell.y);
  scales *= 1.0 - 0.42 * scale_edge;
  scales *= 0.82 + 0.28 * smoothstep(-0.06, 0.05, q.y) * (1.0 - belly_share);
  let skin = cream * (0.90 + 0.12 * smoothstep(-0.05, 0.05, q.y));
  col = angler_paint(col, body_d - 0.0015, outline, px);
  // the finish, as the worm's skin has it: how far inside the edge, which way the surface faces and how the light falls on it, the fine relief lit as a normal map, the
  // light shining warm through the thin edge, a rim that catches the light on its lit side, and a wet glint
  let eps = 0.003;
  let slope = vec2f(
    angler_body_shape(q + vec2f(eps, 0.0)) - angler_body_shape(q - vec2f(eps, 0.0)),
    angler_body_shape(q + vec2f(0.0, eps)) - angler_body_shape(q - vec2f(0.0, eps)),
  );
  let normal = slope / max(length(slope), 0.00001);
  let depth = clamp(-body_d / 0.03, 0.0, 1.0);
  let lit_edge = clamp(0.5 + 0.9 * dot(normal, light_q), 0.0, 1.0);
  let scaly = 1.0 - face_part;
  let ea = 0.0006;
  let h0 = angler_height(q, scaly);
  let bump = -vec2f((angler_height(q + vec2f(ea, 0.0), scaly) - h0) / ea, (angler_height(q + vec2f(0.0, ea), scaly) - h0) / ea) * 0.0009;
  let relief = clamp(0.5 + 0.9 * dot(bump, light_q), 0.0, 1.2);
  var fish = mix(scales, skin, face_part) * (0.80 + 0.36 * relief);
  fish *= mix(0.68, 1.0, smoothstep(0.0, 0.6, depth)) * (0.86 + 0.28 * lit_edge * (1.0 - 0.5 * depth));
  fish += vec3f(0.20, 0.05, 0.02) * tone * (1.0 - smoothstep(0.0, 0.35, depth)) * lit_edge;
  fish += vec3f(0.55, 0.38, 0.30) * pow(lit_edge, 6.0) * 0.12 * (1.0 - depth) * tone;
  let n3 = normalize(vec3f(normal * (1.0 - depth) * 0.8 - bump * 0.6, 0.45 + 0.55 * depth));
  let shine = clamp(dot(n3, normalize(normalize(vec3f(light_q * 0.75, 0.7)) + vec3f(0.0, 0.0, 1.0))), 0.0, 1.0);
  fish += vec3f(1.0, 0.88, 0.82) * (pow(shine, 40.0) * 0.20 + pow(shine, 8.0) * 0.07) * tone;
  col = angler_paint(col, body_d, fish, px);
  // the gill cover: a curved seam, with a lighter rim a little behind it
  var seam_a = vec2f(0.0013, 0.058);
  for (var k = 1; k < 5; k += 1) {
    let y = 0.058 - 0.029 * f32(k);
    let seam_b = vec2f(0.030 - 0.35 * y - 2.5 * y * y, y);
    col = angler_paint(col, max(angler_stroke(q, seam_a, seam_b, 0.0011, 0.0011), body_d + 0.002), outline, px);
    col = angler_glaze(col, max(max(angler_stroke(q, seam_a - vec2f(0.005, 0.0), seam_b - vec2f(0.005, 0.0), 0.0014, 0.0014), body_d + 0.003), side), orange, 0.55, px);
    seam_a = seam_b;
  }
  // the lateral line, a thin dashed line along the flank, and a gloss along the back
  let line_d = max(max(angler_stroke(q, vec2f(0.014, 0.006), vec2f(-0.058, 0.002), 0.0005, 0.0005), body_d + 0.004), side);
  col = angler_glaze(col, line_d, red_dark, 0.6 * step(0.5, fract(q.x * 90.0)), px);
  col = angler_glaze(col, max(max(angler_stroke(q, vec2f(-0.044, 0.044), vec2f(0.006, 0.052), 0.0035, 0.0015), body_d + 0.003), side), vec3f(1.0, 0.65, 0.45), 0.35, px);
  // the side fin: yellow, with rays, flapping
  let flap = 0.005 * sin(t * 5.0);
  let side_tip = vec2f(-0.030, -0.038 + flap);
  let side_d = angler_stroke(q, vec2f(0.006, -0.016), side_tip, 0.010, 0.003);
  col = angler_paint(col, side_d - 0.0012, outline, px);
  col = angler_paint(col, side_d, angler_fin_finish(yellow, side_d, q), px);
  for (var k = 0; k < 5; k += 1) {
    let f = f32(k) / 2.0 - 1.0;
    col = angler_paint(col, max(angler_stroke(q, vec2f(0.003, -0.016), side_tip + vec2f(f * 0.007, -f * 0.006), 0.0004, 0.0004), side_d + 0.002), yellow_dark, px);
  }

  // the cheek, rosy
  col = mix(col, vec3f(0.95, 0.42, 0.38) * tone, 0.42 * smoothstep(0.020, 0.0, length(q - vec2f(0.064, -0.012))) * face_part * smoothstep(px, -px, body_d));

  // (the rod is a clit of its own, see AnglerRod.ts)
  // the passage inside it, seen through the fish while the worm is in it: lined with flesh, ringed, with a darker edge
  let cav = max(angler_cavity(q), body_d + 0.003);
  let lining = vec3f(0.58, 0.15, 0.25) * tone * (0.86 + 0.14 * sin(q.x * 320.0)) * (0.72 + 0.28 * smoothstep(0.0, -0.03, cav));
  col = angler_glaze(col, cav, lining, 0.85 * inside, px);
  col = angler_glaze(col, max(abs(angler_cavity(q)) - 0.0013, body_d + 0.003), vec3f(0.30, 0.04, 0.10), inside, px);
  // (the fish stays opaque, but its passage makes a mask: over the passage the body is seen through, so that the worm in it shows, and the hairs, and the rest of the fish is whole)
  let see_through = inside * smoothstep(0.003, -0.003, angler_cavity(q));
  col = mix(base, col, mix(1.0, 0.30, see_through));
  // the eye is over it too, whole: it is seen at its brightest through the fish, as the lips are
  // the eye: big and round, white and a little shaded under the lid, with a blue iris that looks at the player's worm (or the camera, with the free camera or a fatty to swim), long curled lashes,
  // a brow, and a lid that comes down now and then
  let eye_c = vec2f(0.050, 0.020);
  var watched = pts[WORM_START].xy;
  if (@FREE_CAMERA@ > 0.5 || FATTY_PLAYER > 0.5) { watched = camera_now(); }
  let to_worm = wrap_delta(watched - pose.xy);
  let gaze = vec2f(to_worm.x * turn_c + to_worm.y * turn_s, -to_worm.x * turn_s + to_worm.y * turn_c) / size;
  // (the pupil goes the way the worm is, as far as the eye allows, and is still when it is on the fish itself)
  // (with the worm in the passage the eyes are rolled up, the pupils up under the lids)
  let look = mix(gaze / (length(gaze) + 0.02) * 0.0066, vec2f(0.0005, 0.0138), inside);
  let blink_phase = fract(t / 4.7);
  // (when the player squirts near it, it screws up its eyes with pleasure: the lower lid rises and covers all the white, and what is left of the eye is the arc of its upper rim with the lashes on it, the nearer the more of it: it takes about 0.4 seconds to shut them and to open them again)
  let squint = params.squirt_soft * (1.0 - smoothstep(0.9, 1.8, length(to_worm)));
  let blink_regular = smoothstep(0.0, 0.012, blink_phase) * (1.0 - smoothstep(0.012, 0.03, blink_phase));
  // (and with the worm in the passage it blinks often, but not regularly: three blinks of different periods, that fall now together and now apart)
  let sec_a = fract(t / 1.9) * 1.9;
  let sec_b = fract(t / 1.37) * 1.37;
  let sec_c = fract(t / 0.93) * 0.93;
  let busy = max(smoothstep(0.0, 0.05, sec_a) * (1.0 - smoothstep(0.05, 0.14, sec_a)), max(smoothstep(0.0, 0.05, sec_b) * (1.0 - smoothstep(0.05, 0.14, sec_b)), smoothstep(0.0, 0.05, sec_c) * (1.0 - smoothstep(0.05, 0.14, sec_c))));
  // (while it smiles it does not blink: the smile is not interrupted by a blink)
  let smiling = smoothstep(0.0, 1.0, params.smile_soft) * (1.0 - smoothstep(0.9, 1.8, length(to_worm)));
  let blink = max(blink_regular, busy * inside) * (1.0 - smiling);
  // (and the lids are half shut over the eyes all the while it is in the passage)
  let lid_down = max(blink, 0.35 * inside);
  // (and it smiles, the same way, but the smile stays on for two seconds after the squirt is over)
  let smile = smoothstep(0.0, 1.0, params.smile_soft) * (1.0 - smoothstep(0.9, 1.8, length(to_worm)));
  // (its lips: the worm right in front of its mouth, they open; with the worm in it, they close; the smile parts them as well, unless they are shut)
  let worm_at = angler_local(watched, pose);
  let in_front = 1.0 - smoothstep(0.05, 0.28, length(worm_at - vec2f(0.12, -0.011)));
  // (they never shut: with the worm in the passage they are wide open, all the way in)
  let shut = 0.0;
  // (the nearer the worm and the further it goes in, the wider they open: wider than for a smile, while it is climbing in)
  let wide = clamp(max(max(smile, in_front), 1.6 * inside), 0.0, 1.6);
  let lid_y = eye_c.y + 0.016 - 0.032 * lid_down;
  let eye_d = length(q - eye_c) - 0.0150;
  col = angler_paint(col, eye_d - 0.0013, outline, px);
  col = angler_paint(col, eye_d, vec3f(0.97, 0.97, 0.98) * tone * (1.0 - 0.16 * smoothstep(0.003, 0.015, q.y - eye_c.y)), px);
  let iris_r = length(q - eye_c - look) / 0.0086;
  var iris = mix(vec3f(0.40, 0.76, 0.97), vec3f(0.10, 0.27, 0.60), smoothstep(0.30, 1.0, iris_r)) * tone;
  iris *= 1.0 - 0.45 * smoothstep(0.82, 1.0, iris_r);
  col = angler_paint(col, max(iris_r * 0.0086 - 0.0086, eye_d + 0.0008), iris, px);
  col = angler_paint(col, max(length(q - eye_c - look) - 0.0041, eye_d + 0.0008), vec3f(0.01, 0.01, 0.03), px);
  col = angler_paint(col, length(q - eye_c - look - vec2f(0.0030, 0.0034)) - 0.0019, vec3f(1.0), px);
  col = angler_paint(col, max(length(q - eye_c - look - vec2f(-0.0027, -0.0027)) - 0.0008, eye_d), vec3f(0.9, 0.95, 1.0), px);
  // (the lid, skin over the eye from the top, down by how much it has blinked)
  col = angler_paint(col, max(eye_d - 0.0004, lid_y - q.y), skin, px);
  col = angler_paint(col, max(abs(q.y - lid_y) - 0.0007, eye_d), outline, px);
  // (the lower lid rises in an arch over the whole eye, and the lower half of its rim goes with it: only the upper arc is left, a thin line)
  let lower_edge = eye_c.y - 0.016 + squint * 0.034 - 0.010 * squint * pow((q.x - eye_c.x) / 0.015, 2.0);
  let cover_r = mix(0.0146, 0.0167, squint);
  col = angler_paint(col, max(length(q - eye_c) - cover_r, q.y - lower_edge), skin, px);
  col = angler_glaze(col, max(abs(length(q - eye_c) - 0.0150) - 0.0008, eye_c.y - 0.002 - q.y), outline, squint, px);
  // the lashes, thick along the top of the rim and none in the corners: many, long and curled, each in three bending strokes growing out of the rim and turning up and back at the tip; they stay on the arc when the eye is shut, and lift
  for (var k = 0; k < 9; k += 1) {
    let a = mix(0.14, 0.86, f32(k) / 8.0) * 3.1416;
    let out_dir = vec2f(cos(a), sin(a) * (1.0 - 2.1 * lid_down));
    let curl = vec2f(-sin(a), cos(a));
    let size_k = 1.0 + 0.25 * sin(f32(k) * 2.3);
    let l0 = eye_c + out_dir * 0.0150;
    let l1 = l0 + (out_dir * 0.0075 + curl * 0.0012) * size_k;
    let l2 = l1 + (out_dir * 0.0050 + curl * 0.0050) * size_k + vec2f(0.0, 0.0040 * squint);
    col = angler_paint(col, angler_stroke(q, l0, l1, 0.0006, 0.0004), outline, px);
    col = angler_paint(col, angler_stroke(q, l1, l2, 0.0004, 0.0001), outline, px);
  }
  // and a few, shorter, on the lower lid (none in the corners), curled down and back; they go with the lower lid as it rises over the eye
  for (var k = 0; k < 3; k += 1) {
    let a = mix(1.27, 1.73, f32(k) / 2.0) * 3.1416;
    let out_dir = vec2f(cos(a), sin(a));
    let curl = vec2f(sin(a), -cos(a));
    let size_k = 0.75 + 0.2 * sin(f32(k) * 1.9 + 1.0);
    let l0 = eye_c + out_dir * 0.0150;
    let l1 = l0 + (out_dir * 0.0055 + curl * 0.0008) * size_k;
    let l2 = l1 + (out_dir * 0.0040 + curl * 0.0040) * size_k;
    let fade = 1.0 - squint;
    col = angler_glaze(col, angler_stroke(q, l0, l1, 0.0005, 0.0003), outline, fade, px);
    col = angler_glaze(col, angler_stroke(q, l1, l2, 0.0003, 0.0001), outline, fade, px);
  }
  // the brow, a thin arch
  col = angler_paint(col, angler_stroke(q, eye_c + vec2f(-0.013, 0.021 - 0.005 * squint), eye_c + vec2f(-0.003, 0.0265 - 0.006 * squint), 0.0009, 0.0011), red_dark, px);
  col = angler_paint(col, angler_stroke(q, eye_c + vec2f(-0.003, 0.0265 - 0.006 * squint), eye_c + vec2f(0.011, 0.0245 - 0.003 * squint), 0.0011, 0.0007), red_dark, px);

  // the lips are over it all, whole: seen through or not, they close the entrance to the passage
  // the mouth: no teeth, only lips: great round glossy red ones that grow out of the face and meet at the corner of the mouth in a single point, the upper a big lobe swelling up and forward, the
  // lower a smaller one under it, and between them the mouth open, a dark wedge from that point that widens to the front, all in a thin dark outline
  let lip = vec3f(0.90, 0.17, 0.13) * tone * (0.90 + 0.18 * skin_noise(q * vec2f(1500.0, 600.0)));
  let lip_dark = vec3f(0.62, 0.07, 0.08) * tone;
  // (when it smiles the corner of the mouth is drawn far back and lifted high, and the mouth opens wide)
  // (and when it is sad, the corners of the mouth go down: the same, the other way)
  let mood = smile - scal[ANGLER_BASE + 2u];
  let corner = vec2f(0.050 - 0.007 * mood, -0.0125 + 0.010 * mood);
  // (and it parts its lips: the upper goes up and the lower down, and the mouth shows open between them)
  let part_up = vec2f(0.0, 0.0050 * wide - 0.0030 * shut);
  let part_down = vec2f(0.0, -0.0075 * wide + 0.0045 * shut);
  // the open mouth: a dark triangle from the corner out to the front, between the lips, whose outer edge, the one that shows between the lips, is hollowed: it curves in towards the corner
  let mouth_mid = -0.0145 - 0.00125 * mood;
  let hollow_r = 0.013 + 0.010 * wide;
  // (only what is behind the hollow edge is dark: nothing of it is left in front of the lips, round the edge)
  let hollow_x = 0.0955 + hollow_r - sqrt(max(hollow_r * hollow_r - (q.y - mouth_mid) * (q.y - mouth_mid), 0.0));
  let mouth_d = max(angler_stroke(q, corner, vec2f(0.112, mouth_mid), 0.0006, (0.014 + 0.008 * wide) * (1.0 - 0.9 * shut)), q.x - hollow_x);
  // (between the lips there is no black: the inside of its passage shows, its pink lining, going deeper in; with the worm in the fish it goes quite clear: what is behind it shows)
  let inner = vec3f(0.58, 0.15, 0.25) * tone * (0.55 + 0.45 * smoothstep(0.0, 0.05, 0.1 - q.x));
  col = mix(col, mix(inner, base, inside), smoothstep(px, -px, mouth_d));
  // (the lower lip, behind: from the corner it swells to a round lobe; then the upper, the bigger lobe, in front of it)
  let lower_d = angler_lower_lip(q, corner, part_down);
  let lower_out = normalize(vec2f(angler_lower_lip(q + vec2f(0.0008, 0.0), corner, part_down) - lower_d, angler_lower_lip(q + vec2f(0.0, 0.0008), corner, part_down) - lower_d) + vec2f(0.0000001));
  col = angler_lip_flesh(col, lower_d, lower_out, q, tone, rod_swell, px);
  let upper_d = angler_upper_lip(q, corner, part_up);
  let upper_out = normalize(vec2f(angler_upper_lip(q + vec2f(0.0008, 0.0), corner, part_up) - upper_d, angler_upper_lip(q + vec2f(0.0, 0.0008), corner, part_up) - upper_d) + vec2f(0.0000001));
  col = angler_lip_flesh(col, upper_d, upper_out, q, tone, rod_swell, px);
  // the little creases across the lips, and the gloss on their swell
  for (var k = 0; k < 5; k += 1) {
    let f = f32(k) / 4.0;
    let x = mix(0.074, 0.100, f);
    col = angler_glaze(col, max(angler_stroke(q, vec2f(x, -0.0100 + 0.0010 * f) + part_up, vec2f(x + 0.0015, -0.0035 + 0.0045 * sin(f * 3.1416)) + part_up, 0.0004, 0.0004), upper_d + 0.001), lip_dark, 0.7, px);
    col = angler_glaze(col, max(angler_stroke(q, vec2f(x - 0.002, -0.0215 - 0.001 * f) + part_down, vec2f(x - 0.0005, -0.0275) + part_down, 0.0004, 0.0004), lower_d + 0.001), lip_dark, 0.7, px);
  }
  // (a small crease where the lips meet)
  col = angler_glaze(col, angler_stroke(q, corner + vec2f(-0.007 - 0.005 * mood, 0.0027 + 0.016 * mood), corner, 0.0003, 0.0006), lip_dark, 0.7, px);

  return col;
}

// The lips are rendered as a full clit is (see clit_shade, with its fullness at 1): the same flesh colour, lit as a round thing from the upper left, the fine grooves of the skin running along it, the
// light shining through the thin edge and the wet glint, and no outline. \`d\` is the lip's distance (negative inside) and \`away\` the way out of it.
fn angler_lower_lip(q: vec2f, corner: vec2f, part: vec2f) -> f32 {
  return angler_smin(angler_stroke(q, corner, vec2f(0.088, -0.031) + part, 0.0016, 0.0125), angler_blob(q, vec2f(0.086, -0.0305) + part, vec2f(0.0185, 0.0120)), 0.014);
}

fn angler_upper_lip(q: vec2f, corner: vec2f, part: vec2f) -> f32 {
  return angler_smin(angler_stroke(q, corner, vec2f(0.091, 0.0085) + part, 0.0016, 0.0180), angler_blob(q, vec2f(0.088, 0.0080) + part, vec2f(0.0210, 0.0165)), 0.014);
}

fn angler_lip_flesh(col: vec3f, d: f32, away: vec2f, q: vec2f, tone: f32, swell: f32, px: f32) -> vec3f {
  // (how far in from the edge as a share of how round the lip is, and the height of the ball there)
  let depth = clamp(-d / 0.011, 0.0, 1.0);
  let rim = 1.0 - depth;
  let height = sqrt(max(1.0 - rim * rim, 0.0));
  // the grooves: fine lines that run along the lip, the way those of the clit run along its shaft
  let groove_c = q.y / 0.0035 + (skin_noise(vec2f(q.x * 60.0, q.y * 30.0)) - 0.5) * 0.9;
  let groove_id = floor(groove_c);
  let groove_at = 0.5 + (skin_hash(vec2f(groove_id, 4.1)) - 0.5) * 0.5;
  let groove = (1.0 - smoothstep(0.05, 0.16, abs(fract(groove_c) - groove_at))) * (0.6 + 0.4 * skin_noise(vec2f(groove_id, q.x * 40.0)));
  let n = normalize(vec3f(away * rim * 0.85 + vec2f(0.0, (groove - 0.5) * 0.08), 0.45 + 0.55 * height));
  let light = normalize(vec3f(-0.45, 0.6, 0.7));
  let lit = clamp(dot(n, light) * 0.7 + 0.45, 0.0, 1.0);
  // (the colour of the rod, and it goes with it: pale flesh when it is empty, a dark burgundy when it is full; deeper in the middle of the roundness and lighter at its edges)
  let deep = mix(vec3f(0.55, 0.19, 0.22), vec3f(0.30, 0.03, 0.09), swell);
  let light_tone = mix(vec3f(0.86, 0.40, 0.38), vec3f(0.55, 0.10, 0.17), swell);
  let inward = smoothstep(0.0, 1.0, height);
  var flesh = mix(deep, light_tone, inward);
  flesh = flesh * (0.84 + 0.3 * lit * (1.0 - 0.5 * inward)) + vec3f(0.55, 0.38, 0.42) * pow(lit, 6.0) * 0.12 * (1.0 - inward);
  flesh = flesh * (1.0 - 0.16 * groove);
  // (light shining through the thin edge: warmer and redder)
  flesh += vec3f(0.14, 0.03, 0.03) * (1.0 - smoothstep(0.0, 0.35, inward)) * lit;
  // (the wet glint)
  let facing = clamp(dot(n, normalize(light + vec3f(0.0, 0.0, 1.0))), 0.0, 1.0);
  flesh += vec3f(1.0, 0.85, 0.85) * (pow(facing, 40.0) * 0.18 + pow(facing, 8.0) * 0.07) * 2.2;
  return mix(col, flesh * tone, smoothstep(px, -px, d));
}

// The lantern: after the darkness. A faint bulb, and a faint glow round it on the water and the walls of the cave (nothing is lit in the sand outside the cave).
fn angler_lantern(p: vec2f, base: vec3f, px_world: f32) -> vec3f {
  let t = params.time;
  let pose = angler_pose(t);
  let lure_world = angler_lure_world(pose, t);
  // (the more the rod is swollen, the further the lantern lights round it: its glow spreads wider, and it is no brighter in its place)
  var swell = 0.0;
  if (@ANGLER_HAS_CLIT@ > 0.5) { swell = clit_full(@ANGLER_CLIT@u); }
  let to_lure = length(wrap_delta(p - lure_world));
  // (most of the picture is far from the light)
  let glow_radius = @ANGLER_GLOW_RADIUS@ * (1.0 + 1.6 * swell);
  if (to_lure > glow_radius * 1.6) { return base; }
  var col = base;
  let in_cave = 1.0 - smoothstep(0.0, 0.03, cave_distance(p));
  let glow = exp(-pow(to_lure / glow_radius, 1.6) * 3.0) * @ANGLER_GLOW_STRENGTH@;
  let wall_light = smoothstep(0.08, 0.0, abs(cave_distance(p))) * 0.9;
  let lantern = vec3f(0.95, 0.35, 0.7);
  col += lantern * glow * (0.05 + 0.15 * in_cave + 0.4 * wall_light) * in_cave;
  // the bulb: a round lantern hanging from the end of the stalk, with a soft halo
  let size = @ANGLER_SIZE@;
  col += lantern * 0.22 * exp(-to_lure * to_lure / 0.0005);
  col = mix(col, vec3f(0.80, 0.30, 0.58), smoothstep(px_world, -px_world, to_lure - 0.0060 * size));
  col = mix(col, vec3f(1.0, 0.75, 0.9), smoothstep(px_world, -px_world, to_lure - 0.0032 * size));
  return col;
}
`,t0=`// The light switch of the cave, drawn after the darkness of the depth: an ordinary wall switch, a white rounded frame with a big square rocker key in it that tips one way and the other: pressed in at
// the bottom when the light is on, at the top when it is off (the shading and the dark seam at the raised edge show which). In the key a little dark orange light, burning only while the light is off (a night-light, to find the switch by). The plate is dim while the cave is dark, and seen as it is when the cave is lit.
fn switch_box(q: vec2f, half: vec2f, radius: f32) -> f32 {
  let r = abs(q) - half + radius;
  return length(max(r, vec2f(0.0))) + min(max(r.x, r.y), 0.0) - radius;
}

// The plate and the key: with the other things, under the darkness: as dark as they are, seen only in the light.
fn switch_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  let o = p - SWITCH_AT;
  // (far from it there is nothing of it to draw)
  if (abs(o.x) > 0.12 || abs(o.y) > 0.12) { return base; }
  let up = SWITCH_UP;
  let q = vec2f(dot(o, vec2f(up.y, -up.x)), dot(o, up));
  var col = base;
  // -1: the key is tipped off (its top pressed in), 1: on (its bottom pressed in); it goes a little past, and back
  let tip = clamp(params.lever, -0.3, 1.3) * 2.0 - 1.0;
  // the little light, in the key itself: dark orange, burning only while the switch is on (off, it is a dull, dark bead, and gives no glow)
  
  // the frame: a white rounded square, a soft shadow on the wall round it, a lit rim, a darker inner edge where the key sits
  let frame_d = switch_box(q, vec2f(0.042), 0.011);
  col = mix(col, vec3f(0.02, 0.02, 0.025), 0.55 * smoothstep(0.012, 0.0, frame_d) * smoothstep(-px, px, frame_d));
  var white = vec3f(0.90, 0.89, 0.86);
  white *= 1.0 - 0.10 * smoothstep(-0.010, 0.0, frame_d) + 0.06 * smoothstep(0.0, -0.012, frame_d);
  col = mix(col, white, smoothstep(px, -px, frame_d));
  // the key: a big square with softened corners, a seam round it
  let key_half = vec2f(0.028);
  let key_d = switch_box(q, key_half, 0.004);
  col = mix(col, vec3f(0.30, 0.29, 0.28), smoothstep(px, -px, key_d - 0.0022));
  // lit on the side that is raised, dim on the side that is pressed in
  let slope = q.y / key_half.y;
  var key = vec3f(0.95, 0.94, 0.91) * (1.0 + 0.16 * tip * slope);
  // the raised edge casts a dark seam under it
  let edge_y = -tip * key_half.y;
  key *= 1.0 - 0.45 * smoothstep(0.006, 0.0, abs(q.y - edge_y)) * abs(tip);
  col = mix(col, key, smoothstep(px, -px, key_d));
  col = mix(col, vec3f(0.22, 0.10, 0.05), smoothstep(px, -px, length(q - vec2f(0.0, -0.016)) - 0.0035));
  return col;
}

// The little light in the key: a light itself, after the darkness, so it is seen in the dark while it burns (while the light of the cave is off) (the switch itself is not lit by it).
fn switch_lamp(p: vec2f, base: vec3f, px: f32) -> vec3f {
  let o = p - SWITCH_AT;
  let burning = 1.0 - smoothstep(0.3, 0.7, params.lamp);
  if (burning <= 0.0 || abs(o.x) > 0.12 || abs(o.y) > 0.12) { return base; }
  let up = SWITCH_UP;
  let q = vec2f(dot(o, vec2f(up.y, -up.x)), dot(o, up)) - vec2f(0.0, -0.016);
  let color = vec3f(0.85, 0.30, 0.03);
  var col = base + color * 0.10 * burning * exp(-dot(q, q) / 0.0003);
  return mix(col, color * 1.15, burning * smoothstep(px, -px, length(q) - 0.0035));
}
`,n0=`// The cave under the tubes, and the tunnel that goes down to it: a hollow in the sand, drawn over it. Its walls are the dark sand, lighter and rougher at the edge, where the light of the
// tunnel reaches, and deeper in it is dark, with a faint blue of the water that fills it.
fn cave_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  // (it is drawn only in the sand: above the floor the tunnel is just water)
  let d = max(cave_distance(p), p.y - floor_height(p.x));
  let cover = smoothstep(px, -px, d);
  if (cover <= 0.0) { return base; }
  let grain = hash21(floor(p * 200.0));
  let blotch = flesh_noise(p * 9.0);
  // the wall: lit sand at the edge, darker and darker as it goes in
  let edge = smoothstep(0.05, 0.0, -d);
  var rock = mix(vec3f(0.035, 0.05, 0.085), vec3f(0.07, 0.085, 0.11), blotch);
  rock = rock * (0.85 + 0.3 * grain);
  rock = mix(rock, vec3f(0.30, 0.25, 0.17) * (0.8 + 0.4 * grain), edge * 0.7);
  // (a faint light that comes down the tunnel, from the mouth of it)
  return mix(base, rock, cover);
}
`,a0=`// A fatty swims, like a worm. Where it is is its pose, in the body data after the fur: FATTY_POSE_VEC4 for each fatty, (the middle of its sack, which way it faces (the way from its sack to its mouth, radians), how fast it is turning),
// (how fast it swims, the phase of its ripple in cycles, how much it ripples, 1 once it has been given a pose), and (the push it has had, a speed that fades away). Until then it is where its world puts it, at rest.
// The tubes' own data (TUBE_A_REST and the others) is where they are at rest: what the shaders look up as TUBE_A[i] is, for a fatty, where it is now (tube_al and the others), whichever way it has gone.
const FATTY_PLAYER: f32 = @FATTY_PLAYER@;
const FATTY_POSE_VEC4: u32 = 3u;
const FATTY_POSE_BASE: u32 = FUR_BASE + FUR_FATTIES * FUR_N * FUR_PTS;

// Where fatty i lies at rest: (the middle of its sack, which way it faces, 0).
fn fatty_rest_pose(i: u32) -> vec4f {
  let t = TUBE_B_REST[i].w;
  let forward = vec2f(-sin(t), cos(t));
  let mouth = vec2f(TUBE_A_REST[i].x, TUBE_C_REST[i].x);
  return vec4f(mouth - forward * 0.5 * TUBE_C_REST[i].y, t + 1.5707963, 0.0);
}

// How fatty i ripples now: (the phase in cycles, how much).
fn fatty_ripple(i: u32) -> vec2f {
  let r = body[FATTY_POSE_BASE + FATTY_POSE_VEC4 * (i - @PLAIN_TUBES@u) + 1u];
  return select(vec2f(0.0), vec2f(r.y, r.z), r.w > 0.5);
}

// Where fatty i is now: (the middle of its sack, which way it faces, with the sway of its ripple in it, 0).
fn fatty_pose(i: u32) -> vec4f {
  let at = FATTY_POSE_BASE + FATTY_POSE_VEC4 * (i - @PLAIN_TUBES@u);
  let s = body[at];
  let r = body[at + 1u];
  if (r.w < 0.5) { return fatty_rest_pose(i); }
  return vec4f(s.xy, s.z + 0.015 * r.z * sin(6.2831853 * r.y), 0.0);
}

fn fatty_mouth(i: u32) -> vec2f {
  let q = fatty_pose(i);
  return q.xy + vec2f(cos(q.z), sin(q.z)) * 0.5 * TUBE_C_REST[i].y;
}

fn tube_al(i: u32) -> vec4f {
  var a = TUBE_A_REST[i];
  if (TUBE_C_REST[i].y > 0.0) { a.x = fatty_mouth(i).x; }
  return a;
}
fn tube_bl(i: u32) -> vec4f {
  var b = TUBE_B_REST[i];
  if (TUBE_C_REST[i].y > 0.0) { b.w = fatty_pose(i).z - 1.5707963; }
  return b;
}
fn tube_cl(i: u32) -> vec4f {
  var c = TUBE_C_REST[i];
  if (c.y > 0.0) { c.x = fatty_mouth(i).y; }
  return c;
}

// A point, and a direction, that were fixed to fatty i at rest, where they are now that it has moved.
fn fatty_carry(i: u32, p: vec2f) -> vec2f {
  let rest = fatty_rest_pose(i);
  let now = fatty_pose(i);
  let d = now.z - rest.z;
  let v = p - rest.xy;
  return now.xy + vec2f(v.x * cos(d) - v.y * sin(d), v.x * sin(d) + v.y * cos(d));
}
fn fatty_carry_dir(i: u32, v: vec2f) -> vec2f {
  let d = fatty_pose(i).z - fatty_rest_pose(i).z;
  return vec2f(v.x * cos(d) - v.y * sin(d), v.x * sin(d) + v.y * cos(d));
}
`,s0=`// One thread per fatty: it swims. The first is the player's (FATTY_PLAYER): its head, the mouth end of the sack, turns towards the cursor, smoothly, and it swims the way it faces, briskly while the
// mouse button is held (or W), drifting slowly otherwise; A and D turn it. As a worm does, but it is big and heavy, and turns slower. Its whole body moves as one, and ripples: it sways from side to side
// (the heading itself, and the skin, more towards the tail: see fatty_ring_home). It cannot swim out of the water, falls when it is out of it, and is kept off the floor and inside the walls.
@compute @workgroup_size(1)
fn fatty_swim(@builtin(workgroup_id) wid: vec3u) {
  let f = wid.x;
  let i = @PLAIN_TUBES@u + f;
  let at = FATTY_POSE_BASE + FATTY_POSE_VEC4 * f;
  var a = body[at];
  var b = body[at + 1u];
  var k = body[at + 2u];
  if (b.w < 0.5) {
    let rest = fatty_rest_pose(i);
    a = vec4f(rest.xy, rest.z, 0.0);
    b = vec4f(0.0, 0.0, 0.0, 1.0);
    k = vec4f(0.0);
  }
  let length_sack = TUBE_C_REST[i].y;
  let half_sack = TUBE_C_REST[i].z;
  var middle = a.xy;
  var heading = a.z;
  var turn_rate = a.w;
  var speed = b.x;
  var phase = b.y;
  var ripple = b.z;
  var knock = k.xy;
  let head_dir = vec2f(cos(heading), sin(heading));

  // what the player wants: where the cursor is, seen from the fatty
  var has_cursor = false;
  var cursor = vec2f(0.0);
  var steer = 0.0;
  var forward = false;
  var swim = false;
  if (FATTY_PLAYER > 0.5 && f == 0u) {
    let at_cursor = vec2f(params.look_x * params.aspect, params.look_y) * params.view + camera_center() - middle;
    let far = length(at_cursor);
    has_cursor = (params.look_x != 0.0 || params.look_y != 0.0) && far > 0.05;
    cursor = at_cursor / max(far, 0.0001);
    steer = params.steer;
    forward = params.forward > 0.5;
    swim = params.swim > 0.5 || forward;
    if (forward || steer != 0.0) { has_cursor = false; }
  } else {
    // (the others swim by themselves: every few seconds a place in the open water, which it heads for, in bursts of swimming with pauses between)
    let leg = floor(params.time / 9.0 + f32(f) * 2.3);
    let goal_x = 0.4 + rand(leg * 5.1 + f32(f) * 9.3) * (max(WORLD_WATER_W, 1.0) - 0.8);
    let place = vec2f(goal_x, floor_height(goal_x) + 0.3 + rand(leg * 2.7 + f32(f) * 4.1) * 0.5);
    var way = normalize(wrap_delta(place - middle) + vec2f(0.000001, 0.0));
    // (away from the walls of the pond and its surface)
    let from_wall = min(middle.y, WORLD_H - middle.y);
    way = normalize(way + vec2f(0.0, WORLD_H * 0.5 - middle.y) * (3.0 * clamp(1.0 - from_wall / 0.3, 0.0, 1.0)) + vec2f(0.000001, 0.0));
    has_cursor = true;
    cursor = way;
    swim = fract(params.time / 8.0 + f32(f) * 0.4) < 0.65;
  }
  let airborne = sample_phase(middle) < 0.5;

  // it turns, slowly: it is big (one that swims by itself hardly turns at all, and swims very slowly)
  let by_itself = !(FATTY_PLAYER > 0.5 && f == 0u);
  let calm = select(1.0, 0.12, by_itself);
  var turn_target = 0.0;
  if (has_cursor && !airborne) {
    let error = atan2(head_dir.x * cursor.y - head_dir.y * cursor.x, dot(head_dir, cursor));
    turn_target = clamp(@WORM_TURN_GAIN@ * 0.5 * error * calm, -@WORM_TURN_MAX@ * 0.5 * calm, @WORM_TURN_MAX@ * 0.5 * calm);
  }
  if (steer != 0.0 && !airborne) { turn_target = steer * @WORM_TURN_MAX@ * 0.5; }
  turn_rate += (turn_target - turn_rate) * (1.0 - exp(-@WORM_TURN_SMOOTH@ * 0.5 * DT));
  heading += turn_rate * DT;

  let swimming = swim && (has_cursor || forward) && !airborne;
  speed += (select(0.0, @WORM_SWIM_SPEED@ * 0.8 * select(1.0, 0.15, by_itself), swimming) - speed) * (1.0 - exp(-@WORM_ACCEL@ * 0.4 * DT));
  ripple += (select(0.2, 1.0, swimming) - ripple) * (1.0 - exp(-3.0 * DT));
  phase = fract(phase + select(0.12, @WORM_SWIM_HZ@ * 0.6, swimming) * DT);

  // it goes the way it faces; the water carries it a little; out of the water it falls, and what it had when it left it goes on
  if (airborne) {
    knock.y -= @WORM_GRAVITY@ * DT;
  } else {
    knock = knock * exp(-4.0 * DT);
  }
  let drive = select(speed, 0.0, airborne);
  middle += (vec2f(cos(heading), sin(heading)) * drive + select(gentle(sample_vel(VA, middle)) * 0.4, vec2f(0.0), airborne) + knock) * DT;

  // kept off the floor (the sack is as thick as it is, along its whole length), and inside the walls, and not too far into the air
  let along = vec2f(cos(heading), sin(heading));
  for (var s = 0u; s < 5u; s += 1u) {
    let offset = (f32(s) - 2.0) * 0.25 * length_sack;
    let q = middle + along * offset;
    let least = floor_height(q.x) + half_sack * (1.0 - @FATTY_SUNK@) - along.y * offset;
    if (middle.y < least) {
      middle.y = least;
      knock.y = max(knock.y, 0.0);
    }
  }
  let reach_x = 0.5 * length_sack * abs(along.x) + half_sack * abs(along.y);
  // (it does not go round the seam of a pond that wraps: its skin is in the world's own places)
  middle.x = clamp(middle.x, reach_x, max(reach_x, WORLD_W - reach_x));
  let reach_y = 0.5 * length_sack * abs(along.y) + half_sack * abs(along.x);
  middle.y = min(middle.y, WORLD_H + 0.25 - reach_y);

  body[at] = vec4f(middle, heading, turn_rate);
  body[at + 1u] = vec4f(speed, phase, ripple, 1.0);
  body[at + 2u] = vec4f(knock, 0.0, 0.0);
}
`,i0=`// The fur (see Fur.ts): the points of every hair of every fatty are in the body data after the ball, FUR_N hairs for each fatty, FUR_PTS vec4 for each hair: (where a point is, how fast it is
// going). The first point of a hair is its root, and in place of its speed it has: z, 1 if the hair is there (0 if it is left off), w, how long it is.
const FUR_FATTIES: u32 = @FUR_FATTIES@u;
const FUR_N: u32 = @FUR_HAIRS@u;
const FUR_PTS: u32 = @FUR_POINTS@u;
const FUR_BASE: u32 = BALL_BASE + BALL_VEC4;

// The field the hair is taken into, in \`scal\` after the boxes of the fibers: for each fatty a grid of FUR_FW by FUR_FW cells, FUR_CELL wide, reaching FUR_REACH from the middle of it, and for
// each cell four numbers: how much hair there is, how light it is, and which way it runs (x, y).
const FUR_FW: u32 = @FUR_FIELD_W@u;
const FUR_FIELD_BASE: u32 = RAD_BASE + ALGAE_N * SEGS;
const FUR_FIELD_SIZE: u32 = @FUR_FIELD_FLOATS@u;
// After the fur's field, one more copy of the floor's solid mask, as the floor alone makes it: the live one (MASK) is this and the bodies of the fatties (see fatty_mask).
const MASK_STATIC: u32 = FUR_FIELD_BASE + FUR_FATTIES * FUR_FIELD_SIZE;

fn fur_middle(i: u32) -> vec2f {
  return tube_world(i, vec2f(TUBE_A[i].x, TUBE_C[i].x - 0.5 * TUBE_C[i].y));
}

fn fur_slot(n: u32) -> u32 {
  return FUR_BASE + n * FUR_PTS;
}

// A number from 0 to 1 that is the same every time for a hair (n) and a purpose (k): what is its own for each hair.
fn fur_hash(n: u32, k: u32) -> f32 {
  return fract(sin(f32(n * 16u + k) * 12.9898 + 78.233) * 43758.5453);
}
`,o0=`// One thread per hair of the fur: the root goes with the soft skin of its fatty, and the rest is a chain of points that hangs, is carried by the water, pushed by the worms,
// kept out of the sack, and drawn back softly towards standing out of the skin, more at the root than at the tip; the lengths between the points are kept.
// Point j of the skin ring of fatty i: as the skin is, or at rest until it has begun to move.
fn fur_ring(i: u32, j: u32) -> vec2f {
  let at = body[fatty_slot(i) + j].xy;
  if (at.x == 0.0 && at.y == 0.0) { return fatty_ring_home(i, j); }
  return at;
}

@compute @workgroup_size(64)
fn fur_update(@builtin(global_invocation_id) gid: vec3u) {
  let n = gid.x;
  if (n >= FUR_FATTIES * FUR_N) { return; }
  let f = n / FUR_N;
  let h = n % FUR_N;
  let i = @PLAIN_TUBES@u + f;
  let slot = fur_slot(n);
  let c = TUBE_C[i];
  let middle = tube_world(i, vec2f(TUBE_A[i].x, c.x - 0.5 * c.y));
  // where on the ring this hair grows from, and the way the skin faces there
  // (the places along the skin are evenly spread, and none is on the bald back end: see furRingAt)
  let r = FUR_RING_AT[h];
  let j0 = u32(r) % FATTY_RING;
  let j1 = (j0 + 1u) % FATTY_RING;
  let jm = (j0 + FATTY_RING - 1u) % FATTY_RING;
  let skin = mix(fur_ring(i, j0), fur_ring(i, j1), fract(r));
  let tangent = fur_ring(i, j1) - fur_ring(i, jm);
  var outward = normalize(vec2f(tangent.y, -tangent.x) + vec2f(0.0000001, 0.0));
  if (dot(outward, skin - middle) < 0.0) { outward = -outward; }
  // (none grow out of the floor)
  let on = select(0.0, 1.0, skin.y > floor_height(skin.x) + 0.012);
  let length_here = @FUR_LENGTH@ * (0.6 + 0.8 * fur_hash(n, 1u));
  let seg = length_here / f32(FUR_PTS - 1u);
  // (the root is eased towards the skin, not set on it: the skin is a soft body that quivers, and a quiver at the root of a long chain would be thrown to its tip)
  let was_root = body[slot];
  var root = skin - outward * 0.004;
  if (was_root.z > 0.5 && length(wrap_delta(root - was_root.xy)) < 0.05) { root = was_root.xy + wrap_delta(root - was_root.xy) * 0.2; }
  body[slot] = vec4f(root, on, length_here);
  if (on < 0.5) { return; }
  // (a hair does not stand quite straight out of the skin: its own lean, and it leans down a little)
  let lean = (fur_hash(n, 2u) - 0.5) * 1.1;
  let c1 = cos(lean);
  let s1 = sin(lean);
  let rest_dir = vec2f(outward.x * c1 - outward.y * s1, outward.x * s1 + outward.y * c1);
  // the points of the worms that are anywhere near this hair, found once for the whole hair (it is no farther from its root than it is long, and what pushes it reaches a little beyond its own middle):
  // nearly all the points of all the worms are nowhere near, and every point of the hair would look at every one of them
  var near_worms: array<vec3f, 24>;
  var near_count = 0u;
  let hair_reach = @FUR_LENGTH@ * 1.4 + 0.02;
  for (var w = 0u; w < WORMS * WORM_N && near_count < 24u; w += 1u) {
    let q = pts[WORM_START + w].xy;
    if (length(wrap_delta(q - root)) < hair_reach) {
      near_worms[near_count] = vec3f(q, worm_contact_radius(w / WORM_N, w % WORM_N) + 0.002);
      near_count += 1u;
    }
  }
  var prev = root;
  var prev_dir = rest_dir;
  for (var j = 1u; j < FUR_PTS; j += 1u) {
    var o = body[slot + j];
    // (the data begins as zeros: the hair starts at rest)
    if (o.x == 0.0 && o.y == 0.0) { o = vec4f(root + rest_dir * seg * f32(j), 0.0, 0.0); }
    let t = f32(j) / f32(FUR_PTS - 1u);
    var v = o.zw;
    // (about as heavy as the water, a little lighter: it floats up, and what the water does it does)
    // (each hair is its own: a little lighter or heavier than the next, drags in the water more or less, is stiffer or softer, and is moved by its own slow, small stirrings, none like another's,
    // so they do not all do the same at once)
    let own_buoyancy = mix(-0.03, 0.09, fur_hash(n, 5u)) * (@FUR_BUOYANCY@ / 0.05);
    v += vec2f(0.0, own_buoyancy) * DT;
    let slow_a = sin(params.time * (0.11 + 0.37 * fur_hash(n, 8u)) + fur_hash(n, 9u) * 6.2831853 + f32(j) * 0.35);
    let slow_b = sin(params.time * (0.07 + 0.23 * fur_hash(n, 10u)) + fur_hash(n, 11u) * 6.2831853 - f32(j) * 0.2);
    v += vec2f(slow_a, slow_b) * (0.07 * t) * DT;
    var flow = sample_vel(VA, o.xy);
    // (as for the algae, the water's own speed that moves it is limited, so that where it whirls the hair is not spun round)
    let flow_speed = length(flow);
    // (the water of the pond sloshes to and fro all the time, in a rhythm, and a hair that went with it would wave in time: only a little of it gets through, and a blow, a worm's squirt, a little more)
    let blow = smoothstep(0.3, 0.8, flow_speed);
    let flow_cap = 0.05 + 0.3 * blow;
    flow = limit_length(flow, flow_cap);
    v += (flow - v) * min(1.0, @FUR_DRAG@ * mix(0.3, 1.7, fur_hash(n, 6u)) * DT);
    v = v * exp(-4.0 * DT);
    var x = o.xy + v * DT;
    // drawn back to where it stands at rest, very softly and nearly alike all along it: the root is not stiff, it is as free to bend as the rest (the bend at each joint is what is limited)
    let rest = root + rest_dir * seg * f32(j);
    x += (rest - x) * min(1.0, @FUR_RESTORING@ * mix(0.5, 1.5, fur_hash(n, 7u)) * (0.5 + 0.5 * t) * DT);
    // the worms push it aside, so they can swim through it
    for (var w = 0u; w < near_count; w += 1u) {
      x = clear_of_circle(x, near_worms[w].xy, near_worms[w].z);
    }
    // and the sack keeps it out, and the floor
    if (j > 1u) {
      let d = fatty_skin_at(i, x);
      if (d.x < 0.003) { x += d.yz * (0.003 - d.x); }
      x += ground_push(x, 0.002);
    }
    // the lengths between the points are kept
    var dir = (x - prev) / max(length(x - prev), 0.00001);
    // and a hair is stiff: it bends only a little at each joint, and what bend it has is eased out, so it curves in one smooth sweep and does not break
    dir = normalize(dir + prev_dir * @FUR_STIFFNESS@);
    dir = chain_bend(prev_dir, dir, @FUR_MAX_BEND@);
    prev_dir = dir;
    x = prev + dir * seg;
    // (the speed it keeps is the one it got from the water and its own weight, not the one that putting its lengths and bends right would make: that is a correction, not a motion, and if it were carried on as speed it would feed itself and the hair would thrash)
    let velocity = clamp(v, vec2f(-0.4), vec2f(0.4));
    body[slot + j] = vec4f(x, velocity);
    prev = x;
  }
}

// One thread per cell of the grid of each fatty: the hair there. Every hair that is near the middle of the cell counts, as a wide soft footprint along its points, narrower towards the tip; their directions are
// added up, so the cell has a direction, a field of vectors that the picture is made from (see fur.display.wgsl).
@compute @workgroup_size(8, 8)
fn fur_field(@builtin(global_invocation_id) gid: vec3u) {
  let f = gid.z;
  if (f >= FUR_FATTIES || gid.x >= FUR_FW || gid.y >= FUR_FW) { return; }
  let i = @PLAIN_TUBES@u + f;
  let q = fur_middle(i) - vec2f(@FUR_REACH@) + (vec2f(gid.xy) + vec2f(0.5)) * @FUR_CELL@;
  var density = 0.0;
  var light = 0.0;
  var dir = vec2f(0.0);
  for (var h = 0u; h < FUR_N; h += 1u) {
    let slot = fur_slot(f * FUR_N + h);
    let root = body[slot];
    if (root.z < 0.5) { continue; }
    let rel = q - root.xy;
    let reach = root.w + 0.01;
    if (dot(rel, rel) > reach * reach) { continue; }
    var best = 1000.0;
    var best_t = 0.0;
    var best_dir = vec2f(0.0, -1.0);
    var a = root.xy;
    for (var j = 1u; j < FUR_PTS; j += 1u) {
      let b = body[slot + j].xy;
      let ab = b - a;
      let s = clamp(dot(q - a, ab) / max(dot(ab, ab), 0.00000001), 0.0, 1.0);
      let d = length(q - (a + ab * s));
      if (d < best) {
        best = d;
        best_t = (f32(j - 1u) + s) / f32(FUR_PTS - 1u);
        best_dir = ab / max(length(ab), 0.00001);
      }
      a = b;
    }
    // (a wide, soft footprint, wider than the space between hairs: they run together into one mass, and the field is smooth, a field of directions, not a line for each hair)
    let width = @FUR_KERNEL@ * mix(1.0, @FUR_TIP_WIDTH@, best_t);
    if (best >= width) { continue; }
    let fall = 1.0 - best / width;
    let cover = fall * fall;
    // (each hair its own shade, dark at the root and lighter towards the tip)
    let shade = (0.7 + 0.6 * fur_hash(f * FUR_N + h, 3u)) * mix(0.55, 1.2, smoothstep(0.0, 0.8, best_t));
    density += cover;
    light += shade * cover;
    dir += best_dir * cover;
  }
  let at = FUR_FIELD_BASE + f * FUR_FIELD_SIZE + 4u * (gid.y * FUR_FW + gid.x);
  scal[at] = density;
  scal[at + 1u] = select(0.0, light / density, density > 0.0);
  scal[at + 2u] = dir.x;
  scal[at + 3u] = dir.y;
}
`,r0=`// The fur is drawn from a field, in one pass, as one sprite: the points of all the hairs were taken into a grid (fur_field), and every cell of it has how much hair there is, how light, and a direction,
// a vector, the way the hair runs there. Nothing in the picture is one hair. The mass is shaded as a body, from the slope of how thick it is; and the texture of hair in it is made from the field of
// directions itself: a speckle is carried along the vectors, forwards and backwards, and averaged (as the streams of a flow are drawn), so it is drawn out into fine strands that run the way the hair
// runs and curve where the field curves.
fn fur_cell(f: u32, ix: i32, iy: i32) -> vec4f {
  if (ix < 0 || iy < 0 || ix >= i32(FUR_FW) || iy >= i32(FUR_FW)) { return vec4f(0.0); }
  let at = FUR_FIELD_BASE + f * FUR_FIELD_SIZE + 4u * (u32(iy) * FUR_FW + u32(ix));
  // (the light is a mean over the hair in the cell: it counts as much as there is hair)
  return vec4f(scal[at], scal[at + 1u] * scal[at], scal[at + 2u], scal[at + 3u]);
}

// The field at a place of the world, bilinear: density, light (times density), direction sum.
fn fur_field_at(f: u32, p: vec2f) -> vec4f {
  let g = (p - fur_middle(@PLAIN_TUBES@u + f) + vec2f(@FUR_REACH@)) / @FUR_CELL@ - vec2f(0.5);
  let i0 = i32(floor(g.x));
  let j0 = i32(floor(g.y));
  let t = g - vec2f(f32(i0), f32(j0));
  return mix(mix(fur_cell(f, i0, j0), fur_cell(f, i0 + 1, j0), t.x), mix(fur_cell(f, i0, j0 + 1), fur_cell(f, i0 + 1, j0 + 1), t.x), t.y);
}

fn fur_direction(m: vec4f) -> vec2f {
  let l = length(m.zw);
  return select(vec2f(0.0, -1.0), m.zw / l, l > 0.0001);
}

// the speckle that is drawn out into strands
fn fur_speckle(q: vec2f, f: u32, cell: f32) -> f32 {
  let c = floor(q / cell);
  return fract(sin(dot(c, vec2f(127.1, 311.7)) + f32(f) * 3.1) * 43758.5453);
}

fn fur_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  var col = base;
  for (var f = 0u; f < FUR_FATTIES; f += 1u) {
    let i = @PLAIN_TUBES@u + f;
    let g = (p - fur_middle(i) + vec2f(@FUR_REACH@)) / @FUR_CELL@ - vec2f(0.5);
    if (g.x < 3.0 || g.y < 3.0 || g.x >= f32(FUR_FW) - 4.0 || g.y >= f32(FUR_FW) - 4.0) { continue; }
    let m = fur_field_at(f, p);
    if (m.x < 0.03 && fur_field_at(f, p + vec2f(0.016, 0.0)).x + fur_field_at(f, p - vec2f(0.016, 0.0)).x + fur_field_at(f, p + vec2f(0.0, 0.016)).x + fur_field_at(f, p - vec2f(0.0, 0.016)).x < 0.06) { continue; }
    let light = select(0.45, m.y / m.x, m.x > 0.02);
    // the strands: the speckle, carried along the field of directions both ways and averaged
    // (the speckle is one pixel big, and it is carried a pixel and a half at a step: the strands are a pixel thin, however near or far the picture is)
    let cell = max(px, 0.0003);
    var strands = fur_speckle(p, f, cell);
    var fwd = p;
    var back = p;
    for (var k = 0u; k < 12u; k += 1u) {
      fwd += fur_direction(fur_field_at(f, fwd)) * (1.5 * cell);
      back -= fur_direction(fur_field_at(f, back)) * (1.5 * cell);
      strands += fur_speckle(fwd, f, cell) + fur_speckle(back, f, cell);
    }
    // (thin strokes: the speckle is fine, and the contrast is high, so there are many fine lighter and darker hairs along the way it runs, not a few thick ones)
    strands = clamp((strands / 25.0 - 0.5) * 6.0, -1.0, 1.0);
    // the mass is a body: the slope of how thick the hair is gives it a surface, lit from the upper left
    let e = 2.0 * @FUR_CELL@;
    let slope = vec2f(fur_field_at(f, p + vec2f(e, 0.0)).x - fur_field_at(f, p - vec2f(e, 0.0)).x, fur_field_at(f, p + vec2f(0.0, e)).x - fur_field_at(f, p - vec2f(0.0, e)).x);
    let lit = clamp(0.55 + 0.35 * dot(-slope, vec2f(-0.6, 0.8)), 0.0, 1.2);
    // (thick hair is darker inside, under the rest)
    let deep = smoothstep(1.0, 6.0, m.x);
    // (black hair: nearly black, with a cool sheen where it catches the light, and the strands still read as lighter and darker hairs)
    let tone_base = mix(vec3f(0.018, 0.016, 0.02), vec3f(0.07, 0.065, 0.08), clamp(light * 0.8, 0.0, 1.0));
    var tone = tone_base * mix(1.0, 0.7, deep) * (0.5 + 0.7 * lit) * (1.0 + 0.5 * strands);
    tone += vec3f(0.05, 0.05, 0.065) * pow(clamp(lit - 0.6, 0.0, 1.0), 2.0);
    // the space between hairs is hair too: how much there is in the neighbourhood (not just at this point) decides what is covered, so there are no gaps showing the picture behind inside the coat;
    // only at its edge, where there is little of it, do the strands fray it
    // (the most of it that is round about, out to a good way: a gap is filled from the hair on either side of it)
    var near = m.x;
    for (var k = 0u; k < 8u; k += 1u) {
      let a = 0.7853982 * f32(k);
      near = max(near, fur_field_at(f, p + vec2f(cos(a), sin(a)) * 0.016).x);
    }
    let inside = smoothstep(0.08, 0.5, near);
    let alpha = mix(smoothstep(0.1, 1.4, m.x * (1.0 + 0.6 * strands)), 1.0, inside) * 0.97;
    col = mix(col, tone, alpha);
  }
  return col;
}
`,l0=`// What the holes let out. The fluid (which of them, \`fluid\`) is put into the water in a narrow beam straight out of the opening, per second, and the water in the beam is driven on, out
// along it, at the speed of the stream, as the white fluid is by the worm's shot (white_jet) and the milk by the nipple (milk_jet).
const SPRAYS = 4u;

// The direction of one of the little streams thrown off to the side: the main direction turned by an angle, up to about 80 degrees when the hole splashes most, that wanders both ways.
fn spray_dir(i: u32, k: u32) -> vec2f {
  let place = hole_at(i);
  let angle = hole_splash(i) * 1.4 * sin(params.time * (4.0 + 2.7 * f32(k)) + f32(i) * 2.1 + f32(k) * 2.3);
  let c = cos(angle);
  let s = sin(angle);
  return vec2f(place.z * c - place.w * s, place.z * s + place.w * c);
}

// How strongly a little stream is on now: it comes in spurts, and the hole that does not splash has none.
fn spray_on(i: u32, k: u32) -> f32 {
  let spurt = 0.5 + 0.5 * sin(params.time * (9.0 + 3.1 * f32(k)) + f32(k) * 1.3);
  return hole_splash(i) * smoothstep(0.25, 0.75, spurt);
}

fn hole_emit(p: vec2f, fluid: f32) -> f32 {
  var rate = 0.0;
  for (var i = 0u; i < HOLES; i += 1u) {
    if (abs(HOLE_FLUID[i] - fluid) > 0.5) { continue; }
    let place = hole_at(i);
    let rel = wrap_delta(p - place.xy);
    let along = dot(rel, place.zw);
    let side = dot(rel, vec2f(-place.w, place.z));
    if (along >= 0.0 && along < 0.04) {
      rate += hole_flow(i) * clamp(1.0 - abs(side) / hole_half_width(i), 0.0, 1.0);
    }
    // the little streams thrown off to the side
    for (var k = 0u; k < SPRAYS; k += 1u) {
      let dir = spray_dir(i, k);
      let a = dot(rel, dir);
      let sd = dot(rel, vec2f(-dir.y, dir.x));
      if (a >= 0.0 && a < 0.03) {
        rate += hole_flow(i) * 0.5 * spray_on(i, k) * clamp(1.0 - abs(sd) / (0.7 * hole_half_width(i)), 0.0, 1.0);
      }
    }
  }
  return rate;
}

// (the stream of a hole in the air drives only the air it is in: where there is water it is not pushed, so the fluid mixes with the water and does not press a hollow of air into it)
fn hole_jet(p: vec2f, phase: f32, u: vec2f) -> vec2f {
  var result = u;
  for (var i = 0u; i < HOLES; i += 1u) {
    let place = hole_at(i);
    let beam = hole_beam(i);
    let rel = wrap_delta(p - place.xy);
    let along = dot(rel, place.zw);
    let side = dot(rel, vec2f(-place.w, place.z));
    // (a hole whose opening is in the water drives the water; one in the air drives only the air)
    let flowing = clamp(hole_flow(i) / 20.0, 0.0, 1.0);
    let in_air = flowing * select(1.0 - smoothstep(0.2, 0.8, phase), 1.0, sample_phase(place.xy) > 0.5);
    if (along >= 0.0 && along <= beam) {
      // the beam widens a little as it goes, and is weaker at its end
      let width = hole_half_width(i) * (1.0 + 0.5 * along / beam);
      let k = clamp(1.0 - abs(side) / width, 0.0, 1.0);
      result += (place.zw * hole_speed(i) - result) * (hole_coupling(i) * in_air * k * k * (1.0 - 0.5 * along / beam));
    }
    // the little streams thrown off to the side are driven out along their own directions
    for (var n = 0u; n < SPRAYS; n += 1u) {
      let dir = spray_dir(i, n);
      let a = dot(rel, dir);
      let sd = dot(rel, vec2f(-dir.y, dir.x));
      if (a >= 0.0 && a < 0.1) {
        let w = clamp(1.0 - abs(sd) / (1.2 * hole_half_width(i)), 0.0, 1.0);
        result += (dir * hole_speed(i) - result) * (hole_coupling(i) * in_air * spray_on(i, n) * w * w);
      }
    }
  }
  return result;
}

// 1 where the fluid of a hole may be in the air: the stream under the opening, as wide as it can fan out, down to where it reaches the water.
fn hole_air(p: vec2f) -> f32 {
  for (var i = 0u; i < HOLES; i += 1u) {
    let place = hole_at(i);
    let rel = wrap_delta(p - place.xy);
    let along = dot(rel, place.zw);
    let side = dot(rel, vec2f(-place.w, place.z));
    if (along >= -0.01 && along < 0.7 && abs(side) < hole_half_width(i) * 2.0 + along * (0.15 + 0.8 * hole_splash(i))) { return 1.0; }
  }
  return 0.0;
}

// 1 where the dung of the bird may be in the air: all the air from a little over the water to a little over the height of the bird, wherever along the world it is, so that what it let go of goes on
// falling, though the bird has flown on, and does not go out at the edge of a frame that goes with the bird. (Not hole_air: that one stops the border between air and water from being carried by the flow, and
// here, along the whole of the world, that would stop the waves.)
fn dung_air(p: vec2f) -> f32 {
  for (var i = 0u; i < HOLES; i += 1u) {
    if (HOLE_BIRD[i] > 0.5 && scal[BIRD_BASE + 2u] != 0.0 && p.y < scal[BIRD_BASE + 1u] + 0.08 && p.y > surface_level(p.x) + 0.01) { return 1.0; }
  }
  return 0.0;
}
`,h0=`// The holes: a swollen lip of flesh round an opening that goes in. The lip is made as the clits are (the same beetroot, the same relief of the skin as a normal map, and the wet glint),
// and inside it the opening has depth: its walls are flesh too, lit at the lower edge where they face the light and darker and darker as they go in, with a shadow under the lip, and at the
// back the dark, with a little of the fluid that comes out showing in it.
// It is drawn twice, because the fluid pours out of it: the back, drawn under the fluid, is all of the opening and the lower half of the lip (the fluid goes out over it); the front,
// drawn over the fluid, is only the upper half of the lip (the half on the surface's side), that the fluid comes out from behind and so is covered by.
fn hole_shade(p: vec2f, base: vec3f, px: f32, front: bool) -> vec3f {
  var col = base;
  for (var i = 0u; i < HOLES; i += 1u) {
    // (the vent of the bird is part of the bird: see bird_shade)
    if (HOLE_BIRD[i] > 0.5) { continue; }
    let place = hole_at(i);
    let w = hole_half_width(i);
    let fluid = HOLE_FLUID[i];
    let rel = p - place.xy;
    if (dot(rel, rel) > 25.0 * w * w) { continue; }
    // along: out of the opening, the way the fluid goes; side: across it
    let along = dot(rel, place.zw);
    let side = dot(rel, vec2f(-place.w, place.z));
    let seed = f32(i) * 0.37;
    // light from the upper left, turned into the frame of the hole
    let light = normalize(vec3f(dot(vec2f(-0.45, 0.6), vec2f(-place.w, place.z)), dot(vec2f(-0.45, 0.6), place.zw), 0.7));

    let mouth = vec2f(side / w, along / (0.55 * w));
    let r = length(mouth);
    let mouth_cover = smoothstep(px, -px, (r - 1.0) * 0.55 * w);
    // the lip: a dome round the opening, flat on the surface at its edge
    let lip_at = vec2f(side / (1.9 * w), along / (1.0 * w));
    let lip_r = length(lip_at);
    var lip_cover = smoothstep(px, -px, (lip_r - 1.0) * w);
    // (in front: only the upper half of the lip, the half on the surface's side, that the fluid comes out from behind, and not the opening in it)
    if (front) { lip_cover = lip_cover * (1.0 - mouth_cover) * smoothstep(px, -px, along); }
    if (lip_cover > 0.0) {
      let height = sqrt(max(1.0 - lip_r * lip_r, 0.0));
      // the relief of the skin, as on the clits
      let rel_step = 0.0006;
      let h0 = skin_height(along + seed, side);
      let bump_u = (skin_height(along + seed + rel_step, side) - h0) / rel_step;
      let bump_v = (skin_height(along + seed, side + rel_step) - h0) / rel_step;
      let n = normalize(vec3f(lip_at.x * 0.85 - bump_v * 0.0007, lip_at.y * 0.85 - bump_u * 0.0007, 0.45 + 0.55 * height));
      let lit = clamp(dot(n, light) * 0.7 + 0.45, 0.0, 1.0);
      let inward = smoothstep(0.0, 1.0, height);
      var flesh = mix(vec3f(0.50, 0.16, 0.25), vec3f(0.80, 0.36, 0.40), inward);
      flesh = flesh * (0.84 + 0.3 * lit * (1.0 - 0.5 * inward)) + vec3f(0.55, 0.38, 0.42) * pow(lit, 6.0) * 0.12 * (1.0 - inward);
      flesh = flesh * (0.88 + 0.24 * clamp(0.5 + 0.9 * dot(normalize(vec2f(-bump_v, -bump_u) + vec2f(0.00001, 0.0)) * min(length(vec2f(bump_u, bump_v)) * 0.0007, 1.0), light.xy), 0.0, 1.2));
      flesh += vec3f(0.14, 0.03, 0.03) * (1.0 - smoothstep(0.0, 0.35, inward)) * lit;
      let facing = clamp(dot(n, normalize(light + vec3f(0.0, 0.0, 1.0))), 0.0, 1.0);
      flesh += vec3f(1.0, 0.85, 0.85) * (pow(facing, 40.0) * 0.18 + pow(facing, 8.0) * 0.07) * 2.2;
      col = mix(col, flesh, lip_cover);
    }

    // The fluid in the opening. The grid has none inside the surface (it is solid), so the stream seems to begin at the middle of the opening; but it comes out of it from the far edge. So, in front
    // (over the fluid drawn already), what is in the opening up to its far edge is the stream's own picture, taken a little way down it and carried up into the opening, over its wall.
    if (front && mouth_cover > 0.0 && fluid > 0.5) {
      let carried = p - place.zw * min(along - 0.008, 0.0);
      var stream = col;
      if (fluid < 1.5) { stream = white_shade(carried, col); }
      else { stream = runny_shade(carried, col); }
      col = mix(col, stream, mouth_cover);
    }
    // the opening, seen into: r is 0 at its middle, 1 at its edge
    if (!front && mouth_cover > 0.0) {
      let depth = 1.0 - clamp(r, 0.0, 1.0);
      // the wall: flesh with the relief of the skin, stretched round the inside, lit on the side that faces the light (the far lip is in the light, the near one in its shadow)
      let wall_relief = skin_height(r * 0.02 + seed, atan2(mouth.y, mouth.x) * 0.01);
      let toward = clamp(0.5 - 0.5 * dot(normalize(mouth + vec2f(0.00001, 0.0)), light.xy / max(length(light.xy), 0.0001)), 0.0, 1.0);
      var wall = mix(vec3f(0.34, 0.08, 0.15), vec3f(0.62, 0.22, 0.28), toward * (0.5 + 0.5 * wall_relief));
      wall += vec3f(1.0, 0.8, 0.8) * pow(toward, 6.0) * smoothstep(0.55, 0.95, r) * 0.18;
      // darker and darker as it goes in, and shadowed right under the edge of the lip
      var inside = mix(wall, vec3f(0.03, 0.005, 0.015), smoothstep(0.05, 0.85, depth));
      inside = inside * (0.65 + 0.35 * smoothstep(0.78, 1.0, r));
      // what comes out, glowing a little at the back
      var tint = vec3f(0.42, 0.26, 0.12);
      if (fluid < 0.5) { tint = vec3f(0.30, 0.70, 0.70); }
      else if (fluid < 1.5) { tint = vec3f(0.95, 0.93, 0.90); }
      inside = mix(inside, tint * 0.55, 0.45 * smoothstep(0.55, 1.0, depth));
      col = mix(col, inside, mouth_cover);
    }
  }
  return col;
}
`,c0=`// The ball moves: it is pulled towards the cursor by a spring that is never stronger than BALL_MAX_FORCE, and slowed; what is solid pushes it out (the sand, the platforms, the skin of a fatty, a
// clit, a jellyfish), and the worms push it too; so it can be held back, and turned aside, and does not go through things only because the cursor does. While it is not there it sits where the
// cursor is, so that it begins there.
@compute @workgroup_size(1)
fn ball_update() {
  let aim_at = vec2f(params.ball_x, params.ball_y);
  if (params.ball_on < 0.001) {
    body[BALL_BASE] = vec4f(aim_at, 0.0, 0.0);
    body[BALL_BASE + 1u] = vec4f(aim_at, 0.0, 0.0);
    return;
  }
  var pos = body[BALL_BASE].xy;
  var v = body[BALL_BASE].zw;
  let before = pos;
  var force = wrap_delta(aim_at - pos) * @BALL_PULL@;
  let strength = length(force);
  if (strength > @BALL_MAX_FORCE@) { force = force * (@BALL_MAX_FORCE@ / strength); }
  v += force * DT;
  v = v * exp(-@BALL_DAMP@ * DT);
  let radius = @BALL_RADIUS@ * params.ball_on;
  // It goes in small steps, none of them more than half its radius, and what is solid is checked after each: however fast it is pulled, it does not jump over a wall or a thin thing.
  let steps = clamp(ceil(length(v * DT) / (0.5 * radius)), 1.0, 24.0);
  for (var step = 0.0; step < steps; step += 1.0) {
    pos += v * DT / steps;
    // what is solid pushes it out, and the worms, which are pushed by it in turn
    pos += solid_push(pos, radius);
    for (var w = 0u; w < WORMS * WORM_N; w += 1u) {
      let s = w / WORM_N;
      let point = w % WORM_N;
      if (point >= worm_points(s) || point % 2u == 1u) { continue; }
      let away = wrap_delta(pos - pts[WORM_START + w].xy);
      let room = radius + @WORM_RADIUS@ * worm_scale(s);
      let dist = length(away);
      if (dist < room) { pos += away / max(dist, 0.00001) * min((room - dist) * 0.5, 0.02); }
    }
  }
  // (what it has really moved is its speed: where it was stopped, it is not going)
  v = clamp(wrap_delta(pos - before) / DT, vec2f(-6.0), vec2f(6.0));
  body[BALL_BASE + 1u] = vec4f(before, 1.0, 0.0);
  body[BALL_BASE] = vec4f(pos, v);
}
`,d0=`// The ball (see Ball.ts), params.ball_on how big it is now (0 when it is not there, 1 when it has grown to its size). It is a body: its place and speed are in the body data after the clits
// (BALL_VEC4 of them: where it is and how fast, then where it was a step ago), and ball_update moves it, pulled towards where the cursor is (params.ball_x, ball_y). From where it was a
// step ago to where it is now it is a capsule, so that it does not go through things when it is fast. What it touches is pushed out of it.
const BALL_BASE: u32 = CLIT_BASE + CLITS * CLIT_STRIDE;
// (and two vec4s more, the sucker of the player's worm, and how full it is: see worm-heads/sucker.shared.wgsl)
const BALL_VEC4: u32 = 4u;
const SUCKER_BASE: u32 = BALL_BASE + 2u;
// (and how full the hollow of the sucker is of the fluid that it draws, 0 to 1, in x)
const SUCKER_FILL: u32 = BALL_BASE + 3u;

fn ball_pos() -> vec2f {
  return body[BALL_BASE].xy;
}
fn ball_prev() -> vec2f {
  return body[BALL_BASE + 1u].xy;
}

// Where on its path it is: 0 now, 1 half way back, 2 a step ago (what keeps a clit or a skin from being passed by it).
fn ball_at(k: u32) -> vec2f {
  let cur = ball_pos();
  let seg = wrap_delta(cur - ball_prev());
  return cur - seg * (0.5 * f32(k));
}

// How far a round thing of this radius at p is to be pushed to be out of the ball: soft, so a part of the way, and not more than a little at a time.
fn ball_push(p: vec2f, radius: f32) -> vec2f {
  if (params.ball_on < 0.001) { return vec2f(0.0); }
  let cur = ball_pos();
  let seg = wrap_delta(cur - ball_prev());
  let rel = wrap_delta(p - (cur - seg));
  let t = clamp(dot(rel, seg) / max(dot(seg, seg), 0.0000001), 0.0, 1.0);
  let away = rel - seg * t;
  let d = length(away) - @BALL_RADIUS@ * params.ball_on;
  if (d >= radius) { return vec2f(0.0); }
  return away / max(length(away), 0.00001) * min((radius - d) * @BALL_GIVE@, 0.02);
}
`,f0=`// The ball, drawn: a round bit of flesh, the colour of the worm's head, lit from the upper left, with the worm's skin on it as a normal map, a wet glint, and a darker edge. It is a
// little bigger than it is solid (BALL_SPRITE), with a soft edge, 
fn ball_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  if (params.ball_on < 0.001) { return base; }
  // the cursor: while the ball is there the mouse's own pointer is hidden, and it is this white dot, where the cursor is, that the ball goes to; the ball is over it
  var under = base;
  let aim = wrap_delta(p - vec2f(params.ball_x, params.ball_y));
  let dot_d = length(aim) - params.ball_dot;
  under = mix(under, under * 0.65, smoothstep(px, -px, dot_d - params.ball_dot * 0.33) * (1.0 - smoothstep(px, -px, dot_d)));
  under = mix(under, vec3f(1.0), smoothstep(px, -px, dot_d));
  let cur = ball_pos();
  let q = wrap_delta(p - cur);
  let r = @BALL_SPRITE@ * params.ball_on;
  let d = length(q) - r;
  let cover = smoothstep(px, -px, d);
  if (cover <= 0.0) { return under; }
  // on the ball: across it from -1 to 1 both ways, and how high the surface is there (a ball)
  let u = q / r;
  let height = sqrt(max(1.0 - dot(u, u), 0.0));
  let rel = 0.0006;
  let spot = u * r;
  let h0 = skin_height(spot.x, spot.y);
  let h_x = skin_height(spot.x + rel, spot.y);
  let h_y = skin_height(spot.x, spot.y + rel);
  let bump = vec2f(h_x - h0, h_y - h0) / rel * 0.0007;
  let n = normalize(vec3f(u * 0.85 - bump, 0.45 + 0.55 * height));
  let light = normalize(vec3f(-0.45, 0.6, 0.7));
  let lit = clamp(dot(n, light) * 0.7 + 0.45, 0.0, 1.0);
  let inward = smoothstep(0.0, 1.0, height);
  // the colours of the worm's head: beetroot, deeper in the middle of the roundness and lighter at its edge
  // (a little darker than the head)
  let deep = vec3f(0.36, 0.1, 0.2);
  let bright = vec3f(0.6, 0.21, 0.33);
  var flesh = mix(deep, bright, inward);
  flesh = flesh * (0.84 + 0.3 * lit * (1.0 - 0.5 * inward)) + vec3f(0.55, 0.38, 0.42) * pow(lit, 6.0) * 0.12 * (1.0 - inward);
  // light shining through the thin edge
  flesh += vec3f(0.14, 0.03, 0.03) * (1.0 - smoothstep(0.0, 0.35, inward)) * lit;
  let facing = clamp(dot(n, normalize(light + vec3f(0.0, 0.0, 1.0))), 0.0, 1.0);
  flesh += vec3f(1.0, 0.85, 0.85) * (pow(facing, 40.0) * 0.18 + pow(facing, 8.0) * 0.07) * 2.2;
  return mix(under, flesh, cover);
}
`,u0=`// The numbers that can be changed while the game runs: one flat list of floats, kept in vec4s, written by the page and read by every shader that has a tunable in it
// (a tunable constant comes out in the shader as tun(its place in the list), and not as a number).
fn tun(i: u32) -> f32 {
  return tunables[i >> 2u][i & 3u];
}
`,qi={worm:sr,clit:El,fatty:wr,jelly:$l,hole:Fh},rs=[...new Set(Object.values(qi).flatMap(n=>n.shared.map(e=>e.key)))],ls=Object.fromEntries(rs.map((n,e)=>[n,e])),na=Math.ceil(rs.length/4)*4,aa=na+Ze*vn,hs=Math.ceil((aa+Pi*os)/4);function Lt(n,e){return na+n*vn+e}function Ns(n,e){return aa+n*os+e}const p0=`// The fatty: a big leather sack standing on the floor, drawn as skin: soft and heavy, lit from above, with rolls and creases across it, a few blemishes, and
// darker where it meets the floor and along its rim. Its outline is fatty_body (tube.wgsl); the passage and the chamber inside it are drawn by tube_shade, over this.
fn fatty_skin(i: u32, p: vec2f, d: f32, outward: vec2f) -> vec3f {
  let c = TUBE_C[i];
  let l = tube_frame(i, p);
  let v = c.x - l.y;
  let u = l.x - TUBE_A[i].x;
  // the way the skin faces: the outline's outward direction, for a normal that rounds off towards the rim
  let roundness = clamp(-d / (0.5 * c.z), 0.0, 1.0);
  let facing = normalize(vec3f(outward * (1.0 - roundness * roundness), 0.35 + 0.65 * roundness));
  let light = normalize(vec3f(-0.4, 0.7, 0.6));
  let diffuse = clamp(dot(facing, light) * 0.6 + 0.5, 0.0, 1.0);
  // rolls: soft creases that run across the sack, a little wavy, the deeper ones under the belly
  let wave = sin(v * 11.0 + 2.6 * sin(u * 7.0 + 1.0) + 0.9 * sin(v * 3.0));
  let crease = smoothstep(0.82, 1.0, wave) * (0.45 + 0.55 * smoothstep(0.0, 1.0, -u / c.z));
  let roll = 0.5 + 0.5 * sin(v * 5.3 + 1.7 * sin(u * 4.0));
  // fine grain and blemishes
  // (in its own frame: the grain and the blemishes swim with the skin, and do not stay behind in the world)
  let own = vec2f(l.x - TUBE_A[i].x, l.y - c.x);
  let grain = flesh_noise(own * 70.0) - 0.5;
  let spots = smoothstep(0.88, 0.96, flesh_noise(own * 36.0 + 3.0));
  var skin = mix(vec3f(0.74, 0.52, 0.46), vec3f(0.90, 0.70, 0.60), diffuse);
  skin = skin * (0.93 + 0.14 * roll) * (1.0 + 0.08 * grain);
  skin = mix(skin, vec3f(0.60, 0.38, 0.36), 0.55 * crease);
  skin = mix(skin, vec3f(0.62, 0.40, 0.34), 0.5 * spots);
  // the rim is darker and redder, where the skin is thin; and under it, near the floor, a shadow
  skin = mix(skin, vec3f(0.55, 0.30, 0.30), 0.55 * smoothstep(-0.05, 0.0, d));
  skin = skin * (1.0 - 0.35 * (1.0 - smoothstep(0.0, 0.12, p.y - floor_height(p.x))));
  return skin;
}

fn fatty_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  var col = base;
  for (var i = 0u; i < TUBES; i += 1u) {
    if (!tube_is_fatty(i)) { continue; }
    let c = TUBE_C[i];
    if (length(p - tube_world(i, vec2f(TUBE_A[i].x, c.x - 0.5 * c.y))) > 0.5 * c.y + c.z + 0.1) { continue; }
    let skin = fatty_skin_at(i, p);
    let cover = smoothstep(px, -px, skin.x);
    if (cover <= 0.0) { continue; }
    col = mix(col, fatty_skin(i, p, skin.x, skin.yz), cover);
  }
  return col;
}
`,_0=`fn hash21(p: vec2f) -> f32 {
  return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453);
}

fn floor_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  var d = p.y - floor_height(p.x); // > 0 above the floor
  // (in a closed room the walls and the roof are ground, too: sand, the same as the floor)
  if (WORLD_ROOM > 0.5) { d = min(d, wall_distance(p)); }
  let cover = smoothstep(px, -px, d);
  if (cover <= 0.0) { return base; }
  let depth = clamp(-d * 7.0, 0.0, 1.0);
  let grain = hash21(floor(p * 220.0));
  var sand = mix(vec3f(0.62, 0.50, 0.32), vec3f(0.22, 0.16, 0.11), depth);
  sand = sand * (0.92 + 0.16 * grain);
  let rim = smoothstep(0.012, 0.0, -d);
  sand = mix(sand, vec3f(0.78, 0.68, 0.46), rim * 0.5);
  return mix(base, sand, cover);
}

// Under the pond's bottom: rock. (The sides are open, the pond wraps round, and above it is the air.)
fn walls_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  let inside = p.y; // > 0 in the pond
  let cover = smoothstep(px, -px, inside);
  if (cover <= 0.0) { return base; }
  let grain = hash21(floor(p * 160.0));
  var rock = vec3f(0.09, 0.10, 0.13) * (0.85 + 0.3 * grain);
  rock = mix(rock, vec3f(0.20, 0.22, 0.26), smoothstep(0.02, 0.0, -inside) * 0.6);
  return mix(base, rock, cover);
}
`,m0=`// The pond wraps round sideways: column -1 is the last column, and column GW the first.
fn idx(i: i32, j: i32) -> u32 {
  if (!WRAP_X) { return u32(j * GW + clamp(i, 0, GW - 1)); }
  return u32(j * GW + ((i % GW) + GW) % GW);
}

fn cell_center(i: i32, j: i32) -> vec2f {
  return vec2f((f32(i) + 0.5) * CELL, (f32(j) + 0.5) * CELL);
}

// The floor and the lid (the top of the air) are solid; the sides are not, the pond wraps round.
fn is_solid(i: i32, j: i32) -> bool {
  if (j < 0 || j >= GH) { return true; }
  if (!WRAP_X && (i < 0 || i >= GW)) { return true; }
  return scal[MASK + idx(i, j)] > 0.5;
}

fn vel_at(base: u32, i: i32, j: i32) -> vec2f {
  if (is_solid(i, j)) { return vec2f(0.0); }
  return vel[base + idx(i, j)];
}

fn scal_at(base: u32, i: i32, j: i32) -> f32 {
  if (is_solid(i, j)) { return 0.0; }
  return scal[base + idx(i, j)];
}

// Which fluid is at a cell: 1 water, 0 air. The sand counts as water, and what is over the lid as air.
// The level the sea tries to keep at x, now: the still level with waves running over it, a few of different lengths and speeds,
// going both ways, so it is never one clean wave. The water above this level is pulled down, and the air under it up, and so the
// surface rises and falls and the water follows with a push. How high they are, \`params.waves\` sets. The lengths are whole
// numbers of times round the pond, so the waves join at its seam.
fn surface_level(x: f32) -> f32 {
  let k = 6.2831853 * x / WORLD_W;
  let t = params.time;
  let swell = 0.6 * sin(3.0 * k - 0.8 * t) + 0.3 * sin(5.0 * k + 1.1 * t + 1.3) + 0.15 * sin(9.0 * k - 1.7 * t + 4.0);
  return WORLD_H + @WAVE_HEIGHT@ * params.waves * swell;
}

fn phase_at(i: i32, j: i32) -> f32 {
  if (j >= GH) { return 0.0; }
  if (j < 0) { return 1.0; }
  // (a solid cell is water or air as the level of the surface has it, so a platform in the air does not lend it water)
  if (is_solid(i, j)) { return select(0.0, 1.0, (f32(j) + 0.5) * CELL < surface_level((f32(i) + 0.5) * CELL)); }
  return scal[PHA + idx(i, j)];
}

fn sample_phase(p: vec2f) -> f32 {
  let g = p / CELL - vec2f(0.5);
  let i0 = i32(floor(g.x));
  let j0 = i32(floor(g.y));
  let f = g - vec2f(f32(i0), f32(j0));
  return mix(
    mix(phase_at(i0, j0), phase_at(i0 + 1, j0), f.x),
    mix(phase_at(i0, j0 + 1), phase_at(i0 + 1, j0 + 1), f.x),
    f.y,
  );
}

fn sample_vel(base: u32, p: vec2f) -> vec2f {
  let g = p / CELL - vec2f(0.5);
  let i0 = i32(floor(g.x));
  let j0 = i32(floor(g.y));
  let f = g - vec2f(f32(i0), f32(j0));
  let a = vel_at(base, i0, j0);
  let b = vel_at(base, i0 + 1, j0);
  let c = vel_at(base, i0, j0 + 1);
  let d = vel_at(base, i0 + 1, j0 + 1);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

fn sample_scal(base: u32, p: vec2f) -> f32 {
  let g = p / CELL - vec2f(0.5);
  let i0 = i32(floor(g.x));
  let j0 = i32(floor(g.y));
  let f = g - vec2f(f32(i0), f32(j0));
  let a = scal_at(base, i0, j0);
  let b = scal_at(base, i0 + 1, j0);
  let c = scal_at(base, i0, j0 + 1);
  let d = scal_at(base, i0 + 1, j0 + 1);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// Fluid velocity at every Lagrangian point, from the end of the previous step.
@compute @workgroup_size(64)
fn sample_points(@builtin(global_invocation_id) gid: vec3u) {
  let k = gid.x;
  if (k >= N_POINTS) { return; }
  sampled[k] = sample_vel(VA, pts[k].xy);
}

// External forces, then the Lagrangian points (algae, organelles, worm) drag the fluid
// towards their own velocity (direct forcing).
@compute @workgroup_size(8, 8)
fn forcing(@builtin(global_invocation_id) gid: vec3u) {
  let i = i32(gid.x);
  let j = i32(gid.y);
  if (i >= GW || j >= GH) { return; }
  let id = idx(i, j);
  if (is_solid(i, j)) {
    vel[VA + id] = vec2f(0.0);
    return;
  }
  let p = cell_center(i, j);
  var u = vel[VA + id];

  // A sloshing current: the forcing varies with depth, so it is not cancelled by pressure.
  // how high in the water, 0 at the floor and 1 at the surface
  let y = clamp((p.y - @FLOOR_BASE@) / (WORLD_H - @FLOOR_BASE@), 0.0, 1.0);
  let slosh = sin(params.time * 0.7) * 0.6 + sin(params.time * 1.9 + 1.3) * 0.25;
  // which fluid it is: the current and the rest are of the water, not the air
  let phase = scal[PHA + id];
  u.x += @CURRENT@ * slosh * (0.6 - y) * DT * phase;
  // The steady current, left to right: it is faster higher up, in gusts, and is not felt on the floor, nor
  // in the cavities of the tubes under it.
  let clear = smoothstep(0.0, 0.06, p.y - floor_height(p.x)) * phase;
  let gust = 0.75 + 0.25 * sin(params.time * 0.5 + p.x * 2.0943951) + 0.15 * sin(params.time * 1.3 - p.x * 6.2831853);
  // (the current is the player's setting, to the left or the right; with none the water is left alone, not drawn to rest either)
  let flow = @FLOW@ * params.stream * gust * (0.7 + 0.3 * y) * clear;
  u.x += (flow - u.x) * min(1.0, @FLOW_PULL@ * DT) * clear * abs(params.stream);
  // Warm vents: dye is buoyant.
  u.y += @VENT_BUOY@ * scal[DA + id] * DT;
  u = u * (1.0 - (@FRICTION@ + @AIR_DAMP@ * (1.0 - phase)) * DT);
  // Two fluids: the water that is above its level is heavier than the air it is in, and falls; air that has
  // got under the surface is lighter, and rises. At the right levels there is no force at all.
  u.y -= @GRAVITY@ * (phase - select(0.0, 1.0, p.y < surface_level(p.x))) * DT;
  u = hole_jet(p, phase, waste_jet(p, sucker_inflow(p, sucker_milk_jet(p, milk_jet(p, white_jet(p, u))))));
  // the fluid of a hole in the air falls
  // the walls of a tube push the water in its passage down, towards the cavity
  let pull = tube_pull(p);
  if (dot(pull, pull) > 0.0) { u += (pull - u) * min(1.0, 5.0 * DT); }
  // The white fluid is sticky: it brakes whatever moves in it.
  // (in the water only: in the air it would stop the stream at the opening, and the fluid would not go out of it)
  u = u * (1.0 - @WHITE_DRAG@ * scal[WA + id] * smoothstep(0.3, 0.7, phase) * DT);

  // Only look at the body when this cell is near it.
  // (the algae, the hairs of the tubes and the tentacles are carried by the water, but do not drag it along: looking for the few of them that are near, for each of all the cells, was the dearest
  // part of this pass, and what they did to the water is hardly to be seen)
  let slime = scal[WA + id];
  for (var o = 0u; o < ORGS; o += 1u) {
    let near = length(wrap_delta(p - body[5u * o].xy));
    let org_first = ORG_START + o * ORG_POINTS;
    if (near < R + 3.0 * CELL) {
      for (var k = 0u; k < BODY_N; k += 1u) { u = stick(couple(u, p, org_first + k), p, org_first + k, slime); }
    }
    if (near < R + @TAIL_REACH@) {
      for (var k = BODY_N; k < ORG_POINTS; k += 1u) { u = couple(u, p, org_first + k); }
    }
  }
  for (var s = 0u; s < WORMS; s += 1u) {
    // near the middle of the worm's body (its head is at one end)
    if (length(wrap_delta(p - pts[WORM_START + s * WORM_N + worm_points(s) / 2u].xy)) < @WORM_REACH@) {
      for (var i = 0u; i < worm_points(s); i += 1u) { u = stick(couple(u, p, WORM_START + s * WORM_N + i), p, WORM_START + s * WORM_N + i, slime); }
    }
  }
  // the ball in the water stirs it
  u = ball_couple(u, p);
  vel[VA + id] = u;
}

// The ball stirs the water: where the fluid is in the water, near the ball, it is drawn towards the ball's own speed, as it is by a point of a worm (couple, in water.wgsl); along the way
// the ball has gone in a step, so that a fast ball leaves no gaps. (Not the air: things only move the water.)
fn ball_couple(u: vec2f, p: vec2f) -> vec2f {
  if (params.ball_on < 0.001) { return u; }
  if (scal[PHA + idx(i32(p.x / CELL), i32(p.y / CELL))] < 0.5) { return u; }
  let v = clamp(body[BALL_BASE].zw, vec2f(-1.5), vec2f(1.5));
  let reach = @BALL_STIR_REACH@ * params.ball_on;
  var result = u;
  for (var k = 0u; k < 3u; k += 1u) {
    let d = length(wrap_delta(p - ball_at(k)));
    if (d >= reach) { continue; }
    let t = d / reach;
    result = result + (v - result) * (@BALL_STIR@ * (1.0 - t * t) * (1.0 - t * t));
  }
  return result;
}

// A Lagrangian point drags the fluid in a cell towards its own velocity.
fn couple(u: vec2f, p: vec2f, k: u32) -> vec2f {
  // the air is not dragged along by things: they only move the water (and what is above it just flies)
  if (scal[PHA + idx(i32(p.x / CELL), i32(p.y / CELL))] < 0.5) { return u; }
  let info = ptStatic[2u * k];
  let pt = pts[k];
  let d = length(wrap_delta(p - pt.xy));
  if (d >= info.y) { return u; }
  let t = d / info.y;
  let w = info.x * (1.0 - t * t) * (1.0 - t * t);
  return u + (pt.zw - u) * w;
}

// The white fluid sticks to what it touches: close to a point of a body, where there is some of it, it is held
// to the body's own velocity, so it is carried along with it, and when the body goes on it is drawn out into strands.
fn stick(u: vec2f, p: vec2f, k: u32, slime: f32) -> vec2f {
  if (slime < 0.05) { return u; }
  let d = length(wrap_delta(p - pts[k].xy));
  if (d >= @WHITE_STICK_REACH@) { return u; }
  let t = d / @WHITE_STICK_REACH@;
  let w = min(1.0, @WHITE_STICK@ * slime * (1.0 - t * t));
  return u + (pts[k].zw - u) * w;
}

fn vent_emit(p: vec2f, vx: f32) -> f32 {
  let c = vec2f(vx, floor_height(vx) + 0.012);
  let d = wrap_delta(p - c);
  return exp(-dot(d, d) / (2.0 * 0.012 * 0.012));
}

// Semi-Lagrangian advection of velocity, dye and the white fluid. A -> B. Viscosity comes after.
@compute @workgroup_size(8, 8)
fn advect(@builtin(global_invocation_id) gid: vec3u) {
  let i = i32(gid.x);
  let j = i32(gid.y);
  if (i >= GW || j >= GH) { return; }
  let id = idx(i, j);
  let p_here = cell_center(i, j);
  if (is_solid(i, j)) {
    vel[VB + id] = vec2f(0.0);
    scal[DB + id] = 0.0;
    scal[WB + id] = 0.0;
    scal[LB + id] = 0.0;
    scal[AGB + id] = 0.0;
    scal[TXB + id] = p_here.x;
    scal[TYB + id] = p_here.y;
    // (water or air as the surface has it: a platform in the air has no film of water on it)
    scal[PHB + id] = select(0.0, 1.0, p_here.y < surface_level(p_here.x));
    return;
  }
  let p = cell_center(i, j);
  let u = vel[VA + id];
  let back = p - u * DT;

  var nv = sample_vel(VA, back);
  let sp = length(nv);
  if (sp > 1.2) { nv = nv * (1.2 / sp); }
  vel[VB + id] = nv;

  var d = sample_scal(DA, back) * (1.0 - @DYE_DECAY@ * DT);
  d += @EMIT@ * DT * (vent_emit(p, @VENT0@) + vent_emit(p, @VENT1@) + vent_emit(p, @VENT2@)) + hole_emit(p, @HOLE_DYE@) * DT;
  scal[DB + id] = clamp(d, 0.0, 1.0);

  // The runny brown fluid of the waste: only carried along, and thinning out; not sticky, not held together.
  // (in the air it does not thin out: it falls whole, as a liquid does, to the water)
  let runny_decay = @WASTE_RUNNY_DECAY@ * select(1.0, 0.0, sample_phase(back) < 0.5 && (hole_air(p) > 0.5 || dung_air(p) > 0.5));
  let falling = sample_phase(back) < 0.5 && (hole_air(p) > 0.5 || dung_air(p) > 0.5);
  // (the fluids are heavy: they fall by themselves, in the air fast, and the brown one sinks in the water slowly, and it is the fluid alone that is carried down, a little more than the flow carries it,
  // and not the cell that it is in: the air in the cell is not carried down with it, and does not get mixed into the water: air has hardly any mass beside the liquid)
  // (and just under the surface too, where what falls from the air above is taken in: if only the air cells took it from above, it would be lost at the surface, and vanish as it fell in)
  let in_air_here = sample_phase(back) < 0.5 || sample_phase(back + vec2f(0.0, 0.03)) < 0.5;
  // (it does not fall at once at its full speed: that would make a column of the stream, straight down from the opening, and not a stream along the way it was thrown; it goes along that way, bent down more and more)
  let back_runny = back + vec2f(0.0, select(0.15, 0.5, in_air_here) * DT);
  var runny = sample_scal(LA, back_runny) * (1.0 - runny_decay * DT) + (waste_runny_emit(p) + hole_emit(p, @HOLE_BROWN@)) * DT;
  // (in the air it is held together as a liquid is, one body with an edge, and not flakes: what is fuller than a threshold fills up, and what is emptier than it empties, and it does not break up into
  // specks as it falls; the same sharpening as the white fluid has, and with a low threshold, so that a thin strand between two masses is kept)
  if (falling) {
    runny = min(runny, 1.0);
    runny = runny + @WHITE_SHARPEN@ * 2.0 * DT * runny * (1.0 - runny) * (runny - 0.2) * 2.0;
  }
  let runny_now = clamp(runny, 0.0, 1.0) * select(0.0, 1.0, sample_phase(back) > 0.5 || hole_air(p) > 0.5 || dung_air(p) > 0.5);
  scal[LB + id] = runny_now;
  // The place the fluid came from is carried along with it. Where there is none (or hardly any yet) it is just the place itself,
  // so it starts out as the identity, and is carried, and stretched, from there.
  let carried = vec2f(sample_scal(TXA, back), sample_scal(TYA, back));
  let origin = mix(p, carried, smoothstep(0.01, 0.05, runny_now));
  scal[TXB + id] = origin.x;
  scal[TYB + id] = origin.y;

  // The white fluid squirted from the worm's tail end.
  let squirted = (white_emit(p) + milk_emit(p) + sucker_milk_emit(p) + hole_emit(p, @HOLE_WHITE@)) * DT;
  // (the white one falls faster the longer ago it was let out, as a thrown thing does: it goes out along the way of the stream, and bends down, and does not go straight down as a column)
  let back_white = back + vec2f(0.0, select(0.0, min(4.0 * sample_scal(AGA, back), 1.6), in_air_here) * DT);
  var white = sample_scal(WA, back_white) * (1.0 - @WHITE_DECAY@ * DT) + squirted;
  // How old it is: carried with the fluid, and young again where fresh fluid is squirted in. From some age on it dissolves ever
  // faster, so that all of it is gone by its lifetime, whatever the sharpening does to keep it together.
  // (its age is carried the way it is: down with it as it falls; sampled in the cell it is in, the age of a thing that falls would be that of the cell it falls through, and would be nothing, always, and it
  // would never gather speed in its fall, but hang in the air, and thin out there)
  let age = (sample_scal(AGA, back_white) + DT) * (1.0 - clamp(squirted / max(white, 0.0001), 0.0, 1.0));
  scal[AGB + id] = select(0.0, min(age, 100.0), white > 0.001);
  // Like mucus it holds together: the edge is kept sharp, what is fuller than the threshold fills up and
  // what is emptier empties. The threshold is low, so that when the fluid is stretched the thin strand
  // between the two masses (diluted by the advection) is not lost but held, and grows back into a thread.
  // (no more than full before it is sharpened: with a great flow the sum is many times full, and the sharpening of that is a great pull to nothing, which emptied the middle of the stream)
  white = min(white, 1.0);
  // (in the air much less: the sharpening gathers the fluid into its fullest place, and there, where it comes out, it would draw all of the stream back into the opening)
  white = white + @WHITE_SHARPEN@ * select(0.15, 1.0, sample_phase(back) > 0.5) * DT * white * (1.0 - white) * (white - @WHITE_THRESHOLD@) * 2.0;
  white = max(white - (@WHITE_MELT@ + @WHITE_FADE_RATE@ * smoothstep(@WHITE_FADE_FROM@, @WHITE_LIFETIME@, age)) * DT, 0.0);
  // The border between water and air moves with the flow, is kept sharp as the white fluid is, and is drawn
  // back a little to where it was, so the water does not slowly run out or pile up.
  // (not carried by the stream of a hole: its fluid goes into the water and mixes with it, it does not push the air in)
  var phase = sample_phase(select(back, p, hole_air(p) > 0.5));
  phase = phase + @PHASE_SHARPEN@ * DT * phase * (1.0 - phase) * (2.0 * phase - 1.0);
  phase = phase + (select(0.0, 1.0, p.y < surface_level(p.x)) - phase) * @PHASE_RESTORE@ * DT;
  scal[PHB + id] = clamp(phase, 0.0, 1.0);
  // the white fluid is a liquid, in the water and in the air
  // (and in the air too, where the worm has squirted it: it is a liquid there as well, it falls whole to the water, and does not break up into flakes: it is no longer cut off where there is no water)
  scal[WB + id] = clamp(white, 0.0, 1.0);
}

// Implicit viscosity: solve (1 - dt * div(nu grad)) u = u* by Jacobi iterations. u* is the
// advected velocity in B and stays there; iterations alternate between A and C, and the
// result is copied back to B. Viscosity is far higher where there is white fluid.
fn viscosity_a(id: u32) -> f32 {
  return (@VISC@ + @WHITE_VISC@ * scal[WA + id]) * DT / (CELL * CELL);
}

fn visc_jacobi(src: u32, dst: u32, gid: vec3u) {
  let i = i32(gid.x);
  let j = i32(gid.y);
  if (i >= GW || j >= GH) { return; }
  let id = idx(i, j);
  if (is_solid(i, j)) {
    vel[dst + id] = vec2f(0.0);
    return;
  }
  let a = viscosity_a(id);
  let around = vel_at(src, i + 1, j) + vel_at(src, i - 1, j) + vel_at(src, i, j + 1) + vel_at(src, i, j - 1);
  vel[dst + id] = (vel[VB + id] + a * around) / (1.0 + 4.0 * a);
}

@compute @workgroup_size(8, 8)
fn visc_b_a(@builtin(global_invocation_id) gid: vec3u) {
  visc_jacobi(VB, VA, gid);
}

@compute @workgroup_size(8, 8)
fn visc_a_c(@builtin(global_invocation_id) gid: vec3u) {
  visc_jacobi(VA, VC, gid);
}

@compute @workgroup_size(8, 8)
fn visc_c_a(@builtin(global_invocation_id) gid: vec3u) {
  visc_jacobi(VC, VA, gid);
}

@compute @workgroup_size(8, 8)
fn visc_finish(@builtin(global_invocation_id) gid: vec3u) {
  let i = i32(gid.x);
  let j = i32(gid.y);
  if (i >= GW || j >= GH) { return; }
  let id = idx(i, j);
  vel[VB + id] = vel[VC + id];
}

@compute @workgroup_size(8, 8)
fn divergence(@builtin(global_invocation_id) gid: vec3u) {
  let i = i32(gid.x);
  let j = i32(gid.y);
  if (i >= GW || j >= GH) { return; }
  let id = idx(i, j);
  if (is_solid(i, j)) {
    scal[DIV + id] = 0.0;
    return;
  }
  let r = vel_at(VB, i + 1, j).x;
  let l = vel_at(VB, i - 1, j).x;
  let t = vel_at(VB, i, j + 1).y;
  let b = vel_at(VB, i, j - 1).y;
  scal[DIV + id] = (r - l + t - b) / (2.0 * CELL);
}

fn press_at(base: u32, i: i32, j: i32, center: f32) -> f32 {
  if (is_solid(i, j)) { return center; }
  return scal[base + idx(i, j)];
}

fn jacobi(src: u32, dst: u32, gid: vec3u) {
  let i = i32(gid.x);
  let j = i32(gid.y);
  if (i >= GW || j >= GH) { return; }
  let id = idx(i, j);
  if (is_solid(i, j)) {
    scal[dst + id] = 0.0;
    return;
  }
  let c = scal[src + id];
  let s = press_at(src, i + 1, j, c) + press_at(src, i - 1, j, c) + press_at(src, i, j + 1, c) + press_at(src, i, j - 1, c);
  scal[dst + id] = (s - CELL * CELL * scal[DIV + id]) * 0.25;
}

@compute @workgroup_size(8, 8)
fn jacobi_ab(@builtin(global_invocation_id) gid: vec3u) {
  jacobi(PA, PB, gid);
}

@compute @workgroup_size(8, 8)
fn jacobi_ba(@builtin(global_invocation_id) gid: vec3u) {
  jacobi(PB, PA, gid);
}

// Subtract the pressure gradient: B -> A, which is the velocity of the next step.
@compute @workgroup_size(8, 8)
fn project(@builtin(global_invocation_id) gid: vec3u) {
  let i = i32(gid.x);
  let j = i32(gid.y);
  if (i >= GW || j >= GH) { return; }
  let id = idx(i, j);
  if (is_solid(i, j)) {
    vel[VA + id] = vec2f(0.0);
    return;
  }
  let c = scal[PA + id];
  let gx = (press_at(PA, i + 1, j, c) - press_at(PA, i - 1, j, c)) / (2.0 * CELL);
  let gy = (press_at(PA, i, j + 1, c) - press_at(PA, i, j - 1, c)) / (2.0 * CELL);
  vel[VA + id] = vel[VB + id] - vec2f(gx, gy);
}

@compute @workgroup_size(8, 8)
fn copy_dye(@builtin(global_invocation_id) gid: vec3u) {
  let i = i32(gid.x);
  let j = i32(gid.y);
  if (i >= GW || j >= GH) { return; }
  let id = idx(i, j);
  scal[DA + id] = scal[DB + id];
  scal[WA + id] = scal[WB + id];
  scal[LA + id] = scal[LB + id];
  scal[AGA + id] = scal[AGB + id];
  scal[TXA + id] = scal[TXB + id];
  scal[TYA + id] = scal[TYB + id];
  scal[PHA + id] = scal[PHB + id];
}
`,g0=`fn cell_index(i: i32, j: i32) -> u32 {
  // the pond wraps round sideways
  if (!WRAP_X) { return u32(clamp(j, 0, GH - 1) * GW + clamp(i, 0, GW - 1)); }
  return u32(clamp(j, 0, GH - 1) * GW + ((i % GW) + GW) % GW);
}

// Bilinear reads, so the grid does not show as blocks.
fn scalar_smooth(base: u32, p: vec2f) -> f32 {
  let g = p / CELL - vec2f(0.5);
  let i0 = i32(floor(g.x));
  let j0 = i32(floor(g.y));
  let f = g - vec2f(f32(i0), f32(j0));
  let a = scal[base + cell_index(i0, j0)];
  let b = scal[base + cell_index(i0 + 1, j0)];
  let c = scal[base + cell_index(i0, j0 + 1)];
  let d = scal[base + cell_index(i0 + 1, j0 + 1)];
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

fn speed_smooth(p: vec2f) -> f32 {
  let g = p / CELL - vec2f(0.5);
  let i0 = i32(floor(g.x));
  let j0 = i32(floor(g.y));
  let f = g - vec2f(f32(i0), f32(j0));
  let a = vel[cell_index(i0, j0)];
  let b = vel[cell_index(i0 + 1, j0)];
  let c = vel[cell_index(i0, j0 + 1)];
  let d = vel[cell_index(i0 + 1, j0 + 1)];
  return length(mix(mix(a, b, f.x), mix(c, d, f.x), f.y));
}

fn water_color(p: vec2f) -> vec3f {
  // how high in the water, 0 at the floor and 1 at the surface
  let y = clamp((p.y - @FLOOR_BASE@) / (WORLD_H - @FLOOR_BASE@), 0.0, 1.0);
  var col = mix(vec3f(0.01, 0.07, 0.13), vec3f(0.08, 0.38, 0.50), y * y * 0.6 + y * 0.4);
  // slow light shafts from the surface
  let shaft = 0.5 + 0.5 * sin(p.x * 6.2831853 + p.y * 2.5 + params.time * 0.25);
  col += vec3f(0.03, 0.08, 0.07) * shaft * y;

  let dye = scalar_smooth(DA, p);
  let sp = min(speed_smooth(p) * 2.0, 1.0);
  col += vec3f(0.30, 0.70, 0.70) * dye * 0.55;
  col += vec3f(0.04, 0.10, 0.13) * sp;
  return col;
}

// The water and the air over it: the two fluids of the simulation, the line between them bright, and a little
// lighter just under it.
fn smooth_phase(p: vec2f) -> f32 {
  let raw = scalar_smooth(PHA, p);
  // away from the surface it is all water or all air
  if (abs(p.y - WORLD_H) > 0.14) { return raw; }
  // The grid is coarse, and the line between water and air runs in steps along it. Near the surface the phase is averaged over a few
  // points round it, more along the surface than across it, so the steps are smoothed away, and then made sharp again, so the line
  // is a clean curve.
  var sum = 0.0;
  var weights = 0.0;
  for (var i = -2; i <= 2; i += 1) {
    for (var j = -1; j <= 1; j += 1) {
      let weight = (3.0 - abs(f32(i))) * (2.0 - abs(f32(j)));
      sum += weight * scalar_smooth(PHA, p + vec2f(f32(i) * 0.8, f32(j) * 0.5) * CELL);
      weights += weight;
    }
  }
  return smoothstep(0.2, 0.8, sum / weights);
}

fn sky_and_water(p: vec2f) -> vec3f {
  let phase = smooth_phase(p);
  var col: vec3f;
  if (phase > 0.7) {
    col = water_color(p);
  } else if (phase < 0.3) {
    col = air_color(p);
  } else {
    col = mix(air_color(p), water_color(p), smoothstep(0.3, 0.7, phase));
  }
  col = mix(col, vec3f(0.90, 0.97, 1.0) * mix(sky_tint(), vec3f(1.0), 0.4), smoothstep(0.35, 0.0, abs(phase - 0.5)) * 0.55);
  return col;
}

// Seen from under the water: everything wavers a little, as it does through water, slow ripples that shift the
// picture about. Not at the surface, nor above it.
fn water_distortion(p: vec2f) -> vec2f {
  // (only in the water itself: air that has got under the old level of the surface is the sky, and shows no seam)
  let in_water = smoothstep(0.5, 0.9, scalar_smooth(PHA, vec2f(wrap_x(p.x), p.y)));
  let strength = smoothstep(WORLD_H + 0.01, WORLD_H - 0.06, p.y) * in_water * @WATER_WAVER@;
  let t = params.time;
  return vec2f(
    sin(p.y * 38.0 + t * 1.7 + sin(p.x * 9.0 + t * 0.6) * 1.5) + 0.6 * sin(p.y * 71.0 - t * 2.3 + p.x * 13.0),
    cos(p.x * 33.0 + t * 1.3 + sin(p.y * 11.0 - t * 0.7) * 1.5) + 0.6 * cos(p.x * 64.0 + t * 2.1 - p.y * 17.0),
  ) * strength;
}
`,w0=`// The nozzle of a worm's white fluid is its head, pointing the way the head points.
// Returns (position.xy, direction.xy).
fn white_nozzle(s: u32) -> vec4f {
  let first = pts[WORM_START + s * WORM_N].xy;
  let second = pts[WORM_START + s * WORM_N + 1u].xy;
  return vec4f(first, normalize(first - second));
}

// A squirt: how long ago it began (npc[5s+2].y), and where, and which way (npc[5s+4], stored when it
// began so that the cloud stays where it happened while the worm swims on). The shot straight
// ahead lasts a very short time; the mushroom cloud at its head lasts longer.
fn squirt_age(s: u32) -> f32 {
  return npc[WORM_STRIDE * s + 2u].y;
}

fn white_squirting(s: u32) -> bool {
  return squirt_age(s) < @WHITE_SQUIRT_SECONDS@;
}

fn white_active(s: u32) -> bool {
  return squirt_age(s) < @WHITE_MUSH_SECONDS@;
}

// The two vortices at the head of the cloud: they move on ahead and spread apart, one each side of
// the shot's line. side is 1 for the left one, -1 for the right one.
fn mushroom_core_position(s: u32, side: f32) -> vec2f {
  let origin = npc[WORM_STRIDE * s + 4u];
  let age = squirt_age(s);
  let perp = vec2f(-origin.w, origin.z);
  let head = origin.xy + origin.zw * (@WHITE_MUSH_HEAD0@ + @WHITE_MUSH_HEAD_SPEED@ * age);
  return head + perp * side * (@WHITE_MUSH_H0@ + @WHITE_MUSH_SPREAD@ * age);
}

fn mushroom_core_radius(age: f32) -> f32 {
  return @WHITE_MUSH_CORE0@ + @WHITE_MUSH_CORE_GROW@ * age;
}

// How strongly the vortices spin: strongest at the start, falling to nothing by the end of the cloud.
fn mushroom_strength(age: f32) -> f32 {
  let left = max(1.0 - age / @WHITE_MUSH_SECONDS@, 0.0);
  return @WHITE_MUSH_GAMMA@ * left * left;
}

fn cloud_hash(p: vec2f) -> f32 {
  return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453);
}

fn cloud_noise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(cloud_hash(i), cloud_hash(i + vec2f(1.0, 0.0)), u.x), mix(cloud_hash(i + vec2f(0.0, 1.0)), cloud_hash(i + vec2f(1.0, 1.0)), u.x), u.y);
}

// How much of the fluid gets through at a place in the cloud: it is ragged, with holes where one noise
// pattern is low, and thin filaments where another makes ridges, not an even puff. \`seed\` tells the
// squirts apart, so no two clouds look alike.
fn cloud_structure(q: vec2f, seed: f32) -> f32 {
  let holes = smoothstep(@WHITE_STRUCT_HOLE_LO@, @WHITE_STRUCT_HOLE_HI@, cloud_noise(q + vec2f(seed, 0.0)));
  let ridge = 1.0 - abs(2.0 * cloud_noise(q * 1.9 + vec2f(19.7, seed)) - 1.0);
  let filaments = mix(1.0 - @WHITE_STRUCT_FIL@, 1.0, smoothstep(0.55, 0.9, ridge));
  return holes * filaments;
}

// The white fluid squirted at point p, per second. The stem: while the shot lasts, a narrow beam just
// ahead of where it began. The cap: for a while the two vortices are fed fluid, so the cloud has a
// body for them to curl over.
fn white_emit(p: vec2f) -> f32 {
  var rate = 0.0;
  for (var s = 0u; s < WORMS; s += 1u) {
    // the thread the slime is drawn out into, from where it holds to the place on the body that it holds on to
    let tether = npc[WORM_STRIDE * s + 2u].x;
    if (tether > 0.0) {
      let anchor = npc[WORM_STRIDE * s + 3u].zw;
      let held = pts[WORM_START + s * WORM_N + u32(npc[WORM_STRIDE * s + 2u].w)].xy;
      let line = wrap_delta(held - anchor);
      let rel = wrap_delta(p - anchor);
      let along = clamp(dot(rel, line) / max(dot(line, line), 0.000001), 0.0, 1.0);
      let across = length(rel - line * along);
      rate += @WHITE_TETHER_EMIT@ * smoothstep(0.0, 0.5, tether) * (1.0 - smoothstep(0.3 * CELL, 1.0 * CELL, across));
    }
    if (!white_active(s)) { continue; }
    let age = squirt_age(s);
    let origin = npc[WORM_STRIDE * s + 4u];
    let seed = fract(origin.x * 31.7 + origin.y * 17.3 + origin.z * 5.1) * 50.0;
    if (white_squirting(s)) {
      let rel = wrap_delta(p - origin.xy);
      let along = dot(rel, origin.zw);
      let side = dot(rel, vec2f(-origin.w, origin.z));
      if (along >= 0.0 && along < 0.04) {
        // the shot erupts in puffs, and is ragged across
        let puff = 0.45 + 0.55 * cloud_noise(vec2f(age * @WHITE_STRUCT_FLICKER@, seed));
        rate += @WHITE_EMIT@ * puff * clamp(1.0 - abs(side) / @WHITE_JET_WIDTH@, 0.0, 1.0) * mix(0.5, 1.0, cloud_structure(p * @WHITE_STRUCT_FREQ@, seed));
      }
    }
    if (age < @WHITE_MUSH_CAP_SECONDS@) {
      let radius = mushroom_core_radius(age);
      let feed = @WHITE_MUSH_CAP_EMIT@ * (1.0 - age / @WHITE_MUSH_CAP_SECONDS@);
      let left = p - mushroom_core_position(s, 1.0);
      let right = p - mushroom_core_position(s, -1.0);
      // the vortices are fed through the ragged pattern: holes and filaments in the body of the cloud
      let ragged = cloud_structure(p * @WHITE_STRUCT_FREQ@, seed);
      rate += feed * ragged * (exp(-dot(left, left) / (2.0 * radius * radius)) + exp(-dot(right, right) / (2.0 * radius * radius)));
    }
  }
  return rate;
}

// The flow of a squirt. The stem: during the shot, the water in a narrow beam ahead is dragged up to
// the speed of the stream. The cap: two vortices at its head, spinning opposite ways so that the flow
// between them keeps going forward and the flow outside them comes back; they spread apart as they go,
// and the head curls over like a mushroom cloud.
fn white_jet(p: vec2f, u: vec2f) -> vec2f {
  var result = u;
  for (var s = 0u; s < WORMS; s += 1u) {
    if (!white_active(s)) { continue; }
    let age = squirt_age(s);
    let origin = npc[WORM_STRIDE * s + 4u];

    if (white_squirting(s)) {
      let rel = wrap_delta(p - origin.xy);
      let along = dot(rel, origin.zw);
      let side = dot(rel, vec2f(-origin.w, origin.z));
      if (along >= 0.0 && along <= @WHITE_JET_LENGTH@) {
        let width = @WHITE_JET_WIDTH@ * (1.0 + 0.6 * along / @WHITE_JET_LENGTH@);
        let k = clamp(1.0 - abs(side) / width, 0.0, 1.0);
        let weight = @WHITE_JET_COUPLING@ * k * k * (1.0 - 0.5 * along / @WHITE_JET_LENGTH@);
        result += (origin.zw * @WHITE_JET_SPEED@ - result) * weight;
      }
    }

    let seed = fract(origin.x * 31.7 + origin.y * 17.3 + origin.z * 5.1) * 50.0;
    let radius = mushroom_core_radius(age);
    let gamma = mushroom_strength(age);
    var swirl = vec2f(0.0);
    var nearest = 1000.0;
    for (var c = 0u; c < 2u; c += 1u) {
      let side = select(-1.0, 1.0, c == 0u);
      let rel = wrap_delta(p - mushroom_core_position(s, side));
      let r2 = dot(rel, rel);
      nearest = min(nearest, r2);
      // Lamb-Oseen vortex: turning one way on the left, the other on the right
      swirl += side * gamma / 6.2831853 * (1.0 - exp(-r2 / (radius * radius))) / max(r2, 0.000001) * vec2f(-rel.y, rel.x);
    }
    result += (swirl - result) * (0.9 * exp(-nearest / (4.0 * radius * radius)));

    // Turbulence: ragged eddies of two sizes around the head of the cloud, fading as it ages. They pull
    // the fluid into strands and tear holes in it as it spreads.
    let head_rel = p - 0.5 * (mushroom_core_position(s, 1.0) + mushroom_core_position(s, -1.0));
    let zone = exp(-dot(head_rel, head_rel) / (2.0 * @WHITE_TURB_ZONE@ * @WHITE_TURB_ZONE@)) * max(1.0 - age / @WHITE_MUSH_SECONDS@, 0.0);
    let big = vec2f(cloud_noise(p * 25.0 + vec2f(age * 4.0, seed)), cloud_noise(p * 25.0 + vec2f(41.3, seed - age * 4.0))) - vec2f(0.5);
    let small = vec2f(cloud_noise(p * 70.0 + vec2f(age * 7.0, seed)), cloud_noise(p * 70.0 + vec2f(13.1, seed - age * 7.0))) - vec2f(0.5);
    result += (big * 1.2 + small * 0.8) * (2.0 * @WHITE_TURB@ * zone);
  }
  return result;
}

// A flow, but at most this fast: what carries the worm along is a gentle current, never a blow.
fn gentle(flow: vec2f) -> vec2f {
  let speed = length(flow);
  return flow * min(1.0, 0.4 / max(speed, 0.00001));
}

// What a worm that is not the player wishes, in place of the player's hands: the way to go (xy, a
// direction), whether to swim (z) and whether to squirt (w). It wanders: every few seconds it picks a
// place in the open water and heads for it, steers clear of the sand and the pond's walls, swims in
// bursts with pauses between, and now and then squirts a little white fluid.
// Night, by the sky's clock: the sun is under the horizon.
fn night_now() -> bool {
  return sin(6.2831853 * params.day) < 0.0;
}

// Whether the worm is inside a fatty: in its passage or its chamber.
fn worm_in_fatty(head: vec2f) -> bool {
  if (TUBES == @PLAIN_TUBES@u) { return false; }
  for (var i = 0u; i < TUBES; i += 1u) {
    if (!tube_is_fatty(i)) { continue; }
    let a = TUBE_A[i];
    let inside = tube_frame(i, head);
    let top = tube_top(i);
    if (inside.y < top - 0.01 && inside.y > top - a.y - a.w - 0.02 && abs(wrap_dx(a.x - inside.x)) < a.w + 0.02) { return true; }
  }
  return false;
}

// Whether the worm has gone far enough in: its head is past two fifths of the length of the passage of a fatty (a little less than half), in the passage or the chamber.
fn worm_deep_in_fatty(head: vec2f) -> bool {
  if (TUBES == @PLAIN_TUBES@u) { return false; }
  for (var i = 0u; i < TUBES; i += 1u) {
    if (!tube_is_fatty(i)) { continue; }
    let a = TUBE_A[i];
    let q = tube_frame(i, head);
    let along = tube_top(i) - q.y;
    if (along > 0.4 * a.y && along < a.y + a.w + 0.02 && abs(wrap_dx(a.x - q.x)) < a.w + 0.02) { return true; }
  }
  return false;
}

// A worm that has squirted inside a fatty is done with it: for a minute it is kept from going in (the time is in the last number of its life's vec4).
fn fatty_locked(sid: u32) -> bool {
  return npc[WORM_STRIDE * sid + WORM_STRIDE - 1u].w > params.time;
}

// Whether some other worm is inside a fatty already: it is taken, and the others do not try to get in.
fn fatty_taken_by_other(sid: u32) -> bool {
  if (TUBES == @PLAIN_TUBES@u) { return false; }
  for (var w = 1u; w < WORMS; w += 1u) {
    if (w == sid) { continue; }
    if (worm_in_fatty(pts[WORM_START + w * WORM_N].xy)) { return true; }
  }
  return false;
}

// At night the worm goes into the nearest tube and stays in its chamber; and in the morning, if it is in one,
// it swims out of it. This is the way: x, y of where to head, z whether to swim, and w 1 when this applies.
fn tube_route(sid: u32, head: vec2f) -> vec4f {
  var nearest = 0u;
  var nearest_d = 1000.0;
  for (var i = 0u; i < TUBES; i += 1u) {
    if (tube_is_fatty(i)) { continue; }
    let d = abs(wrap_dx(head.x - TUBE_A[i].x));
    if (d < nearest_d) {
      nearest_d = d;
      nearest = i;
    }
  }
  // (where there are fatties, every second worm goes into a fatty, in turn, and the others into the nearest tube in the sand)
  let plain = nearest;
  if (TUBES > @PLAIN_TUBES@u && sid % 2u == 1u && sid < WORM_ADULTS) { nearest = @PLAIN_TUBES@u + (sid / 2u) % max(TUBES - @PLAIN_TUBES@u, 1u); }
  // (a fatty with a worm in it is full: a worm that is not in it goes to the tube in the sand instead)
  if (tube_is_fatty(nearest) && !worm_in_fatty(head) && fatty_taken_by_other(sid)) { nearest = plain; }
  // (and a worm that has squirted in a fatty swims out of it, whatever the hour, and does not go back for a minute)
  var leaving = false;
  // (a young one born in a fatty swims out of it, and does not go back: it is only the grown ones that go in)
  if (fatty_locked(sid) || (sid >= WORM_ADULTS && worm_in_fatty(head))) {
    if (worm_in_fatty(head)) {
      for (var i = 0u; i < TUBES; i += 1u) {
        if (!tube_is_fatty(i)) { continue; }
        let q = tube_frame(i, head);
        if (q.y < tube_top(i) - 0.01 && abs(wrap_dx(TUBE_A[i].x - q.x)) < TUBE_A[i].w + 0.1) { nearest = i; leaving = true; }
      }
    } else if (tube_is_fatty(nearest)) {
      nearest = plain;
    }
  }
  let a = TUBE_A[nearest];
  let b = TUBE_B[nearest];
  let top = tube_top(nearest);
  // (a tube may lean: this is the worm's place in the tube's own frame)
  let inside = tube_frame(nearest, head);
  let s = (top - inside.y) / a.y;
  let across = wrap_dx(a.x - inside.x);
  let at_mouth = abs(across) < 0.05 && inside.y < top + 0.15;
  let in_tube = inside.y < top - 0.01 && abs(across) < a.w + 0.1;
  let above_mouth = tube_world(nearest, vec2f(a.x, top + 0.12));
  if (night_now() && !leaving) {
    var goal = above_mouth;
    if (at_mouth) {
      let deeper = clamp(s + 0.15, 0.0, 1.0);
      goal = tube_world(nearest, vec2f(a.x + b.x * sin(2.4 * deeper), top - deeper * a.y));
    }
    let chamber = tube_chamber(nearest);
    let settled = length(wrap_delta(chamber - head)) < 0.1;
    return vec4f(normalize(wrap_delta(goal - head) + vec2f(0.000001, 0.0)), select(1.0, 0.0, settled), 1.0);
  }
  if (in_tube) {
    let higher = clamp(s - 0.2, 0.0, 1.0);
    var goal = tube_world(nearest, vec2f(a.x + b.x * sin(2.4 * higher), top - higher * a.y));
    if (s < 0.25) { goal = above_mouth; }
    return vec4f(normalize(wrap_delta(goal - head) + vec2f(0.000001, 0.0)), 1.0, 1.0);
  }
  return vec4f(0.0);
}

// Night, and the worm is in the chamber of its tube: it lies there, with no drifting, no ripple and no turning.
fn worm_resting(head: vec2f) -> bool {
  if (!night_now()) { return false; }
  for (var i = 0u; i < TUBES; i += 1u) {
    let chamber = tube_chamber(i);
    if (length(wrap_delta(chamber - head)) < 0.1) { return true; }
  }
  return false;
}

fn worm_wishes(sid: u32, head: vec2f, head_dir: vec2f) -> vec4f {
  // in the day it is in the water, at night in a tube, and still: no squirting there, except inside a fatty, where it squirts, again and again
  let route = tube_route(sid, head);
  if (route.w > 0.5) {
    let squirts_inside = worm_deep_in_fatty(head) && !fatty_locked(sid);
    return vec4f(route.xy, route.z, select(0.0, 1.0, squirts_inside));
  }
  let leg = floor(params.time / 7.0 + f32(sid) * 1.7);
  let place = vec2f(
    0.25 + rand(leg * 5.1 + f32(sid) * 9.3) * (WORLD_W - 0.5),
    floor_height(0.25 + rand(leg * 5.1 + f32(sid) * 9.3) * (WORLD_W - 0.5)) + 0.25 + rand(leg * 2.7 + f32(sid) * 4.1) * 0.6,
  );
  var way = normalize(wrap_delta(place - head) + vec2f(0.000001, 0.0));
  // look ahead: where the sand is near the point ahead, turn away from it
  let ahead = head + head_dir * 0.14;
  let push = ground_push(ahead, 0.1);
  let near_sand = length(push);
  if (near_sand > 0.0) { way = normalize(way + push / near_sand * 2.5); }
  // keep off the pond's walls and surface
  let from_wall = min(head.y, WORLD_H - head.y);
  let near_wall = clamp(1.0 - from_wall / 0.25, 0.0, 1.0);
  way = normalize(way + vec2f(0.0, WORLD_H * 0.5 - head.y) * (3.0 * near_wall) + vec2f(0.000001, 0.0));
  // bursts of swimming with pauses, and a short squirt every so often
  let swim = fract(params.time / 5.0 + f32(sid) * 0.37) < 0.7;
  let squirt = fract(params.time / 11.0 + f32(sid) * 0.53) < 0.06;
  return vec4f(way, select(0.0, 1.0, swim), select(0.0, 1.0, squirt));
}

// A worm's place is empty until its tube's young are due. Then, if it has not been born of this pregnancy yet, it is born in the chamber, small, a
// little to one side of the middle, going any way, with its body laid out behind its head. (Of a tube's places, each is for one tube: its number
// is the tube's, times the young of a tube, and its own.)
fn worm_birth(sid: u32, slot: u32, life: u32, base_index: u32, n: u32) {
  let tube = (sid - WORM_ADULTS) / @WORM_BABIES_PER_TUBE@u;
  let due = npc[@WORM_TUBE_STATE@u + tube].x;
  if (due <= 0.0 || params.time < due || npc[life].z == due) { return; }
  let a = TUBE_A[tube];
  let chamber = tube_chamber(tube);
  let which = f32((sid - WORM_ADULTS) % @WORM_BABIES_PER_TUBE@u);
  let heading = 6.2831853 * rand(f32(sid) * 7.7 + due);
  let direction = vec2f(cos(heading), sin(heading));
  let head = chamber + vec2f(0.03 * (which - 0.5) * 2.0, 0.0);
  let segment = @WORM_SEGMENT@ * @BIRTH_BABY_SCALE@;
  var spine: array<vec2f, WORM_N>;
  for (var i = 0u; i < WORM_N; i += 1u) { spine[i] = head - direction * (segment * f32(min(i, n - 1u))); }
  npc[slot] = vec4f(head, heading, 0.0);
  npc[slot + 1u] = vec4f(0.0, 0.0, 1.0, 0.0);
  npc[slot + 2u] = vec4f(0.0, 1000.0, 0.0, 0.0);
  npc[slot + 3u] = vec4f(0.0, 0.0, 0.0, 0.0);
  npc[slot + 4u] = vec4f(0.0);
  for (var m = 0u; m < (WORM_N + 1u) / 2u; m += 1u) {
    npc[slot + 5u + m] = vec4f(spine[2u * m], spine[min(2u * m + 1u, WORM_N - 1u)]);
  }
  for (var i = 0u; i < WORM_N; i += 1u) { pts[base_index + i] = vec4f(spine[i], 0.0, 0.0); }
  scal[WORM_SCALE_BASE + sid] = @BIRTH_BABY_SCALE@;
  npc[life] = vec4f(1.0, params.time, due, 0.0);
}

// One workgroup per worm: the player's character, a snake. Its head leads. The head turns, smoothly,
// towards the cursor and swims on; the rest of the body follows the head's path, each point kept a
// segment's length behind the one in front, so the body goes where the head went, and does not turn
// round its own middle. A ripple runs down the body from head to tail, to either side of that line.
// State in npc: [s] = (head.xy, heading, turning rate), [s+1] = (speed, _, reserve of white fluid, _),
// [s+2] = (_, time since the last squirt, _, _), [s+3] = (phase of the ripple in cycles, how much it
// ripples, _, _), [s+4] = where the last squirt began and which way it went, [s+5...] = the spine, two
// points to a vec4, where s is WORM_STRIDE * the worm's number.
// How many points of the hairs from \`first\` up to \`last\` the head presses on (a hair is looked at only if its root is near the head).
fn hair_presses(first: u32, last: u32, head: vec2f, scale: f32) -> f32 {
  var pressed = 0.0;
  for (var f = first; f < last; f += 1u) {
    let b = f * SEGS;
    let root = pts[b].xy;
    if (abs(wrap_dx(head.x - root.x)) > 0.09 || abs(head.y - root.y) > 0.09) { continue; }
    for (var j = 1u; j < SEGS; j += 1u) {
      if (length(pts[b + j].xy - head) < @WORM_RADIUS@ * scale * 2.0 + 0.01) { pressed += 1.0; }
    }
  }
  return pressed;
}

@compute @workgroup_size(1)
fn worm_update(@builtin(workgroup_id) wid: vec3u) {
  let sid = wid.x;
  let slot = WORM_STRIDE * sid;
  let base_index = WORM_START + sid * WORM_N;
  // how many points of the room this worm has really got: the player's as many as they have set
  let n = worm_points(sid);
  // With the free camera, or a fatty that the player swims, the player's worm is taken away: it lies parked, under the pond, and does nothing.
  if ((@FREE_CAMERA@ > 0.5 || FATTY_PLAYER > 0.5) && sid == 0u) {
    for (var i = 0u; i < WORM_N; i += 1u) { pts[base_index + i] = vec4f(0.0, -50.0, 0.0, 0.0); }
    return;
  }
  // Is it born? A place that is empty waits for a pregnancy of its tube to be over (and then the young are born in the chamber).
  let life = slot + WORM_STRIDE - 1u;
  if (npc[life].x < 0.5) {
    worm_birth(sid, slot, life, base_index, n);
    return;
  }
  // How big it is: a grown worm is 1; a young one grows by steps, once for each minute it has lived, smoothly, to a grown one's size.
  var scale = worm_scale(sid);
  if (sid >= WORM_ADULTS) {
    let steps = floor((params.time - npc[life].y) / @BIRTH_GROWTH_SECONDS@);
    let goal_scale = min(1.0, @BIRTH_BABY_SCALE@ + (1.0 - @BIRTH_BABY_SCALE@) * steps / @BIRTH_GROWTH_STEPS@);
    scale += (goal_scale - scale) * (1.0 - exp(-@BIRTH_GROWTH_SMOOTHING@ * DT));
  }
  scal[WORM_SCALE_BASE + sid] = scale;
  var head = npc[slot].xy;
  var heading = npc[slot].z;
  var turn_rate = npc[slot].w;
  var speed = npc[slot + 1u].x;
  var reserve = npc[slot + 1u].z;
  // the push it has had from knocks against other worms, a velocity that fades away
  var knock = vec2f(npc[slot + 1u].y, npc[slot + 1u].w);
  // (in the passage of the anglerfish for too long, the player's worm is spat out: one strong push out of the mouth)
  if (sid == 0u) {
    // (the time in it is kept, but what spits it out is touching the very end of the passage)
    var in_fish = select(0.0, scal[ANGLER_BASE] + DT, angler_in_passage(head));
    if (angler_at_end(head)) {
      knock += angler_out() * @ANGLER_SPIT_SPEED@;
      in_fish = 0.0;
    }
    scal[ANGLER_BASE] = in_fish;
    // (the fish is sad when its mouth was open and the worm has swum far from it: how open it is now, and how open it was a little while ago, which is forgotten in a few seconds)
    let mouth_at = angler_local(head, angler_pose(params.time)) - vec2f(0.12, -0.011);
    let open_now = max(1.0 - smoothstep(0.05, 0.28, length(mouth_at)), select(0.0, 1.0, angler_in_passage(head)));
    let was_open = max(open_now, scal[ANGLER_BASE + 1u] - DT * 0.12);
    scal[ANGLER_BASE + 1u] = was_open;
    // (and the rod swells and twitches while the worm is drawn in, in the passage, and when it is spat out at the end of it, and for two seconds after)
    scal[ANGLER_BASE + 3u] = select(max(scal[ANGLER_BASE + 3u] - DT, 0.0), 2.0, angler_in_passage(head) || angler_at_end(head));
    // (and the camera moves smoothly to the fish while the worm is in its passage, and back to the worm when it is out)
    let on_fish = scal[ANGLER_BASE + 4u];
    scal[ANGLER_BASE + 4u] = clamp(on_fish + (select(0.0, 1.0, angler_in_passage(head)) - on_fish) * min(DT * 1.6, 1.0), 0.0, 1.0);
    // (the moment of the spit, for the rod to twitch with it)
    let at_end_now = angler_at_end(head);
    // (the whole fish lunges forward and back once for each time the worm's head has gone past half of the passage; whether it was there in the step before is kept in [6])
    let deep_now = angler_deep(head);
    var lunge_age = select(100.0, scal[ANGLER_BASE + 7u] - 1.0, scal[ANGLER_BASE + 7u] >= 0.5) + DT;
    // (and again and again, every second, for as long as the head stays that far in)
    if (deep_now && (scal[ANGLER_BASE + 6u] < 0.5 || lunge_age > 1.0)) { lunge_age = 0.0; }
    scal[ANGLER_BASE + 6u] = select(0.0, 1.0, deep_now);
    scal[ANGLER_BASE + 7u] = 1.0 + min(lunge_age, 100.0);
    // (the clits of the cave squirt at the end of every 8 seconds in which the fish has been moving without a rest: [8] how long it has gone on, seconds; it is let go of when the fish has stood still for 2 seconds
    // (the lunge is over), or the worm is not in the fish, or the light is off. [9] how long ago the squirt was, plus one, 0 when none)
    let moving = lunge_age < 0.9;
    let working = angler_in_passage(head) && params.lamp > 0.5;
    var still = select(scal[ANGLER_BASE + 10u] + DT, 0.0, moving);
    var run = select(0.0, scal[ANGLER_BASE + 8u] + DT, working);
    if (still >= 2.0) { run = 0.0; }
    var squirt_age = select(100.0, scal[ANGLER_BASE + 9u] - 1.0, scal[ANGLER_BASE + 9u] >= 0.5) + DT;
    if (run >= 8.0) { squirt_age = 0.0; run = 0.0; }
    scal[ANGLER_BASE + 8u] = run;
    scal[ANGLER_BASE + 9u] = 1.0 + min(squirt_age, 100.0);
    scal[ANGLER_BASE + 10u] = still;
    scal[ANGLER_BASE + 5u] = select(0.0, 1.0, at_end_now);
    let sad = scal[ANGLER_BASE + 2u];
    scal[ANGLER_BASE + 2u] = sad + (select(0.0, 1.0, was_open > 0.5 && open_now < 0.2) - sad) * min(DT * 3.0, 1.0);
  }
  var squirt_clock = npc[slot + 2u].y + DT;
  var ring_next = u32(npc[slot + 2u].z);
  var phase = npc[slot + 3u].x;
  var ripple = npc[slot + 3u].y;
  var spine: array<vec2f, WORM_N>;
  for (var m = 0u; m < (WORM_N + 1u) / 2u; m += 1u) {
    let pair = npc[slot + 5u + m];
    spine[2u * m] = pair.xy;
    if (2u * m + 1u < WORM_N) { spine[2u * m + 1u] = pair.zw; }
  }

  // The player steers: the head turns towards the cursor, smoothly, and the worm swims the way the head
  // points, briskly while the mouse button is held, slowly drifting otherwise. The other worms steer
  // themselves in just the same way, only their wishes come from worm_wishes, not from the player.
  var cursor = vec2f(params.aim_x, params.aim_y);
  var has_cursor = params.aim_x != 0.0 || params.aim_y != 0.0;
  // (where the camera stops at the walls of a world, or goes a little to where the cursor is, the worm is not in the middle of the screen: the player's cursor is then seen from the worm, and not from the middle)
  if (sid == 0u) {
    let at_cursor = vec2f(params.look_x * params.aspect, params.look_y) * params.view + camera_center() - worm_middle();
    let far = length(at_cursor);
    has_cursor = (params.look_x != 0.0 || params.look_y != 0.0) && far > 0.02;
    cursor = at_cursor / max(far, 0.0001);
  }
  // (W, A and D steer from the keyboard: then the cursor does not, and W swims without it)
  let keyboard = sid == 0u && (params.forward > 0.5 || params.steer != 0.0);
  if (keyboard) { has_cursor = false; }
  var wants_swim = params.swim > 0.5 || (sid == 0u && params.forward > 0.5);
  var wants_squirt = params.secrete > 0.5;
  let head_dir = vec2f(cos(heading), sin(heading));
  if (sid > 0u) {
    let wishes = worm_wishes(sid, head, head_dir);
    cursor = wishes.xy;
    has_cursor = true;
    wants_swim = wishes.z > 0.5;
    wants_squirt = wishes.w > 0.5;
  }
  // (only a grown worm squirts: a baby, born of a tube, does not; the small worms of a world are not babies)
  if (scale < 0.99 && sid >= WORM_ADULTS) { wants_squirt = false; }
  // Out of the water, above its surface, it cannot swim: no thrust and no steering, only what it had when it
  // left the water, and gravity.
  // (a worm that the bird holds hangs from its claws: it is not in the water, but it is not paralysed: it twists, and writhes when it tries to swim, and the body hangs down from the claws)
  let held_by_bird = bird_held() == sid + 1u;
  let airborne = sample_phase(head) < 0.5 && !held_by_bird;
  var turn_target = 0.0;
  // At night in its tube the worm curls up: it goes slowly round in a small circle, the body following, until its head is
  // beside its tail, and then it lies still, coiled.
  let resting = sid > 0u && worm_resting(head) && !fatty_locked(sid) && !(sid >= WORM_ADULTS && worm_in_fatty(head));
  let coiled = resting && length(head - spine[n - 1u]) < 0.01 * f32(n);
  let curling = resting && !coiled;
  if (has_cursor && !airborne && !resting) {
    let error = atan2(head_dir.x * cursor.y - head_dir.y * cursor.x, dot(head_dir, cursor));
    turn_target = clamp(@WORM_TURN_GAIN@ * error, -@WORM_TURN_MAX@, @WORM_TURN_MAX@);
  }
  // A turns the way the head points to the left, D to the right
  if (sid == 0u && params.steer != 0.0 && !airborne) { turn_target = params.steer * @WORM_TURN_MAX@; }
  // (the longer the body, the wider the coil)
  if (curling) { turn_target = 0.08 / (0.005 * f32(n)); }
  turn_rate += (turn_target - turn_rate) * (1.0 - exp(-@WORM_TURN_SMOOTH@ * DT));
  heading += turn_rate * DT;
  // (how far the head has turned in this step: the worm that has hold of something is turned by it round the place where it holds, see below)
  let turned = turn_rate * DT;
  let swimming = wants_swim && (has_cursor || (sid == 0u && params.forward > 0.5)) && !airborne;
  // the player's worm holds still until it is told to swim; the others keep drifting along on their own
  // (and one that lies in its tube at night holds still too)
  let idle_speed = select(select(@WORM_IDLE_SPEED@, 0.08, curling), 0.0, sid == 0u || coiled);
  let idle_ripple = select(@WORM_IDLE_RIPPLE@, 0.0, sid == 0u || resting);
  let idle_hz = select(@WORM_IDLE_HZ@, 0.0, sid == 0u || resting);
  // both mouse buttons held: the power stroke, the player's worm swims, and wriggles, twice as fast
  let powered = sid == 0u && params.swim > 0.5 && params.special > 0.5;
  let power = select(1.0, @WORM_POWER@, powered);
  speed += (select(select(idle_speed, @WORM_SWIM_SPEED@ * power, swimming), 0.0, airborne) - speed) * (1.0 - exp(-@WORM_ACCEL@ * DT));
  // (a worm that has hold of something with its sucker does not wave its tail, swimming or not: it is limp, and only goes forward along what it holds, like a sausage)
  let limp = sid == 0u && body[SUCKER_BASE].x > 0.5;
  ripple += (select(idle_ripple, @WORM_SWIM_RIPPLE@ * select(1.0, 3.0, held_by_bird), swimming) - ripple) * (1.0 - exp(-select(4.0, 16.0, limp) * DT));
  phase = fract(phase + select(select(idle_hz, @WORM_SWIM_HZ@ * power, swimming), 0.0, limp) * DT);
  if (limp) { ripple = 0.0; }

  // Squirting: holding C starts a new short squirt every so often, if there is reserve, and each
  // one uses some of it. The reserve slowly refills by itself.
  reserve = min(reserve + @WORM_RESERVE_REGEN@ * DT, 1.0);
  if (wants_squirt && squirt_clock >= @WHITE_SQUIRT_PERIOD@ && reserve >= @WHITE_SQUIRT_COST@) {
    squirt_clock = 0.0;
    reserve -= @WHITE_SQUIRT_COST@;
    // (the player's worm squirting in the passage of the anglerfish: the fish, which smiles, throws it out, much harder than it spits it at the end of the passage)
    if (sid == 0u && angler_in_passage(head)) { knock += angler_out() * @ANGLER_SQUIRT_SPEED@; }
    // (one that squirts in a fatty is done: it leaves, and keeps out of it for a minute)
    if (worm_deep_in_fatty(head)) { npc[life].w = params.time + 60.0; }
    // remember where it begins and which way it goes: from the head, straight ahead of it
    let nozzle = white_nozzle(sid);
    npc[slot + 4u] = nozzle;
    // At the very end of a tube, in its chamber or near it (a wide place to hit), a squirt makes the tube pregnant, if it is not already and has room for young: they are
    // born when the time is up.
    for (var t = 0u; t < TUBES; t += 1u) {
      // (in a tube it has to be at the very end of it, in or near its chamber; in a fatty, anywhere past the first of its passage, where the worms squirt)
      let reached = select(tube_geometry(t, nozzle.xy, 1.0).chamber_r < @BIRTH_CONCEPTION_REACH@, worm_deep_in_fatty(head), tube_is_fatty(t));
      if (npc[@WORM_TUBE_STATE@u + t].x > params.time || !reached) { continue; }
      var room = true;
      for (var k = 0u; k < @WORM_BABIES_PER_TUBE@u; k += 1u) {
        if (npc[WORM_STRIDE * (WORM_ADULTS + t * @WORM_BABIES_PER_TUBE@u + k) + WORM_STRIDE - 1u].x > 0.5) { room = false; }
      }
      if (room) { npc[@WORM_TUBE_STATE@u + t] = vec4f(params.time + @BIRTH_PREGNANCY_SECONDS@, 0.0, 0.0, 0.0); }
    }
    // and a few bubbles come out with it, into this worm's own ring of bubbles (npc[s+2].z says where the next goes)
    let bubbles = @BUBBLE_SQUIRT_FEWEST@u + u32(rand(f32(sid) * 3.7 + params.time * 11.0) * @BUBBLE_SQUIRT_RANGE@);
    let ring = u32(npc[slot + 2u].z);
    for (var k = 0u; k < bubbles; k += 1u) {
      let seed = f32(sid) * 19.0 + f32(k) * 4.1 + params.time * 23.0;
      let at_slot = BUBBLE_BASE + 2u * (ORGS_ALL * BUBBLES_PER_ORG + sid * BUBBLES_PER_WORM + (ring + k) % BUBBLES_PER_WORM);
      let spread = (vec2f(rand(seed), rand(seed + 1.7)) - vec2f(0.5)) * 0.03;
      mic[at_slot] = vec4f(nozzle.xy + nozzle.zw * 0.02 + spread, nozzle.zw * 0.1);
      mic[at_slot + 1u] = vec4f(@BUBBLE_LIFE@, @BUBBLE_MIN@ + @BUBBLE_RANGE@ * rand(seed + 3.1), rand(seed + 5.9), 0.0);
    }
    ring_next = (ring + bubbles) % BUBBLES_PER_WORM;
  }
  let squirting = squirt_clock < @WHITE_SQUIRT_SECONDS@;
  // While it squirts it shortens and swells a little: the squeeze rises and falls once.
  let squeeze = sin(3.1415927 * clamp(squirt_clock / @WORM_SQUEEZE_SECONDS@, 0.0, 1.0));
  let segment = @WORM_SEGMENT@ * scale * (1.0 - @WORM_SHORTEN@ * squeeze);

  // The sucker (see worm-heads/Sucker.ts): the head of the player's worm may be a short tube that takes hold of a nipple or a clit that comes to its mouth, and then draws it in and pushes it out, in a rhythm, with the
  // same force on the head, the other way. It lets go when the worm swims away from it.
  // (where the lip of the sucker is drawn to, in this step, by what it has hold of: the base of it)
  var suck_snap = vec2f(0.0);
  // (while it sucks, what it is held by pushes it away along its first segment, towards its tail)
  var suck_back = vec2f(0.0);
  // (a worm that has hold of a nipple is locked to it: where its lip is the base of the nipple, and its first segment lies along the first bone of the nipple)
  var lock_on = false;
  var lock_base = vec2f(0.0);
  var lock_axis = vec2f(1.0, 0.0);
  if (sid == 0u && worm_head_kind(0u) == 1u && !airborne) {
    let facing = vec2f(cos(heading), sin(heading));
    let mouth = head + facing * (0.8 - @SUCK_MOUTH@) * @WORM_RADIUS@ * scale;
    let was = body[SUCKER_BASE];
    var found_kind = 0.0;
    var found_index = 0.0;
    var found_end = vec2f(0.0);
    var found_base = vec2f(0.0);
    var found_d = 1000.0;
    // how near anything it could take is: the mouth opens as it comes
    var nearest = 1000.0;
    for (var i = 0u; i < CLITS; i += 1u) {
      if (!clit_active(i) || clit_steady(i) > 0.5) { continue; }
      let slot = CLIT_BASE + i * CLIT_STRIDE;
      let tip = body[slot + clit_points(i) - 1u].xy;
      if (tip.x == 0.0 && tip.y == 0.0) { continue; }
      let to_end = wrap_delta(tip - mouth);
      let d = length(to_end);
      nearest = min(nearest, d);
      let held_now = was.x > 1.5 && u32(was.y + 0.5) == i;
      // (it takes hold of what is in front of it, and does not take what it is swimming away from)
      let in_front = dot(to_end, facing) > -0.03 && !(wants_swim && dot(wrap_delta(tip - head), facing) < 0.0);
      if (d < select(@SUCK_REACH@, @SUCK_HOLD@, held_now) && (held_now || (in_front && params.snap > 0.5)) && !(held_now && wants_swim && dot(wrap_delta(tip - head), facing) < 0.0) && d < found_d) {
        found_d = d;
        found_kind = 2.0;
        found_index = f32(i);
        found_end = tip;
        // (the base of a clit is where its two legs meet, the middle one of its points, not the middle of its feet)
        // (and where it is drawn: the clit on a breast is drawn carried by what its feet have gone since the step, see clit_draw, and the point that is snapped to is where it is seen)
        let carried = select(vec2f(0.0), 0.5 * (clit_foot_at(i, 0u) + clit_foot_at(i, 1u)) - 0.5 * (body[slot].xy + body[slot + 1u].xy), i == @BREAST_CLIT_AT@u);
        found_base = body[slot + CLIT_JOINT].xy + carried;
      }
    }
    if (@SUCK_NIPPLES@ > 0.5) {
      for (var b = 0u; b < BREASTS; b += 1u) {
        if (b == @SUCK_CLIT_BREAST@u) { continue; }
        let tip = breast_nipple_tip(b);
        let to_end = wrap_delta(tip - mouth);
        let d = length(to_end);
        nearest = min(nearest, d);
        let held_now = was.x > 0.5 && was.x < 1.5 && u32(was.y + 0.5) == b;
        let in_front = dot(to_end, facing) > -0.03 && !(wants_swim && dot(wrap_delta(tip - head), facing) < 0.0);
        if (d < select(@SUCK_REACH@, @SUCK_HOLD@, held_now) && (held_now || (in_front && params.snap > 0.5)) && !(held_now && wants_swim && dot(wrap_delta(tip - head), facing) < 0.0) && d < found_d) {
          found_d = d;
          found_kind = 1.0;
          found_index = f32(b);
          found_end = tip;
          found_base = breast_nipple_base(b);
        }
      }
    }
    // the mouth is open while it holds something, and opens as something comes to it
    // (when the player begins to swim, with the mouse button or the key, the sucking is off: it lets go, and the mouth shuts)
    if (wants_swim) {
      found_kind = 0.0;
      nearest = 1000.0;
    }
    // (F: the player lets go of what it holds, or takes hold of what is in reach, for a moment: see \`snap\`)
    if (params.snap < -0.5) { found_kind = 0.0; }
    // (G sucks with nothing held too: the mouth opens to it, and the pull goes on in the water in front of it)
    let open_goal = select(smoothstep(2.0 * @SUCK_REACH@, @SUCK_REACH@, nearest), 1.0, found_kind > 0.5 || params.suck > 0.5);
    let opened = was.w + (open_goal - was.w) * (1.0 - exp(-@SUCK_OPEN_RATE@ * DT));
    // (the beat that is kept, and that the drawing and the page see, follows the beat of the force with a little lag, as the nipple does: they are in step, and it is smooth)
    // (G: while the key is held the pull is a steady one, the most; let go, it is off)
    let beat = was.z + (select(-1.0, 1.0, params.suck > 0.5) - was.z) * (1.0 - exp(-@SUCK_FOLLOW@ * DT));
    body[SUCKER_BASE] = vec4f(found_kind, found_index, beat, opened);
    // (how full the hollow is: it fills while a nipple is drawn at, and keeps what it has while the pull is off; it is emptied when the mouth lets go)
    let filled = body[SUCKER_FILL].x;
    body[SUCKER_FILL] = vec4f(select(0.0, min(1.0, filled + select(0.0, @SUCK_FILL_RATE@ * DT, params.suck > 0.5 && beat > 0.3 && found_kind < 1.5)), found_kind > 0.5), 0.0, 0.0, 0.0);
    if (found_kind > 0.5) {
      // the head is drawn to what it holds, and drawn in and pushed back with the beat: what it holds has the same, the other way (clit.wgsl, and the page, which moves the breast)
      // (equal and opposite to what its end is given, but for a small share: the worm is the heavy one)
      // The mouth is fixed on the skeleton of what it holds, as a second skeleton of the worm: the thing's last bones are part of the worm's way, and the worm can only slide along them, towards its root and back.
      // (the nearest place on the line of its bones to the mouth, and which way the line goes there, from the root to the tip)
      var line_d = 1000.0;
      var line_to = vec2f(0.0);
      var line_dir = normalize(wrap_delta(found_end - found_base) + vec2f(0.0000001, 0.0));
      let held_slot = CLIT_BASE + u32(found_index + 0.5) * CLIT_STRIDE;
      var held_points = 2u;
      if (found_kind > 1.5) { held_points = clit_points(u32(found_index + 0.5)); }
      // (of a clit only its shaft, from the point where its legs meet: the first two points are its feet, and the line between them is not a bone, and would turn the head sideways)
      for (var j = select(0u, CLIT_JOINT, found_kind > 1.5); j + 1u < held_points; j += 1u) {
        var seg_a = found_base;
        var seg_b = found_end;
        if (found_kind > 1.5) {
          seg_a = body[held_slot + j].xy;
          seg_b = body[held_slot + j + 1u].xy;
        }
        let a = wrap_delta(seg_a - mouth);
        let ab = wrap_delta(seg_b - seg_a);
        let t = clamp(-dot(a, ab) / max(dot(ab, ab), 0.00000001), 0.0, 1.0);
        let at = a + ab * t;
        if (length(at) < line_d) {
          line_d = length(at);
          line_to = at;
          line_dir = normalize(ab + vec2f(0.0000001, 0.0));
        }
      }
      // (the way the head faces is the way a clit stands out of where it grows, its first bone, and not where its shaft has bent to: the head does not follow its curl, and so does not turn about)
      if (found_kind > 1.5) {
        line_dir = normalize(wrap_delta(body[held_slot + CLIT_JOINT + 1u].xy - body[held_slot + CLIT_JOINT].xy) + vec2f(0.0000001, 0.0));
      }
      // The entrance of the tube, its lip, snaps to the base of what it holds, the first vertex of the nipple, or the one of the clit where its legs meet: the worm is drawn over what it holds, so that it is in the tube. (The other
      // point of the tube, its far end, is what the end of what it holds is drawn to: see sucker_force_on_held.)
      // (not at the very entrance: a little deeper in it, so that the base is inside the mouth; and gently, and by no more than a little in a step, or the worm jerks, and its tail, and the breast, with it)
      let to_base = wrap_delta(found_base - sucker_channel(@SUCK_BASE_AT@));
      suck_snap = to_base * (0.07 * opened) * min(1.0, 0.01 / max(length(to_base) * 0.07, 0.00001));
      if (params.suck > 0.5) {
        let beat01 = clamp(0.5 + 0.5 * beat, 0.0, 1.0);
        suck_back = normalize(wrap_delta(pts[WORM_START + 1u].xy - pts[WORM_START].xy) + vec2f(0.0000001, 0.0)) * (@SUCK_BACK@ * beat01 * beat01 * (3.0 - 2.0 * beat01) * opened);
      }
      if (found_kind < 1.5 && opened > 0.6) {
        lock_on = true;
        lock_base = found_base;
        lock_axis = breast_nipple_axis(u32(found_index + 0.5));
      }
    }
  }
  // The head swims on, and the water carries it a little. The jet from the head pushes it back a little while it lasts.
  let new_dir = vec2f(cos(heading), sin(heading));
  // The hairs of the tubes are bodies of their own, and the head has to push through them: for each hair
  // point it presses on, it is slowed.
  // (only the hairs of the tubes that the head is near, and of the fish if it is near it: the same boxes that the bins look through, and not every hair of every tube for every worm)
  var pressed = 0.0;
  var rib_index = ALGAE_N;
  for (var t = 0u; t < TUBES; t += 1u) {
    let count = u32(TUBE_B[t].y);
    let start = rib_index;
    rib_index += count;
    let a = TUBE_A[t];
    let top = tube_top(t);
    let far = tube_chamber(t);
    let reach = a.w + 0.15 + 0.09;
    if (head.x < min(a.x, far.x) - reach || head.x > max(a.x, far.x) + reach || head.y < min(top, far.y) - reach || head.y > max(top, far.y) + reach) { continue; }
    pressed += hair_presses(start, start + count, head, scale);
  }
  let fish_at = angler_pose(params.time).xy;
  if (abs(wrap_dx(fish_at.x - head.x)) < 0.26 * @ANGLER_SIZE@ + 0.09 && abs(fish_at.y - head.y) < 0.26 * @ANGLER_SIZE@ + 0.09) {
    pressed += hair_presses(ANGLER_RIBS_AT, RIB_END, head, scale);
  }
  let held_speed = speed / (1.0 + @TUBE_HAIR_RESIST@ * pressed);
  // and the walls of a tube carry it down towards the cavity, with their waves of contraction
  head += tube_pull(head) * DT;
  // (and the passage of the anglerfish draws it in, a little, once it is in it)
  head += angler_pull(head) * DT;
  let drive = select(held_speed, 0.0, airborne);
  // The moment it breaks the surface, the way it was swimming goes on as a free flight
  if (!airborne && sample_phase(head + new_dir * drive * DT) < 0.5) { knock += new_dir * drive; }
  // The sand and the walls of the tubes are solid, so that nothing the worm does, the recoil of a squirt in a tube included, can drive it through them: the
  // head moves in small steps, each checked against them, and so do all the points of the body (below).
  let wall_radius = @WORM_RADIUS@ * scale;
  var head_motion = (new_dir * (drive - select(0.0, @WHITE_KICK@, squirting)) + select(gentle(sample_vel(VA, head)) * 0.6, vec2f(0.0), airborne) + knock) * DT;
  // a jellyfish that grips it carries it along: the closer it holds, the more of the head's own swimming is given up for the jellyfish's motion
  let held = jelly_hold(head);
  head_motion = mix(head_motion, vec2f(held.x * DT, 0.0), 0.9 * held.z);
  head_motion += suck_snap + suck_back * DT;
  let head_steps = clamp(ceil(length(head_motion) / 0.005), 1.0, 6.0);
  let head_before = head;
  for (var step = 0.0; step < head_steps; step += 1.0) {
    head += head_motion / head_steps;
    head += ground_push(head, wall_radius);
  }
  // however the pushes of the walls add up, the head never jumps: it moves by no more than a swimming worm can in a step
  let head_jump = length(head - head_before);
  if (head_jump > 0.03) { head = head_before + (head - head_before) * (0.03 / head_jump); }
  // the bird that has taken it in its claws carries it: the head is at the claws, and the body hangs from them (it follows the head); when it lets go, it has the bird's speed
  if (bird_held() == sid + 1u) {
    head = bird_claws();
    knock = bird_velocity();
    speed = 0.0;
  }
  if (airborne) {
    // (what holds it up takes the fall away from it: a worm lying on a platform or on the sand does not go on building up speed downwards, which would push it a little deeper
    // every step until it was through)
    let held_up = head - (head_before + head_motion);
    if (length(held_up) > 0.0005) {
      let up = normalize(held_up);
      knock -= up * min(dot(knock, up), 0.0);
    }
    knock.y -= @WORM_GRAVITY@ * DT;
    let fall_speed = length(knock);
    if (fall_speed > @WORM_KNOCK_MAX@) { knock = knock * (@WORM_KNOCK_MAX@ / fall_speed); }
  } else {
    knock = knock * exp(-@WORM_KNOCK_FADE@ * DT);
  }
  // (how far the head has gone in this step: a worm that has hold of something with its sucker is moved as a whole by it, see below)
  let head_moved = head - spine[0];
  // (the head of the worm that has hold of something turns round the place where its tube is drawn to the base of it, as the cursor steers it, so that the player can turn it with the mouse; the body does not swim, it has no ripple, and
  // it only follows the head, as a rag in the water follows what it is tied to)
  let pivot = sucker_channel(@SUCK_BASE_AT@);
  let spin_cos = cos(turned);
  let spin_sin = sin(turned);
  if (limp) {
    let arm = wrap_delta(spine[0] - pivot);
    head = pivot + vec2f(spin_cos * arm.x - spin_sin * arm.y, spin_sin * arm.x + spin_cos * arm.y) + head_moved;
  }
  // (held to a nipple: a strong pull, not a lock: the lip is drawn to the base of the nipple, by half of the way in each step, and the head is not moved otherwise, so the cursor can still turn it about the lip)
  if (lock_on) {
    let dir_now = normalize(head - spine[1] + vec2f(0.0000001, 0.0));
    let lip_now = head + dir_now * 0.8 * @WORM_RADIUS@ * scale;
    // (softly, and never by more than a little in a step: a hard pull jerks the worm, and the breast it is on, as the two answer each other a frame late)
    let to_lip = wrap_delta(lock_base - lip_now) * 0.12;
    head += to_lip * min(1.0, 0.004 / max(length(to_lip), 0.00001));
  }
  spine[0] = head;

  // The body follows the head: each point is drawn along by the water, then kept a segment's length from
  // the one in front of it, so it lies along the path the head took.
  for (var i = 1u; i < n; i += 1u) {
    // (carried by the water, but never by more than a gentle current: the flow at the surface, where the worm
    // breaks through it, can be sharp)
    let carried = sampled[base_index + i];
    let carried_speed = length(carried);
    let drifted = spine[i] + carried * (min(1.0, 0.4 / max(carried_speed, 0.00001)) * 0.6 * DT);
    let gap = drifted - spine[i - 1u];
    var way = gap / max(length(gap), 0.00001);
    // a point that has only just been added lies on top of the one before it: it goes straight back from it
    if (length(gap) < 0.0005) {
      way = select(-new_dir, normalize(spine[i - 1u] - spine[max(i, 2u) - 2u] + vec2f(0.000001, 0.0)), i >= 2u);
    }
    // The first segments behind the head are stiff: the neck does not bend easily to the sides. Each of
    // them is held in line with the one before it (the first with where the head points), less and less
    // the farther back it is.
    if (i <= @WORM_NECK_SEGMENTS@u) {
      var straight = -new_dir;
      if (i >= 2u) { straight = normalize(spine[i - 1u] - spine[i - 2u] + vec2f(0.000001, 0.0)); }
      let hold = @WORM_NECK_STIFFNESS@ * (1.0 - f32(i - 1u) / f32(@WORM_NECK_SEGMENTS@u));
      way = normalize(mix(way, straight, hold) + vec2f(0.000001, 0.0));
    }
    // (held to a nipple, the first segment is drawn strongly towards the line of its first bone)
    if (lock_on && i == 1u) { way = normalize(mix(way, lock_axis, 0.07) + vec2f(0.0000001, 0.0)); }
    // no joint kinks: each segment lies within the most a joint can bend of the one in front of it
    if (i >= 2u) {
      let ahead = normalize(spine[i - 1u] - spine[i - 2u] + vec2f(0.000001, 0.0));
      way = chain_bend(ahead, way, @WORM_MAX_BEND@);
    }
    spine[i] = spine[i - 1u] + way * segment;
    // (a point that would lie in the sand or in a wall is put out of it at once, and the points after it follow from there: the body bends round the wall, it does not go through)
    spine[i] += ground_push(spine[i], wall_radius);
  }

  // The pond is solid around it: the sand, which is the floor and the walls of the tubes in it, the
  // pond's walls and the surface, and the organelles. Pushed out of them, the body follows the head again.
  let radius = @WORM_RADIUS@ * scale;
  var impulse = vec2f(0.0);
  var contacts = 0.0;
  // the soft skin: the worms already push each other away a little before they touch, like a cushion
  let knock_before = length(knock);
  var cushion = vec2f(0.0);
  var cushioned = 0.0;
  let skin = 0.6 * radius;
  // (the other worms that are anywhere near this one: each is no longer than its points, and all of them are looked at point by point, for every point of this worm; most are far away)
  var near_worm: array<bool, WORMS>;
  for (var w = 0u; w < WORMS; w += 1u) {
    let other_head = pts[WORM_START + w * WORM_N].xy;
    let reach = f32(n) * @WORM_SEGMENT@ * scale + f32(worm_points(w)) * @WORM_SEGMENT@ * worm_scale(w) + 0.2;
    near_worm[w] = w != sid && length(wrap_delta(spine[0] - other_head)) < reach;
  }
  // (where each point would be without anything in its way: its speed is what it has been going with, so that a worm held against something still gives it what it swims with: see the speed that is written below)
  var intended: array<vec2f, WORM_N>;
  for (var i = 0u; i < n; i += 1u) { intended[i] = spine[i]; }
  for (var i = 0u; i < n; i += 1u) {
    var q = spine[i];
    q.y = min(q.y, WORLD_TOP - radius);
    q += ground_push(q, radius);
    for (var o = 0u; o < ORGS; o += 1u) {
      q = clear_of_circle(q, body[5u * o].xy, R + radius);
    }
    q = bodies_clear(q, radius);
    // The other worms are solid too. Each of the two pushes its own points away from the other's, by half
    // of the overlap, so between them they part, and neither goes through the other.
    for (var w = 0u; w < WORMS; w += 1u) {
      if (!near_worm[w]) { continue; }
      // (each is as thick as it is: a young one is slighter)
      let touch = radius + @WORM_RADIUS@ * worm_scale(w);
      for (var k = 0u; k < worm_points(w); k += 1u) {
        let other = pts[WORM_START + w * WORM_N + k].xy;
        let apart = wrap_delta(q - other);
        let separation = length(apart);
        let normal = apart / max(separation, 0.00001);
        if (separation < touch + skin) {
          cushion += normal * (touch + skin - separation);
          cushioned += 1.0;
        }
        // (a worm that lies in its tube at night is soft to the others: the chamber is small, and several of them in it would fight for room, each pushing the others out of the places that
        // the walls push them back into, so they would jerk on the spot; they lie over one another a little instead, and only the cushion keeps them apart)
        if (separation < touch && !resting) {
          q += normal * (0.5 * (touch - separation));
          // an elastic knock: of how fast the two points close on each other, each worm takes its share
          // back along the line between them, so they bounce apart (equal masses)
          let closing = -dot(pts[base_index + i].zw - pts[WORM_START + w * WORM_N + k].zw, normal);
          if (closing > 0.0) {
            impulse += normal * closing;
            contacts += 1.0;
          }
        }
      }
    }
    spine[i] = q;
  }
  if (cushioned > 0.0) {
    // pushed apart the more the deeper it is pressed in; the damping (the knock fading fast) takes the energy out of it
    knock += cushion / cushioned * (@WORM_CUSHION@ * DT * select(1.0, 0.25, resting));
  }
  if (contacts > 0.0) {
    knock += impulse / contacts * (0.5 * (1.0 + @WORM_BOUNCE@) * @WORM_KNOCK_GAIN@);
  }
  if (cushioned > 0.0 || contacts > 0.0) {
    // (what other worms give it is soft: it never makes the worm faster than the push cap, unless it was faster already)
    let knock_speed = length(knock);
    let knock_cap = clamp(knock_before, @WORM_PUSH_MAX@, @WORM_KNOCK_MAX@);
    if (knock_speed > knock_cap) { knock = knock * (knock_cap / knock_speed); }
  }
  head = spine[0];
  for (var i = 1u; i < n; i += 1u) {
    let gap = spine[i] - spine[i - 1u];
    var way = gap / max(length(gap), 0.00001);
    // (the joints must not kink here either: a body pressed in a narrow place would otherwise fold on itself, and head and tail change places)
    if (i >= 2u) {
      let ahead = normalize(spine[i - 1u] - spine[i - 2u] + vec2f(0.000001, 0.0));
      way = chain_bend(ahead, way, @WORM_MAX_BEND@);
    }
    // (hanging from the claws of the bird: each part of the body is drawn down, more the further from the head, so that it dangles)
    if (held_by_bird) { way = normalize(way + vec2f(0.0, -0.9 * f32(i) / f32(n))); }
    // (a segment pressed along its length by a wall gives a little, shortening by up to a seventh: it is not forced back to its full length into the wall, which would push the body out through it)
    spine[i] = spine[i - 1u] + way * clamp(length(gap), segment * 0.86, segment);
    // (and again: the chain must not put a point back into a wall that the pushes just took it out of)
    spine[i] += ground_push(spine[i], radius);
  }
  // the points it does not use lie on its tail
  for (var i = n; i < WORM_N; i += 1u) { spine[i] = spine[n - 1u]; }

  // The pond wraps round: when the head has gone out at one side, the whole worm comes in at the other.
  let shift = select(0.0, -floor(head.x / WORLD_W) * WORLD_W, WRAP_X);

  // The points: the spine, rippled from side to side, the ripple running from head to tail. How fast
  // each moves is how far it went this step.
  var tail_point = spine[0];
  for (var i = 0u; i < n; i += 1u) {
    let before = spine[max(i, 1u) - 1u];
    let after = spine[min(i + 1u, n - 1u)];
    let tangent = normalize(after - before + vec2f(0.000001, 0.0));
    let along = f32(i) / f32(n - 1u);
    // the ripple is smaller where there is little room, as in a narrow tube, so the body does not swing into the walls
    // (the walls of a jellyfish too: its body must not swing into them)
    let room = clamp((min(open_distance(spine[i]), jelly_distance(spine[i])) - radius) / (@WORM_SWIM_RIPPLE@ * scale), 0.0, 1.0);
    // the longer the body, the more waves run along it, as many more as it is longer than the usual ten points: a wave is always about
    // the same length, so a long worm wriggles all along, not just sways
    let waves = @WORM_WAVE_TURNS@ * f32(n) / 10.0;
    // (and it does not wave at the head, which is stiff, only from the neck on)
    let sway = ripple * scale * room * smoothstep(0.02, 0.3, along) * sin(6.2831853 * (waves * along - phase));
    // (and the point as it is drawn, with the ripple, is put out of the skin of a jellyfish too, so that the body is never seen through it)
    var point = spine[i] + vec2f(-tangent.y, tangent.x) * sway;
    point += jelly_push(point, radius);
    var velocity = (point - pts[base_index + i].xy) / DT;
    // (a point that is held back by something, a wall, a body, a breast, has gone less far than it swims: the speed it gives is the one it swims with, what it was held back from, and not the little that it has really gone,
    // which is nothing for the head that is pushed against something, so that what it pushes on would get nothing from it)
    let wanted = (intended[i] + (point - spine[i]) - pts[base_index + i].xy) / DT;
    if (length(wanted) > length(velocity)) { velocity = wanted; }
    let moving = length(velocity);
    if (moving > 3.0) { velocity = velocity * (3.0 / moving); }
    pts[base_index + i] = vec4f(point + vec2f(shift, 0.0), velocity);
    tail_point = point;
  }
  // the points it does not use lie on its tail, and do not move
  for (var i = n; i < WORM_N; i += 1u) { pts[base_index + i] = vec4f(tail_point + vec2f(shift, 0.0), 0.0, 0.0); }

  // The slime holds on. Where a point of the body touches the white fluid, the fluid takes hold of it, at that place: and
  // as the worm swims on it is drawn out into a thread between the two, which pulls the worm back, and holds until the worm
  // is far away (or has been held a long time, and then it lets go and cannot be held again for a while).
  // (npc[s+2].x: seconds left that it holds, negative while it cannot; npc[s+2].w: the point it holds; npc[s+3].zw: where.)
  var hold_left = npc[slot + 2u].x;
  var hold_point = min(u32(npc[slot + 2u].w), n - 1u);
  var hold_at = npc[slot + 3u].zw + vec2f(shift, 0.0);
  if (hold_left > 0.0) {
    hold_left -= DT;
    let to_anchor = wrap_delta(hold_at - pts[base_index + hold_point].xy);
    let stretch = length(to_anchor);
    if (stretch > @WHITE_TETHER_LENGTH@ || hold_left <= 0.0) {
      hold_left = -@WHITE_TETHER_COOLDOWN@;
    } else {
      knock += to_anchor / max(stretch, 0.00001) * (max(stretch - @WHITE_TETHER_REST@, 0.0) * @WHITE_TETHER_PULL@ * DT);
      let knock_speed = length(knock);
      if (knock_speed > @WORM_KNOCK_MAX@) { knock = knock * (@WORM_KNOCK_MAX@ / knock_speed); }
    }
  } else if (hold_left < 0.0) {
    hold_left = min(hold_left + DT, 0.0);
  } else {
    for (var i = 0u; i < n; i += 1u) {
      let at = pts[base_index + i].xy;
      if (sample_scal(WA, at) > 0.5 && sample_phase(at) > 0.5) {
        hold_left = @WHITE_TETHER_SECONDS@;
        hold_point = i;
        hold_at = at;
        break;
      }
    }
  }

  head.x += shift;
  npc[slot] = vec4f(head, heading, turn_rate);
  npc[slot + 1u] = vec4f(speed, knock.x, reserve, knock.y);
  npc[slot + 2u] = vec4f(hold_left, squirt_clock, f32(ring_next), f32(hold_point));
  npc[slot + 3u] = vec4f(phase, ripple, hold_at);
  for (var m = 0u; m < (WORM_N + 1u) / 2u; m += 1u) {
    npc[slot + 5u + m] = vec4f(spine[2u * m] + vec2f(shift, 0.0), spine[min(2u * m + 1u, WORM_N - 1u)] + vec2f(shift, 0.0));
  }
}

// One thread per grain. A free slot sometimes gets a grain thrown out of the nozzle while a squirt
// lasts. A grain is small, heavy and sticky: it follows the water slowly, sinks, brakes quickly,
// bounces off the organelles, settles on the floor, and fades out after its life.
@compute @workgroup_size(64)
fn grit_update(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= GRAINS) { return; }
  let slot = GRAIN_BASE + 2u * i;
  var m = mic[slot];
  var s = mic[slot + 1u];

  if (s.x <= 0.0) {
    // thrown out ahead of where the squirt began, in a spread-out cone; a squirt in the air is only drops
    let origin = npc[WORM_STRIDE * 0u + 4u];
    let in_air = sample_phase(origin.xy) < 0.5;
    if (!white_squirting(0u) || rand(f32(i) * 12.9898 + params.time * 61.7) >= select(@GRAIN_SPAWN@, @GRAIN_AIR_SPAWN@, in_air)) { return; }
    let cone = rot(origin.zw, (rand(f32(i) * 3.1 + params.time * 17.3) - 0.5) * 1.2);
    let fling = cone * @WHITE_JET_SPEED@ * (0.4 + 0.6 * rand(f32(i) * 1.7 + params.time)) * select(1.0, @GRAIN_AIR_SPEED@, in_air);
    mic[slot] = vec4f(origin.xy + origin.zw * 0.02, fling);
    mic[slot + 1u] = vec4f(
      @GRAIN_LIFE@ * (0.6 + 0.4 * rand(f32(i) + params.time)),
      (@GRAIN_MIN@ + @GRAIN_RANGE@ * rand(f32(i) * 5.3 + params.time)) * select(1.0, @GRAIN_AIR_SIZE@, in_air),
      rand(f32(i) * 2.2 + params.time * 5.0),
      0.0,
    );
    return;
  }

  var pos = m.xy;
  var v = m.zw;
  let radius = s.y;
  let was_in_air = sample_phase(m.xy) < 0.5;
  if (was_in_air) {
    // a drop in the air just falls
    v.y -= @GRAIN_AIR_GRAVITY@ * DT;
  } else {
    v += ((sample_vel(VA, pos) - v) / @GRAIN_TAU@ + vec2f(0.0, -@GRAIN_SINK@)) * DT;
    v = v * (1.0 - @GRAIN_DAMP@ * DT);
  }
  pos += v * DT;
  // and when it falls into the water it is gone: it is only water
  if (was_in_air && sample_phase(pos) > 0.5 && v.y < 0.0) {
    mic[slot + 1u] = vec4f(0.0, s.yzw);
    return;
  }

  // the organelles are solid
  for (var o = 0u; o < ORGS; o += 1u) {
    let centre = body[5u * o].xy;
    let away = wrap_delta(pos - centre);
    let dist = length(away);
    if (dist < R + radius) {
      let outward = away / max(dist, 0.00001);
      pos += outward * (R + radius) - away;
      v -= outward * min(dot(v, outward), 0.0);
    }
  }
  // the sand (the floor and the tubes' walls), the walls and the surface: on the sand a grain sticks
  let ground = ground_push(pos, radius);
  if (length(ground) > 0.0) {
    let outward = normalize(ground);
    pos += ground;
    v -= outward * min(dot(v, outward), 0.0);
    v.x *= 0.6;
  }
  if (pos.y > WORLD_TOP - radius) { pos.y = WORLD_TOP - radius; v.y = min(v.y, 0.0); }
  pos.x = wrap_x(pos.x);

  s.x -= DT;
  mic[slot] = vec4f(pos, v);
  mic[slot + 1u] = s;
}

// The tube of the sucker is a container for the water: the white fluid in it does not go through its walls. In a square of cells round the head of the player's worm, the cells that are in the wall of
// the tube (in the head, but not in its hollow) are marked solid in the water's mask (MASK), on top of the floor's. Each cell is written whole from what it should be, so nothing needs clearing: the head
// moves by far less than the margin round it in a step. (Shut, the sucker has no hollow, and no walls: only while its mouth is open.)
@compute @workgroup_size(8, 8)
fn worm_head_mask(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= @SUCK_MASK_W@u || gid.y >= @SUCK_MASK_W@u) { return; }
  let head = pts[WORM_START].xy;
  let origin = vec2i(floor((head - vec2f(0.5 * f32(@SUCK_MASK_W@u) * CELL)) / CELL));
  let cell = origin + vec2i(gid.xy);
  if (cell.y < 0 || cell.y >= GH) { return; }
  var column = cell.x;
  if (WRAP_X) { column = ((cell.x % GW) + GW) % GW; } else if (column < 0 || column >= GW) { return; }
  let at = (vec2f(cell) + vec2f(0.5)) * CELL;
  var solid = false;
  if (worm_head_kind(0u) == 1u && worm_head_open(0u) > 0.05) {
    // (the wall is at least a cell thick, or the fluid leaks through it between the cells)
    let in_head = worm_sucker_gaps(at, WORM_START).z < 0.5 * CELL;
    // (the passage is at least a cell wide: where the hollow is narrower than that, near its end, it would have no cell to hold the fluid, and the filling would stop there)
    solid = in_head && worm_sucker_hole(at, WORM_START) > 0.5 * CELL;
  }
  let k = idx(column, cell.y);
  scal[MASK + k] = max(scal[MASK_STATIC + k], select(0.0, 1.0, solid));
}
`,y0=`// How thick the worm is along its body, as a share of its radius (the same for what draws it and for what it pushes). It is used by the skin (worm.skin.wgsl), in the pond and in the pool of the second
// world, and by what is moved aside by the worm, so that what touches it touches what is seen.
fn worm_profile(along: f32) -> f32 {
  // the body: a little rounder in the middle and tapering to the tail. The head is not part of this: it
  // is one smooth shape of its own, in worm_shade.
  return 0.8 + 0.2 * sin(3.1415927 * along);
}

// How far from the point \`point\` of worm \`s\` a thing that is moved aside by the worm (a hair, a hair of a tube) is kept: the thickness of the body there, and nothing round the tail's end that is not
// drawn (the end is thinner than the middle). The head, which is wider than the body, keeps the whole radius.
fn worm_contact_radius(s: u32, point: u32) -> f32 {
  let along = clamp(f32(point) / f32(max(worm_points(s), 2u) - 1u), 0.0, 1.0);
  let share = select(worm_profile(along), 1.0, point < 2u);
  return @WORM_RADIUS@ * worm_scale(s) * share;
}

// How much of its speed a point of the worm gives to what it hits: the body all of it, the tail less and less towards its end, so that the whip of the tail, the fastest part, is soft and does not sweep things away.
fn worm_hit_share(s: u32, point: u32) -> f32 {
  let along = clamp(f32(point) / f32(max(worm_points(s), 2u) - 1u), 0.0, 1.0);
  return mix(1.0, 0.12, smoothstep(0.6, 1.0, along));
}
`,b0=`// The worm's skin and shape, for every world: the one shape of its body and its head, and the shading of it (the light from above, the veins, the
// grooves of the head). It is the same text for the pond and for the pool of the second world, so that a worm is drawn the same wherever it is. It asks of
// its surroundings: \`pts\` (the worms' points), WORMS, WORM_N, WORM_START, worm_points(s), worm_scale(s), worm_drift(s) and wrap_dx(dx).

// The worm is one solid shape: the union of the capsules around its chain, thick in the middle and a
// little rounder at the ends, shaded once as a whole, pink and glossy, lit from the upper left. No
// joints show. While it squirts it is shorter, and so it is drawn a little thicker: the thickness
// follows how much the segments have shortened.
// (how thick it is along its body, worm_profile, is in worm.profile.wgsl)

// (the head, and the notch at its tip, are the head's own concept: see worm-heads/worm-head.wgsl; what is on the end of the worm is chosen by worm_head_kind)

// How far p is from the surface of the worm number s (negative inside): the capsules round the chain,
// the dome of the head and its skirt, softly merged into one smooth shape, so no joint shows.
fn worm_gap(p: vec2f, base_index: u32, soft: f32) -> f32 {
  var low = 1000.0;
  var sum = 0.0;
  let n = worm_points((base_index - WORM_START) / WORM_N);
  let k = worm_scale((base_index - WORM_START) / WORM_N);
  // (the thickness at the start of a segment is that at the end of the one before: it is worked out once)
  var profile_here = worm_profile(0.0);
  for (var i = 0u; i < n - 1u + 2u; i += 1u) {
    var g = 1000.0;
    if (i < n - 1u) {
      let a = pts[base_index + i].xy;
      let b = pts[base_index + i + 1u].xy;
      let pa = p - a;
      let ba = b - a;
      let h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
      // how much shorter than usual this segment is, as a share of the most it shortens
      let shortened = clamp((1.0 - length(ba) / (@WORM_SEGMENT@ * k)) / @WORM_SHORTEN@, 0.0, 1.0);
      let profile_next = worm_profile(f32(i + 1u) / f32(n - 1u));
      let radius = @WORM_RADIUS@ * k * (1.0 + @WORM_WIDEN@ * shortened) * mix(profile_here, profile_next, h);
      profile_here = profile_next;
      g = length(pa - ba * h) - radius;
    } else {
      let head = worm_head_gaps(p, base_index);
      g = select(head.y, head.x, i == n - 1u);
    }
    // a soft minimum, kept in range by counting from the lowest so far
    if (g < low) {
      sum = sum * exp((g - low) / soft) + 1.0;
      low = g;
    } else {
      sum += exp(-(g - low) / soft);
    }
  }
  // (the merge fattens the shape where capsules overlap, so a little is taken back)
  // (the notch at the tip of the head is bitten out of the finished shape)
  return max(low - soft * (log(sum) - 0.7), -worm_notch(p, base_index));
}

// The skin of the worm, like the flesh of the tubes: a height field made of rings round the body, fine granules and a
// dorsal vessel, lit as a normal map would be. It is a function of where on the body a point is (how far along the chain and
// how far to the side), so it travels with the worm, bends with it and bunches up when the worm shortens.
fn skin_hash(c: vec2f) -> f32 {
  var q = fract(vec3f(c.x, c.y, c.x) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

fn skin_noise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(skin_hash(i), skin_hash(i + vec2f(1.0, 0.0)), u.x),
    mix(skin_hash(i + vec2f(0.0, 1.0)), skin_hash(i + vec2f(1.0, 1.0)), u.x),
    u.y,
  );
}

// What the shading needs to know at point p of the worm, from one walk along its chain.
struct WormSurface {
  // which way the surface faces: the way its distance (worm_gap, with the soft merge \`soft\`) grows fastest
  slope: vec2f,
  // where p is on the body: (how far along from the head, in segments; how far to the left of the chain; the direction of the chain there)
  frame: vec4f,
}

// The way the distance grows is not asked of worm_gap four times round p, each a walk along the whole chain: it is the ways of the capsules and of the head, each counted as much as it counts in the soft merge.
fn worm_surface(p: vec2f, base_index: u32, soft: f32, head: vec3f) -> WormSurface {
  let n = worm_points((base_index - WORM_START) / WORM_N);
  let k = worm_scale((base_index - WORM_START) / WORM_N);
  var low = 1000.0;
  var sum = 0.0;
  var slope = vec2f(0.0);
  var best = 1000.0;
  var frame = vec4f(0.0, 0.0, 1.0, 0.0);
  // (how the head's distances grow is found by looking to the sides of p: they have no chain to walk, and from this far apart their corners are rounded off, or they show as hard creases in the light)
  let e = 0.006;
  let head_x = (worm_head_gaps(p + vec2f(e, 0.0), base_index) - worm_head_gaps(p - vec2f(e, 0.0), base_index)) / (2.0 * e);
  let head_y = (worm_head_gaps(p + vec2f(0.0, e), base_index) - worm_head_gaps(p - vec2f(0.0, e), base_index)) / (2.0 * e);
  var profile_here = worm_profile(0.0);
  for (var i = 0u; i < n - 1u + 2u; i += 1u) {
    var g = 1000.0;
    var way = vec2f(0.0);
    if (i < n - 1u) {
      let a = pts[base_index + i].xy;
      let ba = pts[base_index + i + 1u].xy - a;
      let pa = p - a;
      let h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
      let off = pa - ba * h;
      let d = length(off);
      let thick = @WORM_RADIUS@ * k * (1.0 + @WORM_WIDEN@ * clamp((1.0 - length(ba) / (@WORM_SEGMENT@ * k)) / @WORM_SHORTEN@, 0.0, 1.0));
      let profile_next = worm_profile(f32(i + 1u) / f32(n - 1u));
      g = d - thick * mix(profile_here, profile_next, h);
      way = off / max(d, 0.000001);
      // (and the capsule grows thicker or thinner along itself)
      if (h > 0.0 && h < 1.0) { way -= ba * (thick * (profile_next - profile_here) / dot(ba, ba)); }
      profile_here = profile_next;
      if (d < best) {
        best = d;
        let t = normalize(ba);
        // (the chain runs from head to tail, and the frame's direction is from the tail towards the head)
        frame = vec4f(f32(i) + h, dot(off, vec2f(-t.y, t.x)), -t.x, -t.y);
      }
    } else if (i == n - 1u) {
      g = head.x;
      way = vec2f(head_x.x, head_y.x);
    } else {
      g = head.y;
      way = vec2f(head_x.y, head_y.y);
    }
    if (g < low) {
      let fade = exp((g - low) / soft);
      sum = sum * fade + 1.0;
      slope = slope * fade + way;
      low = g;
    } else {
      let weight = exp(-(g - low) / soft);
      sum += weight;
      slope += way * weight;
    }
  }
  slope /= sum;
  // (the notch at the tip of the head is bitten out of the shape, and near it the surface faces as the bitten shape does: the merged one, as it grows to the sides, and the notch, whichever is farther out there)
  let notch = worm_notch(p, base_index);
  if (notch < 0.02) {
    let merged = low - soft * (log(sum) - 0.7);
    slope = vec2f(
      max(merged + slope.x * e, -worm_notch(p + vec2f(e, 0.0), base_index)) - max(merged - slope.x * e, -worm_notch(p - vec2f(e, 0.0), base_index)),
      max(merged + slope.y * e, -worm_notch(p + vec2f(0.0, e), base_index)) - max(merged - slope.y * e, -worm_notch(p - vec2f(0.0, e), base_index)),
    ) / (2.0 * e);
  }
  return WormSurface(slope, frame);
}

// The height of the skin at (along, side), in world units: 0 to 1. Human skin: soft irregular creases that cross
// each other, pores, and a fine grain; nothing regular, no rings.
fn skin_height(along: f32, side: f32) -> f32 {
  let q = vec2f(along, side);
  let warp = vec2f(skin_noise(q * 70.0), skin_noise(q * 70.0 + vec2f(7.3, 2.1))) - 0.5;
  let w = q + warp * 0.02;
  let crease = 1.0 - smoothstep(0.0, 0.1, abs(skin_noise(w * 120.0) - 0.5));
  let pores = 1.0 - smoothstep(0.62, 0.85, skin_noise(q * 480.0));
  let grain = skin_noise(q * 1100.0);
  let soft = skin_noise(q * 160.0);
  return clamp(0.45 * soft + 0.3 * grain + 0.25 * (1.0 - pores) - 0.3 * crease + 0.1, 0.0, 1.0);
}

// Distance from p to the segment a-b, and how far along it p is (0 to 1).
fn skin_segment(p: vec2f, a: vec2f, b: vec2f) -> vec2f {
  let pa = p - a;
  let ba = b - a;
  let h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return vec2f(length(pa - ba * h), h);
}

// The veins under the skin, a tree: a wandering trunk along the body and, every so often, a branch that leaves it at a slant,
// bends, forks once and thins out towards its tips. 0 to 1, in world units: u along the body, v to the side.
fn skin_veins(u: f32, v: f32) -> f32 {
  let spacing = 0.05;
  // a little wobble, so nothing is straight
  let wob = vec2f(skin_noise(vec2f(u, v) * 90.0), skin_noise(vec2f(u, v) * 90.0 + vec2f(4.0, 9.0))) - 0.5;
  let p = vec2f(u, v) + wob * 0.006;
  let trunk_v = 0.008 * sin(u * 70.0 + 1.3) + 0.004 * sin(u * 150.0);
  var vein = 1.0 - smoothstep(0.0016, 0.0042, abs(p.y - trunk_v));
  let cell = floor(u / spacing);
  for (var k = -2; k <= 1; k += 1) {
    let c = cell + f32(k);
    let h1 = skin_hash(vec2f(c, 1.3));
    let h2 = skin_hash(vec2f(c, 7.7));
    let h3 = skin_hash(vec2f(c, 3.1));
    let h4 = skin_hash(vec2f(c, 5.9));
    // (a branch goes along the body from where it leaves the trunk, no farther than it is long, and only its fork can turn back a little: one that cannot reach the point is not worked out)
    let from_origin = p.x - (c + h1) * spacing;
    if (from_origin < -0.027 || from_origin > 0.052 + 0.03 * h4) { continue; }
    let h5 = skin_hash(vec2f(c, 9.4));
    let h6 = skin_hash(vec2f(c, 2.2));
    let side = select(-1.0, 1.0, h2 > 0.5);
    let origin_u = (c + h1) * spacing;
    let origin = vec2f(origin_u, 0.008 * sin(origin_u * 70.0 + 1.3) + 0.004 * sin(origin_u * 150.0));
    let angle = 0.5 + 0.95 * h3;
    let len = 0.04 + 0.03 * h4;
    let dir = vec2f(cos(angle), side * sin(angle));
    let mid = origin + dir * len * 0.5 + vec2f(-dir.y, dir.x) * (h5 - 0.5) * 0.014;
    let dir2 = normalize(mid - origin + vec2f(0.000001, 0.0));
    let tip = mid + dir2 * len * 0.55;
    let a2 = angle + 0.35 + 0.4 * h6;
    let tip2 = mid + vec2f(cos(a2), side * sin(a2)) * len * 0.5;
    let s1 = skin_segment(p, origin, mid);
    let s2 = skin_segment(p, mid, tip);
    let s3 = skin_segment(p, mid, tip2);
    let w1 = mix(0.0028, 0.0019, s1.y);
    let w2 = mix(0.0019, 0.0006, s2.y);
    let w3 = mix(0.0014, 0.0005, s3.y);
    vein = max(vein, 1.0 - smoothstep(0.4 * w1, 1.3 * w1, s1.x));
    vein = max(vein, 1.0 - smoothstep(0.4 * w2, 1.3 * w2, s2.x));
    vein = max(vein, 1.0 - smoothstep(0.4 * w3, 1.3 * w3, s3.x));
  }
  // veins that wrap round the body: from the trunk they go to the side across the body, bowing a little and thinning out, and some of them fork
  let wrap_spacing = 0.062;
  let wrap_cell = floor(u / wrap_spacing);
  for (var k = -1; k <= 1; k += 1) {
    let c = wrap_cell + f32(k);
    let g1 = skin_hash(vec2f(c, 11.3));
    let g2 = skin_hash(vec2f(c, 17.1));
    let g3 = skin_hash(vec2f(c, 23.7));
    let g4 = skin_hash(vec2f(c, 29.9));
    let g5 = skin_hash(vec2f(c, 31.3));
    let side = select(-1.0, 1.0, g2 > 0.5);
    let start = (c + 0.2 + 0.6 * g1) * wrap_spacing;
    let reach = 0.022 + 0.014 * g3;
    let start_trunk = 0.008 * sin(start * 70.0 + 1.3) + 0.004 * sin(start * 150.0);
    let across = (p.y - start_trunk) * side;
    // (it is only on its own side of the trunk, and only as far as it reaches)
    if (across <= -0.002 || across >= reach) { continue; }
    let t = clamp(across / reach, 0.0, 1.0);
    // the vein's path: it leans forward or back as it goes round, and bows
    let lean = (g4 - 0.5) * 0.8;
    let path = start + lean * across + 0.012 * (g5 - 0.5) * sin(across * 230.0 + g1 * 6.0);
    let w = mix(0.0026, 0.0006, t * t);
    let reached = smoothstep(-0.002, 0.003, across) * (1.0 - smoothstep(0.85, 1.0, t));
    vein = max(vein, (1.0 - smoothstep(0.4 * w, 1.3 * w, abs(p.x - path))) * reached);
    // a fork: from partway across, a thinner vein goes off at a slant
    let fork_from = (0.3 + 0.3 * g3) * reach;
    let fork_across = across - fork_from;
    let fork_path = start + lean * fork_from + (0.35 + 0.5 * g1) * (g5 - 0.3) * fork_across;
    let fw = mix(0.0016, 0.0005, clamp(fork_across / (reach - fork_from), 0.0, 1.0));
    let fork_reached = smoothstep(-0.002, 0.002, fork_across) * (1.0 - smoothstep(0.7, 1.0, fork_across / (reach - fork_from)));
    vein = max(vein, (1.0 - smoothstep(0.4 * fw, 1.3 * fw, abs(p.x - fork_path))) * fork_reached);
  }
  return vein;
}

fn worm_shade(screen_p: vec2f, base: vec3f, px: f32) -> vec3f {
  var col = base;
  for (var s = 0u; s < WORMS; s += 1u) {
    let base_index = WORM_START + s * WORM_N;
    // the pond wraps round: the copy of this point that is nearest the worm's middle
    let middle = pts[base_index + worm_points(s) / 2u].xy;
    let reach = f32(worm_points(s)) * @WORM_SEGMENT@ / 2.0 + 0.05;
    // (this is asked for every pixel of the screen, of every worm, the empty places of those not born included: one that is far off is let go before its drift, a walk along its whole chain, is worked out; no worm drifts as far as 0.06 in a step)
    if (abs(wrap_dx(screen_p.x - middle.x)) > reach + 0.06 || abs(screen_p.y - middle.y) > reach + 0.06) { continue; }
    let shifted = screen_p - worm_drift(s);
    let p = vec2f(middle.x + wrap_dx(shifted.x - middle.x), shifted.y);
    if (length(p - middle) > reach) { continue; }
    // Not near the chain: the worm is a thin shape inside that circle, and the exact distance to it (worm_gap) is dear, so the pixels that are plainly beside it are let go with just the distance to the nearest point of the chain:
    // every point of the body is within half a segment of one, and it reaches no farther from the chain than the widest of it (the brim of the head, the body when it is shortened and so thicker), and the edge of the pixel.
    let near_limit = ((0.5 + 1.3) * @WORM_SEGMENT@ + 0.012) * worm_scale(s) + px;
    var nearest = 1000.0;
    for (var i = 0u; i < worm_points(s); i += 1u) {
      let to_point = p - pts[base_index + i].xy;
      nearest = min(nearest, dot(to_point, to_point));
    }
    if (nearest > near_limit * near_limit) { continue; }

    let gap = worm_gap(p, base_index, 0.004);
    let cover = smoothstep(px, -px, gap);
    if (cover > 0.0) {
      // the shading comes from the one smooth shape: how far inside, and which way the surface faces
      let head = worm_head_gaps(p, base_index);
      let surface = worm_surface(p, base_index, 0.014, head);
      let normal = surface.slope / max(length(surface.slope), 0.00001);
      // 0 at the edge, 1 from a little way in: inside that it is even, with nothing to dent it
      let k = worm_scale((base_index - WORM_START) / WORM_N);
      let depth = clamp(-gap / (0.6 * @WORM_RADIUS@ * k), 0.0, 1.0);
      let lit = clamp(0.5 + 0.9 * dot(normal, vec2f(-0.6, 0.8)), 0.0, 1.0);
      var tone = mix(vec3f(0.60, 0.29, 0.27), vec3f(0.94, 0.60, 0.52), smoothstep(0.0, 1.0, depth));
      // the head is beetroot with the same light and shade, a quick fade into the body; all behind it is the body's colour
      // a crisp edge between the head and the body (the edge of the shape is a little outside the head)
      let head_share = 1.0 - smoothstep(0.002 * k - px, 0.002 * k + px, head.z);
      // (the head is lit from above, as in the pond)
      let beet = mix(vec3f(0.46, 0.13, 0.26), vec3f(0.74, 0.28, 0.41), smoothstep(0.0, 1.0, depth));
      let beet_lit = beet * (0.84 + 0.3 * lit * (1.0 - depth)) + vec3f(0.55, 0.38, 0.42) * pow(lit, 6.0) * 0.12 * (1.0 - depth);
      var head_tone = beet_lit;
      // the rim of the head: a rolled lip, lit on its upper side, and a soft groove where it meets the body (as big as the worm is: on a small one
      // a lip of a grown one's size would be the whole head, lit on one side and dark on the other)
      let lip = smoothstep(-0.016 * k, -0.003 * k, head.z) * (1.0 - smoothstep(-0.003 * k, 0.0, head.z));
      head_tone = head_tone * (1.0 + 0.3 * lip * (0.3 + lit)) + vec3f(0.35, 0.2, 0.24) * lip * pow(lit, 3.0) * 0.25;
      let groove = smoothstep(0.0, 0.003 * k, head.z) * (1.0 - smoothstep(0.003 * k, 0.012 * k, head.z));
      tone *= 1.0 - 0.3 * groove;
      let g_front = pts[base_index].xy;
      let g_back = normalize(pts[base_index + 1u].xy - g_front);
      let g_rel = p - g_front;
      let g_q = vec2f(dot(g_rel, g_back), dot(g_rel, vec2f(-g_back.y, g_back.x)));
      // (what is only of the head is worked out only on the head, and what is only of the body only on the body: each is dear, and most pixels are one of them)
      if (head_share > 0.0) {
        // fine grooves running from the tip of the head back to its base, like the lines of a palm or of lips: thin, faint, uneven in spacing and length, over
        // the middle of the head only (not at its tip, its back edge or its sides)
        let g_dome = @WORM_RADIUS@ * k * @WORM_HEAD_WIDTH@;
        let g_u = (g_q.x + 0.8 * @WORM_RADIUS@ * k) / (g_dome + @WORM_HEAD_LENGTH@ * k);
        let g_half = @WORM_RADIUS@ * k * @WORM_HEAD_BRIM@;
        let g_spacing = 0.005 * k;
        let g_wobble = skin_noise(vec2f(g_u * 9.0, g_q.y / g_spacing * 0.3)) - 0.5;
        let g_c = g_q.y / g_spacing + g_wobble * 0.9;
        let g_id = floor(g_c);
        let g_a = skin_hash(vec2f(g_id, 4.1));
        let g_b = skin_hash(vec2f(g_id, 8.3));
        let g_e = skin_hash(vec2f(g_id, 12.7));
        let g_pos = 0.5 + (g_a - 0.5) * 0.5;
        let g_line = 1.0 - smoothstep(0.05, 0.16, abs(fract(g_c) - g_pos));
        let g_from = 0.3 + 0.2 * g_b;
        let g_to = 0.72 + 0.22 * g_e;
        let g_along = smoothstep(g_from, g_from + 0.1, g_u) * (1.0 - smoothstep(g_to - 0.1, g_to, g_u));
        let g_across = 1.0 - smoothstep(0.28, 0.65, abs(g_q.y) / g_half);
        let g_strength = 0.6 + 0.4 * skin_noise(vec2f(g_id, g_u * 14.0));
        head_tone *= 1.0 - 0.16 * g_line * g_along * g_across * g_strength;
      }
      // the notch at the tip of the head: its walls are dark and deep, with a soft pink lip round it
      let notch = worm_notch(p, base_index);
      let head_kind = worm_head_kind((base_index - WORM_START) / WORM_N);
      let lip_round = smoothstep(0.0005, 0.0015, notch) * (1.0 - smoothstep(0.0015, 0.0035, notch));
      head_tone = mix(head_tone, head_tone * vec3f(1.12, 0.9, 0.95) + vec3f(0.05, 0.01, 0.02), lip_round * 0.6);
      head_tone = mix(head_tone, vec3f(0.16, 0.025, 0.07), (1.0 - smoothstep(0.0, 0.0012, notch)) * 0.6);
      // the sucker: its mouth and tube are a mask of transparency in the body: what is in it is seen through the flesh, darkened (the tube is hollow, and it is only to be seen when something is in it, or coming)
      if (head_kind == 1u) {
        let hole = worm_sucker_hole(p, base_index);
        // (H: the mask is taken off: the worm is solid, its tube is not drawn at all)
        let inside = smoothstep(px, -px, hole) * (1.0 - worm_head_opaque());
        let wall = smoothstep(0.0, 0.008 * k, -hole);
        let seen_through = col * mix(vec3f(0.86, 0.76, 0.78), vec3f(0.66, 0.5, 0.54), wall) + mix(vec3f(0.27, 0.11, 0.12), vec3f(0.14, 0.09, 0.09), wall);
        head_tone = mix(head_tone, seen_through, inside);
        tone = mix(tone, seen_through, inside * (1.0 - head_share));
      }
      tone = mix(tone, head_tone, head_share);
      // the skin: rings, granules and a vessel, lit as a normal map, with a wet glint
      let frame = surface.frame;
      let arc = frame.x;
      let tangent = frame.zw;
      let sideways = vec2f(-tangent.y, tangent.x);
      let body_share = 1.0 - head_share;
      // (the skin is that of a grown worm, drawn smaller: along and across, as if the body were its full size)
      let along = arc * @WORM_SEGMENT@;
      let side_at = frame.y / k;
      let ea = 0.0006;
      var h = 0.0;
      var bump = vec2f(0.0);
      if (body_share > 0.0) {
        h = skin_height(along, side_at);
        let d_along = (skin_height(along + ea, side_at) - h) / ea;
        let d_side = (skin_height(along, side_at + ea) - h) / ea;
        bump = -(d_along * -tangent + d_side * sideways) * 0.0007 * body_share;
      }
      // (the head has its own relief, the same as the clit's skin: its fine grain)
      if (head_share > 0.0) {
        let hu = g_q.x / (k * 1.4);
        let hv = g_q.y / (k * 1.4);
        let hh = skin_height(hu, hv);
        let hh_u = skin_height(hu + ea, hv);
        let hh_v = skin_height(hu, hv + ea);
        bump += -((hh_u - hh) / ea * g_back + (hh_v - hh) / ea * vec2f(-g_back.y, g_back.x)) * 0.0018 * head_share;
      }
      let relief = clamp(0.5 + 0.9 * dot(bump, vec2f(-0.6, 0.8)), 0.0, 1.2);
      tone *= 0.88 + 0.24 * relief;
      if (body_share > 0.0) {
        // creases and pores are a little darker and pinker
        tone *= mix(vec3f(1.0), mix(vec3f(0.9, 0.82, 0.84), vec3f(1.0), smoothstep(0.2, 0.6, h)), body_share);
        // an uneven tone, as skin has it: blushes and paler patches, and the blood showing through here and there
        let blush = skin_noise(vec2f(along, side_at) * 38.0 + vec2f(3.1, 8.7));
        let fine_blush = skin_noise(vec2f(along, side_at) * 110.0);
        tone = mix(tone, tone * vec3f(1.08, 0.88, 0.88), smoothstep(0.35, 0.75, blush) * body_share * 0.6);
        tone = mix(tone, tone * vec3f(1.02, 0.96, 0.92) + vec3f(0.02), smoothstep(0.5, 0.85, fine_blush) * 0.4 * body_share);
      }
      // veins under the skin: a tree of them, bluish and soft-edged, a little raised
      let vein_share = body_share * smoothstep(0.05, 0.4, depth);
      if (vein_share > 0.0) {
        let vein = skin_veins(along, side_at);
        tone = mix(tone, vec3f(0.40, 0.27, 0.46), vein * vein_share * 0.5);
        tone += vec3f(0.05, 0.03, 0.03) * vein * vein_share * lit;
      }
      // light shining through the thin edge: warmer and redder
      tone += vec3f(0.14, 0.03, 0.03) * (1.0 - smoothstep(0.0, 0.35, depth)) * lit;
      // the wet glint: the normal tilts with the silhouette, with the bump on top
      let n3 = normalize(vec3f(normal * (1.0 - depth) * 0.8 - bump * 0.6, 0.45 + 0.55 * depth));
      let to_light = normalize(vec3f(-0.45, 0.6, 0.7));
      let facing = clamp(dot(n3, normalize(to_light + vec3f(0.0, 0.0, 1.0))), 0.0, 1.0);
      let glint = pow(facing, 40.0) * 0.18 + pow(facing, 8.0) * 0.07;
      tone += vec3f(1.0, 0.85, 0.85) * glint;
      col = mix(col, tone, cover);
    }
  }
  return col;
}
`,Fi=`// The head of a worm: what is on the end of the body. The body (its chain, its skin) is the worm's own; the head is an organ of its own, of a kind that the worm has (worm_head_kind, in the
// surroundings of the shader: 0 the glans, 1 the sucker), and anything may be put on the end of any worm. Every head is drawn from the first point of the chain, with the body behind it, and gives:
//  - worm_head_gaps: how far a point is from the head (x: its front half, y: its back, z: all of it), negative inside; the head's silhouette is merged with the body's by the worm's shape;
//  - worm_notch: the cleft in the tip, if the head has one (a big number when it has none);
//  - worm_sucker_hole: how far a point is from the mouth of a sucker (a big number for any other head).
// It asks of its surroundings: \`pts\`, WORM_START, WORM_N, worm_scale(s), worm_head_kind(s), and for the mouth worm_head_open(s) (how open it is, 0 to 1).

// The head: a round dome in front, and behind it a skirt that starts as wide as the dome and flares out
// smoothly, ending in a rounded edge, like the back of a fireman's helmet. There is no notch anywhere
// between them. x: how far p is from the dome (its front half), y: from the skirt, z: from the whole
// head as one piece.
fn worm_glans_gaps(p: vec2f, base_index: u32) -> vec3f {
  let head_front = pts[base_index].xy;
  let head_back = normalize(pts[base_index + 1u].xy - head_front);
  let head_rel = p - head_front;
  let head_q = vec2f(dot(head_rel, head_back), dot(head_rel, vec2f(-head_back.y, head_back.x)));
  // (a young worm is the same, only smaller: everything is its size)
  let k = worm_scale((base_index - WORM_START) / WORM_N);
  let dome_radius = @WORM_RADIUS@ * k * @WORM_HEAD_WIDTH@;
  let dome_centre = dome_radius - 0.8 * @WORM_RADIUS@ * k;
  let dome = max(length(head_q - vec2f(dome_centre, 0.0)) - dome_radius, head_q.x - dome_centre);
  let brim_half_width = @WORM_RADIUS@ * k * @WORM_HEAD_BRIM@;
  let skirt_t = clamp((head_q.x - dome_centre) / (@WORM_HEAD_LENGTH@ * k), 0.0, 1.0);
  let skirt_half_width = dome_radius + (brim_half_width - dome_radius) * pow(skirt_t, 0.9);
  let round_by = 0.01 * k;
  let skirt_d = vec2f(
    // the back edge is not straight but an arc: furthest back in the middle, the corners drawn in
    max(head_q.x - dome_centre - @WORM_HEAD_LENGTH@ * k + 0.012 * k * pow(head_q.y / brim_half_width, 2.0) + round_by, dome_centre - head_q.x),
    abs(head_q.y) - skirt_half_width + round_by,
  );
  let skirt = length(max(skirt_d, vec2f(0.0))) + min(max(skirt_d.x, skirt_d.y), 0.0) - round_by;
  return vec3f(dome, skirt, min(dome, skirt));
}

// The cleft at the very tip of the head, for the urethra: a tiny V, wide at the edge and closing to a point, where the two halves of
// the head meet, like the notch at the top of a heart. How far p is from it, negative inside.
fn worm_glans_notch(p: vec2f, base_index: u32) -> f32 {
  let head_front = pts[base_index].xy;
  let head_back = normalize(pts[base_index + 1u].xy - head_front);
  let head_rel = p - head_front;
  let q = vec2f(dot(head_rel, head_back), dot(head_rel, vec2f(-head_back.y, head_back.x)));
  // the tip of the head is 0.8 radii in front of its first point: x is how far behind it p is
  let k = worm_scale((base_index - WORM_START) / WORM_N);
  let x = q.x + 0.8 * @WORM_RADIUS@ * k;
  let outside = 0.001 * k;
  let f = abs(q.y) / (0.0017 * k) + (x + outside) / (0.0013 * k + outside) - 1.0;
  return max(f * 0.0011 * k, -(x + outside));
}


// The sucker: a tube on the end of the body, wider than the body, that runs back along its first bones (\`@SUCK_TUBE_BONES@\` of them), thick at the lip, which is flared out, and thinning into the body.
fn worm_sucker_gaps(p: vec2f, base_index: u32) -> vec3f {
  let head_front = pts[base_index].xy;
  let head_back = normalize(pts[base_index + 1u].xy - head_front);
  let head_rel = p - head_front;
  let q = vec2f(dot(head_rel, head_back), dot(head_rel, vec2f(-head_back.y, head_back.x)));
  let k = worm_scale((base_index - WORM_START) / WORM_N);
  let r = @WORM_RADIUS@ * k;
  // the lip: a rounded collar, flared, 0.8 radii in front of the first point
  let from_lip = q.x + 0.8 * r;
  let flare = mix(1.9, 1.5, smoothstep(0.0, 1.0 * r, from_lip));
  let half = vec2f(0.55 * r, flare * r);
  let c = vec2f(-0.8 * r + half.x, 0.0);
  // (the ends of the rim are fully round, a rounded roll that turns outward, and not a corner that goes to a point)
  let round_by = 0.54 * r;
  let a = abs(q - c) - half + vec2f(round_by);
  let lip = length(max(a, vec2f(0.0))) + min(max(a.x, a.y), 0.0) - round_by;
  // the tube: the first bones, thick, thinning into the body
  // (with the pull of the sucking the tube is thinner, by as much as the nipple is drawn out; it is not longer: its sprite is not drawn out, only the hollow inside it goes deeper, see worm_sucker_hole)
  let pulse = worm_head_pulse((base_index - WORM_START) / WORM_N);
  let slim = 1.0 - 0.3 * pulse;
  var tube = 1000.0;
  for (var i = 0u; i < @SUCK_TUBE_BONES@u; i += 1u) {
    let a0 = pts[base_index + i].xy;
    let b0 = pts[base_index + i + 1u].xy;
    let ba = b0 - a0;
    let h = clamp(dot(p - a0, ba) / max(dot(ba, ba), 0.00000001), 0.0, 1.0);
    let along = (f32(i) + h) / f32(@SUCK_TUBE_BONES@);
    tube = min(tube, length(p - a0 - ba * h) - r * slim * mix(1.5, 1.05, min(along, 1.0)));
  }
  // (the two softly joined)
  let soft = 0.18 * r;
  let d = -log(exp(-lip / soft) + exp(-tube / soft)) * soft;
  return vec3f(d, d, d);
}

// How far p is from the mouth of the sucker, negative in it: the hollow of its tube, from the lip back along the bones of the body, as wide as the sucker is open and as deep: a slot into the tube when it is a
// little open, as wide as the sucked thing when it holds something. (Shut, it is not there at all: the sucker shows its mouth only when something is in it, or coming in.)
fn worm_sucker_hole(p: vec2f, base_index: u32) -> f32 {
  let s = (base_index - WORM_START) / WORM_N;
  let open = worm_head_open(s);
  if (open < 0.02) { return 1000.0; }
  let head_front = pts[base_index].xy;
  let head_back = normalize(pts[base_index + 1u].xy - head_front);
  let k = worm_scale(s);
  let r = @WORM_RADIUS@ * k;
  let bones = f32(@SUCK_TUBE_BONES@);
  // how far along the tube the hollow goes now (in bones from the lip), and how wide it is at the lip
  // (it opens as it did, and stays as deep as it was opened; sucking, it goes deeper if the end of what it holds goes deeper, as it is drawn in, but never shallower than it was)
  let pulse = worm_head_pulse(s);
  let depth = mix(0.7, bones - 0.4, open) + 1.6 * pulse;
  let width = r * mix(0.3, 1.0, open) * (1.0 - 0.3 * pulse);
  // the lip and the first points of the body, as a chain: the lip is 0.8 radii in front of the first point
  var best = 1000.0;
  // (the chain of the hollow is the lip, and then the points of the body: one segment more than the tube has bones, to the point past the last one that the tube reaches, or the hollow would stop short of where it goes)
  for (var i = 0u; i <= @SUCK_TUBE_BONES@u + 1u; i += 1u) {
    let a0 = select(pts[base_index + i - 1u].xy, head_front + head_back * -0.8 * r, i == 0u);
    let b0 = pts[base_index + i].xy;
    let ba = b0 - a0;
    // (it ends in a round end, not cut off flat: the chain stops short of its depth by the half width, and the end is the round end of the capsule along it, which narrows as it goes in)
    let left = depth - f32(i) - width * 0.7 / (@WORM_SEGMENT@ * k);
    if (left <= 0.0 && i > 0u) { continue; }
    let h = min(clamp(dot(p - a0, ba) / max(dot(ba, ba), 0.00000001), 0.0, 1.0), clamp(left, 0.0, 1.0));
    let u = f32(i) + h;
    let here = width * mix(1.0, 0.7, u / bones);
    best = min(best, length(p - a0 - ba * h) - here);
  }
  // (not in front of the lip; and the way in is rounded, not a flat cut: the hollow flares out at the lip, as the rim of a trumpet does, so that the edge of the opening turns in smoothly)
  let lip_q = dot(p - head_front, head_back) + 0.8 * r;
  // (only a little, so that the rim stays a thick round roll and does not thin to horns)
  let turn_out = 1.0 - smoothstep(0.0, 0.5 * r, max(lip_q, 0.0));
  best = best - 0.14 * r * open * turn_out * turn_out;
  return max(best, -(lip_q + 0.02 * r));
}

// The head that the worm has: what the head's functions give is that of its kind.
fn worm_head_gaps(p: vec2f, base_index: u32) -> vec3f {
  if (worm_head_kind((base_index - WORM_START) / WORM_N) == 1u) { return worm_sucker_gaps(p, base_index); }
  return worm_glans_gaps(p, base_index);
}

fn worm_notch(p: vec2f, base_index: u32) -> f32 {
  if (worm_head_kind((base_index - WORM_START) / WORM_N) == 1u) { return 1000.0; }
  return worm_glans_notch(p, base_index);
}

`,v0=`// The concentration of the white fluid, smoothed: the simulation keeps it on a grid that is coarse next to the pixels, and its
// edge is kept sharp, so read straight it shows as steps, one cell each. A weighted average over the cells round the point
// (a little wider than one cell) makes the edge a smooth curve.
fn slime_field(p: vec2f) -> f32 {
  var sum = 0.0;
  for (var i = -1; i <= 1; i += 1) {
    for (var j = -1; j <= 1; j += 1) {
      let weight = (2.0 - abs(f32(i)) * 0.8) * (2.0 - abs(f32(j)) * 0.8);
      sum += weight * scalar_smooth(WA, p + vec2f(f32(i), f32(j)) * 0.9 * CELL);
    }
  }
  // (divided by the weights' sum, 19.36)
  return sum / 19.36;
}

// The white fluid: mucus, a defined mass with a glossy surface that stretches into threads.
fn white_shade(p: vec2f, base: vec3f) -> vec3f {
  // (the simulation keeps it to the water, and the stream under a hole, so it is drawn wherever it is, in the air too)
  let c = slime_field(p);
  if (c <= 0.08) { return base; }
  // (the slope is the difference of single smoothed samples, and not of four more of the nine-sample field: five times the code, which the compiler writes out each time white_shade is used, and it is the shading that it is for, which does not need it)
  let e = 1.2 * CELL;
  let slope = vec2f(
    scalar_smooth(WA, p + vec2f(e, 0.0)) - scalar_smooth(WA, p - vec2f(e, 0.0)),
    scalar_smooth(WA, p + vec2f(0.0, e)) - scalar_smooth(WA, p - vec2f(0.0, e)),
  );
  let lit = clamp(0.5 + 8.0 * dot(-slope, vec2f(-0.6, 0.8)), 0.0, 1.0);
  // (a narrow range, and little colour: from a dull grey-cream to a slightly lighter one, the light on it only a little)
  var col = mix(vec3f(0.60, 0.59, 0.55), vec3f(0.69, 0.68, 0.63), smoothstep(0.1, 0.8, c));
  col = col * (0.9 + 0.12 * lit) + vec3f(0.04, 0.04, 0.035) * pow(lit, 5.0);
  // see-through: fresh, thick fluid is nearly opaque (90%), and by its age: over a few seconds it clears up to 40%
  let opacity = mix(0.9, 0.4, smoothstep(0.0, @WHITE_CLEAR_SECONDS@, scalar_smooth(AGA, p)));
  // a clear edge, at the level the sharpening holds, so a thin stretched strand is a thin thread, not a faint haze
  return mix(base, col, smoothstep(0.16, 0.3, c) * opacity);
}

// The grains: small hard cream-coloured specks, each a slightly squashed, turned lump with a
// glint, fading out at the end of their life.
fn grit_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  var col = base;
  // only the grains in this pixel's bin
  let bin = bin_of(p) + 2u + BIN_F + BIN_M;
  let count = u32(scal[bin]);
  for (var n = 0u; n < count; n += 1u) {
    let i = u32(scal[bin + 1u + n]);
    let slot = GRAIN_BASE + 2u * i;
    let m = mic[slot];
    let d = wrap_delta(p - m.xy);
    if (abs(d.x) > 0.012 || abs(d.y) > 0.012) { continue; }
    let s = mic[slot + 1u];
    if (s.x <= 0.0) { continue; }
    let angle = s.z * 6.2831853;
    let local = vec2f(cos(angle) * d.x + sin(angle) * d.y, -sin(angle) * d.x + cos(angle) * d.y);
    let r = s.y;
    let e = (length(vec2f(local.x / (1.3 * r), local.y / r)) - 1.0) * r;
    let cover = smoothstep(px, -px, e) * clamp(s.x / 1.5, 0.0, 1.0);
    if (cover > 0.0) {
      var c = mix(vec3f(0.80, 0.78, 0.70), vec3f(0.97, 0.96, 0.91), fract(s.z * 9.0));
      c = c * (0.85 + 0.15 * clamp(0.5 + local.y / r, 0.0, 1.0));
      c += vec3f(0.2) * smoothstep(0.5 * r, 0.0, length(local - vec2f(-0.35 * r, 0.4 * r)));
      col = mix(col, c, cover);
    }
  }
  return col;
}

// The white fluid in the hollow of the sucker of the player's worm, drawn over the worm, in its tube (the tube is a container for it, its walls are solid for the fluid: see worm_head_mask), and not under the body of the worm,
// where it would be seen through the flesh, dimmed. \`base\` is what is under it.
fn hollow_fluid(screen_p: vec2f, base: vec3f, px: f32) -> vec3f {
  if (worm_head_kind(0u) != 1u || worm_head_open(0u) < 0.05 || worm_head_opaque() > 0.5) { return base; }
  let middle = pts[WORM_START + worm_points(0u) / 2u].xy;
  let shifted = screen_p - worm_drift(0u);
  let p = vec2f(middle.x + wrap_dx(shifted.x - middle.x), shifted.y);
  // (only near the head: this is asked for every pixel of the screen, and the hollow is a few bones long)
  if (length(p - pts[WORM_START].xy) > f32(@SUCK_TUBE_BONES@u + 3u) * @WORM_SEGMENT@ * worm_scale(0u)) { return base; }
  let hole = worm_sucker_hole(p, WORM_START);
  if (hole > px) { return base; }
  return mix(base, white_shade(screen_p, base), smoothstep(px, -px, hole));
}
`,x0=`// Shafts of light in the water, from the sun in the day and from the moon at night, only while it shines strongly:
// the sun high and not behind a cloud, or the moon high, full and clear. As in the real thing, the light comes
// from so far away that all the shafts are parallel; they lean the way the light does, which goes with the time of
// day (from the left in the morning, down straight at noon, from the right in the evening). Each starts at a point
// of the surface, where the waves let the light in, and runs down from it, shimmering, fading, and getting softer with
// depth. The pattern is the same all round the pond and joins up at its seam, so it shows no edges. They are added
// to the water behind everything that is in it.
fn shaft_hash(x: f32) -> f32 {
  return fract(sin(x * 127.1) * 43758.5453);
}

// What does not depend on where the pixel is, and is the same for all of them, worked out once for the frame, by the vertex shader (it was worked out for every pixel, with the clouds in it, which are dear):
// x: how strongly the sun shines, y: the moon. (Only what the params give: the vertex shader sees nothing else.)
fn shafts_frame() -> vec2f {
  let e = sun_elevation();
  // how strongly each shines: the sun when it is high, the moon when it is high; a cloud over it takes the light away
  let sun_at = sun_position();
  let moon_at = moon_position();
  let sun_strength = smoothstep(0.3, 0.75, e) * (1.0 - smoothstep(0.1, 0.55, cloud_mask(sun_at)));
  let moon_strength = @SHAFTS_MOON@ * smoothstep(0.35, 0.8, -e) * (1.0 - smoothstep(0.1, 0.55, cloud_mask(moon_at)));
  return vec2f(sun_strength, moon_strength);
}

fn shafts_shade(p: vec2f, col: vec3f, frame: vec2f) -> vec3f {
  let sun_strength = frame.x;
  let moon_strength = frame.y;
  let strength = max(sun_strength, moon_strength);
  if (strength < 0.01) { return col; }
  let from_sun = sun_strength >= moon_strength;
  let tone = select(vec3f(0.55, 0.72, 1.0), vec3f(0.85, 0.92, 0.72), from_sun);

  // only in the water, and not at its very surface
  let water = smoothstep(0.6, 0.9, scalar_smooth(PHA, p));
  // (they start above the still level of the sea, as high as its waves can lift the water, so where the water is higher they begin at its surface)
  let depth = max(WORLD_H + 0.045 - p.y, 0.0);
  // (and how far they go down is counted from the still level of the sea as before, so they are longer by the part above it and reach as deep as they did)
  let below_sea = max(WORLD_H - p.y, 0.0);
  let water_depth = WORLD_H - @FLOOR_BASE@;
  // they are seen by how deep the player is: none at the surface, plainer and plainer the deeper it goes, and they stay
  // in view however deep it is (in the tubes too)
  let me_deep = clamp((WORLD_H - camera_now().y) / water_depth, 0.0, 1.0);
  let seen = smoothstep(0.1, 0.3, me_deep);
  if (seen < 0.003) { return col; }
  let fade = seen * exp(--@SHAFTS_FADE@ * below_sea / water_depth) * smoothstep(0.0, 0.01, depth);

  // where the shaft that reaches p came in at the surface: the light leans the way the sun is going across the
  // sky (water bends it towards the vertical), the more the deeper
  let tilt = (0.5 - fract(day_phase() * 2.0)) * 0.7;
  let entry = p.x - tilt * depth;
  // the shafts: the surface is cut into cells (a whole number of them round the pond, so it joins at the seam);
  // every cell has a shaft, at a place, of a width and a brightness of its own, which comes and goes in its own
  // time. So they are not evenly spaced, nor all alike, and not all at the same stage; the number in view stays about the same.
  let cells = max(round(WORLD_W * @SHAFTS_SCALE@), 4.0);
  let u = entry / WORLD_W * cells;
  let deep = clamp(below_sea / water_depth, 0.0, 1.0);
  var streaks = 0.0;
  for (var k = -1; k <= 1; k += 1) {
    let c = floor(u) + f32(k);
    let id = c - cells * floor(c / cells);
    let h_pace = shaft_hash(id + 77.1);
    // a shaft lives 3 to 4 seconds: it comes, shines, and goes; then the cell throws the dice again, for where the next
    // is, and how wide and bright: every cell always has one, at its own stage of its life, so at any time there are
    // about as many in view
    let life = 3.0 + h_pace;
    let age = params.time / life + shaft_hash(id + 3.9) * 50.0;
    let turn = floor(age);
    let seed = id + 1.37 * (turn - 97.0 * floor(turn / 97.0));
    let in_life = age - turn;
    let coming = smoothstep(0.0, 0.3, in_life) * (1.0 - smoothstep(0.7, 1.0, in_life));
    let centre = c + 0.15 + 0.7 * shaft_hash(seed + 12.9);
    let h_wide = shaft_hash(seed + 31.7);
    let half_width = 0.04 + 0.08 * h_wide * h_wide;
    let h_glow = shaft_hash(seed + 5.3);
    // how far down it goes: never to the floor, always dying away on the way, and the longer it is, the fainter
    let reach = 0.2 + 0.5 * shaft_hash(seed + 47.9);
    let cut = 1.0 - smoothstep(reach - 0.25, reach, deep);
    let shape = 1.0 - smoothstep(0.0, half_width, abs(u - centre));
    streaks = max(streaks, shape * coming * cut * (1.4 - 1.4 * reach) * (0.55 + 0.45 * h_glow));
  }
  // deeper down they are blurred and softer
  let rays = smoothstep(0.0, 0.55 + 0.3 * deep, streaks);
  return col + tone * (rays * fade * water * strength * @SHAFTS@);
}
`,E0=`// The time of day, and the sky of it. The day goes round once in SKY_DAY_SECONDS: 0 is sunrise, a quarter of it
// noon, a half sunset, three quarters midnight.
fn day_phase() -> f32 {
  return params.day;
}

// How high the sun is: 1 at noon, 0 at the horizon, below it at night, -1 at midnight.
fn sun_elevation() -> f32 {
  return sin(6.2831853 * day_phase());
}

// How much it is day, 0 at night and 1 in the day, fading through the dawn and the dusk.
fn daylight() -> f32 {
  return smoothstep(-0.12, 0.4, sun_elevation());
}

// How much it is sunrise or sunset: 1 when the sun is on the horizon, and not at all by day or at night.
fn sunset_amount() -> f32 {
  let e = sun_elevation();
  return exp(-e * e / 0.0784);
}

// The colour the light gives what is under it: yellow-white in the day, red-gold at sunset, blue and dim at night.
fn sky_tint() -> vec3f {
  var tint = mix(vec3f(0.16, 0.24, 0.50), vec3f(1.0), daylight());
  tint = mix(tint, vec3f(1.0, 0.64, 0.44), sunset_amount() * 0.85);
  return tint;
}

fn star_hash(c: vec2f, k: f32) -> f32 {
  return fract(sin(dot(c, vec2f(127.1, 311.7)) + k * 17.3) * 43758.5453);
}

// One layer of stars: n cells across the pond's width (it wraps round), a share \`density\` of the cells with a
// star in each, at a place of its own in it. Most are dim and a few bright; each has its colour, from blue-white
// to pale yellow, twinkles a little, and is a small round point; the brightest
// are just bigger. \`size\` is the radius of a middle star, world units, never less than a pixel.
fn star_layer(p: vec2f, n: f32, density: f32, size: f32, seed: f32) -> vec3f {
  let cell = WORLD_W / n;
  let base = floor(p / cell);
  var sum = vec3f(0.0);
  for (var j = -1; j <= 1; j += 1) {
    for (var i = -1; i <= 1; i += 1) {
      let c = base + vec2f(f32(i), f32(j));
      let id = vec2f(c.x - n * floor(c.x / n), c.y);
      if (star_hash(id, seed) > density) { continue; }
      let at = (c + vec2f(0.1) + 0.8 * vec2f(star_hash(id, seed + 1.0), star_hash(id, seed + 2.0))) * cell;
      let d = p - at;
      let mag = pow(star_hash(id, seed + 3.0), 3.0);
      let r = max(size * (0.4 + 0.9 * mag), params.px * 0.7);
      let dist = length(d);
      let shine = exp(-dist * dist / (r * r)) + 0.03 * mag * exp(-dist / (r * 2.5));
      let temperature = star_hash(id, seed + 4.0);
      let tint = mix(mix(vec3f(0.80, 0.87, 1.0), vec3f(1.0, 0.99, 0.96), smoothstep(0.0, 0.5, temperature)), vec3f(1.0, 0.88, 0.72), smoothstep(0.7, 1.0, temperature));
      let twinkle = 0.9 + 0.1 * sin(params.time * (1.2 + 3.0 * star_hash(id, seed + 5.0)) + 40.0 * star_hash(id, seed + 6.0));
      sum += tint * shine * (0.3 + 0.9 * mag) * twinkle;
    }
  }
  return sum;
}

// A hash of a lattice point, 0 to 1, without sin (whose precision breaks down for big arguments and tears the clouds
// in rows).
fn cloud_hash(c: vec2f) -> f32 {
  var h = fract(vec3f(c.x, c.y, c.x) * 0.1031);
  h += dot(h, h.yzx + vec3f(33.33));
  return fract((h.x + h.y) * h.z);
}

// Smooth random values on a lattice that is \`period\` cells wide and wraps round, 0 to 1.
fn cloud_noise(c: vec2f, period: f32) -> f32 {
  let i = floor(c);
  let f = fract(c);
  let u = f * f * (3.0 - 2.0 * f);
  let x0 = i.x - period * floor(i.x / period);
  let x1 = (i.x + 1.0) - period * floor((i.x + 1.0) / period);
  let a = cloud_hash(vec2f(x0, i.y));
  let b = cloud_hash(vec2f(x1, i.y));
  let c2 = cloud_hash(vec2f(x0, i.y + 1.0));
  let d = cloud_hash(vec2f(x1, i.y + 1.0));
  return mix(mix(a, b, u.x), mix(c2, d, u.x), u.y);
}

// Billowy fractal noise for the clouds, 0 to 1: octaves of noise folded over, so that each lump is round, with a
// crease between it and the next, as a heap of cauliflower is; each octave twice as fine and less strong than the
// last. q is in units of the pond's width and it wraps round sideways. The fine octaves drift a little faster than
// the coarse ones, so the clouds slowly change as they go.
fn cloud_billow(q: vec2f, octaves: i32) -> f32 {
  var sum = 0.0;
  var amp = 0.5;
  var total = 0.0;
  var n = 14.0;
  for (var o = 0; o < octaves; o += 1) {
    let drift = params.time * 0.0016 * f32(o);
    let v = cloud_noise(vec2f(q.x * n + drift, q.y * n) + vec2f(1.7 * f32(o), 3.1 * f32(o)), n);
    sum += amp * (1.0 - abs(2.0 * v - 1.0));
    total += amp;
    amp *= 0.55;
    n *= 2.0;
  }
  return sum / total;
}

// Cumulus clouds: heaps with flat bottoms and round, billowing tops. A slow noise along the sky says how tall the
// cloud is in each place, none to towering, and the cover (the player's setting) says how much of the sky has any:
// with none, no cloud at all; with all of it, a cloud everywhere, of every height. Inside a column of cloud, the
// billowy noise makes the lumps of its top and edges. Lit from above and the left: white on the tops, and a bluish
// grey in the shadow of the lumps and at the bottom. x: how thick it is at p, 0 to 1; y: how bright.
fn cumulus(p: vec2f) -> vec2f {
  let t = (p.y - WORLD_H) / AIR_HEIGHT;
  if (t < 0.0 || t > 4.0 || params.clouds < 0.005) { return vec2f(0.0, 1.0); }
  var q = vec2f(p.x / WORLD_W - params.time * 0.004, (p.y - WORLD_H) / WORLD_W);
  // the cloud's height in each place, 0 where there is none
  let column = cloud_noise(vec2f(q.x * 7.0, 5.0), 7.0) * 0.7 + cloud_noise(vec2f(q.x * 19.0, 9.0), 19.0) * 0.3;
  let gap = mix(1.0, -0.05, params.clouds);
  // with the cover near the full, the sky is overcast: every column is a tall one, and the clouds fill the whole height of the sky
  let overcast = smoothstep(0.75, 1.0, params.clouds);
  let reach = mix(clamp((column - gap) / max(1.0 - gap, 0.05), 0.0, 1.0), 1.0, overcast);
  if (reach <= 0.0) { return vec2f(0.0, 1.0); }
  let top = (0.14 + 1.3 * sqrt(reach)) * (1.0 + 1.6 * overcast);
  let warp = vec2f(cloud_noise(q * 9.0 + vec2f(0.0, 2.0), 9.0), cloud_noise(q * 9.0 + vec2f(4.0, 9.0), 9.0)) - vec2f(0.5);
  q += warp * 0.05;
  // how deep in the cloud: 1 at its bottom, 0 at its top
  let profile = clamp((top - t) / top, 0.0, 1.0);
  let f = 0.55 * cloud_billow(q, 5) + 0.62 * profile;
  let flat_bottom = smoothstep(0.05, 0.08, t);
  let mask = smoothstep(0.5, 0.56, f) * flat_bottom;
  if (mask <= 0.0) { return vec2f(0.0, 1.0); }
  // towards the light there is more cloud: p is in the shadow of it
  let towards = vec2f(-0.35, 0.94) * 0.025;
  let f_lit = 0.55 * cloud_billow(q + towards, 4) + 0.62 * clamp((top - t - towards.y * WORLD_W / AIR_HEIGHT) / top, 0.0, 1.0);
  let shadow = clamp((f_lit - f) * 9.0, 0.0, 1.0);
  let bright = clamp(1.0 - 0.34 * shadow - 0.30 * smoothstep(0.35, 1.0, profile) - 0.12 * (1.0 - smoothstep(0.05, 0.2, t)), 0.5, 1.0);
  return vec2f(mask, bright);
}

// How thick the clouds are at a point of the sky, 0 to 1.
fn cloud_mask(p: vec2f) -> f32 {
  return cumulus(p).x;
}

// Where the sun is: it goes across the pond's width in the first half of the day.
fn sun_position() -> vec2f {
  return vec2f(WORLD_W * fract(day_phase() * 2.0), WORLD_H + 0.03 + 0.42 * max(sun_elevation(), -0.12));
}

// Where the moon is: it goes across the pond's width in the second half of the day.
fn moon_position() -> vec2f {
  return vec2f(WORLD_W * fract(day_phase() * 2.0 - 1.0), WORLD_H + 0.03 + 0.42 * max(-sun_elevation(), -0.12));
}

// How much moonlight gets to things in the air: all of it when the moon is clear, and much less when it is behind
// a cloud. By day it does not matter, so it is 1.
fn moonlight() -> f32 {
  let night = 1.0 - daylight();
  let clouded = cloud_mask(moon_position());
  return mix(1.0, 1.0 - 0.55 * clouded, night);
}

// The air at a point p of the pond (it wraps round). The sky is fixed to the world, not to the camera: the sun
// and the moon, the clouds and the stars stay where they are as the camera moves about under them. The sky is blue
// by day, blazing orange and violet at sunset, and dark with stars at night, with the sun, or the moon, going across
// it over the day, along the whole width of the pond, and a few soft clouds.
fn air_color(p: vec2f) -> vec3f {
  let t = clamp((p.y - WORLD_H) / AIR_HEIGHT, 0.0, 1.5);
  let day = daylight();
  let dusk = sunset_amount();
  let day_sky = mix(vec3f(0.70, 0.86, 0.94), vec3f(0.30, 0.55, 0.84), sqrt(min(t, 1.0)));
  let night_sky = mix(vec3f(0.05, 0.08, 0.17), vec3f(0.01, 0.02, 0.07), sqrt(min(t, 1.0)));
  let dusk_sky = mix(vec3f(1.00, 0.50, 0.22), mix(vec3f(0.85, 0.30, 0.45), vec3f(0.30, 0.20, 0.52), smoothstep(0.3, 1.0, t)), smoothstep(0.0, 0.45, t));
  var col = mix(night_sky, day_sky, day);
  col = mix(col, dusk_sky, dusk * 0.9);

  // stars, in the dark: of every size and colour, a faint band of the Milky Way across them
  let night = 1.0 - day;
  if (night > 0.01 && t > 0.02) {
    let wk = 6.2831853 / WORLD_W;
    let band_at = WORLD_H + 0.26 + 0.09 * sin(p.x * wk + 1.0);
    let band_off = (p.y - band_at) / 0.1;
    let band = exp(-band_off * band_off);
    let mottled = 0.5 + 0.5 * sin(p.x * wk * 13.0 + sin(p.y * 23.0) * 2.0) * sin(p.y * 41.0 + p.x * wk * 5.0);
    var stars = vec3f(0.38, 0.42, 0.60) * 0.12 * band * (0.3 + mottled);
    stars += star_layer(p, 60.0, 0.16, 0.0024, 0.0);
    stars += star_layer(p, 150.0, 0.32, 0.0017, 10.0);
    stars += star_layer(p, 330.0, 0.22 + 0.5 * band, 0.0009, 20.0);
    col += stars * night * smoothstep(0.05, 0.4, t);
  }

  // the sun goes across the pond's width in the first half of the day, and the moon in the second
  let phase = day_phase();
  let e = sun_elevation();
  let sun_at = sun_position();
  let sun_d = length(wrap_delta(p - sun_at));
  col += vec3f(1.0, 0.62, 0.30) * exp(-sun_d / 0.16) * 0.55 * smoothstep(-0.2, 0.15, e);
  col = mix(col, vec3f(1.0, 0.95, 0.75), smoothstep(@SUN_RADIUS@, @SUN_RADIUS@ * 0.8, sun_d) * smoothstep(-0.2, -0.02, e));
  let moon_at = moon_position();
  let moon_d = length(wrap_delta(p - moon_at));
  col = mix(col, vec3f(0.88, 0.92, 1.0), smoothstep(@MOON_RADIUS@, @MOON_RADIUS@ * 0.8, moon_d) * smoothstep(-0.2, -0.02, -e));
  // a few soft white clouds, in front of the sun and the moon: where the moon is behind one it is dimmed, or gone
  let cloud = cumulus(p);
  // white where the light is on them, a bluish grey in their shadow
  let lit_color = mix(vec3f(0.74, 0.78, 0.88), vec3f(0.99, 0.995, 1.0), day);
  let shade_color = mix(vec3f(0.30, 0.36, 0.52), vec3f(0.58, 0.67, 0.84), day);
  let cloud_color = mix(shade_color, lit_color, smoothstep(0.5, 1.0, cloud.y));
  col = mix(col, mix(cloud_color, mix(vec3f(0.55, 0.30, 0.38), vec3f(1.0, 0.66, 0.48), smoothstep(0.5, 1.0, cloud.y)), dusk), cloud.x * (0.9 + 0.06 * night));
  return col;
}
`,k0=`// The darkness of the deep, over everything drawn. How dark it is depends on how deep the player's worm is: at
// the surface not at all, and the deeper it goes the less is seen: only a pool of light round the worm, with
// the rest fading to black. Things deeper than the worm are a little darker too.
// What lights things up: for now each tube, which glows beetroot-pink, lightly, while a worm is in it, anywhere
// in it, the passage or the chamber at the end. x, y, z: the colour that is added, w: how much it lights what it
// falls on, 0 to 1.
fn light_from_things(p: vec2f, me: vec2f) -> vec4f {
  var result = vec4f(0.0);
  let here = vec2f(wrap_x(p.x), p.y);
  for (var i = 0u; i < TUBES; i += 1u) {
    let a = TUBE_A[i];
    // the tube is under the sand: the shape goes on up from its mouth, but there is nothing above the floor
    let top = tube_top(i);
    // how much it glows: the simulation keeps that, lighting it when a worm is in it and letting it fade slowly after
    let inside = body[TUBE_GLOW_BASE + i].x;
    if (inside <= 0.0) { continue; }
    // the light fills the whole cavity and reaches a little out of it, brightest in the chamber, breathing with it
    let g = tube_geometry(i, here, 1.0);
    let in_frame = tube_frame(i, here);
    let in_cavity = (1.0 - smoothstep(-0.01, 0.05, g.cavity)) * (1.0 - smoothstep(top - 0.01, top + 0.02, in_frame.y));
    let chamber = 1.0 - smoothstep(0.1, @LIGHT_CHAMBER_REACH@, g.chamber_r);
    // it flickers, unevenly: a few slow and quick waves of different lengths on top of each other, and each tube its own
    let t = params.time * 0.3 + 17.0 * TUBE_B[i].z;
    let flicker = clamp(0.85 + 0.06 * sin(t * 5.1) + 0.04 * sin(t * 11.7 + 1.3) + 0.03 * sin(t * 23.3 + 2.1) + 0.02 * sin(t * 2.3), 0.0, 1.0);
    let shine = inside * flicker * max(0.65 * in_cavity, chamber * (1.0 - smoothstep(top - 0.01, top + 0.02, in_frame.y)));
    result += vec4f(vec3f(@LIGHT_CHAMBER_R@, @LIGHT_CHAMBER_G@, @LIGHT_CHAMBER_B@) * (@LIGHT_CHAMBER@ * shine), shine);
  }
  // the anglerfish's passage glows as a tube does, while the player's worm is in it: it fills the passage and reaches a little out of it
  if (@FREE_CAMERA@ < 0.5 && FATTY_PLAYER < 0.5) {
    let pose = angler_pose(params.time);
    let worm_q = angler_local(me, pose);
    let worm_in = smoothstep(-0.004, -0.03, angler_cavity(worm_q)) * smoothstep(0.0, -0.025, angler_body_shape(worm_q));
    if (worm_in > 0.0) {
      let q = angler_local(p, pose);
      // (it reaches out a little past the lips, so that they are lit whole, and ends in front in a round edge, the shape of the lips, not a straight cut)
      // (the whole passage is lit, from the back to the lips: the round edge is only in front, from the middle of the head on)
      let front = length(vec2f(max(q.x - 0.05, 0.0) / 0.074, (q.y + 0.011) / 0.056));
      let in_passage = max(1.0 - smoothstep(-0.01, 0.026, angler_cavity(q)), 0.7 * (1.0 - smoothstep(0.0, 0.03, length(q - vec2f(0.100, -0.011))))) * (1.0 - smoothstep(0.45, 1.25, front));
      let flicker = clamp(0.85 + 0.06 * sin(params.time * 1.5) + 0.04 * sin(params.time * 3.5 + 1.3) + 0.03 * sin(params.time * 7.0 + 2.1), 0.0, 1.0);
      let shine = worm_in * flicker * 0.65 * in_passage;
      result += vec4f(vec3f(@LIGHT_CHAMBER_R@, @LIGHT_CHAMBER_G@, @LIGHT_CHAMBER_B@) * (@LIGHT_CHAMBER@ * shine), shine);
    }
  }
  // the lantern of the anglerfish lights all round it, and the whole fish: so that what is round it is seen, and not only what is round the player; in the colours the things have, and the further the more
  // the rod is swollen
  if (@ANGLER_HAS_CLIT@ > 0.5) {
    let swell = clit_full(@ANGLER_CLIT@u);
    let lure = angler_lure_world(angler_pose(params.time), params.time);
    let reach = 0.12 + 0.22 * swell;
    let shine = 1.0 - smoothstep(0.35 * reach, reach, length(wrap_delta(p - lure)));
    // (only when it is aroused: as it is by default, the lantern lights no further than it did before)
    let aroused = smoothstep(0.0, 0.5, swell);
    // (it shows things as they are, in their own colours, as the pool of light round the player does: it adds no colour of its own)
    result += vec4f(vec3f(0.0), shine * aroused);
  }
  return result;
}

fn light_shade(p: vec2f, col: vec3f) -> vec3f {
  // (how dark it is is by where the player is: the worm, or, with the free camera or a fatty to swim, where the camera looks, as the worm is not there: parked under the pond, it would make it dark everywhere)
  // (the head of the worm is what sees: the pool of light is round it, not round the middle of the body)
  var me = pts[WORM_START].xy;
  if (@FREE_CAMERA@ > 0.5 || FATTY_PLAYER > 0.5) { me = camera_now(); }
  let water_depth = WORLD_H - @FLOOR_BASE@;
  // how deep the worm is, 0 at the surface and 1 on the floor (and past it, in the sand)
  let depth = clamp((WORLD_H - me.y) / water_depth, 0.0, 1.0);
  // how dark it is down there
  let dim = smoothstep(@LIGHT_FROM@, 1.0, depth);
  // seen fully near the worm, not at all beyond the reach, when it is dark; and when it is not, all of it
  let away = length(wrap_delta(p - me));
  // in the cave under the tubes, and the deeper in it the more, it is darker still: hardly anything is seen even round the worm itself
  // (with the light of the cave on it is not dark in it)
  let cave_dark = (1.0 - smoothstep(0.0, 0.1, cave_distance(me))) * smoothstep(0.1, 0.8, floor_height(me.x) - me.y) * (1.0 - params.lamp);
  // (the pool of light is wider than it was, but dimmer: what is seen in it is half as clear as in the deep of the pond)
  let pool = (1.0 - smoothstep(@LIGHT_SEEING@ * mix(1.0, 0.5, cave_dark), @LIGHT_REACH@ * mix(1.0, 0.5, cave_dark), away)) * mix(1.0, 0.5, cave_dark);
  var lit = mix(1.0, pool, dim);
  // and the deeper a thing is in the water, the less light gets to it (not the air that has got under the level of the water: that is
  // the sky, with no edge to it at the old level)
  let water_here = scalar_smooth(PHA, vec2f(wrap_x(p.x), p.y));
  lit = lit * (1.0 - @LIGHT_DIMMING@ * dim * clamp((WORLD_H - p.y) / water_depth, 0.0, 1.5) * water_here);
  // the light of the day: the water takes the colour of the sky, the red of the sunset, the blue dark of the night
  // (the sky itself has it already, and the deep is less touched by it)
  let tinted = col * mix(vec3f(1.0), sky_tint(), water_here * (1.0 - 0.5 * dim));
  // lights of things lighten what is dark round them, and add their own colour
  let lights = light_from_things(p, me);
  lit = max(lit, clamp(lights.w, 0.0, 1.0));
  // the light of the cave: all of the room is seen, the walls and what is in it, and nothing outside it: not the passage
  let in_cave = (1.0 - smoothstep(-0.02, 0.04, cave_room_distance(p))) * smoothstep(0.0, 0.05, floor_height(p.x) - p.y);
  lit = max(lit, params.lamp * in_cave * 0.95);
  return mix(vec3f(@LIGHT_DARK_R@, @LIGHT_DARK_G@, @LIGHT_DARK_B@), tinted, clamp(lit, 0.0, 1.0)) + lights.xyz;
}
`,T0=`// One thread per tube: the chamber at the bottom of the tube lets out a bubble or two every little while, a steady
// stream, from somewhere in it. They go into this tube's own ring of bubbles; which slots they take follows from how many times it has
// happened, so nothing has to be remembered.
@compute @workgroup_size(4)
fn tube_bubbles(@builtin(global_invocation_id) gid: vec3u) {
  let t = gid.x;
  if (t >= TUBES) { return; }
  if (tube_is_fatty(t)) { return; }
  let a = TUBE_A[t];
  let b = TUBE_B[t];
  // each tube on its own beat
  let beat_now = floor(params.time / @BUBBLE_TUBE_EVERY@ + b.z * 3.0);
  let beat_before = floor((params.time - DT) / @BUBBLE_TUBE_EVERY@ + b.z * 3.0);
  if (beat_now == beat_before) { return; }
  // from the very bottom of the burrow, where the hairs meet under it
  // (on a leaning tube the lowest place of the chamber, where the bubbles gather, is under its middle, not at the end of its axis)
  let bottom = tube_chamber(t) + vec2f(0.0, -0.8 * a.w + 0.02);
  let bubbles = 1u + u32(rand(beat_now * 5.3 + f32(t) * 17.0) * 1.6);
  let base = ORGS_ALL * BUBBLES_PER_ORG + WORMS * BUBBLES_PER_WORM + t * BUBBLES_PER_TUBE;
  for (var k = 0u; k < bubbles; k += 1u) {
    let seed = beat_now * 7.7 + f32(t) * 29.0 + f32(k) * 3.3;
    let slot = BUBBLE_BASE + 2u * (base + (u32(beat_now) * 2u + k) % BUBBLES_PER_TUBE);
    let at = bottom + vec2f((rand(seed) - 0.5) * 0.3 * a.w, rand(seed + 1.7) * 0.01);
    mic[slot] = vec4f(at, 0.0, 0.0);
    mic[slot + 1u] = vec4f(@BUBBLE_LIFE@, @BUBBLE_MIN@ + @BUBBLE_RANGE@ * rand(seed + 3.1), rand(seed + 5.9), 0.0);
  }
}

// One thread per bubble. A live bubble (life left above zero) rises, is carried by the water, wobbles, keeps
// out of the sand, and is gone when it reaches the surface, which is where the water ends and the air begins.
@compute @workgroup_size(64)
fn bubbles_update(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= BUBBLES) { return; }
  let slot = BUBBLE_BASE + 2u * i;
  var m = mic[slot];
  var s = mic[slot + 1u];
  if (s.x <= 0.0) { return; }

  // bursting: it stays where it burst, and is gone when the time is up
  if (s.w > 0.0) {
    s.w -= DT;
    if (s.w <= 0.0) { s = vec4f(0.0, s.y, s.z, 0.0); }
    mic[slot + 1u] = s;
    return;
  }

  var pos = m.xy;
  var v = m.zw;
  let radius = s.y;
  // a bigger bubble rises faster; it wobbles from side to side
  let rise = @BUBBLE_RISE@ * sqrt(radius / 0.005);
  let wobble = @BUBBLE_WOBBLE@ * sin(params.time * 7.0 + s.z * 30.0);
  var wanted = sample_vel(VA, pos) + vec2f(wobble, rise);
  // in a tube a bubble keeps to the middle of the passage, and so goes up it and out
  for (var i = 0u; i < TUBES; i += 1u) {
    if (tube_is_fatty(i)) { continue; }
    let a = TUBE_A[i];
    let top = tube_top(i);
    let here = tube_frame(i, pos);
    if (abs(wrap_dx(here.x - a.x)) < a.w + 0.1 && here.y < top && here.y > top - a.y - a.w) {
      let along = clamp((top - here.y) / a.y, 0.0, 1.0);
      wanted += tube_world_dir(i, vec2f((a.x + TUBE_B[i].x * sin(2.4 * along) - here.x) * 6.0, 0.0));
      // up a leaning tube it goes along it: sideways as much as it rises, so that it slides up the passage and not against its upper wall
      wanted.x -= tan(TUBE_B[i].w) * rise;
    }
  }
  v += (wanted - v) * min(1.0, DT / @BUBBLE_TAU@);
  pos += v * DT;
  pos += ground_push(pos, radius);
  pos.x = wrap_x(pos.x);

  s.x -= DT;
  // at the surface a bubble bursts
  if (sample_phase(pos) < 0.5) {
    s.w = @BUBBLE_POP@;
    v = vec2f(0.0);
  }
  mic[slot] = vec4f(pos, v);
  mic[slot + 1u] = s;
}
`,S0=`// A bubble: clear, a faint fill and a lighter rim, with a bright glint on its upper left. At the surface it bursts:
// it tears into a spray of tiny droplets that fly apart, fast, and fade.
fn bubbles_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  var col = base;
  // only the bubbles in this pixel's bin
  let bin = bin_of(p) + 3u + BIN_F + BIN_M + BIN_G;
  let count = u32(scal[bin]);
  for (var n = 0u; n < count; n += 1u) {
    let i = u32(scal[bin + 1u + n]);
    let slot = BUBBLE_BASE + 2u * i;
    let s = mic[slot + 1u];
    if (s.x <= 0.0) { continue; }
    let r = s.y;
    let d = wrap_delta(p - mic[slot].xy);
    if (abs(d.x) > 3.0 * r || abs(d.y) > 3.0 * r) { continue; }
    let dist = length(d);
    if (s.w > 0.0) {
      // bursting: it tears at once into many tiny droplets that fly apart, fast, and are gone: how far on, 0 to 1
      let k = 1.0 - s.w / @BUBBLE_POP@;
      let fade = (1.0 - k) * (1.0 - k);
      var burst = 0.0;
      for (var n = 0u; n < 16u; n += 1u) {
        let seed = f32(n) * 12.9898 + s.z * 78.233;
        let angle = 6.2831853 * fract(sin(seed) * 43758.5453);
        let speed = 1.2 + 2.6 * fract(sin(seed * 1.7) * 24634.6345);
        // quick at first, slowing, as the droplets of a burst do
        let at = vec2f(cos(angle), sin(angle)) * r * (0.5 + speed * (1.0 - (1.0 - k) * (1.0 - k)));
        burst = max(burst, smoothstep(px, -px, length(d - at) - r * 0.11 * (1.0 - 0.5 * k)) * fade);
      }
      col = mix(col, vec3f(0.92, 0.98, 1.0), burst * 0.9);
      continue;
    }
    let cover = smoothstep(px, -px, dist - r);
    if (cover > 0.0) {
      let rim = smoothstep(0.55 * r, r, dist);
      var c = mix(col, vec3f(0.85, 0.95, 1.0), 0.10 + 0.55 * rim);
      c += vec3f(0.9) * smoothstep(0.33 * r, 0.0, length(d - vec2f(-0.35 * r, 0.35 * r)));
      col = mix(col, c, cover);
    }
  }
  return col;
}
`,R0=`fn rand(seed: f32) -> f32 {
  return fract(sin(seed * 127.1 + 311.7) * 43758.5453);
}

// One thread per microbe. Alive: drift with the water, swim along a wandering heading, stay in
// the pond. Eaten (timer > 0): count down, then reappear somewhere else.
@compute @workgroup_size(64)
fn microbes_update(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= MICROBES) { return; }
  var m = mic[2u * i];
  var s = mic[2u * i + 1u];

  if (s.x > 0.0) {
    // being swallowed: pulled into the nearest organelle (the timer is still above the respawn time)
    if (s.x > @MICROBE_RESPAWN@) {
      var eater = body[0].xy;
      var eater_distance = 1000.0;
      for (var o = 0u; o < ORGS; o += 1u) {
        let distance_to = length(wrap_delta(body[5u * o].xy - m.xy));
        if (distance_to < eater_distance) {
          eater_distance = distance_to;
          eater = body[5u * o].xy;
        }
      }
      for (var k = 0u; k < CRABS; k += 1u) {
        let claw = crab_grab_point(k);
        let distance_to = length(wrap_delta(claw - m.xy));
        if (distance_to < eater_distance) {
          eater_distance = distance_to;
          eater = claw;
        }
      }
      m = vec4f(m.xy + wrap_delta(eater - m.xy) * (1.0 - exp(-14.0 * DT)), 0.0, 0.0);
    }
    s.x -= DT;
    if (s.x <= 0.0) {
      s.x = 0.0;
      // somewhere in the water, above the floor, below the surface, and out of the player's sight: where the camera
      // is looking, and a little round it, new microbes do not appear, so they never pop up before the player's eyes
      let seen_from = camera_center();
      let seen_half = vec2f(params.view * max(params.aspect, 1.0) * 0.5, params.view * 0.5) + vec2f(0.12);
      var spot = vec2f(0.0);
      for (var attempt = 0u; attempt < 10u; attempt += 1u) {
        let x = rand(s.z * 91.0 + params.time + f32(attempt) * 3.7) * WORLD_WATER_W;
        let low = floor_height(x) + 0.15;
        spot = vec2f(x, low + rand(s.z * 37.0 + params.time * 1.7 + f32(attempt) * 5.1) * (WORLD_H - low - 0.1));
        let off = wrap_delta(spot - seen_from);
        if (abs(off.x) > seen_half.x || abs(off.y) > seen_half.y) { break; }
      }
      m = vec4f(spot, 0.0, 0.0);
      s.y = rand(s.z * 13.0 + params.time) * 6.2831853;
    }
    mic[2u * i] = m;
    mic[2u * i + 1u] = s;
    return;
  }

  var pos = m.xy;
  var v = m.zw;
  var h = s.y;

  // Surrounded by the worm's white fluid a microbe passes out, and wakes some time after it is free.
  // s.x below zero is the seconds of being unconscious left.
  if (sample_scal(WA, pos) > @MICROBE_KNOCKOUT_AT@) {
    s.x = -@MICROBE_KNOCKOUT@;
  } else if (s.x < 0.0) {
    s.x = min(s.x + DT, 0.0);
  }

  if (s.x < 0.0) {
    // Out cold: no swimming and no steering. It drifts with the water, slowly, by inertia, and
    // limply turns every which way.
    v += (sample_vel(VA, pos) - v) * min(1.0, DT / @MICROBE_DRIFT_TAU@);
    h += (s.z - 0.5) * 1.6 * DT;
  } else {
    h += (rand(s.z * 53.0 + params.time * 7.0) - 0.5) * 8.0 * DT;
    let want = sample_vel(VA, pos) + vec2f(cos(h), sin(h)) * @MICROBE_SPEED@;
    v += (want - v) * min(1.0, 6.0 * DT);
  }
  pos += v * DT;

  // Bounce off the floor, the walls and the surface by turning around.
  let margin = 0.012;
  let jitter = (rand(s.z * 29.0 + params.time * 3.0) - 0.5) * 1.5;
  let floor_y = floor_height(pos.x) + margin;
  if (pos.y < floor_y) { pos.y = floor_y; v.y = max(v.y, 0.0); h = 1.5707963 + jitter; }
  if (pos.y > WORLD_H - margin) { pos.y = WORLD_H - margin; v.y = min(v.y, 0.0); h = -1.5707963 + jitter; }
  // the pond wraps round sideways
  pos.x = wrap_x(pos.x);

  s.y = h;
  mic[2u * i] = vec4f(pos, v);
  mic[2u * i + 1u] = s;
}
`,A0=`fn microbes_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  var col = base;
  // only the microbes in this pixel's bin
  let bin = bin_of(p) + 1u + BIN_F;
  let count = u32(scal[bin]);
  for (var n = 0u; n < count; n += 1u) {
    let i = u32(scal[bin + 1u + n]);
    let m = mic[2u * i];
    let s = mic[2u * i + 1u];
    // an eaten microbe is hidden, except while it is being swallowed: then it shrinks as it goes in
    let swallowing = s.x > @MICROBE_RESPAWN@;
    if (s.x > 0.0 && !swallowing) { continue; }
    let d = wrap_delta(p - m.xy);
    if (dot(d, d) > 0.0025) { continue; }
    let dir = vec2f(cos(s.y), sin(s.y));
    let along = dot(d, dir);
    let side = dot(d, vec2f(-dir.y, dir.x));
    let r = s.w * select(1.0, clamp((s.x - @MICROBE_RESPAWN@) / @MICROBE_SWALLOW@, 0.0, 1.0), swallowing);
    // unconscious (s.x below zero): pale, tail limp, eye turned to a cross
    let asleep = s.x < 0.0;
    var tone = mix(vec3f(0.55, 0.95, 0.55), vec3f(0.95, 0.65, 0.85), fract(s.z * 3.7));
    if (asleep) { tone = mix(tone, vec3f(0.58, 0.60, 0.56), 0.55); }

    // The microbe is drawn on its own first, tail and body, as one solid thing: a colour and how much of the
    // pixel it covers. Only then is it laid over the water, half transparent, all at once, so the tail does not
    // show through the body.
    var colour = vec3f(0.0);
    var covered = 0.0;

    // a tail: a travelling wave behind the cell
    let tail_len = r * 3.5;
    let tx = -along;
    if (tx > 0.0 && tx < tail_len) {
      let wave = sin(tx * 520.0 - params.time * 14.0 + s.z * 20.0) * r * 0.45 * (tx / tail_len) * select(1.0, 0.0, asleep);
      let td = abs(side - wave) - r * 0.12;
      covered = smoothstep(px, -px, td) * (1.0 - tx / tail_len);
      colour = tone * 0.9;
    }

    // the body: an ellipse with a dark nucleus, over the tail
    let e = (length(vec2f(along / (1.45 * r), side / r)) - 1.0) * r;
    let cover = smoothstep(px, -px, e);
    if (cover > 0.0) {
      var c = mix(tone * 0.6, tone * 1.1, clamp(0.5 - side / (2.0 * r), 0.0, 1.0));
      let q = vec2f(along - 0.25 * r, side);
      if (asleep) {
        let stroke = min(abs(q.x - q.y), abs(q.x + q.y)) * 0.7071;
        let mark = smoothstep(0.10 * r, 0.05 * r, stroke) * smoothstep(0.55 * r, 0.45 * r, length(q));
        c = mix(c, vec3f(0.12, 0.06, 0.12), mark);
      } else {
        c = mix(c, vec3f(0.25, 0.15, 0.35), smoothstep(0.35 * r, 0.28 * r, length(q)));
      }
      colour = mix(colour, c, cover);
      covered = max(covered, cover);
    }
    col = mix(col, colour, covered * @MICROBE_ALPHA@);
  }
  return col;
}
`,L0=`// What the camera shows, for the group of fibers: where its middle is, and how far it reaches each way, with room round it (an alga is as long as that, and a little more).
var<workgroup> fiber_view: vec4f;

// One thread per soft fiber, the algae and then the ribs lining the tubes, walking from the root to the tip.
@compute @workgroup_size(32)
fn fibers_update(@builtin(global_invocation_id) gid: vec3u, @builtin(local_invocation_index) li: u32) {
  if (li == 0u) {
    let c = camera_center();
    fiber_view = vec4f(c, 0.6 * params.view * params.aspect, 0.6 * params.view);
  }
  workgroupBarrier();
  let f = gid.x;
  if (f >= FIBERS) { return; }
  let base = f * SEGS;
  // An alga that is out of the camera's view (and out of the room round it) is not worked out: it is left as it was, and moves on when it is seen again. Nothing else moves an alga but the water.
  // (the hairs of the tubes too: they are rooted in the wall of the tube, which does not move, so that what is out of the view is left as it was; not those of a fatty or of the fish, which are carried by what they grow on)
  var cullable = f < ALGAE_N;
  if (f >= ALGAE_N && f < RIB_END) { cullable = ptStatic[2u * base + 1u].z == 0.0; }
  if (cullable) {
    let seen_at = pts[base].xy;
    if (abs(wrap_dx(seen_at.x - fiber_view.x)) > fiber_view.z || abs(seen_at.y - fiber_view.y) > fiber_view.w) { return; }
  }
  var root = pts[base].xy;
  // the fibers after the algae: first the ribs of the tubes, then the tentacles, which hang from the jellyfish and wave on their own
  let is_tent = f >= RIB_END;
  let is_rib = f >= ALGAE_N && !is_tent;
  let alga_like = f < ALGAE_N || is_tent;
  // a tentacle is rooted in a point of the skin of its jellyfish, outside the bag, and goes where that goes; when the jellyfish comes round
  // the seam of the pond the whole tentacle comes with it
  var shift = 0.0;
  var wave_phase = 0.0;
  let old_root = root;
  // a branch is rooted in a point of its stem, and goes where that goes
  let parent = ptStatic[2u * base].w;
  if (parent >= 0.0) {
    root = pts[u32(parent)].xy;
    pts[base] = vec4f(root, 0.0, 0.0);
  }
  // a hair of a fatty is rooted in its skin, and goes where that goes: its root's own row says where it is at rest, and which fatty (1 and up)
  var turn = vec2f(1.0, 0.0);
  var hosted = false;
  if (is_rib) {
    let carried = ptStatic[2u * base + 1u];
    if (carried.z > 0.5) {
      let host = u32(carried.z) - 1u;
      root = fatty_carry(host, carried.xy);
      pts[base] = vec4f(root, 0.0, 0.0);
      let rotated = fatty_carry_dir(host, vec2f(1.0, 0.0));
      turn = rotated;
      hosted = true;
    }
    // a hair of the anglerfish stays where it was fixed, but goes forward with the fish when it lunges (its row says where the root is at rest)
    if (carried.z < -0.5) {
      root = carried.xy + vec2f(angler_lunge(), 0.0);
      pts[base] = vec4f(root, 0.0, 0.0);
    }
  }
  if (is_tent) {
    // (its second vec4 at the root says which point of the skin: (jellyfish, side, point, phase of its waving))
    let anchor = ptStatic[2u * base + 1u];
    root = pts[jelly_wall_index(u32(anchor.x), u32(anchor.y), u32(anchor.z))].xy;
    if (abs(root.x - old_root.x) > 0.5 * WORLD_W) { shift = WORLD_W * sign(root.x - old_root.x); }
    pts[base] = vec4f(root, 0.0, 0.0);
    wave_phase = anchor.w;
  }
  // The hairs of the tubes are pushed aside by the organelles and the worms, and to find out whether one is, every point of every hair looked at every point of every worm: nearly all of them were
  // nowhere near. So it is found once for the hair, from its root: no point of it is farther from the root than the hair is long (at most about a tenth), and what pushes it reaches a little way
  // beyond its own middle; farther than that, and it is left alone.
  var near_things = false;
  if (is_rib) {
    for (var o = 0u; o < ORGS; o += 1u) {
      if (length(wrap_delta(root - body[5u * o].xy)) < R + 0.15) { near_things = true; }
    }
    for (var w = 0u; w < WORMS * WORM_N; w += 1u) {
      if (length(wrap_delta(root - pts[WORM_START + w].xy)) < 0.2) { near_things = true; }
    }
  }
  var prev = root;
  // how far along the fiber its point is at rest: the segments are not all as long (those of a hair of a tube are longer at its root)
  var along = 0.0;
  for (var j = 1u; j < SEGS; j += 1u) {
    let k = base + j;
    let st = ptStatic[2u * k + 1u];
    var p = pts[k];
    p.x += shift;

    // Follow the water, rise a little.
    var v = p.zw;
    // The current from left to right pushes the algae, in gusts that roll along the pond, but not the hairs in the tubes
    if (f < ALGAE_N) {
      let gust = 0.7 + 0.3 * sin(params.time * 0.8 - root.x * 4.0) + 0.2 * sin(params.time * 2.1 - root.x * 9.0);
      v.x += @FIBER_CURRENT@ * params.stream * gust * DT;
    }
    // (the water's own speed that moves an alga is limited: where it whirls fast, a stem is bent, not spun round)
    // (but a real jet, a squirt of the worm or the spurt of an organelle, is not whirling, it is a blow, and it gets through: the faster
    // the flow, the more of it is let in, so the algae are shaken by it and sway back after)
    var flow = sampled[k];
    let flow_speed = length(flow);
    let blow = smoothstep(0.2, 0.7, flow_speed);
    let flow_cap = 0.3 + 1.0 * blow;
    if (alga_like) { flow = limit_length(flow, flow_cap); }
    v += (flow - v) * min(1.0, @FIBER_DRAG@ * DT) + vec2f(0.0, ptStatic[2u * k].z) * DT;
    v = limit_length(v, 1.5);
    var x = p.xy + v * DT;

    // Pulled back to the upright rest shape, softer towards the tip.
    let t = f32(j) / f32(SEGS - 1u);
    var rest_dir = st.xy;
    // (a hair of a fatty points as the fatty has turned)
    if (hosted) { rest_dir = vec2f(st.x * turn.x - st.y * turn.y, st.x * turn.y + st.y * turn.x); }
    along += st.z;
    var rest = root + rest_dir * along;
    // an alga's rest shape never goes into the sand: where a leaning stem would, it lies along it, so that it is not
    // pulled into the floor and pushed out of it again every step, which makes it buzz in place
    if (f < ALGAE_N) { rest.y = max(rest.y, floor_height(rest.x) + 0.004); }
    // a tentacle waves its tip now and then: a wave that runs down it, in bursts, and it is drawn back to hang more softly, so that the water moves it
    var gain = 1.0;
    if (is_tent) {
      let burst = 0.5 + 0.5 * sin(params.time * 0.35 + wave_phase * 1.7);
      rest.x += @TENT_WIGGLE@ * t * (0.3 + 0.7 * burst) * sin(params.time * @TENT_WIGGLE_SPEED@ - f32(j) * 0.55 + wave_phase);
      gain = @TENT_REST@;
    }
    x += (rest - x) * min(1.0, @FIBER_REST@ * gain * (1.0 + st.w) * (1.0 - 0.8 * t / (1.0 + st.w)) * DT);

    // The organelles push the hairs of the tubes aside, but the algae are only moved by the water: the others
    // swim through them
    for (var o = 0u; o < ORGS && near_things; o += 1u) {
      x = clear_of_circle(x, body[5u * o].xy, R + 0.006);
    }
    // The worm pushes the hairs aside too, so it can swim through them.
    for (var w = 0u; w < WORMS * WORM_N && near_things; w += 1u) {
      // (as thick as the worm is: a young one is slighter, and its hairs are not held off by a body that it has not got)
      x = clear_of_circle(x, pts[WORM_START + w].xy, worm_contact_radius(w / WORM_N, w % WORM_N) + 0.002);
    }
    // the sand: the floor, and the walls of the tubes
    // (a hair of a tube is rooted inside the wall, so its first points are in it and are left alone)
    // (an alga's root is a little under the floor, and its first points are left alone for the same reason)
    // (a hair of a tube is as thick as it is drawn, not a line: it is kept this far from the wall, so that what is drawn does not come out through it)
    let wall_gap = select(0.002, @RIB_WALL_GAP@, is_rib);
    // (an alga is held off the floor and the walls of the tubes, and that is all that it touches: nothing else moves it but the water, so it is not asked of the jellyfish, the fatties, the clits, the fish, the breasts and the ball for each of its points, which is what ground_push does)
    if (f < ALGAE_N && j > 2u) { x += sand_push(x, wall_gap); }
    if (is_rib && j > 3u) { x += ground_push(x, wall_gap); }

    // Follow the leader: constant segment length.
    var dir = (x - prev) / max(length(x - prev), 0.00001);
    // an alga bends, but never folds back on itself: each segment stays within about seventy degrees of its rest
    // direction, so a stem cannot wind round its root
    if (alga_like) {
      let along_rest = dot(dir, st.xy);
      if (along_rest < 0.35) { dir = normalize(dir + st.xy * (0.35 - along_rest) * 3.0); }
    }
    x = prev + dir * st.z;
    // and the wall again: putting the length right can take a point of a hair that a worm presses on back through the wall that was just put right (the next points follow from where this one is)
    if (is_rib && j > 3u) { x += ground_push(x, wall_gap); }

    // (what an alga hands on to the water as its speed is limited too, so a tremble does not feed itself)
    var velocity = (x - p.xy) / DT;
    if (alga_like) { velocity = limit_length(velocity, 0.3 + 1.2 * blow); }
    // (and it is smoothed over a few steps, for an alga: a quick back and forth of the point, a step this way, a step
    // the other, is not carried on as speed, or handed to the water, which would push it back and feed the shaking)
    if (alga_like) { velocity = mix(p.zw, velocity, 0.2); }
    pts[k] = vec4f(x, velocity);
    prev = x;
  }
}
`,I0=`// Algae are drawn as a leafy, translucent stalk: the colour is lit as a cylinder from the upper left, with a pale
// midrib along the middle, fine veins that run along it, a cell mottle, rings at the nodes, and a lighter, thinner
// rim and tip. Every part of the texture is a function of the place along the alga (its length from the root) and
// across it, not of the segment it falls in, so the joints between the segments do not show.
// The colour of an alga at length \`arc\` from its root, \`v\` across it (-1 to 1 from one side to the other, along \`perp\`),
// \`t\` of the way to its tip, \`seed\` its own.
fn alga_texture(arc: f32, v: f32, t: f32, perp: vec2f, seed: f32, px: f32) -> vec3f {
  let nz = sqrt(max(1.0 - v * v, 0.0));
  let normal = vec3f(perp * v * 0.9, nz);
  let to_light = normalize(vec3f(-0.5, 0.6, 0.6));
  let diffuse = clamp(dot(normal, to_light) * 0.5 + 0.5, 0.0, 1.0);

  // a muted green, deeper at the root and lighter towards the tip
  let green = mix(vec3f(0.07, 0.28, 0.13), vec3f(0.38, 0.74, 0.30), t);
  var tone = mix(vec3f(dot(green, vec3f(0.3, 0.59, 0.11))), green, 0.6);

  // veins along the length, a little wavy, fading out towards the rim
  let wobble = alga_noise(vec2f(arc * 30.0, seed)) * 1.6;
  let veins = 0.5 + 0.5 * sin(v * 11.0 + wobble * 3.0 + seed);
  tone *= 1.0 - 0.16 * veins * (1.0 - v * v);
  // the cell mottle: soft blotches, long along the alga
  let cells = alga_noise(vec2f(arc * 70.0, v * 5.0 + seed * 3.0));
  tone *= 0.82 + 0.34 * cells;
  // fine side veins, slanting off the midrib towards the rim, like a leaf's, and a net of cells between them
  let slant = sin((arc * 140.0 - abs(v) * 7.0) + seed * 2.0);
  tone *= 1.0 - 0.1 * smoothstep(0.6, 1.0, slant) * (1.0 - 0.6 * abs(v));
  // (the finest of it, the net and the spots, is smaller than a pixel when the picture is coarse, as on a phone: not worked out then)
  let fine = px < 0.0007;
  if (fine) {
    let net = alga_noise(vec2f(arc * 260.0, v * 14.0 + seed)) * alga_noise(vec2f(arc * 130.0 + 5.0, v * 8.0));
    tone *= 0.9 + 0.2 * net;
  }
  // yellower, tired patches here and there, and little dark spots
  let tired = smoothstep(0.55, 0.85, alga_noise(vec2f(arc * 22.0, seed * 7.0 + v * 1.5)));
  tone = mix(tone, tone * vec3f(1.25, 1.1, 0.6), 0.45 * tired);
  if (fine) {
    let spot = smoothstep(0.78, 0.9, alga_noise(vec2f(arc * 180.0 + 3.0, v * 24.0 + seed)));
    tone *= 1.0 - 0.28 * spot;
  }
  // the pale midrib
  let rib = 1.0 - smoothstep(0.0, 0.22, abs(v));
  tone = mix(tone, tone * vec3f(1.25, 1.2, 0.95) + vec3f(0.03, 0.05, 0.0), 0.55 * rib);
  // rings at the nodes, every so often along it
  // (the power of fourteen by squaring: a pow is an exp and a log)
  let node_base = 0.5 + 0.5 * cos(arc * 6.2831853 / 0.03 + seed);
  let node_2 = node_base * node_base;
  let node_4 = node_2 * node_2;
  let node = node_4 * node_4 * node_4 * node_2;
  tone *= 1.0 - 0.18 * node;

  // lit as a cylinder, with the light that comes through the thin rim and the tip
  var col = tone * (0.55 + 0.7 * diffuse);
  let thin = max(smoothstep(0.55, 1.0, abs(v)), 0.6 * smoothstep(0.8, 1.0, t));
  col += vec3f(0.10, 0.22, 0.04) * thin * 0.55;
  // a frayed, yellowing rim
  col = mix(col, col * vec3f(1.2, 1.05, 0.55), 0.35 * smoothstep(0.82, 1.0, abs(v)));
  // a wet glint
  let facing = clamp(dot(normal, normalize(to_light + vec3f(0.0, 0.0, 1.0))), 0.0, 1.0);
  let facing_2 = facing * facing;
  let facing_4 = facing_2 * facing_2;
  let facing_8 = facing_4 * facing_4;
  let facing_32 = facing_8 * facing_8 * facing_8 * facing_8;
  col += vec3f(0.85, 1.0, 0.8) * (facing_32 * facing_4 * 0.12 + facing_8 * 0.03);
  return col;
}

fn algae_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  // only the fibers in this pixel's bin; they come in order, the algae first
  let bin = bin_of(p);
  var count = u32(scal[bin]);
  // (how many of them are algae: the first that is not is found by halving)
  var lo = 0u;
  var hi = count;
  while (lo < hi) {
    let mid = (lo + hi) / 2u;
    if (u32(scal[bin + 1u + mid]) < ALGAE_N) { lo = mid + 1u; } else { hi = mid; }
  }
  count = lo;
  // The algae are looked at from the top one down, adding up what they cover (acc: their colour so far, seen through nothing, and trans: how much of the pixel is still
  // open to what is under them); when the pixel is covered, the ones under, that cannot be seen, are not worked out at all: the same picture, drawn in less
  var acc = vec3f(0.0);
  var trans = 1.0;
  for (var m = 0u; m < count; m += 1u) {
    if (trans < 0.01) { break; }
    let n = count - 1u - m;
    let f = u32(scal[bin + 1u + n]);
    let b = f * SEGS;
    // the pond wraps round: this pixel as the alga sees it, at the copy of it nearest its root
    let root_x = pts[b].x;
    let q = vec2f(root_x + wrap_dx(p.x - root_x), p.y);
    // (the box round the whole alga, drawn thick, that the simulation keeps: most of the algae of a bin are not at this pixel)
    let box = BOX_BASE + 4u * f;
    if (q.x < scal[box] || q.x > scal[box + 2u] || q.y < scal[box + 1u] || q.y > scal[box + 3u]) { continue; }
    let seed_f = f32(f % 997u) * 0.37;
    // (the end of a segment is the start of the next: each point is read once)
    var c = pts[b].xy;
    // (this alga alone: its colour, and how much of the pixel it leaves open)
    var mine = vec3f(0.0);
    var open = 1.0;
    for (var j = 1u; j < SEGS; j += 1u) {
      let a = c;
      c = pts[b + j].xy;
      let pa = q - a;
      let ba = c - a;
      let h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
      let off = pa - ba * h;
      // (further from this segment than the widest the alga is: nothing of it is here, and the width and the edge need not be worked out)
      if (dot(off, off) > 0.0006) { continue; }
      let rad_a = scal[RAD_BASE + f * SEGS + j - 1u];
      let rad_b = scal[RAD_BASE + f * SEGS + j];
      let rad = mix(rad_a, rad_b, h);
      let seg_len = length(ba);
      let side_perp = vec2f(-ba.y, ba.x) / max(seg_len, 0.000001);
      let side = select(-1.0, 1.0, dot(pa, side_perp) > 0.0);
      // the edge is ragged: torn, with nicks and little teeth, not the same on its two sides
      let along_here = (f32(j - 1u) + h) * seg_len;
      let jag = (alga_noise(vec2f(along_here * 260.0, side * 7.0 + seed_f)) - 0.5) * 0.5 * rad
        + (alga_noise(vec2f(along_here * 70.0, side * 3.0 + seed_f * 2.0)) - 0.5) * 0.35 * rad;
      let d = length(off) - rad + jag;
      let cover = smoothstep(px, -px, d);
      if (cover > 0.0) {
        let seg = seg_len;
        let perp = side_perp;
        let v = clamp(dot(pa, perp) / (rad + 0.0001), -1.0, 1.0);
        let arc = (f32(j - 1u) + h) * seg;
        let tone = alga_texture(arc, v, (f32(j - 1u) + h) / f32(SEGS - 1u), perp, seed_f, px);
        // a thin darker line round the edge, to set it off
        let edge = smoothstep(-0.12 * rad, 0.0, d);
        mine = mix(mine, tone * (1.0 - 0.3 * edge), cover);
        open *= 1.0 - cover;
      }
    }
    acc += trans * mine;
    trans *= open;
  }
  return acc + trans * base;
}
`,B0=`// What the algae are made of that both the simulation and the display ask: the noise that shapes them, and how wide each is at each of its points. The width of an alga at a point of it does not change (it is a
// function of the point and of the alga's own number), so it is worked out once for each frame in fiber_boxes and put in a table, RAD_BASE: ALGAE_N rows of SEGS numbers, after the boxes of the fibers. The display
// reads it for each pixel near an alga, and it was working out two widths, of four noises each, for each segment of each alga near each pixel.
const RAD_BASE: u32 = BOX_BASE + 4u * FIBERS;

fn alga_hash(c: vec2f) -> f32 {
  return fract(sin(dot(c, vec2f(127.1, 311.7))) * 43758.5453);
}

fn alga_noise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(alga_hash(i), alga_hash(i + vec2f(1.0, 0.0)), u.x), mix(alga_hash(i + vec2f(0.0, 1.0)), alga_hash(i + vec2f(1.0, 1.0)), u.x), u.y);
}

// How wide the alga is at \`s\` points from its root (fractional), as a half width: it is not a cone but a frond, that swells and pinches in
// places, differently for each alga (\`seed\`), and narrows to its tip only on the whole.
fn alga_half_width(s: f32, seed: f32) -> f32 {
  let t = s / f32(SEGS - 1u);
  let overall = mix(0.0145, 0.0065, pow(t, 0.8));
  let swell = 0.62 + 0.38 * alga_noise(vec2f(s * 0.7, seed * 5.0)) + 0.26 * alga_noise(vec2f(s * 1.9 + 11.0, seed * 3.0));
  // (and it is slim right at the root, where it grows out of the sand, and tapers off at the very tip)
  let root = mix(0.8, 1.0, smoothstep(0.0, 1.5, s));
  let tip = mix(0.55, 1.0, smoothstep(0.0, 0.12, 1.0 - t));
  return overall * swell * root * tip;
}

`,O0=`fn rot(v: vec2f, a: f32) -> vec2f {
  let c = cos(a);
  let s = sin(a);
  return vec2f(c * v.x - s * v.y, s * v.x + c * v.y);
}

// One workgroup per organelle. It lives on its own: it looks for the nearest microbe it can eat and
// swims up to it, or wanders when there is none in sight. State of organelle o is body[5o..5o+4].
@compute @workgroup_size(1)
fn body_update(@builtin(workgroup_id) wid: vec3u) {
  let o = wid.x;
  let b = 5u * o;
  let org_first = ORG_START + o * ORG_POINTS;
  let s0 = body[b];
  let s1 = body[b + 1u];
  var c = s0.xy;
  var v = s0.zw;
  var th = s1.x;
  var om = s1.y;
  var grounded = s1.w;
  let heading_state = body[b + 3u];
  var turn_rate = body[b + 4u].w;

  // What it wants: the nearest microbe that can be eaten, if it sees one; otherwise to wander.
  var food_distance = 1000.0;
  var food_vector = vec2f(0.0);
  for (var i = 0u; i < MICROBES; i += 1u) {
    if (mic[2u * i + 1u].x > 0.0) { continue; }
    let to_food = wrap_delta(mic[2u * i].xy - c);
    let dist = length(to_food);
    if (dist < food_distance) {
      food_distance = dist;
      food_vector = to_food;
    }
  }
  var wanted = vec2f(0.0);
  var swimming = true;
  if (food_distance < @ORGANELLE_SIGHT@) {
    wanted = food_vector / max(food_distance, 0.00001);
    // close enough to eat: stop swimming and let the mouth do it
    swimming = food_distance > @EAT_RADIUS@ * @ORGANELLE_STOP_AT@;
  } else {
    let leg = floor(params.time / @ORGANELLE_WANDER@ + f32(o) * 1.7);
    let angle = 6.2831853 * rand(leg * 3.1 + f32(o) * 11.7);
    wanted = vec2f(cos(angle), sin(angle));
  }
  // keep away from the walls: near them the wish bends towards the middle of the pond
  let from_wall = min(c.y, WORLD_H - c.y);
  let near_wall = clamp(1.0 - from_wall / 0.25, 0.0, 1.0);
  let to_middle = vec2f(0.0, WORLD_H * 0.5 - c.y);
  wanted = normalize(wanted + to_middle * (3.0 * near_wall) + vec2f(0.000001, 0.0));

  // What it faces (heading_state.xy) follows the wish with inertia: it turns like a heavy body on a
  // damped spring, with a limit on how fast it can turn, so it never snaps round.
  let heading = normalize(heading_state.xy + vec2f(0.000001, 0.0));
  let error = atan2(heading.x * wanted.y - heading.y * wanted.x, dot(heading, wanted));
  turn_rate += (@HEADING_STIFFNESS@ * error - @HEADING_DAMPING@ * turn_rate) * DT;
  turn_rate = clamp(turn_rate, -@HEADING_MAX_RATE@, @HEADING_MAX_RATE@);
  let facing_angle = atan2(heading.y, heading.x) + turn_rate * DT;
  let facing_now = vec2f(cos(facing_angle), sin(facing_angle));

  // Mean fluid velocity and rotation rate over the body points.
  var ubar = vec2f(0.0);
  for (var k = 0u; k < BODY_N; k += 1u) { ubar += sampled[org_first + k]; }
  ubar = ubar / f32(BODY_N);
  var torque = 0.0;
  var rr = 0.0;
  for (var k = 0u; k < BODY_N; k += 1u) {
    let r = rot(ptStatic[2u * (org_first + k) + 1u].xy, th);
    let du = sampled[org_first + k] - ubar;
    torque += r.x * du.y - r.y * du.x;
    rr += dot(r, r);
  }
  let omega_fluid = torque / max(rr, 0.000001);

  // Heavy particle: relax to the fluid, sink a little, and swim: the tails row the water backwards
  // and the organelle goes the way it faces, in pulses that follow the strokes.
  var acc = (ubar - v) / @TAU@ + vec2f(0.0, -@GRAV@);
  if (swimming) { acc += facing_now * @TAIL_THRUST@ * stroke_thrust(f32(o) * 0.37); }
  v += acc * DT;

  // Spin follows the water, or rolls on the floor.
  var omega_target = omega_fluid;
  if (grounded > 0.5) { omega_target = -v.x / R; }
  om += (omega_target - om) * min(1.0, 8.0 * DT);
  th += om * DT;
  c += v * DT;

  // Knocks: the worms and the other organelles are not walls to it. Its soft skin pushes them away a little before they touch (the deeper, the harder), and
  // what closes on it gives it a share of its speed, as it takes a share of theirs: it is pushed along, and it pushes back.
  var cushion = vec2f(0.0);
  var cushioned = 0.0;
  var knock = vec2f(0.0);
  var knocks = 0.0;
  for (var w = 0u; w < WORMS; w += 1u) {
    let touch = R + @WORM_RADIUS@ * worm_scale(w);
    let reach = touch + @ORGANELLE_SKIN@;
    for (var k = 0u; k < worm_points(w); k += 1u) {
      let other = pts[WORM_START + w * WORM_N + k];
      let away = wrap_delta(c - other.xy);
      let dist = length(away);
      if (dist >= reach) { continue; }
      let normal = away / max(dist, 0.00001);
      cushion += normal * (reach - dist);
      cushioned += 1.0;
      // (a worm is the stronger: it takes all of the speed the worm closes on it with)
      let closing = dot(other.zw - v, normal);
      if (dist < touch && closing > 0.0) {
        knock += normal * closing * worm_hit_share(w, k);
        knocks += 1.0;
      }
    }
  }
  for (var q = 0u; q < ORGS; q += 1u) {
    if (q == o) { continue; }
    let other = body[5u * q];
    let away = wrap_delta(c - other.xy);
    let dist = length(away);
    let reach = 2.0 * R + @ORGANELLE_SKIN@;
    if (dist >= reach) { continue; }
    let normal = away / max(dist, 0.00001);
    cushion += normal * (reach - dist);
    cushioned += 1.0;
    // (two as heavy as each other: each takes half of how fast they close)
    let closing = dot(other.zw - v, normal);
    if (dist < 2.0 * R && closing > 0.0) {
      knock += normal * closing * 0.5;
      knocks += 1.0;
    }
  }
  if (cushioned > 0.0) { v += cushion / cushioned * (@ORGANELLE_CUSHION@ * DT); }
  if (knocks > 0.0) { v += knock / knocks * @ORGANELLE_KNOCK_SHARE@; }
  let knocked_speed = length(v);
  if (knocked_speed > @ORGANELLE_SPEED_MAX@) { v = v * (@ORGANELLE_SPEED_MAX@ / knocked_speed); }

  // Floor, walls and the surface.
  grounded = 0.0;
  let fh = floor_height(c.x);
  if (c.y - R <= fh + 0.003) {
    grounded = 1.0;
    if (c.y - R < fh) {
      c.y = fh + R;
      v.y = max(v.y, 0.0);
    }
    v.x *= 1.0 - 4.0 * DT;
  }
  // the crabs on the floor are solid
  let clear_of_crabs = bodies_clear(c, R);
  if (any(clear_of_crabs != c)) {
    let out_of = normalize(clear_of_crabs - c);
    v -= out_of * min(dot(v, out_of), 0.0);
    c = clear_of_crabs;
  }
  // the pond wraps round: out at one side, in at the other, and the tails go with it
  let came_round = wrap_x(c.x) - c.x;
  c.x += came_round;
  if (came_round != 0.0) {
    for (var k = BODY_N; k < ORG_POINTS; k += 1u) { pts[org_first + k].x += came_round; }
  }
  if (c.y > WORLD_H - R) { c.y = WORLD_H - R; v.y = min(v.y, 0.0); }

  body[b] = vec4f(c, v);
  body[b + 1u] = vec4f(th, om, 0.0, grounded);
  body[b + 3u] = vec4f(facing_now, select(0.0, 1.0, swimming), heading_state.w);
  body[b + 4u].w = turn_rate;

  for (var k = 0u; k < BODY_N; k += 1u) {
    let rel = rot(ptStatic[2u * (org_first + k) + 1u].xy, th);
    pts[org_first + k] = vec4f(c + rel, v + om * vec2f(-rel.y, rel.x));
  }
}

// Eating: an organelle eats the nearest live microbe within reach, by itself, as soon as it can.
// body[5o+2] = (eaten count, flash timer, eat cooldown, _)
// The mouth: while there is a microbe within reach to eat, or one is being swallowed, the organelle
// opens a mouth towards it, and closes it again afterwards, both smoothly.
// body[5o+4] = (how open the mouth is 0..1, direction of the mouth xy, turning rate of the heading)
@compute @workgroup_size(1)
fn eat(@builtin(workgroup_id) wid: vec3u) {
  let o = wid.x;
  let b = 5u * o;
  var st = body[b + 2u];
  var mouth = body[b + 4u];
  st.y = max(st.y - DT, 0.0);
  st.z = max(st.z - DT, 0.0);
  let c = body[b].xy;

  // the nearest microbe that can be eaten, and whether one is being swallowed right here
  var best = MICROBES;
  var best_d = @EAT_RADIUS@;
  var swallowing = false;
  for (var i = 0u; i < MICROBES; i += 1u) {
    let timer = mic[2u * i + 1u].x;
    let d = length(wrap_delta(mic[2u * i].xy - c));
    if (timer > @MICROBE_RESPAWN@ && d < 3.0 * R) { swallowing = true; }
    if (timer > 0.0) { continue; }
    if (d < best_d) {
      best_d = d;
      best = i;
    }
  }

  if (best < MICROBES && st.z <= 0.0) {
    // swallowing first (the timer starts above the respawn time), then gone until it respawns
    mic[2u * best + 1u].x = @MICROBE_RESPAWN@ + @MICROBE_SWALLOW@;
    st.x += 1.0;
    st.y = @EAT_FLASH@;
    st.z = @EAT_COOLDOWN@;
    // a few small bubbles let out of its mouth, into this organelle's own ring of bubbles (st.w says where
    // the next goes)
    let bubbles = @BUBBLE_FEWEST@u + u32(rand(f32(o) * 7.1 + params.time * 13.0) * 2.0);
    let ring = u32(st.w);
    for (var k = 0u; k < bubbles; k += 1u) {
      let seed = f32(o) * 31.0 + f32(k) * 5.3 + params.time * 17.0;
      let slot = BUBBLE_BASE + 2u * (o * BUBBLES_PER_ORG + (ring + k) % BUBBLES_PER_ORG);
      let at = mic[2u * best].xy + (vec2f(rand(seed), rand(seed + 1.7)) - vec2f(0.5)) * 0.02;
      mic[slot] = vec4f(at, 0.0, 0.0);
      mic[slot + 1u] = vec4f(@BUBBLE_LIFE@, @BUBBLE_MIN@ + @BUBBLE_RANGE@ * rand(seed + 3.1), rand(seed + 5.9), 0.0);
    }
    st.w = f32((ring + bubbles) % BUBBLES_PER_ORG);
    // what it ate adds to its load (body[5o+3].w); when that is full it lets out waste, a few pellets, backwards
    var load = body[b + 3u].w + 1.0;
    if (load >= f32(@WASTE_BITES@u)) {
      load -= f32(@WASTE_BITES@u);
      let behind = -normalize(body[b + 3u].xy + vec2f(0.000001, 0.0));
      let load_no = u32(st.x) / @WASTE_BITES@u;
      for (var k = 0u; k < @WASTE_PELLETS@u; k += 1u) {
        let seed = f32(o) * 41.0 + f32(k) * 6.7 + params.time * 19.0;
        let spot = (load_no * @WASTE_PELLETS@u + k) % PELLETS_PER_ORG;
        let slot = POOP_BASE + 2u * (o * PELLETS_PER_ORG + spot);
        let sideways = vec2f(-behind.y, behind.x) * (rand(seed) - 0.5);
        mic[slot] = vec4f(c + behind * (R * 1.05) + sideways * 0.02, (behind + sideways) * @WASTE_EJECT@);
        mic[slot + 1u] = vec4f(@WASTE_LIFE@, @WASTE_MIN@ + @WASTE_RANGE@ * rand(seed + 2.3), rand(seed + 4.1), 0.0);
      }
    }
    body[b + 3u].w = load;
  }

  // The mouth opens quickly and closes more slowly, and turns to face the food.
  let wanted = best < MICROBES || swallowing;
  let rate = select(@MOUTH_CLOSE_RATE@, @MOUTH_OPEN_RATE@, wanted);
  mouth.x += (select(0.0, 1.0, wanted) - mouth.x) * (1.0 - exp(-rate * DT));
  if (best < MICROBES) {
    let towards = normalize(wrap_delta(mic[2u * best].xy - c) + vec2f(0.000001, 0.0));
    let turned = mix(mouth.yz, towards, 1.0 - exp(-@MOUTH_TURN_RATE@ * DT));
    mouth = vec4f(mouth.x, turned / max(length(turned), 0.0001), mouth.w);
  }
  body[b + 2u] = st;
  body[b + 4u] = mouth;
}
`,W0=`// Where a tail is in its stroke, -1 (swung forwards) to 1 (swung back): a quick power stroke back
// during the first part of every cycle, then a slow recovery forwards. \`phase\` is in cycles.
fn stroke_sweep(phase: f32) -> f32 {
  let u = fract(params.time * @TAIL_STROKE_HZ@ + phase);
  let power = smoothstep(0.0, @TAIL_POWER_SHARE@, u);
  let recovery = smoothstep(@TAIL_POWER_SHARE@, 1.0, u);
  return 1.0 - 2.0 * recovery - 2.0 * (1.0 - power);
}

// How hard the tails push the organelle at this moment: hard in the power stroke, barely in the
// recovery. It averages out to about 0.7 of the tail thrust. \`shift\` is in cycles, so the
// organelles do not all row in step.
fn stroke_thrust(shift: f32) -> f32 {
  let u = fract(params.time * @TAIL_STROKE_HZ@ + shift);
  let power = smoothstep(0.0, 0.05, u) * (1.0 - smoothstep(@TAIL_POWER_SHARE@, @TAIL_POWER_SHARE@ + 0.05, u));
  return mix(0.3, 1.5, power);
}

// One workgroup per organelle, one thread per tail. A tail is mounted on a flank of the organelle (a
// signed angle from the way it faces, body[5o+3].xy), and is built segment by segment: each segment
// points along the tail's resting angle, which is the mounting angle plus how far the base is swung,
// plus a wave that runs down the tail. Idle that is a relaxed tail lying back along the flank with a
// slow sway; swimming it is a big stroke at the base and a long wave snaking down the whole tail. The
// tail itself is soft: it follows that shape through the water, lagging and bending, and follows the
// water too. It is a little heavy and solid: it sinks, lies on the floor, and never passes through it.
@compute @workgroup_size(8)
fn tails_update(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let o = wid.x;
  let t = lid.x;
  if (t >= TAILS) { return; }
  let b = 5u * o;
  let base = ORG_START + o * ORG_POINTS + BODY_N + t * TAIL_SEGS;
  let mount = ptStatic[2u * base].w;
  let seg = ptStatic[2u * base + 1u].z;
  let phase = ptStatic[2u * base + 1u].w + f32(o) * 0.37;
  let side = select(-1.0, 1.0, mount > 0.0);

  let facing = body[b + 3u].xy;
  let root = body[b].xy + rot(facing, mount) * (R * 0.95);
  let swimming = body[b + 3u].z > 0.5;
  let hz = select(@TAIL_IDLE_HZ@, @TAIL_STROKE_HZ@, swimming);
  let wave_angle = select(@TAIL_IDLE_SWAY@, @TAIL_WAVE_ANGLE@, swimming);
  // idle: a loose bundle trailing straight back; swimming: spread out more, swinging at the base
  let relax = select(@TAIL_IDLE_RELAX@, @TAIL_SWIM_RELAX@, swimming);
  let swing = select(0.0, @TAIL_SWEEP@ * stroke_sweep(phase), swimming);
  let base_angle = mix(abs(mount), 3.1415927, relax) + swing;
  let pull = select(@TAIL_IDLE_PULL@, @TAIL_SWIM_PULL@, swimming);

  pts[base] = vec4f(root, body[b].zw);
  var prev = root;
  var rest = root;
  for (var j = 1u; j < TAIL_SEGS; j += 1u) {
    let k = base + j;
    let p = pts[k];
    let along = f32(j) / f32(TAIL_SEGS - 1u);

    // the resting shape: this segment's angle, with the wave running down the tail
    let wave = wave_angle * sqrt(along) * sin(6.2831853 * (@TAIL_WAVE_TURNS@ * along - params.time * hz + phase));
    rest += rot(facing, side * (base_angle + @TAIL_IDLE_CURL@ * along + wave)) * seg;

    var v = p.zw;
    v += (sampled[k] - v) * min(1.0, @TAIL_DRAG@ * DT);
    v.y -= @TAIL_SINK@ * DT;
    var x = p.xy + v * DT;
    x += (rest - x) * min(1.0, pull * (1.0 - 0.85 * along) * DT);

    // the floor is solid: a tail rests on it and never goes through
    x.y = max(x.y, floor_height(x.x) + @TAIL_FLOOR_GAP@);

    // follow the leader: constant segment length
    x = chain_follow(prev, x, seg);

    // following the leader can push a point back under the floor: the floor wins
    x.y = max(x.y, floor_height(x.x) + @TAIL_FLOOR_GAP@);

    let velocity = limit_length((x - p.xy) / DT, 3.0);
    pts[k] = vec4f(x, velocity);
    prev = x;
  }
}
`,M0=`// The tails are ropes of the same flesh as the organelle: thin at the tip, with a darker edge like its membrane. They are drawn where their
// organelle is drawn (moved ahead by the same extrapolation), so they never come off it.
fn tails_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  var col = base;
  for (var o = 0u; o < ORGS; o += 1u) {
    let q = body[5u * o].xy + wrap_delta(p - org_center(o));
    if (length(q - body[5u * o].xy) > R + @TAIL_REACH@) { continue; }
    // the colour of its body, the same shade as its own
    let flesh = mix(vec3f(0.96, 0.58, 0.30), vec3f(0.99, 0.82, 0.55), 0.45) * vec3f(1.0, 0.9 + 0.1 * sin(2.1 * f32(o)), 0.88 + 0.12 * cos(1.7 * f32(o)));
    for (var t = 0u; t < TAILS; t += 1u) {
      let b = ORG_START + o * ORG_POINTS + BODY_N + t * TAIL_SEGS;
      // the nearest part of the tail to this pixel, as one rope, so its segments do not show
      var best = 1000.0;
      var best_radius = 0.003;
      var best_along = 0.0;
      for (var j = 1u; j < TAIL_SEGS; j += 1u) {
        let a = pts[b + j - 1u].xy;
        let c = pts[b + j].xy;
        let along = f32(j) / f32(TAIL_SEGS - 1u);
        let radius = mix(0.0042, 0.0013, along);
        let pa = q - a;
        let ba = c - a;
        let h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
        let d = length(pa - ba * h) - radius;
        if (d < best) {
          best = d;
          best_radius = radius;
          best_along = along;
        }
      }
      let cover = smoothstep(px, -px, best);
      if (cover > 0.0) {
        // like a rope: a darker membrane edge, lighter along the middle, paler towards the tip
        let across = clamp(-best / best_radius, 0.0, 1.0);
        var tone = mix(vec3f(0.55, 0.22, 0.14), flesh, smoothstep(0.0, 0.7, across));
        tone = mix(tone, vec3f(1.0, 0.92, 0.75), 0.25 * best_along);
        col = mix(col, tone, cover);
      }
    }
  }
  return col;
}
`,N0=`// One thread per pellet of waste. A live pellet (life left above zero) is a little heavier than the water: it sinks,
// is carried slowly by the current, keeps out of the sand and lies on the floor, and is gone when its time is up.
@compute @workgroup_size(64)
fn waste_update(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= PELLETS) { return; }
  let slot = POOP_BASE + 2u * i;
  var m = mic[slot];
  var s = mic[slot + 1u];
  if (s.x <= 0.0) { return; }
  // being eaten by a crab (m.z is which): it goes where the claw carries it, and is gone when that is done
  if (s.w > 0.0) {
    let tip = crab_grab_point(u32(m.z));
    s.w -= DT;
    if (s.w <= 0.0) { s.x = 0.0; }
    mic[slot] = vec4f(m.xy + wrap_delta(tip - m.xy) * (1.0 - exp(-14.0 * DT)), m.z, 0.0);
    mic[slot + 1u] = s;
    return;
  }
  var pos = m.xy;
  var v = m.zw;
  let wanted = sample_vel(VA, pos) + vec2f(0.0, -@WASTE_SINK@);
  v += (wanted - v) * min(1.0, DT / @WASTE_TAU@);
  pos += v * DT;
  let push = ground_push(pos, s.y);
  pos += push;
  // on the floor it lies still
  if (dot(push, push) > 0.0) { v = vec2f(0.0); }
  pos.x = wrap_x(pos.x);
  s.x -= DT;
  mic[slot] = vec4f(pos, v);
  mic[slot + 1u] = s;
}

// One thread, after the pellets are moved: the list of the pellets that are alive (the display, for each of its pixels, goes through that and not through all of them).
@compute @workgroup_size(1)
fn waste_live() {
  var n = 0u;
  for (var i = 0u; i < PELLETS; i += 1u) {
    let slot = POOP_BASE + 2u * i;
    if (mic[slot + 1u].x > 0.0) {
      n += 1u;
      mic[LIVE_BASE + n] = vec4f(f32(slot), 0.0, 0.0, 0.0);
    }
  }
  mic[LIVE_BASE] = vec4f(f32(n), 0.0, 0.0, 0.0);
}

// The squirt that lets the waste out: for a moment after a pellet is let out, a jet of runny brown fluid, thin as
// the worst kind of waste, goes behind the organelle, along the way the pellet goes. How much of it comes to point p, per second...
fn waste_runny_emit(p: vec2f) -> f32 {
  var rate = 0.0;
  for (var i = 0u; i < PELLETS; i += 1u) {
    let slot = POOP_BASE + 2u * i;
    let s = mic[slot + 1u];
    let age = @WASTE_LIFE@ - s.x;
    if (s.x <= 0.0 || s.w > 0.0 || age > @WASTE_JET_SECONDS@) { continue; }
    let m = mic[slot];
    let heading = normalize(m.zw + vec2f(0.000001, 0.0));
    let strength = 1.0 - age / @WASTE_JET_SECONDS@;
    // a short trail of puffs from the pellet back towards where it came from
    for (var j = 0u; j < 4u; j += 1u) {
      let d = wrap_delta(p - (m.xy - heading * 0.01 * f32(j)));
      rate += @WASTE_RUNNY_EMIT@ * strength * (1.0 - 0.2 * f32(j)) * exp(-dot(d, d) / (2.0 * 0.009 * 0.009));
    }
  }
  return rate;
}

// ...and how it drives the water there: u pushed along the way the pellet goes.
fn waste_jet(p: vec2f, u: vec2f) -> vec2f {
  var result = u;
  for (var i = 0u; i < PELLETS; i += 1u) {
    let slot = POOP_BASE + 2u * i;
    let s = mic[slot + 1u];
    let age = @WASTE_LIFE@ - s.x;
    if (s.x <= 0.0 || s.w > 0.0 || age > @WASTE_JET_SECONDS@) { continue; }
    let m = mic[slot];
    let heading = normalize(m.zw + vec2f(0.000001, 0.0));
    let d = wrap_delta(p - (m.xy - heading * 0.01));
    let weight = 0.5 * (1.0 - age / @WASTE_JET_SECONDS@) * exp(-dot(d, d) / (2.0 * 0.015 * 0.015));
    result += (heading * @WASTE_JET_SPEED@ - result) * weight;
  }
  return result;
}
`,C0=`// The runny brown fluid the waste comes out with: a smooth, wet, murky brown liquid, not a speckled pattern. It is deep and dark where there is a lot of it and thinner, amber and
// see-through at its edges; the surface of the stream is shaded as a body of liquid, round across it, from how the amount of fluid changes (a rounded ridge down the middle of a stream,
// lit from the upper left, with a wet glint along it), and a slow, soft mottle, carried with the fluid (the map it came from), drifts through it, drawn out as it is, but so coarse
// and faint that it reads as murk in the liquid and not as dots.
fn runny_shade(p: vec2f, base: vec3f) -> vec3f {
  let c = scalar_smooth(LA, p);
  if (c <= 0.01) { return base; }
  // how the amount of fluid changes across the grid: the slope of its surface
  let e = 1.2 * CELL;
  let slope = vec2f(
    scalar_smooth(LA, p + vec2f(e, 0.0)) - scalar_smooth(LA, p - vec2f(e, 0.0)),
    scalar_smooth(LA, p + vec2f(0.0, e)) - scalar_smooth(LA, p - vec2f(0.0, e)),
  ) / (2.0 * e);
  let n = normalize(vec3f(-slope * 0.012, 1.0));
  let light = normalize(vec3f(-0.45, 0.6, 0.7));
  let lit = clamp(dot(n, light), 0.0, 1.0);
  // the murk, carried with the fluid
  let q = vec2f(scalar_smooth(TXA, p), scalar_smooth(TYA, p));
  let murk = waste_noise(q * 45.0) * 0.6 + waste_noise(q * 110.0 + vec2f(3.1, 8.2)) * 0.4;
  let body = smoothstep(0.15, 0.85, c);
  var col = mix(vec3f(0.50, 0.32, 0.14), vec3f(0.20, 0.11, 0.05), body);
  col = col * (0.82 + 0.36 * murk);
  col = col * (0.78 + 0.42 * lit);
  // light through the thin edge: warmer, and brighter
  col += vec3f(0.16, 0.09, 0.02) * (1.0 - body) * lit;
  // the wet glint
  let glint = pow(clamp(dot(n, normalize(light + vec3f(0.0, 0.0, 1.0))), 0.0, 1.0), 30.0);
  col += vec3f(1.0, 0.9, 0.75) * glint * 0.35 * smoothstep(0.1, 0.5, c);
  return mix(base, col, smoothstep(0.01, 0.35, c) * mix(0.6, 0.96, body));
}

fn waste_hash(c: vec2f) -> f32 {
  return fract(sin(dot(c, vec2f(127.1, 311.7))) * 43758.5453);
}

fn waste_noise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(waste_hash(i), waste_hash(i + vec2f(1.0, 0.0)), u.x), mix(waste_hash(i + vec2f(0.0, 1.0)), waste_hash(i + vec2f(1.0, 1.0)), u.x), u.y);
}

// A pellet's mottle: a multiplier for its colour, never above 1 in any channel, so it is only ever darker than the plain colour,
// in several browns: patches of a darker, redder brown, a darker, greener one and near-black specks, in a noise across it.
fn waste_mottle(local: vec2f, seed: f32) -> vec3f {
  let q = local * 4.0 + vec2f(seed * 13.0, seed * 7.0);
  let patches = waste_noise(q);
  let fine = waste_noise(q * 2.7 + vec2f(9.1, 3.3));
  let red = vec3f(0.80, 0.50, 0.38);
  let olive = vec3f(0.62, 0.62, 0.34);
  let dark = vec3f(0.25, 0.22, 0.20);
  var tint = mix(red, olive, smoothstep(0.3, 0.7, patches));
  tint = mix(tint, dark, smoothstep(0.38, 0.65, fine) * 0.9);
  return mix(vec3f(1.0), tint, 0.7 + 0.3 * smoothstep(0.1, 0.45, fine));
}

// The pellets of waste: small lumpy brown blobs, darker underneath, fading away at the end.
fn waste_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  var col = base;
  // (only the ones alive: see waste_live)
  let live = u32(mic[LIVE_BASE].x);
  for (var k = 1u; k <= live; k += 1u) {
    let slot = u32(mic[LIVE_BASE + k].x);
    let s = mic[slot + 1u];
    if (s.x <= 0.0) { continue; }
    // it shrinks as it goes in, in the last of the time the claw takes
    let r = s.y * select(1.0, clamp(s.w / 0.35, 0.0, 1.0), s.w > 0.0);
    if (r <= 0.0) { continue; }
    let d = wrap_delta(p - mic[slot].xy);
    if (abs(d.x) > 2.0 * r || abs(d.y) > 2.0 * r) { continue; }
    let angle = atan2(d.y, d.x);
    let lumpy = r * (1.0 + 0.18 * sin(3.0 * angle + s.z * 20.0) + 0.1 * sin(5.0 * angle + s.z * 7.0));
    let cover = smoothstep(px, -px, length(vec2f(d.x / 1.25, d.y)) - lumpy);
    if (cover <= 0.0) { continue; }
    let fade = clamp(s.x / @WASTE_FADE@, 0.0, 1.0);
    let shade = 0.65 + 0.45 * clamp(0.5 + 0.5 * d.y / r, 0.0, 1.0);
    let c = vec3f(0.40, 0.25, 0.13) * shade * (0.9 + 0.2 * fract(s.z * 9.0)) * waste_mottle(d / r, s.z);
    col = mix(col, c, cover * (0.5 + 0.5 * fade) * fade);
  }
  return col;
}
`,D0=`// How much each tube glows now, 0 to 1, is kept by the simulation in the organelles' buffer, after the crabs':
// one vec4 for each tube, (how much it glows, seconds it will still hold at full, _, _).
const TUBE_GLOW_BASE: u32 = 5u * ORGS_ALL + CRAB_VEC4 * CRABS;
`,U0=`// One workgroup per tube: how much it glows. It lights up when any worm is in it, from the mouth, not at once but over a moment. When
// the worm has gone it does not go out: it holds at full for a second or two, and then fades slowly.
@compute @workgroup_size(1)
fn tube_glow(@builtin(workgroup_id) wid: vec3u) {
  let i = wid.x;
  let a = TUBE_A[i];
  let top = tube_top(i);
  // is a worm in the tube, any worm: 1 inside it, 0 outside (the head counts, as well as the middle of the worm)
  var inside = 0.0;
  for (var w = 0u; w < WORMS * 2u; w += 1u) {
    let worm = pts[WORM_START + (w / 2u) * WORM_N + select(0u, worm_points(w / 2u) / 2u, (w & 1u) == 1u)].xy;
    let at = vec2f(wrap_x(worm.x), worm.y);
    let in_frame = tube_frame(i, at);
    if (abs(wrap_dx(in_frame.x - a.x)) > a.w + 0.2) { continue; }
    let below_floor = smoothstep(-0.03, 0.03, (top - in_frame.y) / a.y);
    inside = max(inside, below_floor * (1.0 - smoothstep(-0.004, 0.012, tube_geometry(i, at, 1.0).cavity)));
  }
  var state = body[TUBE_GLOW_BASE + i];
  var glow = state.x;
  var hold = state.y;
  if (inside >= glow) {
    // it comes up gradually: it takes this long to go from dark to full
    glow = min(inside, glow + DT / @LIGHT_RISE@);
    hold = @LIGHT_HOLD@;
  } else {
    hold -= DT;
    if (hold <= 0.0) { glow = max(glow - DT / @LIGHT_FADE@, 0.0); }
  }
  // The pregnancy is kept as the time its young are due. For the eyes of the tube (see tube-eyes.display.wgsl): how many seconds ago the squirt was that
  // made it pregnant (1000 when it is not pregnant), and, all through the pregnancy, how pregnant it is, 0 to 1, which settles in and out smoothly.
  let due = npc[@WORM_TUBE_STATE@u + i].x;
  let carrying = select(0.0, 1.0, due > params.time);
  let since = select(1000.0, params.time - (due - @BIRTH_PREGNANCY_SECONDS@), due > params.time);
  let pregnant = state.w + (carrying - state.w) * min(1.0, @TUBE_EYE_DROOP_RATE@ * DT);
  body[TUBE_GLOW_BASE + i] = vec4f(glow, max(hold, 0.0), since, pregnant);
}
`,j0=`// Where a crab is, for the things that move and for the drawing. The crabs' state is in the organelles' buffer,
// after theirs: three vec4 for each, (x, speed, facing, curl) and (seconds untouched, claw snap, cooldown, hunting).
const CRABS: u32 = @CRABS@u;
const CRAB_VEC4: u32 = @CRAB_VEC4@u;
const CRAB_BASE: u32 = 5u * ORGS_ALL;

// The middle of its round, solid part: where the crab is. It stands on the floor, and can be knocked off it and fall into a tube.
fn crab_centre(x: f32, y: f32) -> vec2f {
  return vec2f(x, y);
}

// The tilt of the floor under it, radians; none where it is not on the floor (in a tube, in the air).
fn crab_slope(x: f32, y: f32) -> f32 {
  let e = 0.01;
  let floor_tilt = atan2(floor_height(x + e) - floor_height(x - e), 2.0 * e);
  let lift = y - (floor_height(x) + @CRAB_RADIUS@ * 0.95);
  return floor_tilt * (1.0 - smoothstep(0.01, 0.05, abs(lift)));
}

// The tip of its claw, ahead of it in the way it faces (dir is 1 or -1).
fn crab_claw(x: f32, y: f32, dir: f32) -> vec2f {
  let a = crab_slope(x, y);
  let c = cos(a);
  let s = sin(a);
  let off = vec2f(dir * @CRAB_CLAW_AHEAD@, @CRAB_CLAW_UP@);
  return crab_centre(x, y) + vec2f(c * off.x - s * off.y, s * off.x + c * off.y);
}

// Pushes the point q, a round thing of this radius, out of every crab; the crabs are solid.
fn crab_push(q: vec2f, radius: f32) -> vec2f {
  var moved = q;
  for (var k = 0u; k < CRABS; k += 1u) {
    let b = CRAB_BASE + CRAB_VEC4 * k;
    moved = clear_of_circle(moved, crab_centre(body[b].x, body[b + 2u].z), @CRAB_RADIUS@ + radius);
  }
  return moved;
}

// Where the tip of the claw is now. At rest it is held out ahead. When the crab catches something it reaches out
// to it (body[...+2].xy is where it is, from the crab's middle), shuts on it, and draws it back into its body: this
// is the point that what is caught is carried to, and that the claw is drawn to.
fn crab_grab_point(k: u32) -> vec2f {
  let b = CRAB_BASE + CRAB_VEC4 * k;
  let s0 = body[b];
  let y = body[b + 2u].z;
  let rest = crab_claw(s0.x, y, s0.z);
  let snap = body[b + 1u].y;
  if (snap <= 0.0) { return rest; }
  let u = 1.0 - snap;
  let centre = crab_centre(s0.x, y);
  let goal = centre + body[b + 2u].xy;
  let mouth = centre + vec2f(s0.z * 0.45 * @CRAB_RADIUS@, 0.0);
  return mix(mix(rest, goal, smoothstep(0.0, 0.3, u)), mouth, smoothstep(0.45, 0.95, u));
}
`,G0=`// One workgroup per crab. It walks along the floor and goes for the nearest microbe that is low enough to
// reach, and catches it with its claw. Touched by a worm or an organelle, it pulls into its shell, and stays
// so until nothing has touched it for CRAB_REST seconds. It keeps off the mouths of the tubes.
@compute @workgroup_size(1)
fn crabs_update(@builtin(workgroup_id) wid: vec3u) {
  let c = wid.x;
  let b = CRAB_BASE + CRAB_VEC4 * c;
  let s0 = body[b];
  let s1 = body[b + 1u];
  var x = s0.x;
  var vx = s0.y;
  var dir = s0.z;
  var curl = s0.w;
  var calm = s1.x;
  var snap = s1.y;
  var cool = s1.z;
  var hunting = 0.0;
  var grab_at = body[b + 2u].xy;
  var y = body[b + 2u].z;
  var vy = body[b + 2u].w;
  let centre = crab_centre(x, y);

  // touched by anything? the worms' points and the organelles
  var touched = false;
  for (var k = 0u; k < WORMS * WORM_N; k += 1u) {
    if (length(wrap_delta(pts[WORM_START + k].xy - centre)) < @CRAB_RADIUS@ + @WORM_RADIUS@ + 0.01) { touched = true; }
  }
  for (var o = 0u; o < ORGS; o += 1u) {
    if (length(wrap_delta(body[5u * o].xy - centre)) < @CRAB_RADIUS@ + R + 0.01) { touched = true; }
  }
  // The crab is very heavy and hard, but a blow still moves it a little: a worm that runs into it gives it some of its speed, and an
  // organelle that leans on it nudges it. It is pushed along the floor, and up, and may be pushed over the mouth of a tube and fall in.
  var shove = vec2f(0.0);
  for (var k = 0u; k < WORMS * WORM_N; k += 1u) {
    let away = wrap_delta(centre - pts[WORM_START + k].xy);
    let dist = length(away);
    if (dist < @CRAB_RADIUS@ + @WORM_RADIUS@ + 0.01) {
      let normal = away / max(dist, 0.00001);
      shove += normal * max(dot(pts[WORM_START + k].zw, normal), 0.0);
    }
  }
  for (var o = 0u; o < ORGS; o += 1u) {
    let away = wrap_delta(centre - body[5u * o].xy);
    let dist = length(away);
    if (dist < @CRAB_RADIUS@ + R + 0.01) { shove += away / max(dist, 0.00001) * 0.3; }
  }
  vx += shove.x * @CRAB_SHARE@;
  vy += clamp(shove.y * @CRAB_SHARE@, -0.2, 0.2);
  // a hit after a quiet second makes it hop (calm counts up from minus the hop's length); a touch that goes on keeps it shut
  if (calm < 0.0) {
    calm += DT;
  } else if (touched) {
    calm = select(0.0, -@CRAB_HOP@, calm >= 1.0);
  } else {
    calm = min(calm + DT, 100.0);
  }
  let shelled = calm < @CRAB_REST@;
  let rate = select(@CRAB_UNCURL_RATE@, @CRAB_CURL_RATE@, shelled);
  curl += (select(0.0, 1.0, shelled) - curl) * (1.0 - exp(-rate * DT));
  snap = max(snap - DT / @CRAB_SNAP@, 0.0);
  cool = max(cool - DT, 0.0);

  // It does not chase anything: it walks a long way one way, and turns round now and then, and catches
  // what comes within reach of its claw on the way.
  var want = 0.0;
  if (curl < 0.15) {
    let leg_now = floor(params.time / @CRAB_WANDER@ + f32(c) * 1.37);
    let leg_before = floor((params.time - DT) / @CRAB_WANDER@ + f32(c) * 1.37);
    if (leg_now != leg_before && rand(leg_now * 3.3 + f32(c) * 7.1) < 0.4) { dir = -dir; }
    want = dir * @CRAB_SPEED@;
    let claw = crab_claw(x, y, dir);
    var near = 1000.0;
    var caught = MICROBES;
    for (var i = 0u; i < MICROBES; i += 1u) {
      if (mic[2u * i + 1u].x > 0.0) { continue; }
      let gap = length(wrap_delta(mic[2u * i].xy - claw));
      if (gap < near) {
        near = gap;
        caught = i;
      }
    }
    // a microbe close to the claw makes it open wide
    if (near < 0.12) { hunting = 1.0; }
    if (caught < MICROBES && near < @CRAB_CATCH@ && cool <= 0.0) {
      // swallowing first (the timer starts above the respawn time), then gone until it respawns
      mic[2u * caught + 1u].x = @MICROBE_RESPAWN@ + @CRAB_SNAP@;
      grab_at = wrap_delta(mic[2u * caught].xy - centre);
      snap = 1.0;
      cool = @CRAB_COOLDOWN@;
    }
    // and the waste of the organelles, which lies on the floor ahead of it: it eats that too, with the claw
    // reaching down; the same cooldown for both
    if (cool <= 0.0) {
      let mouth = vec2f(x + dir * @CRAB_CLAW_AHEAD@, floor_height(x + dir * @CRAB_CLAW_AHEAD@) + 0.01);
      for (var i = 0u; i < PELLETS; i += 1u) {
        let pellet = POOP_BASE + 2u * i;
        if (mic[pellet + 1u].x <= 0.0) { continue; }
        let at = mic[pellet].xy;
        if (mic[pellet + 1u].w > 0.0) { continue; }
        if (length(wrap_delta(at - mouth)) < @CRAB_CATCH@ * 1.3 || length(wrap_delta(at - claw)) < @CRAB_CATCH@) {
          // it is carried into the crab: it is being eaten for as long as the claw takes (m.z says by which crab)
          mic[pellet] = vec4f(at, f32(c), 0.0);
          mic[pellet + 1u].w = @CRAB_SNAP@;
          grab_at = wrap_delta(at - centre);
          snap = 1.0;
          cool = @CRAB_COOLDOWN@;
          break;
        }
      }
    }
  }
  if (curl > 0.15) {
    // in its shell it is a stone: it does not walk, and what it has been given by a blow it loses to friction
    vx *= exp(-@CRAB_FRICTION@ * DT);
  } else {
    vx += (want - vx) * min(1.0, 6.0 * DT);
    // never onto the mouth of a tube: turns round there (when it walks; a crab that is knocked can still go in)
    let next_x = x + vx * DT;
    for (var i = 0u; i < TUBES; i += 1u) {
      let from_tube = wrap_dx(next_x - TUBE_A[i].x);
      if (abs(from_tube) < TUBE_A[i].z + @CRAB_GUARD@ && abs(from_tube) < abs(wrap_dx(x - TUBE_A[i].x))) {
        vx = 0.0;
        dir = select(-1.0, 1.0, wrap_dx(x - TUBE_A[i].x) > 0.0);
      }
    }
    // and not onto the top of the tunnel into the cave either
    let from_tunnel = wrap_dx(next_x - @CRAB_TUNNEL_X@);
    if (abs(from_tunnel) < @CRAB_TUNNEL_KEEP@ && abs(from_tunnel) < abs(wrap_dx(x - @CRAB_TUNNEL_X@))) {
      vx = 0.0;
      dir = select(-1.0, 1.0, wrap_dx(x - @CRAB_TUNNEL_X@) > 0.0);
    }
  }
  vx = clamp(vx, -0.3, 0.3);
  x = wrap_x(x + vx * DT);

  // It stands on the floor, and falls where there is none: over the mouth of a tube it drops in, and the walls of the tube hold it.
  vy -= @CRAB_GRAVITY@ * DT;
  y += vy * DT;
  let size = @CRAB_RADIUS@ * 0.95;
  let push = ground_push(vec2f(x, y), size);
  x = wrap_x(x + push.x);
  y += push.y;
  if (push.y > 0.0 && vy < 0.0) { vy = 0.0; }
  // going down a slope it keeps to the floor, unless there is no floor under it
  let rest_y = floor_height(x) + size;
  if (y > rest_y && y - rest_y < 0.008 && vy <= 0.0 && open_distance(vec2f(x, y - size - 0.004)) < 0.0) {
    y = rest_y;
    vy = 0.0;
  }

  body[b] = vec4f(x, vx, dir, curl);
  body[b + 1u] = vec4f(calm, snap, cool, hunting);
  body[b + 2u] = vec4f(grab_at, y, vy);
}
`,H0=`// Where a breast is, for the things that move and for the drawing. A breast of the pond is a ring of BREAST_N skin points that stands on the sand, its flat base on it;
// its state is in the organelles' buffer, after the tubes' glow: one vec4 of its own (seconds of milk still to flow, the nipple's clock, whether it was pressed the step
// before) and a vec4 for each skin point (x, y, vx, vy).
const BREASTS: u32 = @BREASTS@u;
// How many of them the shader draws (the fourth world draws its own, over the pond).
const BREASTS_DRAWN: u32 = @BREASTS_DRAWN@u;
const BREAST_N: u32 = @BREAST_POINTS@u;
const BREAST_VEC4: u32 = @BREAST_VEC4@u;
const BREAST_BASE: u32 = TUBE_GLOW_BASE + TUBES;
const BREAST_X: f32 = @BREAST_X@;
const BREAST_FLOOR: f32 = @BREAST_FLOOR@;
const BREAST_NIPPLE_AT: u32 = @BREAST_NIPPLE_INDEX@u;

// Where skin point i rests, from the middle of the base: an ellipse with its bottom cut off flat, drawn out into a swelling where the nipple is.
fn breast_rest(i: u32) -> vec2f {
  let t = 6.2831853 * f32(i) / f32(BREAST_N);
  let across = (t - @BREAST_NIPPLE_ANGLE@) / @BREAST_SWELL_WIDTH@;
  let swell = exp(-across * across);
  let side = max(0.0, sin(t));
  let x = cos(t) * @BREAST_RADIUS@ * (1.0 - 0.03 * swell) * (1.0 - 0.16 * side * side);
  let y = max(sin(t) * @BREAST_HEIGHT@ + @BREAST_SWELL_HEIGHT@ * swell, -@BREAST_HEIGHT@ * 0.45);
  return vec2f(x, y + @BREAST_HEIGHT@ * 0.45);
}

// The skin points on the base are fixed to the sand.
fn breast_pinned(i: u32) -> bool {
  return breast_rest(i).y <= 0.000001;
}

fn breast_skin(b: u32, i: u32) -> vec2f {
  return body[BREAST_BASE + BREAST_VEC4 * b + 1u + i % BREAST_N].xy;
}

// The middle of the dome, for a quick look at whether a thing is near the breast at all.
fn breast_centre() -> vec2f {
  return vec2f(BREAST_X, BREAST_FLOOR + 0.4 * @BREAST_HEIGHT@);
}

// The middle of the base of breast b, wherever it is: between the two ends of the dome (the first point of the ring and the last of the dome, before the points along the base).
fn breast_middle(b: u32) -> vec2f {
  return 0.5 * (breast_skin(b, 0u) + breast_skin(b, BREAST_N - 9u));
}

// How far the milk has flowed: 1 at the start of a press, 0 when it has stopped, and how strong it is (flowing hard at first, tailing off).
fn breast_flow(b: u32) -> f32 {
  let left = body[BREAST_BASE + BREAST_VEC4 * b].x;
  return clamp(left / (@BREAST_FLOW@ * 0.5), 0.0, 1.0);
}

// The beat of the nipple, 0 to 1, while it flows.
fn breast_beat(b: u32) -> f32 {
  return 0.5 + 0.5 * sin(6.2831853 * @BREAST_BEAT_HZ@ * body[BREAST_BASE + BREAST_VEC4 * b].y);
}

// The nipple: its foot is a skin point, and it points straight out of the skin there.
// Which way the first bone of the nipple of breast b goes, out of the skin (the page writes its angle in the third of the breast's own numbers).
fn breast_nipple_axis(b: u32) -> vec2f {
  let a = body[BREAST_BASE + BREAST_VEC4 * b].z;
  return vec2f(cos(a), sin(a));
}
fn breast_nipple_base(b: u32) -> vec2f {
  return breast_skin(b, BREAST_NIPPLE_AT);
}

fn breast_nipple_dir(b: u32) -> vec2f {
  let t = breast_skin(b, BREAST_NIPPLE_AT + 2u) - breast_skin(b, BREAST_NIPPLE_AT + BREAST_N - 2u);
  let way = normalize(t + vec2f(0.000001, 0.0));
  // the ring goes counter-clockwise: the way out is to the right of the way it goes
  return vec2f(way.y, -way.x);
}

// The end of the nipple: while the milk flows it is drawn in, a little, and beats.
fn breast_nipple_tip(b: u32) -> vec2f {
  // (the breasts are the soft ones of the fourth world, moved by the GPU: the tip is where the nipple's last bone ends)
  return jiggle_tip(b);
}

// How far a point is from the skin: x is the signed distance (negative inside the breast), and yz the way from the point to the nearest place on the skin.
fn breast_nearest(b: u32, p: vec2f) -> vec3f {
  var best = 1.0e9;
  var near = vec2f(0.0);
  var crossings = 0u;
  var a = wrap_delta(breast_skin(b, BREAST_N - 1u) - p);
  for (var i = 0u; i < BREAST_N; i += 1u) {
    let c = wrap_delta(breast_skin(b, i) - p);
    let e = c - a;
    let h = clamp(-dot(a, e) / max(dot(e, e), 0.000000001), 0.0, 1.0);
    let q = a + e * h;
    let dd = dot(q, q);
    if (dd < best) {
      best = dd;
      near = q;
    }
    // a ray from the point to the right crosses the skin an odd number of times when the point is inside it
    if ((a.y > 0.0) != (c.y > 0.0)) {
      let at = a.x + (0.0 - a.y) * (c.x - a.x) / (c.y - a.y);
      if (at > 0.0) { crossings += 1u; }
    }
    a = c;
  }
  let dist = sqrt(best);
  return vec3f(select(dist, -dist, (crossings & 1u) == 1u), near);
}

// How far breast_push moves a point (as the other solids' pushes are given): so that the breasts are solid as the floor and a fatty are, for everything that asks the ground (a worm's body as it is put together again, what it looks ahead at).
fn breast_shove(q: vec2f, radius: f32) -> vec2f {
  if (BREASTS == 0u) { return vec2f(0.0); }
  return breast_push(q, radius) - q;
}

// Pushes the point q, a round thing of this radius, out of every breast: they are solid, the nipple too.
fn breast_push(q: vec2f, radius: f32) -> vec2f {
  var moved = q;
  for (var b = 0u; b < BREASTS; b += 1u) {
    if (length(wrap_delta(moved - breast_middle(b))) > @BREAST_RADIUS@ * 2.4 + @BREAST_NIPPLE_LENGTH@ + radius) { continue; }
    let hit = breast_nearest(b, moved);
    if (hit.x < radius) {
      let len = length(hit.yz);
      var out_of = select(vec2f(0.0, 1.0), select(-hit.yz, hit.yz, hit.x < 0.0) / max(len, 0.00001), len > 0.00001);
      moved += hit.yz + out_of * radius;
    }
    // the nipple, a short rod standing out of the skin (not for the worm whose sucker has hold of it: the nipple is in its mouth)
    // (nor for the breast that has no nipple but a clit on its areola: there is no rod there, and it would be solid round the place where the legs of the clit meet)
    if (sucker_has_nipple(b) || !jiggle_has_nipple(b)) { continue; }
    let foot = breast_nipple_base(b);
    // (the solid rod is a little smaller than the drawn nipple, in length and in width: a worm that touches it is touching what is seen, not a cushion of air round it)
    let rod = wrap_delta(breast_nipple_tip(b) - foot) * 0.78;
    let rel = wrap_delta(moved - foot);
    let along = clamp(dot(rel, rod) / max(dot(rod, rod), 0.000001), 0.0, 1.0);
    let off = rel - rod * along;
    let gap = length(off);
    let reach = @BREAST_NIPPLE_RADIUS@ * 0.6 + radius;
    if (gap < reach) { moved += select(vec2f(0.0, 1.0), off / max(gap, 0.00001), gap > 0.00001) * (reach - gap); }
  }
  return moved;
}
`,P0=`// Where the jellyfish are and how they are shaped, for the things that move and for the drawing. The state of jellyfish k is in the
// organelles' buffer, after the breasts': (x, speed, y of the middle of its disc, tilt of the surface under it).
// Under the disc hangs one soft hollow body, a bag with a tube that goes down from it and is open at its end. Its skin is two walls, the left
// and the right, each a chain of JELLY_WALL_N points from the top of the bag to the lip of the tube; they are the last of all the points.
const JELLIES: u32 = @JELLIES@u;
const JELLY_VEC4: u32 = @JELLY_VEC4@u;
const JELLY_BASE: u32 = BREAST_BASE + BREASTS * BREAST_VEC4;
const JELLY_WALL_N: u32 = @JELLY_WALL_N@u;
const JELLY_NECK: u32 = @JELLY_NECK@u;
// The first points of each wall are the roof of the bag: fixed.
const JELLY_CEILING: u32 = @JELLY_CEILING@u;

fn jelly_state(k: u32) -> vec4f {
  return body[JELLY_BASE + JELLY_VEC4 * k];
}

// 0 to 1, round and round: how much the bag is squeezed now. Each jellyfish pulses at its own time.
fn jelly_pulse(k: u32) -> f32 {
  let phase = fract(params.time / @JELLY_PULSE_S@ + f32(k) * 0.37);
  return pow(max(sin(6.2831853 * phase), 0.0), 2.0);
}

// The middle of the bag at rest, and its half width and half height now (it is squeezed in, and out a little, with each pulse).
fn jelly_chamber_centre(k: u32) -> vec2f {
  let st = jelly_state(k);
  return vec2f(st.x, st.z - @JELLY_DROP@);
}
fn jelly_chamber_size(k: u32) -> vec2f {
  let pulse = jelly_pulse(k);
  return vec2f(@JELLY_CW@ * (1.0 - 0.12 * pulse), @JELLY_CH@ * (1.0 + 0.08 * pulse));
}

// Roughly how far p, from the middle of an ellipse of these half sizes, is from its edge: negative inside.
fn jelly_ellipse(d: vec2f, size: vec2f) -> f32 {
  let e = d / size;
  let k0 = length(e);
  let k1 = length(e / size);
  return select(-min(size.x, size.y), k0 * (k0 - 1.0) / k1, k1 > 0.00001);
}

// Wall point i of side 0 (the left wall) or 1 of jellyfish k: its number among the points, and where it is.
fn jelly_wall_index(k: u32, side: u32, i: u32) -> u32 {
  return JELLY_WALL_START + (k * 2u + side) * JELLY_WALL_N + i;
}
fn jelly_wall_point(k: u32, side: u32, i: u32) -> vec2f {
  return pts[jelly_wall_index(k, side, i)].xy;
}

// Where that point is at rest, from the middle of the disc: squeezed in with the bag at each of its pulses.
fn jelly_wall_rest(k: u32, side: u32, i: u32) -> vec2f {
  let st = ptStatic[2u * jelly_wall_index(k, side, i) + 1u];
  // (the tube, below the bag, is squeezed by waves that run from its mouth towards the bag, while a worm is in it: jelly_state(k) second vec4)
  let along = clamp((@JELLY_TUBE_TOP@ - st.y) / @JELLY_TUBE_LEN@, 0.0, 1.0);
  let wave = 0.5 + 0.5 * cos(6.2831853 * (@JELLY_SQ_WAVES@ * along + @JELLY_SQ_SPEED@ * params.time));
  let squeeze = body[JELLY_BASE + JELLY_VEC4 * k + 1u].x * @JELLY_SQ_DEPTH@ * wave * (1.0 - st.z) * smoothstep(0.0, 0.08, along);
  return vec2f(st.x * (1.0 - 0.12 * jelly_pulse(k) * st.z) * (1.0 - squeeze), st.y);
}

// How far q is from the skin of the nearest jellyfish, from the surface of its wall (a big number where there is none near): for what
// must keep from it, like the ripple of a worm's body.
fn jelly_distance(q: vec2f) -> f32 {
  var nearest = 1000.0;
  for (var k = 0u; k < JELLIES; k += 1u) {
    let st = jelly_state(k);
    if (q.y > st.z + 0.15 || q.y < st.z - 0.9) { continue; }
    if (abs(wrap_dx(q.x - st.x)) > 0.55) { continue; }
    for (var side = 0u; side < 2u; side += 1u) {
      var a = wrap_delta(jelly_wall_point(k, side, 0u) - q);
      for (var i = 1u; i < JELLY_WALL_N; i += 1u) {
        let b = wrap_delta(jelly_wall_point(k, side, i) - q);
        let ab = b - a;
        let t = clamp(dot(-a, ab) / max(dot(ab, ab), 0.000001), 0.0, 1.0);
        nearest = min(nearest, length(a + ab * t) - 0.5 * @JELLY_WALL@);
        a = b;
      }
    }
  }
  return nearest;
}

// Pushes q, a round thing of this radius, out of the skin of the jellyfish, but only out of the roof of the bag, which is fixed and hard. The rest of the
// skin is soft, and does all the giving way, as far as it has to (see jelly_walls_update): a worm that is too big for the bag, or can only bend so far, is
// never pushed out through the side of it, the skin is stretched round it instead.
fn jelly_push(q: vec2f, radius: f32) -> vec2f {
  var push = vec2f(0.0);
  let reach = radius + 0.5 * @JELLY_WALL@ + 0.004;
  for (var k = 0u; k < JELLIES; k += 1u) {
    let st = jelly_state(k);
    if (q.y > st.z + 0.05 || q.y < st.z - 0.78) { continue; }
    if (abs(wrap_dx(q.x - st.x)) > 0.45) { continue; }
    // the wall is the pieces between its points, each a capsule: there is no way through between two points
    for (var side = 0u; side < 2u; side += 1u) {
      var a = wrap_delta(jelly_wall_point(k, side, 0u) - q);
      for (var i = 1u; i <= JELLY_CEILING; i += 1u) {
        let b = wrap_delta(jelly_wall_point(k, side, i) - q);
        let ab = b - a;
        let t = clamp(dot(-a, ab) / max(dot(ab, ab), 0.000001), 0.0, 1.0);
        let away = -(a + ab * t);
        let dist = length(away);
        if (dist < reach) {
          // (a thing right on the wall is pushed out of the jellyfish, away from its middle line)
          var across = vec2f(-ab.y, ab.x);
          if (dot(across, q + a + ab * t - vec2f(st.x, st.z)) < 0.0) { across = -across; }
          let dir = select(normalize(across + vec2f(0.000001)), away / max(dist, 0.00001), dist > 0.0001);
          push += dir * (reach - dist);
        }
        a = b;
      }
    }
  }
  return clamp(push, vec2f(-0.02), vec2f(0.02));
}

// A jellyfish that grips a worm in its tube or its bag carries it along: (the speed of the jellyfish, and how hard it holds q, 0 to 1). It holds
// what is between its walls, in proportion to how tight it is squeezing, so a worm that is swimming in it is towed by it as it goes.
fn jelly_hold(q: vec2f) -> vec3f {
  var held = vec3f(0.0);
  for (var k = 0u; k < JELLIES; k += 1u) {
    let st = jelly_state(k);
    let d = wrap_delta(q - vec2f(st.x, st.z));
    let lip_y = 0.5 * (jelly_wall_point(k, 0u, JELLY_WALL_N - 1u).y + jelly_wall_point(k, 1u, JELLY_WALL_N - 1u).y) - st.z;
    if (abs(d.x) < 0.12 && d.y < 0.05 && d.y > lip_y - 0.03) {
      let grip = body[JELLY_BASE + JELLY_VEC4 * k + 1u].x;
      if (grip > held.z) { held = vec3f(st.y, 0.0, grip); }
    }
  }
  return held;
}
`,q0=`// One thread per jellyfish. It drifts along the surface with the current, each at its own pace, and rides the waves: its disc
// lies on the surface and tilts with it. It pulses, and each pulse drives it on. A worm that swims in its bag pushes it along
// a little. (Its tentacles, which hang from it, are moved with the other soft fibers.)
@compute @workgroup_size(1)
fn jellies_update(@builtin(workgroup_id) wid: vec3u) {
  let k = wid.x;
  let b = JELLY_BASE + JELLY_VEC4 * k;
  let s = body[b];
  let wander = 0.7 + 0.3 * sin(params.time * 0.07 + f32(k) * 2.3);
  let goal = (@JELLY_DRIFT@ + @JELLY_STREAM_DRIFT@ * params.stream) * wander * (1.0 + 1.5 * jelly_pulse(k));
  var vx = s.y + (goal - s.y) * min(1.0, 0.8 * DT);
  // a worm in the bag pushes it: the speed of each of its points inside is given to the jellyfish, a little
  let c = jelly_chamber_centre(k);
  let size = jelly_chamber_size(k);
  for (var i = 0u; i < WORMS * WORM_N; i += 1u) {
    let q = pts[WORM_START + i];
    let d = wrap_delta(q.xy - c);
    if (abs(d.x) < size.x && abs(d.y) < size.y) { vx += q.z * 0.004 * worm_hit_share(i / WORM_N, i % WORM_N); }
  }
  // the discs lie along the same line, the surface, so two jellyfish that meet bump: they are pushed apart, and bounce off each other a little
  var apart = 0.0;
  for (var j = 0u; j < JELLIES; j += 1u) {
    if (j == k) { continue; }
    let other = jelly_state(j);
    let gap = wrap_dx(s.x - other.x);
    let overlap = 2.0 * @JELLY_HALF_WIDTH@ - abs(gap);
    if (overlap > 0.0) {
      let side = select(-1.0, 1.0, gap >= 0.0);
      apart += side * overlap * 0.5;
      // (their speeds towards each other: each takes half, and gives it back with a bit more, so they bounce)
      let closing = -side * (s.y - other.y);
      if (closing > 0.0) { vx += side * closing * 0.5 * 1.6; }
    }
  }
  // The tube squeezes once a worm's head has got 60% of the way up it from the mouth, and keeps on while the head is farther in it, or in the bag.
  let n = JELLY_WALL_N;
  let lip_y = 0.5 * (jelly_wall_point(k, 0u, n - 1u).y + jelly_wall_point(k, 1u, n - 1u).y);
  let neck_y = 0.5 * (jelly_wall_point(k, 0u, JELLY_NECK).y + jelly_wall_point(k, 1u, JELLY_NECK).y);
  var occupied = false;
  for (var w = 0u; w < WORMS; w += 1u) {
    let head = pts[WORM_START + w * WORM_N].xy;
    let progress = (head.y - lip_y) / max(neck_y - lip_y, 0.01);
    if (progress < @JELLY_SQ_FROM@) { continue; }
    if (progress <= 1.0) {
      // (in the tube: between its two walls, at that height)
      let i = n - 1u - u32(clamp(progress, 0.0, 1.0) * f32(n - 1u - JELLY_NECK));
      let left = wrap_dx(jelly_wall_point(k, 0u, i).x - s.x);
      let right = wrap_dx(jelly_wall_point(k, 1u, i).x - s.x);
      let across = wrap_dx(head.x - s.x);
      if (across > left && across < right) { occupied = true; }
    } else {
      let d = wrap_delta(head - c);
      if (abs(d.x) < size.x && abs(d.y) < size.y) { occupied = true; }
    }
  }
  let squeeze_was = body[b + 1u].x;
  let squeeze = squeeze_was + (select(0.0, 1.0, occupied) - squeeze_was) * min(1.0, select(@JELLY_SQ_OFF@, @JELLY_SQ_ON@, occupied) * DT);
  body[b + 1u] = vec4f(squeeze, body[b + 1u].yzw);
  vx = clamp(vx, -0.15, 0.15);
  let x = wrap_x(s.x + vx * DT + apart * min(1.0, 8.0 * DT));
  let level = surface_level(x) - 0.002;
  let y = s.z + (level - s.z) * min(1.0, 8.0 * DT);
  let tilt = clamp((surface_level(x + 0.1) - surface_level(x - 0.1)) / 0.2, -0.3, 0.3);
  body[b] = vec4f(x, vx, y, s.w + (tilt - s.w) * min(1.0, 6.0 * DT));
}

// Two points of the skin, a and b, are drawn to the distance \`rest\` from each other, this much (0 to 1) of the way each time: less than all
// the way, so that the skin can stretch. A point that is the top of the bag, where the skin is fixed to the disc, does not move.
fn jelly_link(skin: ptr<function, array<vec2f, @JELLY_WALL_PER@u>>, a: u32, b: u32, rest: f32, stiff: f32) {
  let wa = select(1.0, @JELLY_ROOF_GIVE@, a % JELLY_WALL_N < JELLY_CEILING);
  let wb = select(1.0, @JELLY_ROOF_GIVE@, b % JELLY_WALL_N < JELLY_CEILING);
  let total = wa + wb;
  if (total <= 0.0) { return; }
  let delta = (*skin)[b] - (*skin)[a];
  let d = max(length(delta), 0.00001);
  let fix = delta / d * ((d - rest) * stiff / total);
  (*skin)[a] = (*skin)[a] + fix * wa;
  (*skin)[b] = (*skin)[b] - fix * wb;
}

// The skin gives way to what is near, all the way: not by its points, which would let a worm through between two of them, but by the pieces of
// the wall between them, which are pushed away from it, across themselves, by how much it is too near. This is the last word of each step, after the
// distances are kept, so that nothing is ever left inside the skin, and it gives as far as it has to: a worm that is big for the bag, or that
// cannot bend any more, is never pushed out through the side of it, the skin is stretched round it.
fn jelly_give_way(skin: ptr<function, array<vec2f, @JELLY_WALL_PER@u>>, near: ptr<function, array<vec3f, 48u>>, count: u32, origin: vec2f) {
  let n = JELLY_WALL_N;
  for (var side = 0u; side < 2u; side += 1u) {
    for (var i = 0u; i + 1u < n; i += 1u) {
      let a = side * n + i;
      let b = a + 1u;
      let ab = (*skin)[b] - (*skin)[a];
      let along2 = max(dot(ab, ab), 0.000001);
      for (var c = 0u; c < count; c += 1u) {
        let t = clamp(dot((*near)[c].xy - (*skin)[a], ab) / along2, 0.0, 1.0);
        let closest = (*skin)[a] + ab * t;
        let away = closest - (*near)[c].xy;
        let dist = length(away);
        if (dist >= (*near)[c].z) { continue; }
        // (a thing right on the wall is pushed out of the jellyfish, away from its middle line)
        var across = vec2f(-ab.y, ab.x);
        if (dot(across, closest - origin) < 0.0) { across = -across; }
        let dir = select(normalize(across + vec2f(0.000001)), away / max(dist, 0.00001), dist > 0.0001);
        let wa = select(1.0, @JELLY_ROOF_GIVE@, a % n < JELLY_CEILING) * (1.0 - t);
        let wb = select(1.0, @JELLY_ROOF_GIVE@, b % n < JELLY_CEILING) * t;
        let weight = wa * wa + wb * wb;
        if (weight > 0.0) {
          let shove = dir * min(((*near)[c].z - dist) / weight, 0.06);
          (*skin)[a] = (*skin)[a] + shove * wa;
          (*skin)[b] = (*skin)[b] + shove * wb;
        }
      }
    }
  }
}

// One thread per jellyfish: its skin. Each point is carried by the water and heavier than it (the tube's are), is drawn to its place in the
// jellyfish (hard in the bag, softly in the tube, hardly at the lip: so the tube hangs and dangles), and then the distances are kept
// a few times: along each wall, across from one wall to the other, across the corners (which keeps the tube from collapsing) and over
// two points (which keeps it from folding): all of them give a little. Worms, and the organelles, push the skin away before they touch it.
@compute @workgroup_size(1)
fn jelly_walls_update(@builtin(workgroup_id) wid: vec3u) {
  let k = wid.x;
  let js = jelly_state(k);
  let origin = vec2f(js.x, js.z);
  let n = JELLY_WALL_N;
  let per = 2u * n;
  let first = jelly_wall_index(k, 0u, 0u);
  // the jellyfish has gone round the seam of the pond: the skin comes with it
  let gone = origin.x - pts[first].x;
  let shift = select(0.0, round(gone / WORLD_W) * WORLD_W, abs(gone) > 0.5 * WORLD_W);

  var skin: array<vec2f, @JELLY_WALL_PER@u>;
  var home: array<vec2f, @JELLY_WALL_PER@u>;
  var rest: array<vec2f, @JELLY_WALL_PER@u>;
  let pulse = jelly_pulse(k);
  for (var m = 0u; m < per; m += 1u) {
    let side = m / n;
    let i = m - side * n;
    let fixed_row = ptStatic[2u * (first + m) + 1u];
    let off = jelly_wall_rest(k, side, i);
    rest[m] = off;
    // its place: where it is at rest, and the tube waves a little, more with each pulse
    let s = clamp((@JELLY_TUBE_TOP@ - off.y) / @JELLY_TUBE_LEN@, 0.0, 1.0);
    var at = origin + off;
    at.x += @JELLY_SWAY@ * (1.0 + 2.0 * pulse) * sin(params.time * 0.6 + f32(k) * 2.1 + 2.0 * s) * s * s;
    at.y += js.w * off.x;
    home[m] = at;
    // carried by the water, and the tube hangs
    let old = pts[first + m];
    var v = old.zw;
    v += (sampled[first + m] - v) * min(1.0, @JELLY_DRAG@ * DT);
    v.y -= @JELLY_WEIGHT@ * (1.0 - fixed_row.z) * DT;
    var x = vec2f(old.x + shift, old.y) + v * DT;
    x += (at - x) * min(1.0, fixed_row.w * DT);
    skin[m] = x;
  }

  // what is near and pushes it: the worms' points and the organelles (xy, and how far the skin keeps from it)
  var near: array<vec3f, 48>;
  var count = 0u;
  for (var w = 0u; w < WORMS * WORM_N; w += 1u) {
    let s = w / WORM_N;
    if (w % WORM_N >= worm_points(s)) { continue; }
    let d = wrap_delta(pts[WORM_START + w].xy - origin);
    if (abs(d.x) < 0.45 && d.y < 0.05 && d.y > -0.8 && count < 48u) {
      // (the margin is for the bag, which has room; in the tube the skin is kept off the worm by hardly more than the worm's own width, so that its walls
      // are thin to it and it can swim in: a margin there would be wider than the tube)
      let margin = mix(0.0, 0.004 + @JELLY_CUSHION@, smoothstep(@JELLY_TUBE_TOP@ - 0.03, @JELLY_TUBE_TOP@ + 0.01, d.y));
      near[count] = vec3f(origin + d, @WORM_RADIUS@ * worm_scale(s) + 0.5 * @JELLY_WALL@ + margin);
      count += 1u;
    }
  }
  for (var o = 0u; o < ORGS; o += 1u) {
    let d = wrap_delta(body[5u * o].xy - origin);
    if (abs(d.x) < 0.45 && d.y < 0.05 && d.y > -0.8 && count < 48u) {
      near[count] = vec3f(origin + d, R + 0.5 * @JELLY_WALL@ + 0.004);
      count += 1u;
    }
  }

  // while it grips a worm the skin is stiffer: the distances are kept harder
  let grip = 1.0 + @JELLY_GRIP@ * body[JELLY_BASE + JELLY_VEC4 * k + 1u].x;
  // (a longer chain needs more rounds for a pull at one end to reach the other)
  for (var it = 0u; it < 8u; it += 1u) {
    for (var side = 0u; side < 2u; side += 1u) {
      for (var i = 1u; i < n; i += 1u) {
        let a = side * n + i - 1u;
        jelly_link(&skin, a, a + 1u, length(rest[a + 1u] - rest[a]), min(1.0, @JELLY_ALONG@ * grip));
        if (i >= 2u) { jelly_link(&skin, a - 1u, a + 1u, length(rest[a + 1u] - rest[a - 1u]), min(1.0, @JELLY_BEND@ * grip)); }
      }
    }
    for (var i = 1u; i < n; i += 1u) {
      jelly_link(&skin, i, n + i, length(rest[n + i] - rest[i]), min(1.0, @JELLY_ACROSS@ * grip));
    }
    for (var i = 0u; i + 1u < n; i += 1u) {
      jelly_link(&skin, i, n + i + 1u, length(rest[n + i + 1u] - rest[i]), min(1.0, @JELLY_CORNER@ * grip));
      jelly_link(&skin, n + i, i + 1u, length(rest[i + 1u] - rest[n + i]), min(1.0, @JELLY_CORNER@ * grip));
    }
    // (every other round: it is the dearest of them, and the last word below is what keeps things out of the skin)
    if (count > 0u && (it & 1u) == 1u) { jelly_give_way(&skin, &near, count, origin); }
  }

  // and once more at the end, whatever the distances have drawn back
  jelly_give_way(&skin, &near, count, origin);

  // (how far the skin reaches, for the drawing: the widest it is from the middle, and the lowest it hangs, which is more than it was made when it
  // is stretched, and what is drawn is not cut off at the size it was made)
  var reach_x = 0.0;
  var reach_y = 0.0;
  for (var m = 0u; m < per; m += 1u) {
    reach_x = max(reach_x, abs(skin[m].x - origin.x));
    reach_y = max(reach_y, origin.y - skin[m].y);
  }
  let rest_state = body[JELLY_BASE + JELLY_VEC4 * k + 1u];
  body[JELLY_BASE + JELLY_VEC4 * k + 1u] = vec4f(rest_state.x, reach_x, reach_y, 0.0);

  for (var m = 0u; m < per; m += 1u) {
    let old = pts[first + m];
    // (the speed that is kept is cut down and held in: skin that is pushed hard and let go swings back past where it was and rattles, and its
    // pieces sweep through what they were round)
    let velocity = (skin[m] - vec2f(old.x + shift, old.y)) / DT;
    pts[first + m] = vec4f(skin[m], clamp(velocity * 0.5, vec2f(-0.4), vec2f(0.4)));
  }
}
`,F0=`// The jellyfish are drawn transparent, over what is behind them (a worm in the bag or the tube is seen through the wall). Behind: the
// tentacles, thin beaded strands of soft fibers. Then the body, drawn from the points of its skin: the wall, a bag with a fan of muscles on its
// back wall, and the ribbed tube hanging from it, open at the end, with rings that are seen as arcs, the far ones faint and the near ones clear.

fn jelly_over(col: vec3f, tint: vec3f, alpha: f32) -> vec3f {
  return mix(col, tint, clamp(alpha, 0.0, 1.0));
}

fn jelly_tentacles(p: vec2f, base: vec3f, px: f32) -> vec3f {
  var col = base;
  let bin = bin_of(p);
  let count = u32(scal[bin]);
  for (var n = 0u; n < count; n += 1u) {
    let f = u32(scal[bin + 1u + n]);
    if (f < RIB_END) { continue; }
    let b = f * SEGS;
    let root_x = pts[b].x;
    let q = vec2f(root_x + wrap_dx(p.x - root_x), p.y);
    let box = BOX_BASE + 4u * f;
    if (q.x < scal[box] || q.x > scal[box + 2u] || q.y < scal[box + 1u] || q.y > scal[box + 3u]) { continue; }
    var arc = 0.0;
    for (var j = 1u; j < SEGS; j += 1u) {
      let a = pts[b + j - 1u].xy;
      let c = pts[b + j].xy;
      let pa = q - a;
      let ba = c - a;
      let seg = length(ba);
      let h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.000001), 0.0, 1.0);
      let t = (f32(j - 1u) + h) / f32(SEGS - 1u);
      let rad = mix(0.0042, 0.0016, t);
      let d = length(pa - ba * h) - rad;
      let cover = smoothstep(px, -px, d);
      if (cover > 0.0) {
        let along = arc + h * seg;
        // beads along it, and paler towards the tip
        let bead = 0.5 + 0.5 * sin(along * 260.0 + f32(f % 7u));
        let tone = mix(vec3f(0.78, 0.55, 0.85), vec3f(0.95, 0.88, 1.0), 0.3 + 0.5 * t) * (0.85 + 0.2 * bead);
        col = jelly_over(col, tone, cover * mix(0.6, 0.3, t));
      }
      arc += seg;
    }
  }
  return col;
}

fn jelly_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  // only near the surface, where they are: from the top of the water down as far as the longest tube reaches
  if (p.y < WORLD_H - 1.2 || p.y > WORLD_H + 0.08) { return base; }
  var col = jelly_tentacles(p, base, px);
  let wall_tint = vec3f(0.80, 0.78, 1.0);
  let n = JELLY_WALL_N;
  let seg_tube = @JELLY_SEG@;
  let seg_bag = @JELLY_SEG_BAG@;
  for (var k = 0u; k < JELLIES; k += 1u) {
    let st = jelly_state(k);
    let d = wrap_delta(p - vec2f(st.x, st.z));
    // (the skin may be stretched past the size it was made, by a worm that pushes it out: it is drawn as far as it reaches)
    let reach = body[JELLY_BASE + JELLY_VEC4 * k + 1u];
    if (abs(d.x) > max(@JELLY_HALF_WIDTH@, reach.y) + 0.05 || d.y > 0.05 || d.y < -max(0.8, reach.z + 0.05)) { continue; }

    // the skin: how far this pixel is from each wall (and how far along it, from the top of the bag), and whether it is inside
    let q = vec2f(d.x, p.y);
    var dist_side = vec2f(1000.0);
    var along_side = vec2f(0.0);
    var inside = false;
    for (var side = 0u; side < 2u; side += 1u) {
      var arc_to_a = 0.0;
      var a = jelly_wall_point(k, side, 0u);
      a = vec2f(wrap_dx(a.x - st.x), a.y);
      for (var i = 1u; i < n; i += 1u) {
        var b = jelly_wall_point(k, side, i);
        b = vec2f(wrap_dx(b.x - st.x), b.y);
        if ((a.y > q.y) != (b.y > q.y)) {
          let cross_x = a.x + (q.y - a.y) * (b.x - a.x) / (b.y - a.y);
          if (cross_x > q.x) { inside = !inside; }
        }
        // (the pieces of the bag are shorter than those of the tube: how far along it is counted by how long they are at rest)
        let piece = select(seg_bag, seg_tube, i > JELLY_NECK);
        let pa = q - a;
        let ba = b - a;
        let h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.000001), 0.0, 1.0);
        let dd = length(pa - ba * h);
        if (dd < dist_side[side]) {
          dist_side[side] = dd;
          along_side[side] = arc_to_a + h * piece;
        }
        arc_to_a += piece;
        a = b;
      }
    }
    // (the lip of the tube, from one wall to the other, closes the outline for this)
    var lip_a = jelly_wall_point(k, 0u, n - 1u);
    var lip_b = jelly_wall_point(k, 1u, n - 1u);
    lip_a = vec2f(wrap_dx(lip_a.x - st.x), lip_a.y);
    lip_b = vec2f(wrap_dx(lip_b.x - st.x), lip_b.y);
    if ((lip_a.y > q.y) != (lip_b.y > q.y)) {
      let cross_x = lip_a.x + (q.y - lip_a.y) * (lip_b.x - lip_a.x) / (lip_b.y - lip_a.y);
      if (cross_x > q.x) { inside = !inside; }
    }
    let nearest_left = dist_side.x < dist_side.y;
    let dmin = select(dist_side.y, dist_side.x, nearest_left);
    let along = select(along_side.y, along_side.x, nearest_left);
    let neck_arc = f32(JELLY_NECK) * seg_bag;
    let in_tube = along > neck_arc;
    let ring = pow(0.5 + 0.5 * cos(6.2831853 * (along - neck_arc) / @JELLY_RIB_PITCH@), 3.0) * select(0.0, 1.0, in_tube);
    let half_wall = 0.0045 + 0.0012 * ring;
    let wall = smoothstep(px, -px, dmin - half_wall);
    let within = select(0.0, 1.0, inside) * smoothstep(0.0, px, dmin - half_wall);
    let glow = jelly_pulse(k);

    // the soft body round the bag
    let halo = smoothstep(half_wall + 0.018, half_wall, dmin) * select(1.0, 0.0, in_tube) * (1.0 - within);
    col = jelly_over(col, vec3f(0.70, 0.80, 1.0), 0.13 * halo);
    // the inside: faint, with the muscles on the back wall of the bag fanning out from the neck, and the pink ring of the gonads at the top
    if (within > 0.0) {
      let c = jelly_chamber_centre(k);
      let size = jelly_chamber_size(k);
      let dc = wrap_delta(p - c);
      let e = dc / size;
      let in_bag_soft = smoothstep(@JELLY_TUBE_TOP@ - 0.02, @JELLY_TUBE_TOP@ + 0.04, p.y - st.z);
      let spoke = pow(0.5 + 0.5 * cos(atan2(e.y, e.x) * 14.0), 12.0);
      var tint = vec3f(0.55, 0.70, 0.95);
      var alpha = 0.07 + 0.10 * spoke * smoothstep(0.1, 0.9, length(e)) * in_bag_soft;
      let ring_d = jelly_ellipse(dc - vec2f(0.0, 0.45 * size.y), vec2f(0.075, 0.016));
      let gonad = smoothstep(0.003, 0.0, abs(ring_d)) * in_bag_soft;
      tint = mix(tint, vec3f(0.95, 0.55, 0.78), gonad);
      alpha = alpha + 0.4 * gonad;
      // the rings of the tube, seen as arcs: far side faint, near side clear, as if looked at from a little above
      if (in_tube) {
        let across = abs(dist_side.x - dist_side.y) / max(dist_side.x + dist_side.y, 0.0001);
        let bulge = sqrt(max(1.0 - across * across, 0.0));
        // (a ring joins the point of one wall to the point of the other that is as far along it: how far along a pixel is, between the two walls, is
        // mixed from how far along each of them it is, so a ring is drawn all the way across, slanting where the walls are not level, never as two
        // stubs, one off each wall, that do not meet)
        let between = dist_side.x / max(dist_side.x + dist_side.y, 0.0001);
        let ring_along = mix(along_side.x, along_side.y, between);
        let pitch = @JELLY_RIB_PITCH@;
        let far_line = 1.0 - smoothstep(0.0, 0.14, abs(fract((ring_along - neck_arc + 0.012 * bulge) / pitch + 0.5) - 0.5));
        let near_line = 1.0 - smoothstep(0.0, 0.14, abs(fract((ring_along - neck_arc - 0.012 * bulge) / pitch + 0.5) - 0.5));
        let rings = 0.16 * far_line + 0.3 * near_line;
        tint = mix(tint, vec3f(0.78, 0.62, 0.95), clamp(rings * 2.5, 0.0, 1.0));
        alpha = alpha + rings;
      }
      col = jelly_over(col, tint, alpha * within);
    }
    // the wall: pale, thicker where a rib swells, lit from the upper left, with a bright edge at the lip of the tube
    if (wall > 0.0) {
      var tone = mix(wall_tint, vec3f(0.62, 0.55, 0.92), ring);
      let lit = select(0.25, 0.75, nearest_left);
      tone = tone * (0.85 + 0.25 * lit) + vec3f(0.12) * glow * select(1.0, 0.0, in_tube);
      let lip = smoothstep(0.03, 0.0, (f32(JELLY_NECK) * seg_bag + f32(n - 1u - JELLY_NECK) * seg_tube) - along);
      col = jelly_over(col, mix(tone, vec3f(1.0), 0.6 * lip), wall * (0.42 + 0.3 * lip));
    }
  }
  return col;
}
`,z0=`// One workgroup per breast, a thread for each skin point. The skin is a soft body: every point is held to its place by a spring, pulled by its neighbours to keep the skin
// smooth, and pushed out by the inside when the breast is squeezed to less than its area; gravity pulls it down, the sand holds it up, its base is fixed to the sand.
// A worm that moves into it pushes it. Pressed (Z), it is jolted down and milk flows from its nipple for a while.
var<workgroup> skin_at: array<vec2f, BREAST_N>;
var<workgroup> skin_speed: array<vec2f, BREAST_N>;

@compute @workgroup_size(@BREAST_POINTS@u)
fn breasts_update(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let b = wid.x;
  let i = lid.x;
  let base = BREAST_BASE + BREAST_VEC4 * b;
  var header = body[base];
  let own = body[base + 1u + i];
  skin_at[i] = own.xy;
  skin_speed[i] = own.zw;
  let pressing = params.press > 0.5;
  let pressed_now = pressing && header.z < 0.5;
  if (pressed_now && !breast_pinned(i)) { skin_speed[i].y -= @BREAST_KICK@; }
  workgroupBarrier();

  let rest = vec2f(BREAST_X, BREAST_FLOOR) + breast_rest(i);
  let pinned = breast_pinned(i);
  let h = DT / 4.0;
  for (var step = 0u; step < 4u; step += 1u) {
    var area = 0.0;
    for (var j = 0u; j < BREAST_N; j += 1u) {
      let a = skin_at[j];
      let c = skin_at[(j + 1u) % BREAST_N];
      area += a.x * c.y - c.x * a.y;
    }
    let deficit = (@BREAST_REST_AREA@ - 0.5 * area) / @BREAST_REST_AREA@;
    let before = skin_at[(i + BREAST_N - 1u) % BREAST_N];
    let after = skin_at[(i + 1u) % BREAST_N];
    let p = skin_at[i];
    var v = skin_speed[i];
    let way = after - before;
    let out_of = normalize(vec2f(way.y, -way.x) + vec2f(0.000001, 0.0));
    var a = (rest - p) * @BREAST_SHAPE@ + ((before + after) * 0.5 - p) * @BREAST_SKIN@ + vec2f(0.0, -@BREAST_GRAVITY@) + out_of * (deficit * @BREAST_PRESSURE@);
    // a worm that moves into the skin pushes it along (the worm itself is held out of the breast by breast_push)
    if (length(wrap_delta(p - breast_centre())) < @BREAST_RADIUS@ * 1.3) {
      for (var w = 0u; w < WORMS * WORM_N; w += 1u) {
        let point = pts[WORM_START + w];
        let away = wrap_delta(p - point.xy);
        let dist = length(away);
        let near = 1.0 - clamp((dist - @WORM_RADIUS@) / 0.03, 0.0, 1.0);
        if (near > 0.0) {
          let normal = away / max(dist, 0.00001);
          a += normal * max(dot(point.zw, normal), 0.0) * (near * @BREAST_POKE@ * worm_hit_share(w / WORM_N, w % WORM_N));
        }
      }
    }
    a -= v * @BREAST_DAMPING@;
    v += a * h;
    var next = p + v * h;
    let sand = floor_height(next.x) - 0.004;
    if (next.y < sand) {
      next.y = sand;
      v.y = max(v.y, 0.0);
    }
    if (pinned) {
      next = rest;
      v = vec2f(0.0);
    }
    workgroupBarrier();
    skin_at[i] = next;
    skin_speed[i] = v;
    workgroupBarrier();
  }
  body[base + 1u + i] = vec4f(skin_at[i], skin_speed[i]);
  if (i == 0u) {
    let left = select(max(header.x - DT, 0.0), @BREAST_FLOW@, pressed_now);
    // the nipple's clock runs only while the milk flows
    header = vec4f(left, select(0.0, header.y + DT, left > 0.0), select(0.0, 1.0, pressing), 0.0);
    body[base] = header;
  }
}

// The milk: while a breast flows, its nipple's end puts the pond's white fluid into the water, in a narrow beam straight out of it, in spurts with its beat.
fn milk_emit(p: vec2f) -> f32 {
  var rate = 0.0;
  for (var b = 0u; b < BREASTS; b += 1u) {
    let flow = breast_flow(b);
    if (flow <= 0.0) { continue; }
    let dir = breast_nipple_dir(b);
    let rel = wrap_delta(p - breast_nipple_tip(b));
    let along = dot(rel, dir);
    let side = dot(rel, vec2f(-dir.y, dir.x));
    if (along >= 0.0 && along < 0.04) {
      let spurt = 0.3 + 1.4 * breast_beat(b);
      rate += @WHITE_EMIT@ * flow * spurt * clamp(1.0 - abs(side) / (0.7 * @BREAST_NIPPLE_RADIUS@), 0.0, 1.0);
    }
  }
  return rate;
}

// ...and it drives the water on, out along the beam.
fn milk_jet(p: vec2f, u: vec2f) -> vec2f {
  var result = u;
  for (var b = 0u; b < BREASTS; b += 1u) {
    let flow = breast_flow(b);
    if (flow <= 0.0) { continue; }
    let dir = breast_nipple_dir(b);
    let rel = wrap_delta(p - breast_nipple_tip(b));
    let along = dot(rel, dir);
    let side = dot(rel, vec2f(-dir.y, dir.x));
    if (along >= -0.01 && along <= @BREAST_BEAM@) {
      let k = clamp(1.0 - abs(side) / (1.6 * @BREAST_NIPPLE_RADIUS@), 0.0, 1.0);
      result += (dir * (@BREAST_BEAM_SPEED@ * flow * (0.4 + 0.8 * breast_beat(b))) - result) * (0.6 * k * k);
    }
  }
  return result;
}
`,Y0=`// The breast, seen from the side, drawn over the pond: the skin, lit from above and a little to the left, darker at the rim, with a gloss; the areola on it, and the nipple,
// a dark red rod with a rounded end, standing out of it.
fn breast_capsule(p: vec2f, a: vec2f, b: vec2f) -> f32 {
  let pa = p - a;
  let ba = b - a;
  let h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.000001), 0.0, 1.0);
  return length(pa - ba * h);
}

fn breast_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  var result = base;
  for (var b = 0u; b < BREASTS_DRAWN; b += 1u) {
    let rel = wrap_delta(p - breast_centre());
    if (abs(rel.x) > @BREAST_RADIUS@ * 1.15 + @BREAST_NIPPLE_LENGTH@ || rel.y > @BREAST_HEIGHT@ * 1.2 + @BREAST_NIPPLE_LENGTH@ || rel.y < -@BREAST_HEIGHT@) { continue; }
    let hit = breast_nearest(b, p);
    let cover = smoothstep(px, -px, hit.x);
    var skin_cover = cover;
    if (cover > 0.0) {
      let l = vec2f(rel.x / @BREAST_RADIUS@, rel.y / @BREAST_HEIGHT@);
      let depth = smoothstep(0.0, 0.6 * @BREAST_HEIGHT@, -hit.x);
      var skin = mix(vec3f(0.78, 0.55, 0.50), vec3f(0.96, 0.78, 0.70), depth);
      skin *= 0.88 + 0.16 * clamp(0.3 + 0.5 * l.y - 0.2 * l.x, -0.5, 1.0);
      skin += vec3f(0.12) * smoothstep(0.4, 0.0, length(l - vec2f(-0.35, 0.55)));
      skin = mix(vec3f(0.45, 0.27, 0.25), skin, smoothstep(0.0, 4.0 * px, -hit.x));
      result = mix(result, skin, cover);
    }
    // the areola: a darker disc on the skin round the nipple's foot
    let foot = breast_nipple_base(b);
    let from_foot = length(wrap_delta(p - foot));
    result = mix(result, vec3f(0.72, 0.45, 0.42), 0.85 * skin_cover * smoothstep(px, -px, from_foot - @BREAST_AREOLA@ * @BREAST_NIPPLE_RADIUS@));
    // the nipple: a rod from its foot (a little inside the skin) to its end
    let nd = breast_nipple_dir(b);
    let tip = breast_nipple_tip(b);
    let start = wrap_delta(foot - nd * (0.5 * @BREAST_NIPPLE_RADIUS@) - p);
    let end = wrap_delta(tip - p);
    let rod = breast_capsule(vec2f(0.0), start, end) - @BREAST_NIPPLE_RADIUS@;
    let rod_cover = smoothstep(px, -px, rod);
    if (rod_cover > 0.0) {
      let along = clamp(dot(wrap_delta(p - foot), nd) / max(@BREAST_NIPPLE_LENGTH@, 0.0001), 0.0, 1.0);
      let side = dot(wrap_delta(p - foot), vec2f(-nd.y, nd.x)) / @BREAST_NIPPLE_RADIUS@;
      var col = mix(vec3f(0.55, 0.34, 0.33), vec3f(0.38, 0.22, 0.22), along);
      col += vec3f(0.14) * smoothstep(0.7, 0.0, abs(side + 0.35)) * (1.0 - 0.5 * along);
      col = mix(vec3f(0.25, 0.14, 0.14), col, smoothstep(0.0, 3.0 * px, -rod));
      result = mix(result, col, rod_cover);
    }
  }
  return result;
}
`,se={side:1.28,up:1.3,size:.23,openFrom:.4,openTo:.2,blinkEvery:4.2,blinkSeconds:.2,rollSeconds:7,flutterSeconds:5,rampSeconds:.25,lowerSeconds:.65,rolledIrisAbove:.16,droop:.15,droopRate:2,lowerLidLift:.12,upperLidLift:.12,rolledBlinkEvery:.12,rolledBlinkSeconds:.072,slowSeconds:1.5,slowBlinkEvery:.3,slowBlinkSeconds:.12,irisSink:.12},J0={TUBE_EYE_SIDE:se.side,TUBE_EYE_UP:se.up,TUBE_EYE_SIZE:se.size,TUBE_EYE_OPEN_FROM:se.openFrom,TUBE_EYE_OPEN_TO:se.openTo,TUBE_EYE_BLINK_EVERY:se.blinkEvery,TUBE_EYE_BLINK_SECONDS:se.blinkSeconds,TUBE_EYE_LOWER_RAMP:se.lowerSeconds,TUBE_EYE_ROLL_SECONDS:se.rollSeconds,TUBE_EYE_FLUTTER_SECONDS:se.flutterSeconds,TUBE_EYE_RAMP:se.rampSeconds,TUBE_EYE_DROOP:se.droop,TUBE_EYE_DROOP_RATE:se.droopRate,TUBE_EYE_IRIS_ABOVE:se.rolledIrisAbove,TUBE_EYE_LOWER_LIFT:se.lowerLidLift,TUBE_EYE_UPPER_LIFT:se.upperLidLift,TUBE_EYE_ROLLED_BLINK_EVERY:se.rolledBlinkEvery,TUBE_EYE_ROLLED_BLINK_SECONDS:se.rolledBlinkSeconds,TUBE_EYE_SLOW_SECONDS:se.slowSeconds,TUBE_EYE_SLOW_BLINK_EVERY:se.slowBlinkEvery,TUBE_EYE_SLOW_BLINK_SECONDS:se.slowBlinkSeconds,TUBE_EYE_IRIS_SINK:se.irisSink},K0=`// The eyes of a tube, in the sand on either side of the cavity at its end, drawn only for the tube that the player's worm is in. Human eyes in shape, almond, a golden iris round a black pupil, the lids made up with green shadow and a wing of liner, and bimbo lashes: very long, thick, well curled. Shut at first.
// As the worm comes down to them they open, as they come into view, and both look at it, and every few seconds they blink. How open they are comes from how far above them the worm is.

fn eye_segment(p: vec2f, a: vec2f, b: vec2f) -> f32 {
  let pa = p - a;
  let ba = b - a;
  let h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.000001), 0.0, 1.0);
  return length(pa - ba * h);
}

// How far u is from a smooth curl, an arc of a circle: it starts at \`root\` going the way \`heading\` says, and turns by \`bend\` radians (either way) in all, over the length \`size\`.
// x: the distance to the arc, y: how far along it the nearest place is, 0 at the root to 1 at the tip.
fn eye_curl(u: vec2f, root: vec2f, heading: f32, bend: f32, size: f32) -> vec2f {
  let curvature = bend / size;
  let normal = vec2f(-sin(heading), cos(heading));
  let centre = root + normal / curvature;
  let radius = abs(1.0 / curvature);
  let w = u - centre;
  // the angle of the root as seen from the centre, and how far round the arc goes from there (in the way it turns)
  let start = heading + select(1.5707963, -1.5707963, bend > 0.0);
  var rel = atan2(w.y, w.x) - start;
  rel = rel - 6.2831853 * floor((rel + 3.1415927) / 6.2831853);
  let along = rel / bend;
  if (along >= 0.0 && along <= 1.0) { return vec2f(abs(length(w) - radius), along); }
  let tip = centre + vec2f(cos(start + bend), sin(start + bend)) * radius;
  let to_root = length(u - root);
  let to_tip = length(u - tip);
  return select(vec2f(to_tip, 1.0), vec2f(to_root, 0.0), to_root < to_tip);
}

// Whether the player's worm (the first) is in tube i now: its head is down the tube.
fn tube_has_player(i: u32) -> bool {
  if (tube_is_fatty(i)) { return false; }
  let a = TUBE_A[i];
  let head = tube_frame(i, pts[WORM_START].xy);
  let s = (tube_top(i) - head.y) / a.y;
  let axis = a.x + TUBE_B[i].x * sin(2.4 * clamp(s, 0.0, 1.0));
  // (and for a little after it has left by the mouth, so that the eyes are not taken away from the screen at the moment the head is out)
  return s > -0.35 && s < 1.4 && abs(wrap_dx(head.x - axis)) < a.w + 0.05;
}

// x: how far open (0 to 1) by how far above the eyes the player's worm's head is (shut while it is far, opening as the eyes come into view, wide open when it is near and
// when it is lower); yz: where its head is; w: 1 if it is in the tube.
fn tube_eye_state(i: u32) -> vec4f {
  let a = TUBE_A[i];
  let head = pts[WORM_START].xy;
  // (how high above the eyes the head is, along the tube's own up, which leans with it)
  let eyes_y = tube_top(i) - a.y + @TUBE_EYE_UP@ * a.w;
  let found = select(0.0, 1.0, tube_has_player(i));
  // (a worm that is swimming up and out is seen off: the eyes stay open longer, till they are about to go off the bottom of the screen, as they were open when it came down to them; so they close later by the
  // speed the head goes up the tube with, as far as the view goes)
  let rising = smoothstep(0.0, 0.15, tube_local_dir(i, pts[WORM_START].zw).y);
  // (and a worm that is swimming down into it is seen in: they open earlier, when it is farther above them, so that they are already open as it comes into the tube)
  let falling = smoothstep(0.0, 0.15, -tube_local_dir(i, pts[WORM_START].zw).y);
  let close_to = @TUBE_EYE_OPEN_TO@ + 0.2 * rising + 0.18 * falling;
  let close_from = @TUBE_EYE_OPEN_FROM@ + 0.2 * rising + 0.18 * falling;
  return vec4f((1.0 - smoothstep(close_to, close_from, tube_frame(i, head).y - eyes_y)) * found, head, found);
}

// Only the eyes of the tube the player is in are drawn, and drawn last, over everything, after the light, so that no night nor depth hides them.
fn tube_eyes_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  var col = base;
  for (var i = 0u; i < TUBES; i += 1u) {
    if (!tube_has_player(i)) { continue; }
    let a = TUBE_A[i];
    let r = a.w;
    let chamber = tube_chamber(i);
    let W = @TUBE_EYE_SIZE@ * r;
    // (the eyes sit in the tube's own frame: on a leaning tube they lean with it)
    let around = tube_local_dir(i, wrap_delta(p - chamber));
    if (abs(around.x) > @TUBE_EYE_SIDE@ * r + 3.4 * W || abs(around.y - @TUBE_EYE_UP@ * r) > 3.6 * W) { continue; }
    let state = tube_eye_state(i);
    // the blink: both eyes together, each tube out of step with the others: the lid wipes down and up again quickly
    // (and when a squirt has just made the tube pregnant, for the first seconds the eyes are rolled back: roll is how much, 0 to 1; and for longer they blink
    // quickly: flutter says when; since is how many seconds ago it was, 1000 if the tube is not pregnant)
    let since = body[TUBE_GLOW_BASE + i].z;
    let pregnant = body[TUBE_GLOW_BASE + i].w;
    let roll = smoothstep(0.0, @TUBE_EYE_RAMP@, since) * (1.0 - smoothstep(@TUBE_EYE_ROLL_SECONDS@, @TUBE_EYE_ROLL_SECONDS@ + @TUBE_EYE_LOWER_RAMP@, since));
    let fluttering = since < @TUBE_EYE_FLUTTER_SECONDS@;
    // (and for the last of those seconds it slows: the blinks come further apart and last longer, and the irises sink a little back)
    let slowing = fluttering && since > @TUBE_EYE_FLUTTER_SECONDS@ - @TUBE_EYE_SLOW_SECONDS@;
    let every = select(select(@TUBE_EYE_BLINK_EVERY@, @TUBE_EYE_ROLLED_BLINK_EVERY@, fluttering), @TUBE_EYE_SLOW_BLINK_EVERY@, slowing);
    let blink_seconds = select(select(@TUBE_EYE_BLINK_SECONDS@, @TUBE_EYE_ROLLED_BLINK_SECONDS@, fluttering), @TUBE_EYE_SLOW_BLINK_SECONDS@, slowing);
    let sink = smoothstep(@TUBE_EYE_FLUTTER_SECONDS@ - @TUBE_EYE_SLOW_SECONDS@, @TUBE_EYE_FLUTTER_SECONDS@, since) * @TUBE_EYE_IRIS_SINK@;
    // (the quick blinks come on a beat. The usual blinks do not: each of them falls somewhere in its own stretch of time, and now and then it is followed by a second, quick one)
    let eye_time = params.time + f32(i) * 1.7;
    let beat = fract(eye_time / every) * every;
    let cycle = floor(eye_time / every);
    let luck = fract(sin(cycle * 12.9898 + f32(i) * 78.233) * 43758.5453);
    let luck2 = fract(luck * 7.31 + 0.17);
    let started = beat - (0.1 + 0.8 * luck) * (every - 2.0 * blink_seconds);
    let into = select(started / blink_seconds, beat / blink_seconds, fluttering);
    let into_again = into - 1.7;
    var blink = select(0.0, sin(3.1415927 * into), into >= 0.0 && into < 1.0);
    if (!fluttering && luck2 < 0.3 && into_again >= 0.0 && into_again < 1.0) { blink = sin(3.1415927 * into_again); }
    // (after the quick blinking, for a while they are rolled back and still: no blink, no sway, no trembling)
    if (since >= @TUBE_EYE_FLUTTER_SECONDS@ && since < @TUBE_EYE_ROLL_SECONDS@ + @TUBE_EYE_LOWER_RAMP@) { blink = 0.0; }
    // Every twenty seconds or so, each tube (out of step with the others) looks straight out of the screen, at whoever is playing: it comes off the worm quickly, looks for a second and a half or two, blinks
    // once or twice, and goes back to the worm. (Not while it is pregnant: its eyes are doing something else then.) \`stare\` is how much it is looking out, 0 to 1.
    let calm = since >= @TUBE_EYE_ROLL_SECONDS@ + @TUBE_EYE_LOWER_RAMP@;
    let stare_time = params.time + f32(i) * 11.3;
    let stare_cycle = floor(stare_time / 20.0);
    let stare_luck = fract(sin(stare_cycle * 41.7 + f32(i) * 19.1) * 43758.5453);
    let stare_into = stare_time - stare_cycle * 20.0 - (2.0 + 14.0 * stare_luck);
    var stare = smoothstep(0.0, 0.15, stare_into) * (1.0 - smoothstep(1.6, 1.8, stare_into));
    if (!calm) { stare = 0.0; }
    if (stare > 0.0) {
      let first_blink = select(0.0, sin(3.1415927 * (stare_into - 0.5) / 0.22), stare_into > 0.5 && stare_into < 0.72);
      let second_blink = select(0.0, sin(3.1415927 * (stare_into - 1.05) / 0.22), stare_luck > 0.5 && stare_into > 1.05 && stare_into < 1.27);
      blink = max(blink, max(first_blink, second_blink));
    }
    let moving = 1.0 - smoothstep(@TUBE_EYE_FLUTTER_SECONDS@ - 0.3, @TUBE_EYE_FLUTTER_SECONDS@, since);
    // (and in the still part, after a pause, two single shakes of the eyes, one a little after the other: one swing to one side and back each)
    var single = 0.0;
    for (var n = 0u; n < 2u; n += 1u) {
      let into_shake = (since - @TUBE_EYE_FLUTTER_SECONDS@ - 0.5 - 0.7 * f32(n)) / 0.16;
      if (into_shake >= 0.0 && into_shake < 1.0) { single = sin(6.2831853 * into_shake) * sin(3.1415927 * into_shake); }
    }
    let open = state.x * (1.0 - blink);
    let e = px / W;
    for (var k = 0u; k < 2u; k += 1u) {
      let side = select(1.0, -1.0, k == 0u);
      // (while the eyes are rolled back and blinking quickly, the eyes themselves sway a little left and right, both together, with the tube's own sideways)
      let sway = W * roll * (0.08 * moving * sin(params.time * 50.27 + 1.7 * f32(i)) + 0.16 * single);
      let centre = chamber + tube_world_dir(i, vec2f(side * @TUBE_EYE_SIDE@ * r + sway, @TUBE_EYE_UP@ * r));
      let d = tube_local_dir(i, wrap_delta(p - centre));
      // the eye's own frame, in half-widths of the eye: x along it with the outer corner at +x, y up
      // (the eyes are always drawn the right way up, with their lower lid nearer the bottom of the screen: in a tube that is upside down the picture of an eye is turned over, top to bottom, and not turned round, so that the outer corner is still on the outside; the way it looks, which is worked out in the tube's frame, is turned over with it)
      let flip = select(1.0, -1.0, tube_world_dir(i, vec2f(0.0, 1.0)).y < 0.0);
      let u = vec2f(d.x * side, d.y * flip) / W;
      if (abs(u.x) > 3.4 || abs(u.y) > 3.6) { continue; }
      // the corner on the outside is a little higher: the eye is slanted
      let yy = u.y - 0.14 * u.x;
      let lens = 1.0 - u.x * u.x;
      // (rolled back: both lids lift a little, the lower one so that the eye is a little narrower from below, the upper one so that it is a little more open)
      // (and after that, all through the pregnancy, the upper lid is a little lowered)
      let up_height = 0.62 + @TUBE_EYE_UPPER_LIFT@ * roll - @TUBE_EYE_DROOP@ * pregnant * (1.0 - roll);
      let down_height = max(0.38 * (0.3 + 0.7 * open) - @TUBE_EYE_LOWER_LIFT@ * roll, 0.03);
      let lid_up = up_height * lens * open;
      let lid_down = down_height * lens;

      // the socket: the skin of the tube round the eye, in the colour of its tissue, softly lit from above
      let socket = 1.0 - length((u - vec2f(0.1, 0.12)) / vec2f(1.6, 1.15));
      let skin_tone = mix(vec3f(0.60, 0.30, 0.36), vec3f(0.88, 0.56, 0.58), clamp(0.5 + 0.35 * u.y, 0.0, 1.0));
      col = mix(col, skin_tone, smoothstep(0.0, 0.18, socket) * 0.95);
      // the eyeshadow: a wide soft cloud of leathery salad green over the lid, darker towards the crease, and a little lighter under the eye
      let cloud = 1.0 - length((u - vec2f(0.2, 0.85)) / vec2f(1.9, 1.55));
      let crease = smoothstep(0.1, 0.9, cloud);
      col = mix(col, mix(vec3f(0.50, 0.66, 0.36), vec3f(0.26, 0.42, 0.24), crease), smoothstep(0.0, 0.7, cloud) * 0.78 * smoothstep(-0.2, 0.2, yy + 0.25));
      let under = 1.0 - length((u - vec2f(0.0, -0.42)) / vec2f(1.25, 0.5));
      col = mix(col, vec3f(0.58, 0.72, 0.42), smoothstep(0.0, 0.8, under) * 0.35);

      // the eye itself, an almond between the lids
      let edge = max(yy - lid_up, -lid_down - yy);
      let opening = smoothstep(e, -e, max(edge, -lens));
      if (opening > 0.0) {
        let height = max(lid_up + lid_down, 0.001);
        // the lid shades the top of the eye
        let shade = mix(0.5, 1.0, smoothstep(0.0, 0.55, (lid_up - yy) / height));
        var eye_colour = vec3f(0.95, 0.94, 0.86) * shade;
        // rolled back, the whites below the iris show small red veins: thin wavy lines that run up from the lower lid, each with a finer one branching off it, fading out as they go up
        if (roll > 0.0) {
          var vein = 0.0;
          for (var n = 0u; n < 6u; n += 1u) {
            let nf = f32(n);
            let x0 = (nf - 2.5) * 0.36 + 0.07 * sin(nf * 5.3 + side);
            let lean = 0.35 * sin(nf * 2.1 + 1.0);
            let climb = clamp(u.y + 0.3, 0.0, 1.0);
            let line_x = x0 + lean * climb + 0.06 * sin(u.y * 17.0 + nf * 3.7);
            let branch_x = line_x + (0.1 + 0.05 * sin(nf)) * climb * select(1.0, -1.0, n % 2u == 0u) + 0.03 * sin(u.y * 29.0 + nf);
            let thick = 0.022 + 0.01 * (1.0 - climb);
            let main_line = smoothstep(thick + e, thick - e, abs(u.x - line_x));
            let branch = smoothstep(0.012 + e, 0.012 - e, abs(u.x - branch_x)) * smoothstep(-0.25, 0.05, u.y);
            vein = max(vein, max(main_line, 0.8 * branch) * (1.0 - smoothstep(-0.05, 0.28 + 0.1 * sin(nf * 4.0), u.y)));
          }
          eye_colour = mix(eye_colour, vec3f(0.72, 0.14, 0.18) * shade, 0.6 * vein * smoothstep(0.0, 1.0, roll));
        }
        // where it looks: towards the worm's head
        var way = vec2f(0.0, -0.25);
        var near = 0.0;
        if (state.w > 0.5) {
          let to_worm = wrap_delta(state.yz - centre);
          way = normalize(tube_local_dir(i, to_worm) + vec2f(0.000001, 0.0));
          // (the nearer the worm, the more the eyes cross: each looks at it from its own place, and the eyes are far apart for how little the irises can move, so the direction is exaggerated)
          near = 1.0 - smoothstep(0.15, 0.7, length(to_worm));
        }
        // (rolled back, the iris is up at the upper lid: its middle a little above the lid's edge, so that the pupil only just shows and the iris is seen under the lid, and it trembles a little)
        // (the irises go as far to the inner corner as they can, to look at it, and no further than the eye allows)
        let gain = mix(1.6, 2.6, near);
        // (as the worm swims away and the eyes close, they uncross: how much they are turned to it goes with how open they are, and shut they look straight ahead)
        let attention = smoothstep(0.0, 0.9, state.x);
        let iris_looking = clamp(vec2f(way.x * side * gain, way.y * 0.6) * vec2f(0.4, 0.3), vec2f(-0.46, -0.24), vec2f(0.46, 0.24)) * attention;
        let iris_rolled = vec2f(0.03 * moving * sin(params.time * 37.0 + side), (up_height + @TUBE_EYE_IRIS_ABOVE@ - sink) * lens);
        // (looking out of the screen, at the player, who is in front of the middle of it: an eye that is on the left of the screen looks a little to the right, one that is high up looks a little down, and so on, so that it
        // is the player's eyes it looks into, wherever it is; the middle of the screen is straight ahead)
        let on_screen = wrap_delta(centre - camera_now()) / (0.5 * params.view);
        let towards_player = tube_local_dir(i, -on_screen);
        // (only a little: the iris is in the middle of the eye, which is looking out of the screen, and the turn is slight, enough that it still looks into the player's eyes; much more and it looks at the worm in the middle of the screen)
        // (and the player is near the screen: the eyes are turned a little in, towards each other, as eyes are that look at something near; x is positive outwards in the eye's own frame)
        let stare_iris = clamp(vec2f(towards_player.x * side * 0.08 - 0.07, towards_player.y * 0.06 + 0.02), vec2f(-0.21, -0.1), vec2f(0.14, 0.1));
        let iris_at = vec2f(1.0, flip) * mix(mix(iris_looking, stare_iris, stare), iris_rolled, smoothstep(0.0, 1.0, roll));
        let from_iris = length(u - iris_at);
        // the iris: gold, streaked with silver that runs out from the pupil, darker at the rim and round the pupil
        let angle = atan2(u.y - iris_at.y, u.x - iris_at.x);
        let streak = 0.5 + 0.5 * sin(angle * 20.0 + 2.0 * sin(angle * 5.0));
        var iris_colour = mix(vec3f(0.78, 0.58, 0.16), vec3f(0.94, 0.90, 0.72), streak * 0.55);
        iris_colour = mix(iris_colour * 0.55, iris_colour, smoothstep(0.16, 0.38, from_iris));
        iris_colour = mix(iris_colour, vec3f(0.20, 0.14, 0.06), smoothstep(0.36, 0.5, from_iris));
        eye_colour = mix(eye_colour, iris_colour * shade, smoothstep(0.5 + e, 0.5 - e, from_iris));
        eye_colour = mix(eye_colour, vec3f(0.01, 0.01, 0.01), smoothstep(0.2 + e, 0.2 - e, from_iris));
        eye_colour += vec3f(0.9) * smoothstep(0.1, 0.0, length(u - iris_at - vec2f(-0.14, 0.17))) * 0.9;
        col = mix(col, eye_colour, opening);
      }

      // the liner along the upper lid, dark, thicker towards the outer corner, and a wing at the outer corner, flicked up
      let liner = smoothstep(0.1 + e, 0.05, abs(yy - lid_up) - 0.04 * smoothstep(0.0, 1.0, u.x)) * smoothstep(0.0, 0.1, lens);
      col = mix(col, vec3f(0.06, 0.03, 0.05), liner * 0.95);
      let wing = eye_segment(u, vec2f(0.95, 0.19 + up_height * 0.0975 * open), vec2f(1.55, 0.5)) - mix(0.1, 0.02, smoothstep(0.0, 1.0, length(u - vec2f(0.95, 0.19)) / 0.75));
      col = mix(col, vec3f(0.06, 0.03, 0.05), smoothstep(e, -e, wing) * smoothstep(-0.1, 0.4, open + 0.2));

      // the lashes, bimbo lashes: a thick fan of very long ones along the upper lid and a few short ones under the eye, each curling up in one smooth arc, thick at the root
      // and fine at the tip, a deep plum colour that shows even on the dark sand; they ride the lids
      var lash_gap = 1000.0;
      var lash_at = 0.0;
      for (var n = 0u; n < 18u; n += 1u) {
        let top = n < 13u;
        let t = select((f32(n) - 13.0 + 0.5) / 5.0, (f32(n) + 0.5) / 13.0, top);
        let xl = select(-0.62 + 1.5 * t, -0.9 + 1.85 * t, top);
        let root_y = select(0.14 * xl - down_height * (1.0 - xl * xl), 0.14 * xl + up_height * (1.0 - xl * xl) * open, top);
        // pointing up and out: straight up at the inner corner, nearly sideways at the outer one (the lower ones down and out)
        let heading = select(-0.5 - 0.7 * t, 1.7 - 1.15 * t, top);
        let size = select(0.6 + 0.25 * sin(f32(n) * 3.1), (1.4 + 1.0 * smoothstep(0.0, 1.0, t)) * (0.92 + 0.08 * sin(f32(n) * 4.7)), top);
        // the curl: the upper ones turn up and back, the lower ones down and back
        let bend = select(-1.0, 1.6, top);
        let arc = eye_curl(u, vec2f(xl, root_y), heading, bend, size);
        let thick = mix(select(0.05, 0.1, top), 0.03, arc.y);
        let gap = arc.x - thick;
        if (gap < lash_gap) {
          lash_gap = gap;
          lash_at = arc.y;
        }
      }
      col = mix(col, mix(vec3f(0.17, 0.05, 0.12), vec3f(0.34, 0.14, 0.26), lash_at * 0.7), smoothstep(e, -e, lash_gap));
    }
  }
  return col;
}
`,Ot=["sky","algae","floor","fatty","platform","tube","clit","fur","hole","white","grit","microbes","runny","waste","crab","breast","worm","jelly","rib","walls","tails","organelle","bubbles","ball","light"];function Wa(n,e="skip"){const t=new URLSearchParams(n??"").get(e);if(!t)return 0;const a=t.split(",").map(s=>s.trim());return a.includes("all")?2**Ot.length-1:Ot.reduce((s,i,o)=>a.includes(i)?s+2**o:s,0)}const zi=Wa(globalThis.location?.search,"cut"),V0=`// The soft breasts of the fourth world, on the GPU (see JiggleGpu.ts, and JiggleBreast.ts, which this is the same as, and which the page keeps as a mirror to draw them from). Each breast is a body of nodes moved by
// position based dynamics in small steps: the mesh of the breast (three half rings), the crown of its areola, and the three of its nipple. It is in its own frame (x along the surface, y out of it, metres), put in the
// world by where it stands and which way it grows. One workgroup of one thread for each breast, serial, as the constraints are solved one after another; it goes in the same step as the worms, so that what
// touches what is moved by it in the same step and not a few frames after.
// Its block in the body data (JG_STRIDE of vec4): 0: where it stands (x, y), its angle, whether it has a nipple; 1: which way gravity pulls (x, y), how strong, how much it is damped; 2: the softness of the skin, the
// inside, the curve and the volume; 3: the softness of the crown, of the first and the second bone of the nipple, how much the nipple is damped more; 4: the pressure on the dome, the area at rest, the last shake taken,
// whether the nipple is sucked; 5: a shake to give (side speed, speed, its number); 6, 7: the pull of the sucking on the three vertices of the nipple; then the nodes (x, y, vx, vy).

const JG_CROWN: u32 = @JG_MESH@u;

var<private> jg_nd: array<vec4f, @JG_NODES@u>;
var<private> jg_before: array<vec2f, @JG_NODES@u>;
var<private> jg_touch: array<vec3f, 12>;
var<private> jg_n_touch: u32;
var<private> jg_shoves: array<vec4f, 16>;
var<private> jg_n_shoves: u32;
var<private> jg_press_goal: f32;
var<private> jg_pressed: f32;
var<private> jg_grads: array<vec2f, 17>;
var<private> jg_suck_force: array<vec2f, 3>;
// what the breast stands on and in, and what it is given (set once for each breast)
var<private> jg_origin: vec2f;
var<private> jg_cos: f32;
var<private> jg_sin: f32;
var<private> jg_down: vec4f;
var<private> jg_soft: vec4f;
var<private> jg_drive: vec4f;
var<private> jg_sucked: bool;
var<private> jg_beat: f32;
var<private> jg_lip: vec2f;
var<private> jg_finish: vec2f;
// the pull on the whole breast while it is sucked (towards the tail of the worm, along its first segment), an acceleration
var<private> jg_tail: vec2f;

fn jg_world(p: vec2f) -> vec2f {
  return jg_origin + vec2f(p.x * jg_cos - p.y * jg_sin, p.x * jg_sin + p.y * jg_cos) * @JG_UPM@;
}
fn jg_local(w: vec2f) -> vec2f {
  let d = wrap_delta(w - jg_origin) / @JG_UPM@;
  return vec2f(d.x * jg_cos + d.y * jg_sin, -d.x * jg_sin + d.y * jg_cos);
}
fn jg_local_vec(v: vec2f) -> vec2f {
  let d = v / @JG_UPM@;
  return vec2f(d.x * jg_cos + d.y * jg_sin, -d.x * jg_sin + d.y * jg_cos);
}

// 0 for a node that is fixed (the two ends of each ring of the mesh), 1 for the others.
fn jg_w(i: u32) -> f32 {
  if (i < @JG_MESH@u) {
    let j = i % (@JG_SEG@u + 1u);
    return select(1.0, 0.0, j == 0u || j == @JG_SEG@u);
  }
  return 1.0;
}

fn jg_pull(i: u32, to: vec2f, compliance: f32, h: f32) {
  let k = 1.0 / (1.0 + compliance / (h * h));
  jg_nd[i] = vec4f(jg_nd[i].xy + (to - jg_nd[i].xy) * k, jg_nd[i].zw);
}

fn jg_keep(a: u32, b: u32, length_: f32, compliance: f32, h: f32) {
  let d_ = jg_nd[b].xy - jg_nd[a].xy;
  let d = length(d_);
  let wa = jg_w(a);
  let wb = jg_w(b);
  if (d < 0.000000001 || wa + wb == 0.0) { return; }
  let k = (d - length_) / (wa + wb + compliance / (h * h));
  let u = d_ / d;
  jg_nd[a] = vec4f(jg_nd[a].xy + u * (wa * k), jg_nd[a].zw);
  jg_nd[b] = vec4f(jg_nd[b].xy - u * (wb * k), jg_nd[b].zw);
}

// The same with the first end fixed (the foot of the nipple, which is not moved by it).
fn jg_keep_root(root: vec2f, b: u32, length_: f32, compliance: f32, h: f32) {
  let d_ = jg_nd[b].xy - root;
  let d = length(d_);
  if (d < 0.000000001) { return; }
  let k = (d - length_) / (1.0 + compliance / (h * h));
  jg_nd[b] = vec4f(jg_nd[b].xy - d_ / d * k, jg_nd[b].zw);
}

fn jg_normal_at(i: u32) -> vec2f {
  let lo = select(i - 2u, 0u, i < 2u);
  let hi = min(@JG_SEG@u, i + 2u);
  let t = jg_nd[hi].xy - jg_nd[lo].xy;
  let l = max(length(t), 0.000000001);
  return vec2f(t.y, -t.x) / l;
}

fn jg_area() -> f32 {
  var sum = 0.0;
  for (var i = 0u; i <= @JG_SEG@u; i += 1u) {
    let a = jg_nd[i].xy;
    let b = jg_nd[(i + 1u) % (@JG_SEG@u + 1u)].xy;
    sum += a.x * b.y - b.x * a.y;
  }
  return sum * 0.5;
}

// The mesh: every link at its length, and the area inside the skin.
fn jg_body_constrain(h: f32, rest: f32) {
  for (var l = 0u; l < @JG_LINKS@u; l += 1u) {
    let k = body[JG_LINKS_BASE + l];
    let kind = u32(k.w + 0.5);
    let compliance = select(select(jg_soft.z, jg_soft.y, kind == 1u), jg_soft.x, kind == 0u);
    jg_keep(u32(k.x + 0.5), u32(k.y + 0.5), k.z, compliance, h);
  }
  let sign_ = select(1.0, sign(rest), rest != 0.0);
  let excess = jg_area() - rest;
  var weight = 0.0;
  let n = @JG_SEG@u + 1u;
  for (var i = 0u; i < n; i += 1u) {
    let prev = jg_nd[(i + n - 1u) % n].xy;
    let next = jg_nd[(i + 1u) % n].xy;
    let g = vec2f(0.5 * (next.y - prev.y), -0.5 * (next.x - prev.x));
    jg_grads[i] = g;
    weight += jg_w(i) * dot(g, g);
  }
  let lambda = (-sign_ * excess) / (weight + jg_soft.w / (h * h));
  for (var i = 0u; i < n; i += 1u) {
    jg_nd[i] = vec4f(jg_nd[i].xy + jg_grads[i] * (jg_w(i) * lambda * sign_), jg_nd[i].zw);
  }
}

fn jg_along(a: vec2f, b: vec2f) -> vec2f {
  let d = b - a;
  return d / max(length(d), 0.000000001);
}

// Turns \`to\` about \`from\` so that it is not turned from \`reference\` by more than the limit, either way.
fn jg_limit(from_: vec2f, to: u32, reference: vec2f) {
  let d = jg_nd[to].xy - from_;
  let l = length(d);
  if (l < 0.000000001) { return; }
  let turn = atan2(reference.x * d.y - reference.y * d.x, reference.x * d.x + reference.y * d.y);
  if (abs(turn) <= @JG_NIPPLE_TURN@) { return; }
  let base = atan2(reference.y, reference.x);
  let clamped = sign(turn) * @JG_NIPPLE_TURN@;
  jg_nd[to] = vec4f(from_ + vec2f(cos(base + clamped), sin(base + clamped)) * l, jg_nd[to].zw);
}

// A round thing that leans on a bone of the nipple is not to go into it: the light nipple gives way.
fn jg_keep_out(foot: vec2f, x: vec2f, radius: f32) {
  let reach = radius + @JG_NIPPLE_RADIUS@ * 0.6;
  // the first bone: its end is the only free one
  {
    let e = jg_nd[JG_CROWN + 1u].xy - foot;
    let t = clamp(dot(x - foot, e) / max(dot(e, e), 0.000000001), 0.0, 1.0);
    var dd = foot + e * t - x;
    let d = length(dd);
    if (d < reach) {
      if (d > 0.000000001) { dd = dd / d; } else { dd = vec2f(-e.y, e.x) / max(length(e), 0.000000001); }
      let k = t / (t * t + 0.04);
      jg_nd[JG_CROWN + 1u] = vec4f(jg_nd[JG_CROWN + 1u].xy + dd * (reach - d) * k, jg_nd[JG_CROWN + 1u].zw);
    }
  }
  for (var m = 0u; m < 2u; m += 1u) {
    let ia = JG_CROWN + 1u + m;
    let ib = ia + 1u;
    let a = jg_nd[ia].xy;
    let e = jg_nd[ib].xy - a;
    let t = clamp(dot(x - a, e) / max(dot(e, e), 0.000000001), 0.0, 1.0);
    var dd = a + e * t - x;
    let d = length(dd);
    if (d < reach) {
      if (d > 0.000000001) { dd = dd / d; } else { dd = vec2f(-e.y, e.x) / max(length(e), 0.000000001); }
      let push = dd * (reach - d);
      let scale = 1.0 / ((1.0 - t) * (1.0 - t) + t * t);
      jg_nd[ia] = vec4f(jg_nd[ia].xy + push * ((1.0 - t) * scale), jg_nd[ia].zw);
      jg_nd[ib] = vec4f(jg_nd[ib].xy + push * (t * scale), jg_nd[ib].zw);
    }
  }
}

// How far the skin of the breast is from a place, metres, negative inside.
fn jg_distance(p: vec2f) -> f32 {
  var best = 1000000.0;
  var inside = false;
  let n = @JG_SEG@u + 1u;
  for (var i = 0u; i < n; i += 1u) {
    let a = jg_nd[(i + n - 1u) % n].xy;
    let b = jg_nd[i].xy;
    let e = b - a;
    let t = clamp(dot(p - a, e) / max(dot(e, e), 0.000000001), 0.0, 1.0);
    best = min(best, length(p - a - e * t));
    if ((a.y > p.y) != (b.y > p.y) && p.x < e.x * (p.y - a.y) / (b.y - a.y) + a.x) { inside = !inside; }
  }
  return select(best, -best, inside);
}

fn jg_hit(at: vec2f, v: vec2f, weight: f32) {
  for (var i = 0u; i < @JG_NODES@u; i += 1u) {
    if (jg_w(i) == 0.0) { continue; }
    let k = exp(-dot(jg_nd[i].xy - at, jg_nd[i].xy - at) / 0.1225) * weight;
    jg_nd[i] = vec4f(jg_nd[i].xy, jg_nd[i].zw + v * k);
  }
}

fn jg_poke(at: vec2f, to: vec2f, speed: f32) {
  let d = to - at;
  let dir = d / max(length(d), 0.000000001);
  for (var i = 0u; i < @JG_NODES@u; i += 1u) {
    if (jg_w(i) == 0.0) { continue; }
    let k = exp(-dot(jg_nd[i].xy - at, jg_nd[i].xy - at) / 0.16);
    jg_nd[i] = vec4f(jg_nd[i].xy, jg_nd[i].zw + dir * (speed * k));
  }
}

fn jg_shove(at: vec2f, a: vec2f) {
  if (jg_n_shoves < 16u) {
    jg_shoves[jg_n_shoves] = vec4f(at, a);
    jg_n_shoves += 1u;
  }
}

// The worms' points against the breast, in the breast's frame: one that goes into it sets it going with its own speed, one that leans on it pushes it, and one on the nipple or the areola presses that.
fn jg_contact(b: u32, has_nipple: bool, sucked: bool, clit_held: bool) {
  let radius = @WORM_RADIUS@ / @JG_UPM@;
  var middle = vec2f(0.0);
  for (var i = 0u; i <= @JG_SEG@u; i += 1u) { middle += jg_nd[i].xy; }
  middle = middle / f32(@JG_SEG@u + 1u);
  let crown = jg_nd[JG_CROWN].xy;
  let normal = jg_normal_at(@JG_AT@u);
  let tip = jg_nd[JG_CROWN + 3u].xy;
  let head_dir = normalize(jg_local_vec(wrap_delta(pts[WORM_START].xy - pts[WORM_START + 1u].xy)) + vec2f(0.0000001, 0.0));
  let swimming = params.swim > 0.5;
  for (var ss = 0u; ss < WORMS; ss += 1u) {
    let count = worm_points(ss);
    for (var i = 0u; i < count; i += 1u) {
      let gp = ss * WORM_N + i;
      if (sucked && gp < 4u) { continue; }
      if (clit_held && gp < 7u) { continue; }
      let wp = pts[WORM_START + gp];
      let lp = jg_local(wp.xy);
      if (abs(lp.x) > 1.8 || lp.y > 2.0 || lp.y < -0.4) { continue; }
      let along = f32(i) / max(f32(count) - 1.0, 1.0);
      let mid = clamp((along - 0.6) / 0.4, 0.0, 1.0);
      let share = 1.0 - 0.88 * mid * mid * (3.0 - 2.0 * mid);
      var v = jg_local_vec(wp.zw);
      let to_middle = middle - lp;
      let away = max(length(to_middle), 0.000000001);
      if (swimming && gp < 2u && length(v) < @JG_HEAD_PUSH@) {
        if (dot(head_dir, to_middle) / away > 0.3) { v = head_dir * @JG_HEAD_PUSH@; }
      }
      // the nipple stands out of the skin, and what touches it is not near the skin: it gives way to it, by itself
      var stands = false;
      if (has_nipple) {
        let e = tip - crown;
        let t = clamp(dot(lp - crown, e) / max(dot(e, e), 0.000000001), 0.0, 1.0);
        if (length(crown + e * t - lp) < (@JG_NIPPLE_RADIUS@ * 0.6 + radius) * 1.3) {
          stands = true;
          if (jg_n_touch < 12u) {
            jg_touch[jg_n_touch] = vec3f(lp, radius);
            jg_n_touch += 1u;
          }
        }
      } else if (b == @JG_CLIT_BREAST@u) {
        let t = clamp(dot(lp - crown, normal), 0.0, @JG_ROD_LENGTH@);
        stands = length(crown + normal * t - lp) < @JG_ROD_THICKNESS@ + radius;
      }
      if (stands) {
        if (dot(v, to_middle) / away > 0.02) {
          jg_hit(crown, v, 0.35 * share);
          jg_shove(crown, v * (@JG_PUSH_RATE@ * share));
        }
        continue;
      }
      // on the dome of the areola: it is jg_pressed down a little, calmly, and nothing knocks it; a worm that swims into it goes on pushing the breast, smoothly
      let rel = lp - crown;
      let height = dot(rel, normal);
      let across = length(rel - normal * height);
      if (!(across > @JG_REACH@ + radius * 0.5 || height > radius * 1.8 || height < -@JG_RISE@ * 1.5)) {
        jg_press_goal = 1.0;
        if (dot(v, to_middle) / away > 0.05) { jg_shove(lp, v * (@JG_PUSH_RATE@ * share)); }
        continue;
      }
      let gap = jg_distance(lp);
      if (gap > radius * 1.6) { continue; }
      let pressing = dot(v, to_middle) / away;
      // a worm that rests against the skin, the head that pushes into it, dents it
      if (gap < radius * 1.15) {
        jg_poke(lp, middle, 0.5 * share);
        if (pressing > 0.05) { jg_shove(lp, v * (@JG_PUSH_RATE@ * share)); }
      }
      // only one that is going into it: one that is swimming along it, or away, does not knock it
      if (pressing > 0.05) { jg_hit(lp, v, 0.12 * share); }
    }
  }
}

fn jg_substep(h: f32, rest: f32) {
  for (var i = 0u; i < @JG_NODES@u; i += 1u) { jg_before[i] = jg_nd[i].xy; }
  let normal = jg_normal_at(@JG_AT@u);
  let anchor = jg_nd[@JG_AT@u].xy + normal * @JG_RISE@;
  let crown_now = jg_nd[JG_CROWN].xy;
  // what has the bones of the nipple in its tube draws them in, and the breast with it
  if (jg_sucked) {
    let b01 = clamp(jg_beat, 0.0, 1.0);
    let strength = @JG_SUCK_PULL@ * b01 * b01 * (3.0 - 2.0 * b01);
    let axis = jg_along(jg_lip, jg_finish);
    var react = vec2f(0.0);
    for (var k = 0u; k < 3u; k += 1u) {
      let i = JG_CROWN + 1u + k;
      let pull_v = jg_along(jg_nd[i].xy, jg_finish) * strength;
      let off = jg_nd[i].xy - jg_lip;
      let f = pull_v - (off - axis * dot(off, axis)) * @JG_SUCK_RAIL@;
      jg_nd[i] = vec4f(jg_nd[i].xy, jg_nd[i].zw + f * h);
      react += f / 3.0;
      jg_suck_force[k] = pull_v;
    }
    // the walls of the tube keep the middle line of its bones inside
    for (var k = 0u; k < 3u; k += 1u) {
      let i = JG_CROWN + 1u + k;
      let fix = jg_local_vec(sucker_wall_fix(jg_world(jg_nd[i].xy)));
      jg_nd[i] = vec4f(jg_nd[i].xy + fix * 0.7, jg_nd[i].zw);
    }
    for (var i = 0u; i < @JG_NODES@u; i += 1u) {
      if (jg_w(i) == 0.0) { continue; }
      let k = exp(-dot(jg_nd[i].xy - crown_now, jg_nd[i].xy - crown_now) / 0.25);
      jg_nd[i] = vec4f(jg_nd[i].xy, jg_nd[i].zw + react * (0.03 * k * h));
    }
  }
  // the worm is held to the base of what it holds, and is pushed back along its first segment towards its tail: what it is held by, the areola and the whole breast, is drawn after it
  if (dot(jg_tail, jg_tail) > 0.0) {
    for (var i = 0u; i < @JG_NODES@u; i += 1u) {
      if (jg_w(i) == 0.0) { continue; }
      let k = exp(-dot(jg_nd[i].xy - crown_now, jg_nd[i].xy - crown_now) / 1.0);
      jg_nd[i] = vec4f(jg_nd[i].xy, jg_nd[i].zw + jg_tail * (k * h));
    }
  }
  // what presses on it and goes on pressing pushes the nodes round the place
  for (var p = 0u; p < jg_n_shoves; p += 1u) {
    for (var i = 0u; i < @JG_NODES@u; i += 1u) {
      if (jg_w(i) == 0.0) { continue; }
      let k = exp(-dot(jg_nd[i].xy - jg_shoves[p].xy, jg_nd[i].xy - jg_shoves[p].xy) / 0.1225);
      jg_nd[i] = vec4f(jg_nd[i].xy, jg_nd[i].zw + jg_shoves[p].zw * (k * h));
    }
  }
  for (var i = 0u; i < @JG_NODES@u; i += 1u) {
    if (jg_w(i) == 0.0) { continue; }
    let extra = select(0.0, jg_drive.w, i > JG_CROWN);
    let slow = 1.0 / (1.0 + (jg_down.w + extra) * h);
    let v = (jg_nd[i].zw + jg_down.xy * (jg_down.z * h)) * slow;
    jg_nd[i] = vec4f(jg_nd[i].xy + v * h, v);
  }
  jg_body_constrain(h, rest);
  // the dome of the areola: its crown is held to the lower bone, which is fixed to the skin
  jg_pressed += (jg_press_goal - jg_pressed) * (1.0 - exp(-h / 0.08));
  let rest_at = anchor - normal * (@JG_RISE@ * @JG_PRESS_DEPTH@ * jg_pressed);
  jg_pull(JG_CROWN, rest_at, jg_drive.x, h);
  {
    let l_ = jg_nd[JG_CROWN].xy - rest_at;
    let l = length(l_);
    let reach = @JG_RISE@ * @JG_CROWN_REACH@;
    if (l > reach) { jg_nd[JG_CROWN] = vec4f(rest_at + l_ / l * reach, jg_nd[JG_CROWN].zw); }
  }
  // the nipple stands on the crown, on the way the skin faces
  let foot = jg_nd[JG_CROWN].xy;
  let longer = select(1.0, 1.0 + @JG_NIPPLE_SHOWN@ * clamp(jg_beat, 0.0, 1.0) * clamp(jg_beat, 0.0, 1.0) * (3.0 - 2.0 * clamp(jg_beat, 0.0, 1.0)), jg_sucked);
  let len0 = @JG_NIPPLE_LENGTH@ * @JG_NIPPLE_SHARE0@ * longer;
  let len1 = @JG_NIPPLE_LENGTH@ * @JG_NIPPLE_SHARE1@ * longer;
  let len2 = @JG_NIPPLE_LENGTH@ * @JG_NIPPLE_SHARE2@ * longer;
  jg_keep_root(foot, JG_CROWN + 1u, len0, jg_drive.y * 0.1, h);
  jg_keep(JG_CROWN + 1u, JG_CROWN + 2u, len1, jg_drive.z * 0.02, h);
  jg_keep(JG_CROWN + 2u, JG_CROWN + 3u, len2, jg_drive.z * 0.02, h);
  jg_pull(JG_CROWN + 1u, foot + normal * len0, select(jg_drive.y, jg_drive.z * 3.0, jg_sucked), h);
  let first = jg_along(foot, jg_nd[JG_CROWN + 1u].xy);
  jg_pull(JG_CROWN + 2u, jg_nd[JG_CROWN + 1u].xy + first * len1, jg_drive.z, h);
  let second = jg_along(jg_nd[JG_CROWN + 1u].xy, jg_nd[JG_CROWN + 2u].xy);
  jg_pull(JG_CROWN + 3u, jg_nd[JG_CROWN + 2u].xy + second * len2, jg_drive.z, h);
  jg_limit(foot, JG_CROWN + 1u, normal);
  jg_limit(jg_nd[JG_CROWN + 1u].xy, JG_CROWN + 2u, first);
  jg_limit(jg_nd[JG_CROWN + 2u].xy, JG_CROWN + 3u, jg_along(jg_nd[JG_CROWN + 1u].xy, jg_nd[JG_CROWN + 2u].xy));
  // what leans on it: the worm's point stays where it is, the light nipple gives way
  for (var t = 0u; t < jg_n_touch; t += 1u) { jg_keep_out(foot, jg_touch[t].xy, jg_touch[t].z); }
  for (var i = 0u; i < @JG_NODES@u; i += 1u) {
    if (jg_nd[i].y < 0.0) { jg_nd[i] = vec4f(jg_nd[i].x, 0.0, jg_nd[i].zw); }
    jg_nd[i] = vec4f(jg_nd[i].xy, select((jg_nd[i].xy - jg_before[i]) / h, vec2f(0.0), jg_w(i) == 0.0));
  }
}

// How far the skin is raised, at u of the way from the middle of the dome to its edge (-1 to 1): the curve of the drawn dome (see Areola.mound).
fn jg_mound(u: f32) -> f32 {
  let depth = @JG_RISE@ + @JG_SUNK@ + (@JG_REACH@ * @JG_REACH@) / (2.0 * @JG_HALF_WIDTH@);
  return max(0.0, depth * sqrt(max(0.0, 1.0 - u * u)) - (depth - @JG_RISE@));
}

var<private> jg_dm: array<vec2f, 80>;
var<private> jg_dn: u32;

// The ring of skin that keeps the worms out of the breast (48 points, the nipple's foot the 20th), with the mound of the areola in it: written to the breasts' buffer, in the world.
fn jg_ring(b: u32, has_nipple: bool, stretch: f32) {
  var along: array<f32, 17>;
  along[0] = 0.0;
  for (var k = 1u; k <= @JG_SEG@u; k += 1u) { along[k] = along[k - 1u] + length(jg_nd[k].xy - jg_nd[k - 1u].xy); }
  let centre = along[@JG_AT@u];
  let reach = @JG_REACH@;
  jg_dn = 0u;
  for (var k = 0u; k <= @JG_SEG@u; k += 1u) {
    if (along[k] < centre - reach) { jg_dm[jg_dn] = jg_nd[k].xy; jg_dn += 1u; }
  }
  let before_peak = jg_dn;
  for (var m = 0u; m <= @JG_DOME_STEPS@u; m += 1u) {
    let arc = centre - reach + 2.0 * reach * f32(m) / f32(@JG_DOME_STEPS@u);
    var k = 1u;
    while (k < @JG_SEG@u && along[k] < arc) { k += 1u; }
    let span = along[k] - along[k - 1u];
    let t = clamp((arc - along[k - 1u]) / select(1.0, span, span != 0.0), 0.0, 1.0);
    let n = normalize(mix(jg_normal_at(k - 1u), jg_normal_at(k), t) + vec2f(0.0000001, 0.0));
    let bump = jg_mound((arc - centre) / reach) * @JG_AREOLA_COLLISION@;
    jg_dm[jg_dn] = mix(jg_nd[k - 1u].xy, jg_nd[k].xy, t) + n * bump;
    jg_dn += 1u;
  }
  for (var k = 0u; k <= @JG_SEG@u; k += 1u) {
    if (along[k] > centre + reach) { jg_dm[jg_dn] = jg_nd[k].xy; jg_dn += 1u; }
  }
  let peak = before_peak + @JG_DOME_STEPS@u / 2u;
  var al: array<f32, 80>;
  al[0] = 0.0;
  for (var i = 1u; i < jg_dn; i += 1u) { al[i] = al[i - 1u] + length(jg_dm[i] - jg_dm[i - 1u]); }
  let total = al[jg_dn - 1u];
  let foot = al[peak];
  let out_base = BREAST_BASE + b * BREAST_VEC4;
  var first_pt = vec2f(0.0);
  var last_pt = vec2f(0.0);
  for (var k = 0u; k < 40u; k += 1u) {
    let u = select(foot + (f32(k) - 20.0) / 19.0 * (total - foot), f32(k) / 20.0 * foot, k <= 20u);
    var i = 1u;
    while (i < jg_dn - 1u && al[i] < u) { i += 1u; }
    let span = al[i] - al[i - 1u];
    let t = clamp((u - al[i - 1u]) / select(1.0, span, span != 0.0), 0.0, 1.0);
    var p = mix(jg_dm[i - 1u], jg_dm[i], t);
    if (k == 0u) { first_pt = p; }
    if (k == 39u) { last_pt = p; }
    body[out_base + 1u + k] = vec4f(jg_world(p), 0.0, 0.0);
  }
  for (var m = 1u; m <= 8u; m += 1u) {
    let p = vec2f(last_pt.x + (first_pt.x - last_pt.x) * f32(m) / 9.0, 0.0);
    body[out_base + 40u + m] = vec4f(jg_world(p), 0.0, 0.0);
  }
  // (the point of the ring that the nipple stands on is where its foot is, the crown of the areola: it is what a sucker is snapped to)
  if (has_nipple) { body[out_base + 1u + BREAST_NIPPLE_AT] = vec4f(jg_world(jg_nd[JG_CROWN].xy), 0.0, 0.0); }
  let axis_dir = jg_nd[JG_CROWN + 1u].xy - jg_nd[JG_CROWN].xy;
  body[out_base] = vec4f(0.0, 0.0, atan2(jg_sin * axis_dir.x + jg_cos * axis_dir.y, jg_cos * axis_dir.x - jg_sin * axis_dir.y), stretch);
}

@compute @workgroup_size(1)
fn jiggle_update(@builtin(workgroup_id) wid: vec3u) {
  let b = wid.x;
  if (b >= BREASTS) { return; }
  let hb = JIGGLE_BASE + b * @JG_STRIDE@u;
  let frame = body[hb];
  jg_origin = frame.xy;
  jg_cos = cos(frame.z);
  jg_sin = sin(frame.z);
  let has_nipple = frame.w > 0.5;
  jg_down = body[hb + 1u];
  jg_soft = body[hb + 2u];
  jg_drive = body[hb + 3u];
  var state = body[hb + 4u];
  let kick = body[hb + 5u];
  for (var i = 0u; i < @JG_NODES@u; i += 1u) { jg_nd[i] = body[hb + @JG_HEADER@u + i]; }
  jg_pressed = state.x;
  // a shake that was asked for: all of it thrown towards its base and to a side
  if (kick.z != state.z) {
    state.z = kick.z;
    for (var i = 0u; i < @JG_NODES@u; i += 1u) {
      if (jg_w(i) == 0.0) { continue; }
      let r = fract(sin(f32(i) * 12.9898 + kick.z) * 43758.5453);
      jg_nd[i] = vec4f(jg_nd[i].xy, jg_nd[i].z + kick.x * (0.5 + jg_nd[i].y), jg_nd[i].w - kick.y * 0.8 * (0.5 + 0.5 * r) * jg_nd[i].y);
    }
  }
  // what the sucker has hold of, and the two points of its tube
  let held = body[SUCKER_BASE];
  jg_sucked = has_nipple && held.x > 0.5 && held.x < 1.5 && u32(held.y + 0.5) == b;
  let clit_held = held.x > 1.5 && b == @JG_CLIT_BREAST@u;
  jg_beat = 0.5 + 0.5 * held.z;
  jg_lip = jg_local(sucker_lip());
  jg_finish = jg_local(sucker_tube_end());
  jg_n_touch = 0u;
  jg_n_shoves = 0u;
  jg_press_goal = 0.0;
  jg_suck_force[0] = vec2f(0.0);
  jg_suck_force[1] = vec2f(0.0);
  jg_suck_force[2] = vec2f(0.0);
  // (it draws the breast after it while the pull is on, whether it has the nipple or the clit)
  jg_tail = vec2f(0.0);
  if ((jg_sucked || clit_held) && params.suck > 0.5) {
    let b01 = clamp(jg_beat, 0.0, 1.0);
    jg_tail = jg_local_vec(wrap_delta(pts[WORM_START + 1u].xy - pts[WORM_START].xy));
    jg_tail = jg_tail / max(length(jg_tail), 0.000000001) * (@JG_SUCK_TAIL@ * b01 * b01 * (3.0 - 2.0 * b01));
  }
  jg_contact(b, has_nipple, jg_sucked, clit_held);
  let h = DT / f32(@JG_SUBSTEPS@u);
  for (var step = 0u; step < @JG_SUBSTEPS@u; step += 1u) { jg_substep(h, state.y); }
  for (var i = 0u; i < @JG_NODES@u; i += 1u) { body[hb + @JG_HEADER@u + i] = jg_nd[i]; }
  state.x = jg_pressed;
  state.w = select(0.0, 1.0, jg_sucked);
  body[hb + 4u] = state;
  body[hb + 6u] = vec4f(jg_suck_force[0], jg_suck_force[1]);
  body[hb + 7u] = vec4f(jg_suck_force[2], 0.0, 0.0);
  var stretch = 1.0;
  if (jg_sucked) {
    let bones = length(jg_nd[JG_CROWN + 1u].xy - jg_nd[JG_CROWN].xy) + length(jg_nd[JG_CROWN + 2u].xy - jg_nd[JG_CROWN + 1u].xy) + length(jg_nd[JG_CROWN + 3u].xy - jg_nd[JG_CROWN + 2u].xy);
    stretch = clamp(bones / @JG_NIPPLE_LENGTH@, 1.0, 1.0 + @JG_NIPPLE_SHOWN@);
  }
  jg_ring(b, has_nipple, stretch);
}
`,$0=`// Where the soft breasts of the fourth world are in the body data (see jiggle.wgsl, which moves them), and where the tip of a nipple is, for what looks for it.
const JIGGLE_BASE: u32 = FATTY_POSE_BASE + FUR_FATTIES * FATTY_POSE_VEC4;
const JG_LINKS_BASE: u32 = JIGGLE_BASE + BREASTS * @JG_STRIDE@u;

// Whether breast b has a nipple (the one that has a clit on its areola has not: the rod of the nipple that its body still has is not there for the worms).
fn jiggle_has_nipple(b: u32) -> bool {
  return body[JIGGLE_BASE + b * @JG_STRIDE@u].w > 0.5;
}

// The tip of the nipple of breast b, in the world.
fn jiggle_tip(b: u32) -> vec2f {
  let hb = JIGGLE_BASE + b * @JG_STRIDE@u;
  let frame = body[hb];
  let c = cos(frame.z);
  let s = sin(frame.z);
  let p = body[hb + @JG_HEADER@u + @JG_MESH@u + 3u].xy;
  return frame.xy + vec2f(p.x * c - p.y * s, p.x * s + p.y * c) * @JG_UPM@;
}
`,X0=`fn crab_capsule(p: vec2f, a: vec2f, b: vec2f, r: f32) -> f32 {
  let pa = p - a;
  let ba = b - a;
  let h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.000001), 0.0, 1.0);
  return length(pa - ba * h) - r;
}

// The hermit crabs. Seen in the crab's own frame, x ahead, y up, in units of its radius, with the floor
// under its feet. Out of the shell it has a body, legs that walk, eyes and a big claw; pulled in, only the shell is
// left, and it is a stone.
fn crab_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  var result = base;
  let S = @CRAB_RADIUS@;
  let e = px / S;
  for (var c = 0u; c < CRABS; c += 1u) {
    let b = CRAB_BASE + CRAB_VEC4 * c;
    let s0 = body[b];
    let s1 = body[b + 1u];
    let x = s0.x + s0.y * params.alpha * DT;
    // hit, it hops a little: up and down twice, smaller the second time
    let hop_phase = clamp(1.0 + s1.x / @CRAB_HOP@, 0.0, 1.0);
    let hop = select(0.0, @CRAB_HOP_HEIGHT@ * S * (1.0 - hop_phase) * abs(sin(9.424778 * hop_phase)), s1.x < 0.0);
    let y = body[b + 2u].z;
    var d = wrap_delta(p - crab_centre(x, y));
    d.y -= hop;
    if (abs(d.x) > 6.0 * S || abs(d.y) > 5.0 * S) { continue; }
    var u = rot2(d, -crab_slope(x, y));
    u.x *= s0.z;
    u = u / S;
    let curl = s0.w;
    let emerged = 1.0 - curl;
    let shell_at = mix(vec2f(-0.25, 0.12), vec2f(0.0), curl);
    let visible = smoothstep(0.02, 0.2, emerged);

    if (visible > 0.0) {
      // the legs: three, walking in turn while it moves
      let moving = clamp(abs(s0.y) / 0.02, 0.0, 1.0);
      for (var i = 0u; i < 3u; i += 1u) {
        let phase = x * 60.0 + f32(i) * 2.1;
        let hip = vec2f(0.35 + 0.35 * f32(i), -0.4);
        let foot_rest = vec2f(hip.x + 0.1, -0.95);
        let foot = foot_rest + moving * vec2f(0.3 * sin(phase), 0.18 * max(cos(phase), 0.0));
        let knee = mix(hip, foot, 0.5) + vec2f(0.12, 0.14);
        let leg = min(crab_capsule(u, hip, knee, 0.07), crab_capsule(u, knee, mix(hip, foot, emerged), 0.06));
        result = mix(result, vec3f(0.62, 0.27, 0.20), smoothstep(e, -e, leg) * visible);
      }
      // the body: a soft shape behind the shell, and the eyes on short stalks
      let body_c = mix(shell_at, vec2f(0.85, -0.12), emerged);
      let body_sd = (length((u - body_c) / vec2f(0.62, 0.5)) - 1.0) * 0.5 * emerged;
      let shade = 0.85 + 0.25 * clamp(u.y - body_c.y, -0.5, 0.5);
      result = mix(result, vec3f(0.84, 0.36, 0.26) * shade, smoothstep(e, -e, body_sd) * visible);
      let eye_a = vec2f(1.1, 0.25);
      let eye_b = vec2f(1.3, 0.62);
      let stalk = crab_capsule(u, eye_a, eye_b, 0.045 * emerged);
      result = mix(result, vec3f(0.78, 0.33, 0.24), smoothstep(e, -e, stalk) * visible);
      let eye = length(u - eye_b - vec2f(0.0, 0.05)) - 0.08 * emerged;
      result = mix(result, vec3f(0.06, 0.04, 0.05), smoothstep(e, -e, eye) * visible);

      // the claw: an arm, a palm, and two fingers. At rest it is held out ahead. Catching, it swells at once to a huge,
      // grotesque one, like in an anime, reaches out to what it is catching, shuts on it, and draws it back into the
      // body, where it goes in. It is drawn scaled up about the shoulder.
      let snapping = s1.y > 0.001;
      let shoulder = vec2f(0.95, -0.05);
      let swell = select(0.0, min(1.0, (1.0 - s1.y) * 10.0) * min(1.0, s1.y * 6.0), snapping);
      let big = 1.0 + 0.8 * swell;
      // where the tip is, in the crab's frame
      var tip = rot2(wrap_delta(crab_grab_point(c) - crab_centre(s0.x, y)), -crab_slope(s0.x, y));
      tip.x *= s0.z;
      tip = tip / S;
      let tip_c = shoulder + (tip - shoulder) / big;
      let to_tip = tip_c - shoulder;
      let reach = max(length(to_tip), 0.0001);
      let way = to_tip / reach;
      let wrist = select(vec2f(1.42, 0.5), tip_c - way * 0.5, snapping);
      let calm_open = select(0.3 + 0.1 * sin(params.time * 2.3 + f32(c)), 0.6, s1.w > 0.5);
      // open wide on the way out, shut on it, and held shut while it is carried in
      let jaw = select(calm_open, 0.06 + 0.94 * (1.0 - smoothstep(0.26, 0.4, 1.0 - s1.y)), snapping);
      let aim = select(0.35, atan2(way.y, way.x), snapping);
      let aim_up = aim + jaw * 0.5;
      let aim_down = aim - jaw * 0.5;
      let finger_up = wrist + vec2f(cos(aim_up), sin(aim_up)) * 0.5;
      let finger_down = wrist + vec2f(cos(aim_down), sin(aim_down)) * 0.5;
      let uc = shoulder + (u - shoulder) / big;
      let arm = crab_capsule(uc, shoulder, wrist, 0.11 * emerged);
      let palm = length((uc - wrist) / vec2f(0.22, 0.17)) - 1.0;
      let fingers = min(crab_capsule(uc, wrist, finger_up, 0.09 * emerged), crab_capsule(uc, wrist, finger_down, 0.09 * emerged));
      let claw_sd = min(min(arm, palm * 0.17), fingers) * big;
      let claw_col = vec3f(0.92, 0.45, 0.30) * (0.85 + 0.25 * clamp(uc.y - wrist.y, -0.5, 0.5));
      result = mix(result, claw_col, smoothstep(e, -e, claw_sd) * visible);
    }

    // the shell: a turban with a spiral, in front of the body; when pulled in it is a stone
    let angle = atan2(u.y - shell_at.y, u.x - shell_at.x);
    let rs = mix(0.78, 0.98, curl) * (1.0 + 0.05 * curl * sin(5.0 * angle + f32(c) * 2.0));
    let round_part = length(u - shell_at) - rs;
    let spire = length(u - shell_at - vec2f(-0.3, 0.52) * rs) - 0.5 * rs;
    let shell_sd = min(round_part, spire);
    let cover = smoothstep(e, -e, shell_sd);
    if (cover > 0.0) {
      let l = (u - shell_at) / rs;
      let lr = length(l);
      let stripe = 0.5 + 0.5 * sin(14.0 * lr - 2.0 * angle);
      var col = mix(vec3f(0.88, 0.76, 0.64), vec3f(0.62, 0.44, 0.36), stripe * 0.55);
      col = col * (0.8 + 0.3 * clamp(l.y * 0.6 - l.x * 0.2, -1.0, 1.0));
      col = col * (1.0 - 0.35 * smoothstep(0.7, 1.05, lr));
      // pulled in, it is dull, like a stone
      col = mix(col, vec3f(0.5, 0.47, 0.45) * (0.8 + 0.3 * l.y), curl * 0.45);
      result = mix(result, col, cover);
    }
  }
  return result;
}
`,Z0=`fn rot2(v: vec2f, a: f32) -> vec2f {
  let c = cos(a);
  let s = sin(a);
  return vec2f(c * v.x - s * v.y, s * v.x + c * v.y);
}

// Where organelle o is drawn: moved ahead by the part of a step that has passed since the last one
// (params.alpha), so that it glides at any frame rate.
fn org_center(o: u32) -> vec2f {
  return body[5u * o].xy + body[5u * o].zw * params.alpha * DT;
}

fn organelle_shade(p: vec2f, base: vec3f, px: f32) -> vec3f {
  var result = base;
  for (var o = 0u; o < ORGS; o += 1u) {
    let b = 5u * o;
    let d = wrap_delta(p - org_center(o));
    let r = length(d);
    let cover = smoothstep(px, -px, r - R);
    if (cover <= 0.0) { continue; }

    // The membrane flashes briefly when something is eaten.
    let flash = clamp(body[b + 2u].y / @EAT_FLASH@, 0.0, 1.0);
    let th = body[b + 1u].x;
    let local = rot2(d, -th) / R; // body frame, radius 1
    let lr = length(local);
    var col = mix(vec3f(0.96, 0.58, 0.30), vec3f(0.99, 0.82, 0.55), clamp(0.5 + 0.5 * (d.y / R), 0.0, 1.0));
    // each organelle is a slightly different shade
    col = col * vec3f(1.0, 0.9 + 0.1 * sin(2.1 * f32(o)), 0.88 + 0.12 * cos(1.7 * f32(o)));
    // membrane
    col = mix(col, vec3f(0.55, 0.22, 0.14), smoothstep(0.72, 0.96, lr));
    // nucleus and two vacuoles: they make the spin visible
    col = mix(col, vec3f(0.42, 0.18, 0.40), smoothstep(0.30, 0.24, length(local - vec2f(0.28, 0.12))));
    col = mix(col, vec3f(1.00, 0.92, 0.75), smoothstep(0.14, 0.10, length(local - vec2f(-0.40, 0.25))) * 0.8);
    col = mix(col, vec3f(1.00, 0.92, 0.75), smoothstep(0.10, 0.07, length(local - vec2f(-0.15, -0.42))) * 0.8);
    col = mix(col, vec3f(1.0, 0.95, 0.7), flash * 0.5);

    // The mouth: a gape on the rim, facing the food, wider the more open it is. It is drawn in the
    // pond's frame, not the body's, so it stays turned to the food while the organelle spins.
    // Eating: as the microbe goes in the mouth chomps twice, snapping shut and opening again. The
    // flash runs from 1 down to 0 over the eating time, and chew is how far through it we are.
    let chew = 1.0 - flash;
    let chomp = 1.0 - 0.9 * (0.5 - 0.5 * cos(12.566371 * chew)) * (1.0 - 0.3 * chew);
    let open = body[b + 4u].x * chomp;
    if (open > 0.01) {
      let facing = body[b + 4u].yz;
      let depth = dot(d, facing);
      let across = dot(d, vec2f(-facing.y, facing.x));
      let gape_depth = max(R * 0.62 * open, 0.0001);
      let gape_width = max(R * 0.52 * open, 0.0001);
      let e = length(vec2f((depth - R * 0.9) / gape_depth, across / gape_width));
      let inside = 1.0 - smoothstep(0.8, 1.0, e);
      let lip = (1.0 - smoothstep(1.0, 1.35, e)) * (1.0 - inside);
      col = mix(col, vec3f(1.0, 0.72, 0.62), clamp(lip, 0.0, 1.0) * 0.9);
      col = mix(col, mix(vec3f(0.12, 0.02, 0.06), vec3f(0.38, 0.08, 0.14), smoothstep(0.0, 0.8, e)), inside);
    }
    result = mix(result, col, cover);
  }
  return result;
}
`,Yi=(()=>{const n={algae:He===0,fatty:X===0,clit:Ze===0,fur:gt===0,hole:Pi===0,microbes:Jn===0,crab:at===0,breast:Ci.BREASTS_DRAWN===0,jelly:ke===0,rib:Pt+Fn===0,tails:Bt===0,organelle:Bt===0,bubbles:Yn===0};return Ot.reduce((e,t,a)=>n[t]?e+2**a:e,0)})(),cs={LAYERS_CUT:zi|Yi,...xo,...So,...Sa,...Lo,...Gr,...No,...yh,...ar,...gr,...Bl,...Kh,...hl,...tl,...Ta,...Ro,...J0,...kr,...Kr,...el,...gh,...Nl,...Ci,...ph,...Vl,...mh,...xh,...eo,...Eh,TUNABLE_VEC4S:hs,FIBERS:He+Pt+Fn+ea,RIB_END:He+Pt+Fn,ANGLER_RIBS_AT:He+Pt,ALGAE:He},Q0=X>0?[Nh,s0,o0]:["fn fatty_ring_home(i: u32, j: u32) -> vec2f { return vec2f(0.0); }"],ec=X>0?[p0,r0].join(`
`):`fn fatty_shade(p: vec2f, base: vec3f, px: f32) -> vec3f { return base; }
fn fur_shade(p: vec2f, base: vec3f, px: f32) -> vec3f { return base; }`,Ji=[Ah,kh,Th,Sh,y0,Rh,Mh,mr(),Ch,Pr(),jh,Jh(aa),ul(),qr(),al(),gl(),u0,Il(na),Hh,d0,i0,Vh,Qh,a0,j0,D0,Oh,H0,$0,B0,P0].join(`
`);function Ki(n){return n.replace(/\bTUBE_([ABC])\[([^\]]+)\]/g,(e,t,a)=>`tube_${t.toLowerCase()}l(${a})`)}function tc(){return Hi(Ki([Ji,Fi,Ih,c0,l0,Lh,$h,Zh,m0,O0,W0,G0,z0,q0,w0,V0,...Q0,Ph,R0,T0,N0,U0,L0].join(`
`)),cs,ls)}function Cs(n=zi|Yi){return Hi(Ki([Ji,Bh,Wh,g0,A0,X0,Y0,F0,C0,S0,k0,x0,E0,b0,Fi,v0,I0,_0,n0,Xh,e0,t0,Dh,ec,Gh,Uh,h0,f0,K0,Z0,M0].join(`
`)),{...cs,LAYERS_CUT:n},ls)}const nc=.4,ac=2,Vi=4,_t=He+Pt+Fn+ea,Nn=_t*K+st*(yn+bn*lt)+be*ve+$t,sc=_t*K+st*(yn+bn*lt),sa=st*5+at*Vt+Oe+Ie*gn+ke*mn+X*kt+Ze*Kt+Vi+gt+X*Pn,hn=sa,Ds=sa+ch,ic=sa-X*Pn-gt-2;function rd(n){const e=ic*4;return{kind:Math.round(n.body[e]),index:Math.round(n.body[e+1]),beat:n.body[e+2],open:n.body[e+3]}}const oc=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC,rc=8;class ds{constructor(e,t,a,s,i,o,l,r,h,c,d,u){this.gpu=e,this.canvas=t,this.params=a,this.npc=s,this.tunables=i,this.pts=o,this.body=l,this.computeGroup=r,this.displayGroup=h,this.compute=c,this.display=d,this.profiler=u,this.time=0,this.paramsData=new Float32Array(34),this.smileSoft=0,this.smileLeft=0,this.paramsBits=new Uint32Array(this.paramsData.buffer),this.probeFrame=0,this.light=(()=>{const f=new URLSearchParams(globalThis.location?.search).get("light");return f==="1"?!0:f==="0"?!1:globalThis.matchMedia?.("(pointer: coarse)").matches??!1})(),this.probing=new URLSearchParams(globalThis.location?.search).get("profile")==="layers",this.tunableData=Us(),this.environment=qs(),this.snapLeft=0,this.snapAsk=0,this.sucking=!1,this.opaque=!1,this.paramsBits[27]=Wa(globalThis.location?.search)}setBonesOnly(e){this.paramsBits[27]=e?2**Ot.length-1:Wa(globalThis.location?.search)}static async create(e,t,a=()=>{}){const s=await bh(e,t!==void 0);a(.03),t&&!s.timestamps&&t(`This GPU cannot time its passes
(no timestamp-query).`);const{device:i,format:o}=s,l=new URLSearchParams(globalThis.location?.search).get("compile")??"",r=new Set(l.split(",")),h=r.has("cold")?`
// ${Math.random()}
`:"",c=[],d=performance.now(),u=(v,N,ae="")=>c.push({stage:v,ms:Math.round(performance.now()-N),note:ae}),f=performance.now(),p=tc()+h;u("assemble compute source",f,`${(p.length/1024).toFixed(0)} KB, ${p.split(`
`).length} lines`);const m=performance.now(),w=Cs()+h;u("assemble display source",m,`${(w.length/1024).toFixed(0)} KB, ${w.split(`
`).length} lines`);const y=performance.now(),[k,x]=await Promise.all([Ms(i,"pond-compute",p).then(v=>(u("module compute (parse, check)",y),v)),Ms(i,"pond-display",w).then(v=>(u("module display (parse, check)",y),v))]);a(.1);const g=(v,N)=>i.createBuffer({label:N,size:v,usage:oc}),b=g(3*Ye*8,"vel"),A=g((18*Ye+16+_s+4*_t+He*K+Is+Ye+vi+nl)*4,"scal"),O=g(Nn*16,"pts"),F=g(Nn*32,"ptStatic"),z=g(Nn*8,"sampled"),D=g(Ds*16,"body"),U=g((be*Ht+Oe)*16,"npc"),j=g((wn+ba+Yn+jn)*32+(jn+1)*16,"mic"),P=i.createBuffer({label:"tunables",size:hs*16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});i.queue.writeBuffer(P,0,Us());const re=i.createBuffer({label:"params",size:256,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),_e=Array.from({length:st},(v,N)=>N);i.queue.writeBuffer(A,5*Ye*4,Es()),X>0&&i.queue.writeBuffer(A,(18*Ye+16+_s+4*_t+He*K+Is)*4,Es()),i.queue.writeBuffer(A,8*Ye*4,xs()),i.queue.writeBuffer(A,9*Ye*4,xs()),i.queue.writeBuffer(O,0,ua([Wo(),ys(),ys(Ls()),Jl(),..._e.flatMap(v=>[Yr(v),Zr(v)]),Zo(),Fl()])),i.queue.writeBuffer(F,0,ua([Mo(),bs(),bs(Ls()),Kl(),..._e.flatMap(()=>[Jr(),Qr()]),Qo(),zl()])),i.queue.writeBuffer(D,0,ua([..._e.map(v=>zr(v)),Ml(),new Float32Array(Oe*4),eh(),Yl(),new Float32Array((X*kt+Ze*Kt+Vi+gt+X*Pn)*4)])),i.queue.writeBuffer(j,0,wh()),i.queue.writeBuffer(U,0,er()),i.queue.writeBuffer(A,18*Ye*4,tr());const ne=GPUShaderStage.COMPUTE,xe=i.createBindGroupLayout({entries:[{binding:0,visibility:ne,buffer:{type:"uniform"}},{binding:1,visibility:ne,buffer:{type:"storage"}},{binding:2,visibility:ne,buffer:{type:"storage"}},{binding:3,visibility:ne,buffer:{type:"storage"}},{binding:4,visibility:ne,buffer:{type:"read-only-storage"}},{binding:5,visibility:ne,buffer:{type:"storage"}},{binding:6,visibility:ne,buffer:{type:"storage"}},{binding:7,visibility:ne,buffer:{type:"storage"}},{binding:8,visibility:ne,buffer:{type:"storage"}},{binding:9,visibility:ne,buffer:{type:"uniform"}}]}),Ne=i.createBindGroup({layout:xe,entries:[re,b,A,O,F,z,D,j,U,P].map((v,N)=>({binding:N,resource:{buffer:v}}))}),We=i.createPipelineLayout({bindGroupLayouts:[xe]}),Se=["sample_points","ball_update","body_update","tails_update","bird_update","angler_mask","worm_head_mask","worm_update","jiggle_update","fatty_swim","fatty_update","fatty_mask","clit_update","fur_update","fur_field","grit_update","eat","crabs_update","breasts_update","jellies_update","jelly_walls_update","microbes_update","tube_bubbles","bubbles_update","waste_update","waste_live","tube_glow","fibers_update","fiber_boxes","bin_objects","forcing","advect","visc_b_a","visc_a_c","visc_c_a","visc_finish","divergence","jacobi_ab","jacobi_ba","project","copy_dye"],Ce={};let qe=0;const Me=new Set([...Ie===0||Ia?["breasts_update"]:[],...Ie===0?["jiggle_update"]:[],...nt?["bird_update"]:[],...ke===0?["jellies_update","jelly_walls_update"]:[],...X===0?["fatty_swim","fatty_update","fatty_mask"]:[],...gt===0?["fur_update","fur_field"]:[],...at===0?["crabs_update"]:[],...Ze===0?["clit_update"]:[],...Bt===0?["body_update","tails_update","eat"]:[],...Jn===0?["microbes_update"]:[]]),De=Se.filter(v=>!Me.has(v)),dt=De.length+1,E=()=>a(.1+.88*(++qe/dt)),C=[],q=performance.now(),Re=r.has("serial"),Ee=async v=>{const N=performance.now();Ce[v]=await i.createComputePipelineAsync({label:v,layout:We,compute:{module:k,entryPoint:v}}),C.push({pass:v,ms:Math.round(performance.now()-(Re?N:q))}),E()},Tt=Re?[]:De.map(Ee),Ue=GPUShaderStage.FRAGMENT|GPUShaderStage.VERTEX,Ut=i.createBindGroupLayout({entries:[{binding:0,visibility:Ue,buffer:{type:"uniform"}},{binding:1,visibility:Ue,buffer:{type:"read-only-storage"}},{binding:2,visibility:Ue,buffer:{type:"read-only-storage"}},{binding:3,visibility:Ue,buffer:{type:"read-only-storage"}},{binding:4,visibility:Ue,buffer:{type:"read-only-storage"}},{binding:6,visibility:Ue,buffer:{type:"read-only-storage"}},{binding:7,visibility:Ue,buffer:{type:"read-only-storage"}},{binding:8,visibility:Ue,buffer:{type:"uniform"}}]}),tn=i.createBindGroup({layout:Ut,entries:[{binding:0,resource:{buffer:re}},{binding:1,resource:{buffer:b}},{binding:2,resource:{buffer:A}},{binding:3,resource:{buffer:O}},{binding:4,resource:{buffer:F}},{binding:6,resource:{buffer:D}},{binding:7,resource:{buffer:j}},{binding:8,resource:{buffer:P}}]}),_=i.createRenderPipelineAsync({label:"pond-display",layout:i.createPipelineLayout({bindGroupLayouts:[Ut]}),vertex:{module:x,entryPoint:"vs"},fragment:{module:x,entryPoint:"fs",targets:[{format:o}]},primitive:{topology:"triangle-list"}}).then(v=>(C.push({pass:"DISPLAY (fs)",ms:Math.round(performance.now()-q)}),E(),v)),[B]=await Promise.all([_,...Tt]);if(Re)for(const v of De)await Ee(v);if(r.has("layers")){const v=2**Ot.length-1,N=[];for(const[ae,le]of Ot.entries()){const kn=performance.now(),nn=i.createShaderModule({label:`layer ${le}`,code:Cs(v-2**ae)+`
// ${Math.random()}
`});await i.createRenderPipelineAsync({layout:i.createPipelineLayout({bindGroupLayouts:[Ut]}),vertex:{module:nn,entryPoint:"vs"},fragment:{module:nn,entryPoint:"fs",targets:[{format:o}]},primitive:{topology:"triangle-list"}}),N.push({layer:le,ms:Math.round(performance.now()-kn)})}console.info("[shaders] the display with only one layer in it, in ms (the time with none is about 500):"),console.table(N.sort((ae,le)=>le.ms-ae.ms))}l&&(console.info(`[shaders] ${Re?"one after another (each time is its own)":"together (each time is when it was done, since the start)"}; all ${Math.round(performance.now()-d)} ms`),console.table(c),console.table(C.sort((v,N)=>N.ms-v.ms).slice(0,20))),a(1);const M=t&&s.timestamps?new vh(i,t):void 0,R=new ds(s,e,re,U,P,O,D,Ne,tn,Ce,B,M);return R.displayModule=x,R.displayLayout=Ut,R}get adapterInfo(){return this.gpu.adapterInfo}whenGpuIdle(){return this.gpu.device.queue.onSubmittedWorkDone()}writeEnvironment(){Object.assign(this.environment,Fs(this.environment)),this.paramsData[12]=this.environment.day,this.paramsData[13]=this.environment.clouds,this.paramsData[14]=this.environment.stream,this.paramsData[15]=this.environment.waves,this.paramsData[16]=this.environment.segments}askSnap(e){this.snapAsk=e?1:-1,this.snapLeft=.3}toggleOpaque(){return this.opaque=!this.opaque,this.opaque}setSucking(e){this.sucking=e}get swimming(){return this.paramsData[1]>.5}step(e,t=!0){const{device:a}=this.gpu;this.paramsData.set([this.time,e.swim?1:0,e.turn,Q.height/this.canvas.height,0,e.secrete?1:0]),this.paramsData[30]=Q.height,this.paramsData[4]=e.special?1:0,this.snapLeft=Math.max(0,this.snapLeft-$e),this.paramsData[31]=this.snapLeft>0?this.snapAsk:0,this.paramsData[32]=this.sucking?1:0,this.paramsData[33]=this.opaque?1:0,this.smileLeft=e.secrete?ac:Math.max(0,this.smileLeft-$e),this.smileSoft=Math.min(1,Math.max(0,this.smileSoft+(this.smileLeft>0?$e:-$e)/nc)),this.paramsData[29]=this.smileSoft,this.paramsData[28]=this.smileSoft,this.paramsData[17]=e.press?1:0,this.paramsData[18]=e.forward?1:0,this.paramsData[8]=e.aim.x,this.paramsData[9]=e.aim.y,this.paramsData[10]=e.look.x,this.paramsData[11]=e.look.y,this.writeEnvironment(),a.queue.writeBuffer(this.params,0,this.paramsData);const s=a.createCommandEncoder({label:"pond-step"});let i=this.profiler?void 0:s.beginComputePass();i&&i.setBindGroup(0,this.computeGroup);const o=(h,c,d=1,u=1)=>{if(!(c===0||d===0||u===0)){if(this.profiler){const f=h.startsWith("visc_")?"viscosity":h.startsWith("jacobi_")?"pressure":h;i=s.beginComputePass({timestampWrites:this.profiler.pass(f)}),i.setBindGroup(0,this.computeGroup)}i.setPipeline(this.compute[h]),i.dispatchWorkgroups(c,d,u),this.profiler&&i.end()}},l=Math.ceil(rt/8),r=Math.ceil(Xt/8);o("sample_points",Math.ceil(Nn/64)),o("ball_update",1),o("body_update",Bt),o("tails_update",Bt),o("bird_update",nt?0:1),o("worm_head_mask",Math.ceil(Sa.SUCK_MASK_W/8),Math.ceil(Sa.SUCK_MASK_W/8)),o("angler_mask",Math.ceil(Ta.ANGLER_MASK_W/8),Math.ceil(Ta.ANGLER_MASK_W/8)),o("worm_update",be),o("jiggle_update",Ie),X>0&&o("fatty_swim",X),X>0&&o("fatty_update",X),X>0&&o("fatty_mask",Math.ceil(Ra/8),Math.ceil(Ra/8),X),o("clit_update",Ze),gt>0&&o("fur_update",Math.ceil(Ti/64)),o("grit_update",Math.ceil(ba/64)),o("eat",Bt),o("crabs_update",at),o("breasts_update",Ia?0:Ie),o("jellies_update",ke),o("jelly_walls_update",ke),o("microbes_update",Math.ceil(Jn/64)),o("tube_bubbles",1),o("bubbles_update",Math.ceil(Yn/64)),o("waste_update",Math.ceil(jn/64)),o("waste_live",1),o("tube_glow",Oe),o("fibers_update",Math.ceil(_t/32)),o("forcing",l,r),o("advect",l,r),o("visc_b_a",l,r),o("visc_a_c",l,r);for(let h=0;h<(this.light?2:4);h++)o("visc_c_a",l,r),o("visc_a_c",l,r);o("visc_finish",l,r),o("divergence",l,r);for(let h=0;h<(this.light?rc:bo)/2;h++)o("jacobi_ab",l,r),o("jacobi_ba",l,r);o("project",l,r),o("copy_dye",l,r),gt>0&&o("fur_field",Math.ceil(_n/8),Math.ceil(_n/8),X),t&&(o("fiber_boxes",Math.ceil(_t/64)),o("bin_objects",Math.ceil(za*Ya*4/64))),this.profiler||i.end(),a.queue.submit([s.finish()]),this.time+=$e,this.environment.autoDay&&(this.environment.day=oo(this.environment.day,$e))}render(e=0){const{device:t,context:a}=this.gpu;xr(),this.paramsData[3]=Q.height/this.canvas.height,this.paramsData[30]=Q.height,this.paramsData[6]=this.canvas.width/this.canvas.height,this.paramsData[7]=e,this.writeEnvironment(),t.queue.writeBuffer(this.params,0,this.paramsData);const s=t.createCommandEncoder({label:"pond-render"});if(this.drawInto(s,a.getCurrentTexture().createView(),"draw (display)"),this.overlay){const{canvas:o,context:l,pipeline:r}=this.overlay;(o.width!==this.canvas.width||o.height!==this.canvas.height)&&(o.width=this.canvas.width,o.height=this.canvas.height);const h=s.beginRenderPass({colorAttachments:[{view:l.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});h.setPipeline(r),h.setBindGroup(0,this.displayGroup),h.draw(3),h.end()}if(!this.profiler){t.queue.submit([s.finish()]);return}t.queue.submit([s.finish()]),this.probing&&this.probeLayers();const i=t.createCommandEncoder({label:"pond-profile"});this.profiler.resolve(i),t.queue.submit([i.finish()]),this.profiler.collect()}overlayClit(e){const{device:t,format:a}=this.gpu,s=e.getContext("webgpu");!s||!this.displayModule||!this.displayLayout||(s.configure({device:t,format:a,alphaMode:"premultiplied"}),t.createRenderPipelineAsync({label:"pond-display-clit",layout:t.createPipelineLayout({bindGroupLayouts:[this.displayLayout]}),vertex:{module:this.displayModule,entryPoint:"vs"},fragment:{module:this.displayModule,entryPoint:"fs_clit",targets:[{format:a}]},primitive:{topology:"triangle-list"}}).then(i=>{this.overlay={canvas:e,context:s,pipeline:i}}).catch(console.error))}drawInto(e,t,a){const s=e.beginRenderPass({timestampWrites:this.profiler?.pass(a),colorAttachments:[{view:t,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:1}}]});s.setPipeline(this.display),s.setBindGroup(0,this.displayGroup),s.draw(3),s.end()}probeLayers(){const{device:e,format:t}=this.gpu;if(this.probeFrame=(this.probeFrame+1)%8,this.probeFrame!==0)return;(!this.probe||this.probe.width!==this.canvas.width||this.probe.height!==this.canvas.height)&&(this.probe?.destroy(),this.probe=e.createTexture({size:[this.canvas.width,this.canvas.height],format:t,usage:GPUTextureUsage.RENDER_ATTACHMENT}));const a=this.probe.createView(),s=this.paramsBits[27],i=(o,l)=>{this.paramsBits[27]=o,e.queue.writeBuffer(this.params,0,this.paramsData);const r=e.createCommandEncoder({label:"pond-probe"});this.drawInto(r,a,l),e.queue.submit([r.finish()])};i(s,"layer:whole"),Ot.forEach((o,l)=>{(s&1<<l)===0&&i(s|1<<l,`layer:${o}`)}),this.paramsBits[27]=s,e.queue.writeBuffer(this.params,0,this.paramsData)}setBall(e,t,a,s){this.paramsData[22]=e,this.paramsData[23]=t,this.paramsData[24]=s,this.paramsData[26]=a}setJiggle(e,t){this.gpu.device.queue.writeBuffer(this.body,hn*16,e),this.gpu.device.queue.writeBuffer(this.body,(hn+Ie*wt)*16,t)}setJiggleHeaders(e,t){const{queue:a}=this.gpu.device;for(let s=0;s<Ie;s++){const i=(hn+s*wt)*16;a.writeBuffer(this.body,i,e,s*16,16),a.writeBuffer(this.body,i+80,t,s*4,4)}}jiggleBlock(e,t){return e.body.subarray((hn+t*wt)*4,(hn+(t+1)*wt)*4)}setBreasts(e){this.gpu.device.queue.writeBuffer(this.body,(st*5+at*Vt+Oe)*16,e)}setLamp(e,t){this.paramsData[19]=e,this.paramsData[25]=t}setCamera(e,t){this.paramsData[20]=e,this.paramsData[21]=t}tunable(e){return this.tunableData[e]}setTunable(e,t){this.tunableData[e]=t,this.gpu.device.queue.writeBuffer(this.tunables,e*4,this.tunableData,e,1)}async readObjects(){const{device:e}=this.gpu,t=be*ve*16,a=$t*16,s=Ds*16,i=_t*K*16,o=e.createBuffer({size:t+a+s+i,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),l=e.createCommandEncoder();l.copyBufferToBuffer(this.pts,sc*16,o,0,t+a),l.copyBufferToBuffer(this.body,0,o,t+a,s),l.copyBufferToBuffer(this.pts,0,o,t+a+s,i),e.queue.submit([l.finish()]),await o.mapAsync(GPUMapMode.READ);const r=new Float32Array(o.getMappedRange().slice(0));o.destroy();const h=be*ve*4,c=$t*4,d=h+c+s/4;return{worms:r.subarray(0,h),walls:r.subarray(h,h+c),body:r.subarray(h+c,d),fibers:r.subarray(d)}}async readFatty(){const{device:e}=this.gpu,t=e.createBuffer({size:48,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),a=e.createCommandEncoder();a.copyBufferToBuffer(this.body,(sa-X*Pn)*16,t,0,48),e.queue.submit([a.finish()]),await t.mapAsync(GPUMapMode.READ);const s=new Float32Array(t.getMappedRange().slice(0));return t.destroy(),s[7]>.5?{x:s[0],y:s[1]}:void 0}async readWorm(){const{device:e}=this.gpu,t=e.createBuffer({size:64,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),a=e.createCommandEncoder();a.copyBufferToBuffer(this.npc,0,t,0,64),e.queue.submit([a.finish()]),await t.mapAsync(GPUMapMode.READ);const s=new Float32Array(t.getMappedRange().slice(0));return t.destroy(),{reserve:s[6],head:{x:s[0],y:s[1]}}}}function Us(){const n=new Float32Array(hs*4);return rs.forEach((e,t)=>{n[t]=cs[e]}),n.set(Rl(),na),n.set(Yh(),aa),n}function ua(n){const e=new Float32Array(n.reduce((a,s)=>a+s.length,0));let t=0;for(const a of n)e.set(a,t),t+=a.length;return e}const $i=st*5+at*Vt+Oe+Ie*gn+ke*mn,Kn=$i+X*kt,lc=Kn+Ze*Kt+2+gt;function hc(n){const e=lc*4;return n.body[e+7]>.5?{x:n.body[e],y:n.body[e+1]}:_i()}function ia(n){return To(n)}function cc(n,e){if(n.length<2)return;const t=n[0];let a=0,s=0,i=1/0,o=-1/0;for(let l=0;l<n.length;l+=2){const r=ia(n[l]-t);a=Math.min(a,r),s=Math.max(s,r),i=Math.min(i,n[l+1]),o=Math.max(o,n[l+1])}return{x:t+(a+s)/2,y:(i+o)/2,halfWidth:(s-a)/2+e,halfHeight:(o-i)/2+e}}function Xi(n,e){return n===0?Ps(e):xt}function dc(n,e,t){const a=[],s=(i,o,l,r,h)=>{const c=cc(l,r);c&&a.push({kind:i,index:o,...c,skeleton:h})};for(let i=0;i<be;i++){const o=[];for(let l=0;l<Xi(i,e);l++)o.push(n.worms[(i*ve+l)*4],n.worms[(i*ve+l)*4+1]);o[1]<=Ge.parked+1||s("worm",i,o,Qn*1.7)}for(let i=0;i<ke;i++){const o=[];for(let l=0;l<2*ht;l++)o.push(n.walls[(i*2*ht+l)*4],n.walls[(i*2*ht+l)*4+1]);s("jelly",i,o,.02)}for(let i=0;i<X;i++){const o=[];for(let l=0;l<kt;l++){const r=($i+i*kt+l)*4;(n.body[r]!==0||n.body[r+1]!==0)&&o.push(n.body[r],n.body[r+1])}s("fatty",i,o,.01)}for(let i=0;i<Ze;i++){const o=[],l=t(i);for(let h=0;h<l;h++){const c=(Kn+i*Kt+h)*4;(n.body[c]!==0||n.body[c+1]!==0)&&o.push(n.body[c],n.body[c+1])}const r=o.length===l*2?{points:Array.from({length:l},(h,c)=>({x:o[0]+ia(o[c*2]-o[0]),y:o[c*2+1]})),bones:Ii(l)}:void 0;s("clit",i,o,ot.width*1.8,r)}for(const[i,o]of En().entries()){let{x:l,y:r}=o;if(o.clit>=0){const h=(Kn+o.clit*Kt+t(o.clit)-1)*4;(n.body[h]!==0||n.body[h+1]!==0)&&(l=n.body[h],r=n.body[h+1])}a.push({kind:"hole",index:i,x:l,y:r-.4*vt.halfWidth,halfWidth:3*vt.halfWidth,halfHeight:2.4*vt.halfWidth})}return a}function fc(n,e,t){let a;for(const s of n)Math.abs(ia(e-s.x))>s.halfWidth||Math.abs(t-s.y)>s.halfHeight||(!a||s.halfWidth*s.halfHeight<a.halfWidth*a.halfHeight)&&(a=s);return a}function uc(n,e){return n.find(t=>t.kind===e.kind&&t.index===e.index)}function js(n,e,t){if(Hn){const a=hc(n);if(a)return{x:Ma(a.x,t),y:a.y}}return{x:Ma(n.worms[0],t),y:n.worms[1]}}function Ma(n,e){if(Dt)return n;const t=.5*Q.height*e;return G<2*t?G/2:Math.min(Math.max(n,t),G-t)}function Na(n,e,t,a,s,i){return{x:(.5+ia(s-n.x)/(Q.height*e))*t,y:(.5-(i-n.y)/Q.height)*a}}function pa(n,e,t,a,s,i){return{x:n.x+(s/t-.5)*Q.height*e,y:n.y+(.5-i/a)*Q.height}}function pc(n,e,t,a,s){n.lineWidth=1;for(let i=0;i<_t;i++){const o=i*K*4,l=t(e[o],e[o+1]);if(!(l.x<-200||l.x>a+200||l.y<-200||l.y>s+200)){n.strokeStyle=i<He?"rgba(90, 220, 120, 0.8)":"rgba(120, 170, 255, 0.7)",n.beginPath();for(let r=0;r<K;r++){const h=t(e[o+r*4],e[o+r*4+1]);r===0?n.moveTo(h.x,h.y):n.lineTo(h.x,h.y)}n.stroke()}}}class _c{constructor(e,t,a){this.sim=t,this.cameraOf=a,this.canvas=document.createElement("canvas"),this.ctx=this.canvas.getContext("2d"),this.on=!1,this.reading=!1,this.canvas.style.pointerEvents="none",this.canvas.style.display="none",e.after(this.canvas)}toggle(){return this.on=!this.on,this.canvas.style.display=this.on?"":"none",this.sim.setBonesOnly(this.on),this.on}draw(e){if(!this.on)return;this.reading||(this.reading=!0,this.sim.readObjects().then(f=>{this.data=f}).catch(f=>console.error(f)).finally(()=>{this.reading=!1}));const t=window.devicePixelRatio||1,a=Math.floor(window.innerWidth*t),s=Math.floor(window.innerHeight*t);(this.canvas.width!==a||this.canvas.height!==s)&&(this.canvas.width=a,this.canvas.height=s);const{ctx:i}=this;i.fillStyle="#04070b",i.fillRect(0,0,a,s);const o=this.data;if(!o)return;const l=this.cameraOf(o,e),r=(f,p)=>Na(l,e,a,s,f,p),h=s/Q.height,c=(f,p,m=1.6)=>{i.beginPath(),f.forEach((w,y)=>y===0?i.moveTo(w.x,w.y):i.lineTo(w.x,w.y)),i.strokeStyle=p,i.lineWidth=m,i.stroke()},d=(f,p,m)=>{i.fillStyle=m;for(const w of f)i.beginPath(),i.arc(w.x,w.y,p,0,Math.PI*2),i.fill()},u=(f,p,m)=>{i.strokeStyle=m,i.lineWidth=1.2;for(const w of f)i.beginPath(),i.arc(w.x,w.y,p,0,Math.PI*2),i.stroke()};pc(i,o.fibers,r,a,s);for(let f=0;f<be;f++){const p=Xi(f,this.sim.environment.segments),m=Array.from({length:p},(y,k)=>({x:o.worms[(f*ve+k)*4],y:o.worms[(f*ve+k)*4+1]})),w=m.map(y=>r(y.x,y.y));c(w,"rgba(110, 200, 255, 0.9)"),u(w,Qn*h,"#5a5f66"),d(w,2.6,"#ffffff");for(let y=0;y<p;y++){const k=o.worms[(f*ve+y)*4+2],x=o.worms[(f*ve+y)*4+3];if(Math.hypot(k,x)<.01)continue;const b=r(m[y].x+k*.25,m[y].y+x*.25);c([w[y],b],"#ff1a1a",2)}}for(let f=0;f<Ze;f++){if(this.sim.tunable(Lt(f,J.active))<.5)continue;const p=3+Math.min(Math.max(Math.round(this.sim.tunable(Lt(f,Bi))),1),Qt),m=Array.from({length:p},(w,y)=>{const k=(Kn+f*Kt+y)*4;return r(o.body[k],o.body[k+1])});for(const[w,y]of Ii(p))c([m[w],m[y]],"#ffe14d");u(m.slice(2),.02*h,"#5a5f66"),d(m,2.6,"#ffffff")}}}const ft="MouseLeft",jt="MouseRight",mc=24,gc=.2,Gs=.3;class wc{constructor(e,t=()=>({width:window.innerWidth,height:window.innerHeight}),a=()=>!1){this.screenSize=t,this.ignoreTouch=a,this.held=new Set,this.onScreen=new Set,this.stick={x:0,y:0},this.stickOnly=!1,e.addEventListener("keydown",r=>this.onKey(r,!0)),e.addEventListener("keyup",r=>this.onKey(r,!1)),e.addEventListener("blur",()=>this.held.clear()),e.addEventListener("contextmenu",r=>{this.ignoreTouch(r.target)||r.preventDefault()});const s=r=>{typeof r.buttons=="number"&&(r.buttons&1?this.held.add(ft):this.held.delete(ft),r.buttons&2?this.held.add(jt):this.held.delete(jt))},i=r=>this.stickOnly&&r.pointerType==="touch";e.addEventListener("pointerdown",r=>{if(i(r)||this.ignoreTouch(r.target))return;const{clientX:h,clientY:c}=r;typeof h=="number"&&typeof c=="number"&&(this.cursor={x:h,y:c});const d=r.button;d===0&&this.held.add(ft),d===2&&this.held.add(jt),s(r)}),e.addEventListener("pointerup",r=>{if(i(r))return;const h=r.button;h===0&&this.held.delete(ft),h===2&&this.held.delete(jt),s(r)});const o=r=>{const c=Array.from(r.changedTouches??[]).filter(u=>!this.ignoreTouch(u.target));if(c.length===0||(r.preventDefault(),this.stickOnly))return;const d=c[c.length-1];this.cursor={x:d.clientX,y:d.clientY}};e.addEventListener("touchstart",r=>{o(r),!this.stickOnly&&Array.from(r.changedTouches??[]).some(h=>!this.ignoreTouch(h.target))&&this.held.add(ft)},{passive:!1}),e.addEventListener("touchmove",o,{passive:!1});const l=r=>{Array.from(r.touches??[]).some(c=>!this.ignoreTouch(c.target))||this.held.delete(ft)};e.addEventListener("touchend",l),e.addEventListener("touchcancel",l),e.addEventListener("pointercancel",()=>{this.held.delete(ft),this.held.delete(jt)}),e.addEventListener("pointermove",r=>{if(i(r))return;const{clientX:h,clientY:c}=r;this.cursor={x:h,y:c},s(r)})}setHeld(e,t){t?this.onScreen.add(e):this.onScreen.delete(e)}setStick(e,t){this.stick={x:e,y:t}}stickPushed(){return Math.hypot(this.stick.x,this.stick.y)>gc}onKey(e,t){yc.has(e.code)&&(e.preventDefault(),t?this.held.add(e.code):this.held.delete(e.code))}aim(){if(this.stickOnly){const o=Math.hypot(this.stick.x,this.stick.y);return this.stickPushed()?{x:this.stick.x/o,y:this.stick.y/o}:{x:0,y:0}}if(!this.cursor)return{x:0,y:0};const{width:e,height:t}=this.screenSize(),a=this.cursor.x-e/2,s=t/2-this.cursor.y,i=Math.hypot(a,s);return i<mc?{x:0,y:0}:{x:a/i,y:s/i}}look(){if(this.stickOnly)return{x:this.stick.x*Gs,y:this.stick.y*Gs};if(!this.cursor)return{x:0,y:0};const{width:e,height:t}=this.screenSize();return{x:(this.cursor.x-e/2)/e,y:(t/2-this.cursor.y)/t}}read(){return{swim:this.held.has(ft)||this.onScreen.has("swim")||this.stickOnly&&this.stickPushed(),secrete:this.held.has("Space")||this.onScreen.has("squirt"),forward:this.held.has("KeyW"),turn:(this.held.has("KeyA")?1:0)-(this.held.has("KeyD")?1:0),press:this.held.has("KeyZ")||this.onScreen.has("press"),special:this.held.has(jt)||this.onScreen.has("boost"),aim:this.aim(),look:this.look()}}}const yc=new Set(["Space","KeyZ","KeyW","KeyA","KeyD"]),bc=new URL(""+new URL("antonov-more-Ss4AtYAd.mp3",import.meta.url).href,import.meta.url).href,vc=new URL(""+new URL("in-the-dark-cut-CMNPi9Dn.mp3",import.meta.url).href,import.meta.url).href,xc=new URL(""+new URL("tube-song-NYa4976s.ogg",import.meta.url).href,import.meta.url).href,ee={volume:.6,air:{cutoff:2e4,loudness:1},water:{cutoff:420,loudness:.8},deep:{cutoff:140,loudness:.02},fadeFrom:.15,fadeTo:.85,blendSeconds:.25,cave:{cutoff:420,loudness:1,fadeSeconds:.8,loopFadeSeconds:3,speed:1/1.5,litSpeed:1,speedSeconds:.3,hearFrom:.7,farLoudness:.08,farCutoff:200,darkBass:10,bassSeconds:.3},tube:{mouth:{cutoff:200,loudness:.12},centre:{cutoff:420,loudness:1},fullWithin:.35,fadeSeconds:.5}};function Ec(n){if(!kc(n))return;const e=c=>c-Math.round(c/G)*G;let t=1/0,a=1;for(const c of Pe()){const[d,u]=or(c),f=e(n.x-d),p=n.y-u,m=Math.hypot(f,p);m<t&&(t=m,a=Math.hypot(c.depth,c.bend))}const{fullWithin:s,mouth:i,centre:o}=ee.tube,l=s*.1,r=Math.min(1,Math.max(0,(t-l)/Math.max(a-l,.01))),h=1-r*r*(3-2*r);return{cutoff:i.cutoff*Math.pow(o.cutoff/i.cutoff,h),loudness:i.loudness+(o.loudness-i.loudness)*h}}function kc(n){return n.y<Z(n.x)-.03&&pt(n.x,n.y)>.03}function Tc(n){return n.y<Z(n.x)-.03&&pt(n.x,n.y)<-.01}function Sc(n){if(!Tc(n))return;const{cutoff:e,loudness:t,hearFrom:a,farLoudness:s,farCutoff:i}=ee.cave,o=Math.min(1,Math.max(0,1-wi(n.x,n.y)/a)),l=o*o*(3-2*o);return{cutoff:i*Math.pow(e/i,l),loudness:s+(t-s)*l}}function Rc(n){if(n<=0)return ee.air;const e=Math.min(1,Math.max(0,(n-ee.fadeFrom)/(ee.fadeTo-ee.fadeFrom))),t=e*e*(3-2*e),{water:a,deep:s}=ee;return{cutoff:a.cutoff*Math.pow(s.cutoff/a.cutoff,t),loudness:a.loudness+(s.loudness-a.loudness)*t}}function Ac(n,e=Math.random){return!Number.isFinite(n)||n<=0?0:e()*Math.max(0,n-10)}function Lc(n,e){const t=Math.min(Math.max(0,Math.floor(e)),Math.floor(n.length/2));if(t===0)return n;const a=n.slice(0,n.length-t);for(let s=0;s<t;s++){const i=(s+.5)/t;a[s]=n[s]*Math.sin(i*Math.PI/2)+n[n.length-t+s]*Math.cos(i*Math.PI/2)}return a}class _a{constructor(e,t,a,s=0,i=1,o=!1){this.context=e,this.fadeSeconds=s,this.speed=i,this.fromStart=o,this.wanted=!1,this.playing=!1,this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.filter.Q.value=.7,this.level=e.createGain(),this.bass=e.createBiquadFilter(),this.bass.type="lowshelf",this.bass.frequency.value=160,this.bass.gain.value=0,this.bass.connect(this.filter),this.filter.connect(this.level).connect(t),fetch(a).then(l=>l.arrayBuffer()).then(l=>e.decodeAudioData(l)).then(l=>{this.buffer=this.fadeSeconds>0?this.looped(l):l,this.wanted&&this.begin()}).catch(()=>{})}looped(e){const t=Math.floor(this.fadeSeconds*e.sampleRate),a=e.length-Math.min(t,Math.floor(e.length/2)),s=this.context.createBuffer(e.numberOfChannels,a,e.sampleRate);for(let i=0;i<e.numberOfChannels;i++)s.copyToChannel(Lc(e.getChannelData(i),t),i);return s}start(){this.wanted=!0,this.begin()}begin(){if(this.playing||!this.buffer)return;this.playing=!0;const e=this.context.createBufferSource();e.buffer=this.buffer,e.loop=!0,e.playbackRate.value=this.speed,this.source=e,e.connect(this.bass),e.start(0,this.fromStart?0:Ac(this.buffer.duration))}setSpeed(e,t){this.speed=e,this.source?.playbackRate.setTargetAtTime(e,this.context.currentTime,t)}setBass(e,t){this.bass.gain.setTargetAtTime(e,this.context.currentTime,t)}set(e,t,a){const s=this.context.currentTime;this.filter.frequency.setTargetAtTime(e,s,a),this.level.gain.setTargetAtTime(t,s,a)}}class Ic{constructor(){this.muted=!1,this.depth=-1;const e=new AudioContext,t=e.createGain();t.gain.value=ee.volume,t.connect(e.destination),this.context=e,this.master=t,this.pond=new _a(e,t,bc),this.tubes=new _a(e,t,xc),this.cave=new _a(e,t,vc,ee.cave.loopFadeSeconds,ee.cave.speed,!0),this.cave.setBass(ee.cave.darkBass,.001),this.apply(!0)}setMuted(e){this.muted=e,this.master.gain.value=e?0:ee.volume}get isMuted(){return this.muted}start(){this.context.resume(),this.pond.start(),this.tubes.start(),this.cave.start()}setDepth(e){const t=e<=0!=this.depth<=0;this.depth=e,this.apply(t)}setCaveLit(e){this.cave.setBass(e?0:ee.cave.darkBass,ee.cave.bassSeconds),this.cave.setSpeed(e?ee.cave.litSpeed:ee.cave.speed,ee.cave.speedSeconds)}setHead(e){this.tubeSong=Ec(e),this.caveSong=Sc(e),this.apply(!1)}apply(e){const{cutoff:t,loudness:a}=Rc(this.depth);this.pond.set(t,a,e?.001:ee.blendSeconds);const s=this.tubeSong??{cutoff:ee.tube.mouth.cutoff,loudness:0};this.tubes.set(s.cutoff,s.loudness,e?.001:ee.tube.fadeSeconds);const i=this.caveSong??{cutoff:ee.cave.cutoff,loudness:0};this.cave.set(i.cutoff,i.loudness,e?.001:ee.cave.fadeSeconds)}}function fs(n,e){const t=document.createElement("div");t.className="cp-heading",t.textContent="World";const a=document.createElement("div");a.className="cp-worlds";for(const s of Js()){const i=document.createElement("button");i.type="button",i.textContent=s.name,i.className=s.id===e?"cp-world current":"cp-world",i.addEventListener("click",()=>{if(s.id===e)return;po(s.id);const o=new URL(location.href);o.searchParams.has("world")&&o.searchParams.set("world",s.id),location.href=o.href}),a.append(i)}n.append(t,a)}function Bc(n,e){const t=document.createElement("div");t.id="control-panel",t.hidden=!0;for(const a of["pointerdown","contextmenu"])t.addEventListener(a,s=>s.stopPropagation());fs(t,e),n.style.pointerEvents="auto",n.style.cursor="pointer",n.addEventListener("pointerdown",a=>a.stopPropagation()),n.addEventListener("click",()=>{t.hidden=!t.hidden}),document.body.append(t)}const Oc=Object.freeze(Object.defineProperty({__proto__:null,addWorldChoice:fs,createWorldPanel:Bc},Symbol.toStringTag,{value:"Module"}));function cn(n,e,t,a,s){const i=document.createElement("label");i.className="cp-row";const o=document.createElement("span");o.className="cp-name",o.textContent=e;const l=document.createElement("span");l.className="cp-value";const r=document.createElement("input");return r.type="range",r.min=String(t),r.max=String(a),r.step=String(s),i.append(o,l,r),n.append(i),{slider:r,value:l}}function Wc(n){const e=Math.round(Math.abs(n)*100);return e===0?"none":n<0?`← ${e}%`:`${e}% →`}class Mc{constructor(e,t,a){this.toggler=e,this.environment=t,this.panel=document.createElement("div"),this.panel.id="control-panel",this.panel.hidden=!0;for(const h of["pointerdown","contextmenu"])this.panel.addEventListener(h,c=>c.stopPropagation());const s=document.createElement("div");s.className="cp-fps";const i=document.createElement("span");i.id="cp-fps-text",s.append(i);const o=document.createElement("button");if(o.type="button",o.className="cp-close",o.setAttribute("aria-label","Закрыть"),o.textContent="✕",o.addEventListener("click",()=>this.setOpen(!1)),this.panel.append(s,o),fs(this.panel,un),a){const h=document.createElement("button");h.type="button",h.className="cp-mute";const c=()=>h.textContent=a.muted?"Включить звук":"Выключить звук";c(),h.addEventListener("click",()=>{a.setMuted(!a.muted),c()}),this.panel.append(h)}const l=document.createElement("div");l.className="cp-heading",l.textContent="Environment",this.panel.append(l),this.day=cn(this.panel,"Time of day",0,1,.001);const r=document.createElement("label");r.className="cp-auto",this.auto=document.createElement("input"),this.auto.type="checkbox",r.append(this.auto,document.createTextNode(" Time passing")),this.panel.append(r),this.clouds=cn(this.panel,"Cloud cover",0,100,1),this.stream=cn(this.panel,"Water current force",-100,100,1),this.waves=cn(this.panel,"Waves",0,100,1),this.segments=cn(this.panel,"Worm segments",Ha,Pa,1),this.day.slider.addEventListener("input",()=>{this.environment.autoDay=!1,this.environment.day=Number(this.day.slider.value),this.show()}),this.auto.addEventListener("change",()=>{this.environment.autoDay=this.auto.checked,this.show()}),this.clouds.slider.addEventListener("input",()=>{this.environment.clouds=Number(this.clouds.slider.value)/100,this.show()}),this.stream.slider.addEventListener("input",()=>{this.environment.stream=Number(this.stream.slider.value)/100,this.show()}),this.waves.slider.addEventListener("input",()=>{this.environment.waves=Number(this.waves.slider.value)/100,this.show()}),this.segments.slider.addEventListener("input",()=>{this.environment.segments=Number(this.segments.slider.value),this.show()}),this.stream.slider.addEventListener("dblclick",()=>{this.environment.stream=0,this.show()}),e.style.pointerEvents="auto",e.style.cursor="pointer",e.title="Click for the control panel",e.addEventListener("pointerdown",h=>h.stopPropagation()),e.addEventListener("click",()=>this.setOpen(this.panel.hidden)),document.body.append(this.panel),this.show()}setOpen(e){this.panel.hidden=!e,document.body.classList.toggle("panel-open",e),this.show()}show(){if(this.panel.hidden)return;const e=this.environment;document.activeElement!==this.day.slider&&(this.day.slider.value=String(e.day)),this.day.value.textContent=ro(e.day),this.auto.checked=e.autoDay,this.clouds.slider.value=String(Math.round(e.clouds*100)),this.clouds.value.textContent=`${Math.round(e.clouds*100)}%`,this.stream.slider.value=String(Math.round(e.stream*100)),this.stream.value.textContent=Wc(e.stream),this.waves.slider.value=String(Math.round(e.waves*100)),this.waves.value.textContent=`${Math.round(e.waves*100)}%`,this.segments.slider.value=String(e.segments),this.segments.value.textContent=String(e.segments)}}const Nc=["левая ножка","правая ножка","начало корня"],Cc=["Л","П","К"];class Dc{constructor(e,t=!0){this.onMade=e,this.enabled=t,this.panel=document.createElement("div"),this.marks=[],this.points=[],this.open=!1,this.panel.id="clit-maker",this.panel.hidden=!0,document.body.append(this.panel),window.addEventListener("keydown",a=>{a.target instanceof HTMLInputElement||this.enabled&&a.code==="Escape"&&this.open&&this.close()})}get active(){return this.open}toggle(){this.open?this.close():this.begin()}begin(){this.open=!0,this.points=[],this.say(),this.panel.hidden=!1}close(){this.open=!1,this.points=[],this.panel.hidden=!0;for(const e of this.marks)e.remove();this.marks.length=0}say(){this.panel.textContent=`Новый клит — отметь точку ${this.points.length+1} из 3: ${Nc[this.points.length]}  (Esc — отмена)`}addPoint(e){if(!this.open)return;this.points.push(e);const t=document.createElement("div");if(t.className="clit-mark",t.textContent=Cc[this.points.length-1],document.body.append(t),this.marks.push(t),this.points.length<3){this.say();return}const[a,s,i]=this.points;this.close(),this.onMade(a,s,i)}draw(e){for(const[t,a]of this.marks.entries()){const s=e(this.points[t]);a.style.transform=`translate(${s.x}px, ${s.y}px) translate(-50%, -50%)`}}}function Uc(){return En().flatMap((n,e)=>n.clit<0?[]:[{when:{kind:"clit",index:n.clit,action:"contract"},then:{kind:"hole",index:e,action:"spit"}}])}function jc(n,e){return n.filter(t=>t.when.kind===e.kind&&t.when.index===e.index&&t.when.action===e.action).map(t=>t.then)}function Gc(n,e,t){const a=new Set,s=[e];for(;s.length>0;){const i=s.shift(),o=`${i.kind}:${i.index}:${i.action}`;a.has(o)||(a.add(o),t(i),s.push(...jc(n,i)))}}function Hc(n,e){const[t,a]=n.range??[0,e>0?e*3:1];if(n.step)return{min:t,max:a,step:n.step};const s=(a-t)/200,i=10**Math.floor(Math.log10(s)),o=[1,2,5,10].map(l=>l*i).find(l=>l>=s*.9)??i;return{min:t,max:a,step:o}}class Pc{constructor(e){this.source=e,this.frame=document.createElement("div"),this.panel=document.createElement("div"),this.title=document.createElement("div"),this.note=document.createElement("div"),this.rows=document.createElement("div"),this.onClose=()=>{},this.bones=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.frame.id="object-frame",this.frame.hidden=!0,this.panel.id="object-inspector",this.panel.hidden=!0;for(const a of["pointerdown","pointerup","contextmenu"])this.panel.addEventListener(a,s=>s.stopPropagation());const t=document.createElement("button");t.type="button",t.className="oi-close",t.textContent="×",t.title="Снять выделение (Esc)",t.addEventListener("click",()=>this.clear()),this.title.className="oi-title",this.note.className="oi-note",this.rows.className="oi-rows",this.panel.append(t,this.title,this.note,this.rows),this.bones.id="object-skeleton",this.bones.setAttribute("width","100%"),this.bones.setAttribute("height","100%"),this.bones.style.display="none",document.body.append(this.frame,this.bones,this.panel),window.addEventListener("keydown",a=>{a.code==="Escape"&&!this.panel.hidden&&this.clear()})}set closed(e){this.onClose=e}get shown(){return!this.panel.hidden}show(e,t,a,s,i=()=>{}){this.last={inspectable:e,index:t,sharedRows:a,ownRows:s,act:i},this.title.textContent=`${e.title} №${t+1}`,this.rows.replaceChildren(),this.note.textContent="";{const o=document.createElement("div");o.className="oi-actions";const l=document.createElement("button");l.type="button",l.textContent="Сбросить параметры",l.addEventListener("click",()=>this.reset()),o.append(l);for(const r of e.actions??[]){const h=document.createElement("button");h.type="button",h.textContent=r.label,h.addEventListener("click",()=>i(r.id)),o.append(h)}this.rows.append(o)}s.length>0&&this.addSection("Этот объект",s),a.length>0&&this.addSection(`Общие для всех: ${e.title.toLowerCase()}`,a),this.panel.hidden=!1,this.frame.hidden=!1}reset(){const e=this.last;if(e){for(const t of[...e.ownRows,...e.sharedRows])this.source.write(t.slot,t.initial);this.show(e.inspectable,e.index,e.sharedRows,e.ownRows,e.act)}}addSection(e,t){const a=document.createElement("div");a.className="oi-heading",a.textContent=e,this.rows.append(a);for(const s of t)this.addRow(s)}addToggle({tunable:e,slot:t}){const a=document.createElement("label");a.className="oi-toggle";const s=document.createElement("input");s.type="checkbox",s.checked=this.source.read(t)>.5,s.addEventListener("change",()=>this.source.write(t,s.checked?1:0));const i=document.createElement("span");i.textContent=e.label,a.append(s,i),this.rows.append(a)}addRow(e){if(e.tunable.toggle)return this.addToggle(e);const{tunable:t,slot:a,initial:s}=e,i=Hc(t,s),o=Math.max(0,Math.min(5,Math.ceil(-Math.log10(i.step)))),l=document.createElement("label");l.className="oi-row";const r=document.createElement("span");r.className="oi-name",r.textContent=t.label;const h=document.createElement("input");h.className="oi-value",h.type="number",h.step=String(i.step);const c=document.createElement("input");c.type="range",c.min=String(i.min),c.max=String(i.max),c.step=String(i.step);const d=f=>{f<Number(c.min)&&(c.min=String(f)),f>Number(c.max)&&(c.max=String(f)),c.value=String(f),document.activeElement!==h&&(h.value=f.toFixed(o))};d(this.source.read(a));const u=f=>{Number.isFinite(f)&&(this.source.write(a,f),d(f))};c.addEventListener("input",()=>u(Number(c.value))),h.addEventListener("input",()=>u(Number(h.value))),h.addEventListener("blur",()=>d(this.source.read(a))),l.append(r,h,c),this.rows.append(l)}frameAt(e,t,a,s){this.frame.style.transform=`translate(${e}px, ${t}px)`,this.frame.style.width=`${a}px`,this.frame.style.height=`${s}px`}skeletonAt(e,t=[]){if(!e){this.bones.style.display="none";return}const a="http://www.w3.org/2000/svg",s=[];for(const[i,o]of t){const l=document.createElementNS(a,"line");l.setAttribute("x1",String(e[i].x)),l.setAttribute("y1",String(e[i].y)),l.setAttribute("x2",String(e[o].x)),l.setAttribute("y2",String(e[o].y)),l.setAttribute("stroke","#7dffb2"),l.setAttribute("stroke-width","2"),s.push(l)}for(const i of e){const o=document.createElementNS(a,"circle");o.setAttribute("cx",String(i.x)),o.setAttribute("cy",String(i.y)),o.setAttribute("r","4"),o.setAttribute("fill","#ffffff"),o.setAttribute("stroke","#0a3a22"),o.setAttribute("stroke-width","1.5"),s.push(o)}this.bones.replaceChildren(...s),this.bones.style.display="block"}lost(e){this.frame.hidden=e,e&&this.skeletonAt(void 0)}clear(){this.panel.hidden=!0,this.frame.hidden=!0,this.skeletonAt(void 0),this.onClose()}}function qc(){const n=document.getElementById("loading"),e=document.getElementById("loading-fill"),t=document.getElementById("loading-text");let a=0,s=!1;const i=document.getElementById("loading-sea"),o=i instanceof HTMLCanvasElement?gi(i):()=>{};let l="",r;const h=()=>{e&&(e.style.width=`${Math.round(a*100)}%`),t&&l&&(t.textContent=`${l} ${Math.round(a*100)}%`)};return{progress(c,d){a=Math.max(a,Math.min(1,c)),d&&(l=d),h()},expect(c){const d=performance.now();r=setInterval(()=>{const u=.9*Math.min(1,(performance.now()-d)/1e3/Math.max(c,1));u>a&&(a=u,h())},200)},done(){!n||s||(s=!0,r&&clearInterval(r),a=1,h(),n.classList.add("done"),setTimeout(()=>{o(),n.remove()},500))}}}function Fc(n,e,t){let a;const s=(l,r)=>{e.style.transform=`translate(${l*100}%, ${-r*100}%)`,t(l,r)},i=l=>{const r=n.getBoundingClientRect(),h=r.width/2;let c=(l.clientX-(r.left+h))/h,d=-(l.clientY-(r.top+h))/h;const u=Math.hypot(c,d);u>1&&(c/=u,d/=u),s(c,d)};n.addEventListener("pointerdown",l=>{a===void 0&&(l.stopPropagation(),l.preventDefault(),a=l.pointerId,n.setPointerCapture?.(l.pointerId),n.classList.add("held"),i(l))}),n.addEventListener("pointermove",l=>{l.pointerId===a&&(l.stopPropagation(),i(l))});const o=l=>{l.pointerId===a&&(l.stopPropagation(),a=void 0,n.classList.remove("held"),s(0,0))};for(const l of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(l,o);n.addEventListener("contextmenu",l=>l.preventDefault())}function zc(){const n=document.getElementById("fullscreen"),e=document.documentElement,t=document;if(!n)return;const a=e.requestFullscreen?.bind(e)??e.webkitRequestFullscreen?.bind(e);if(!a)return;n.setAttribute("data-available","");const s=()=>(t.fullscreenElement??t.webkitFullscreenElement)!=null,i=screen.orientation,o=()=>{n.classList.toggle("on",s()),s()||i?.unlock?.()};document.addEventListener("fullscreenchange",o),document.addEventListener("webkitfullscreenchange",o),n.addEventListener("pointerdown",l=>l.stopPropagation()),n.addEventListener("click",l=>{l.stopPropagation(),s()?(t.exitFullscreen?.()??t.webkitExitFullscreen?.())?.catch?.(()=>{}):(e.requestFullscreen?e.requestFullscreen({navigationUI:"hide"}):a())?.then?.(()=>i?.lock?.("landscape")?.catch?.(()=>{}))?.catch?.(()=>{})})}const pe=document.getElementById("pond"),Yc=1920,Ca=new URLSearchParams(location.search),Da=Number(Ca.get("scale"));let Rt=Da>0?Math.min(1,Math.max(.05,Da)):window.matchMedia?.("(pointer: coarse)").matches?.4:1;const Hs=.2;let Vn=Number(Ca.get("steps"))>=1?Math.min(3,Math.floor(Number(Ca.get("steps")))):window.matchMedia?.("(pointer: coarse)").matches?1:3;function $n(){const n=Math.max(64,Math.min(window.innerWidth*(window.devicePixelRatio||1),Yc)*Rt);pe.width=Math.floor(n),pe.height=Math.max(1,Math.floor(n*window.innerHeight/window.innerWidth))}function Jc(){let n=0,e=performance.now(),t=0;const a=performance.now();let s=a;return()=>{if(Da>0)return;const i=performance.now(),o=i-s>500;if(s=i,o||document.hidden){n=0,e=i,t=0;return}if(n++,i-a<8e3){n=0,e=i;return}const l=(i-e)/1e3;if(l<1.5||n<2)return;const r=n/l;n=0,e=i,r<24&&Rt>Hs?(Rt=Math.max(Hs,Rt*.75),t=0,$n()):r<24&&Vn>1?(Vn=1,t=0):r>56&&Rt<1?++t>=2&&(Rt=Math.min(1,Rt*1.2),t=0,$n()):t=0}}function Kc(){const n=document.getElementById("fps");window.addEventListener("keydown",l=>{l.code==="F3"&&(n.hidden=!n.hidden)});const e=document.getElementById("slow-notice");let t=!1;e.addEventListener("click",()=>{t=!0,e.hidden=!0});for(const l of["pointerdown","contextmenu"])e.addEventListener(l,r=>r.stopPropagation());let a=0,s=0,i=performance.now(),o=performance.now();return()=>{const l=performance.now(),r=l-o>500;if(o=l,r||document.hidden){s=0,i=l,a=0;return}if(s++,l-i<500)return;const h=s*1e3/(l-i);h<10?++a>=6&&!t&&(e.hidden=!1):(a=0,h>=12&&(e.hidden=!0));const c=`${Math.round(s*1e3/(l-i))} fps`;document.getElementById("fps-text").textContent=c;const d=document.getElementById("cp-fps-text");d&&(d.textContent=c),s=0,i=l}}async function Vc(){if(!new URLSearchParams(location.search).has("anyGpu"))return Lr()}async function $c(){const{startBreastWorld:n}=await ma(async()=>{const{startBreastWorld:s}=await import("./BreastWorld-6ZJzyta_.js");return{startBreastWorld:s}},__vite__mapDeps([0,1]),import.meta.url),{createWorldPanel:e}=await ma(async()=>{const{createWorldPanel:s}=await Promise.resolve().then(()=>Oc);return{createWorldPanel:s}},void 0,import.meta.url),t=document.createElement("canvas");t.id="world",pe.replaceWith(t),document.getElementById("keys")?.remove();const a=document.getElementById("fps");document.getElementById("fps-text").textContent="settings",e(a,"breasts"),n(t)}function Xc(){let n=!1;const e=t=>{if(n)return;n=!0;const a=document.createElement("div");a.id="problem",a.textContent=t.length>400?`${t.slice(0,400)}…`:t,document.body.append(a)};window.addEventListener("gpu-problem",t=>e(String(t.detail))),window.addEventListener("error",t=>e(`Ошибка: ${t.message}`)),window.addEventListener("unhandledrejection",t=>e(`Ошибка: ${t.reason instanceof Error?t.reason.message:String(t.reason)}`))}async function Zc(){Xc();const n=qc();if(zc(),Vs()==="breasts")return n.done(),$c();const e=new Ic,t=new wl;e.setCaveLit(t.on);const a=await Vc();if(a){n.done(),e.setDepth(ee.fadeFrom),e.start();for(const _ of["pointerdown","keydown"])window.addEventListener(_,()=>e.start(),{once:!0});Dr(a);return}$n(),window.addEventListener("resize",$n);let s;if(new URLSearchParams(location.search).has("profile")){const _=document.createElement("pre");_.style.cssText="position:fixed;top:8px;right:8px;margin:0;padding:8px 10px;background:#000c;color:#9f9;font:12px monospace;z-index:10;user-select:text;-webkit-user-select:text;cursor:text;pointer-events:auto",document.body.append(_);let B="",M=!1;const R=()=>{_.textContent!==B&&(_.textContent=B)},v=()=>{const N=window.getSelection();return M||N!==null&&!N.isCollapsed&&_.contains(N.anchorNode)};_.addEventListener("pointerenter",()=>M=!0),_.addEventListener("pointerleave",()=>{M=!1,v()||R()}),s=N=>{B=N,v()||R(),console.log(N)}}n.progress(.02,"Готовим пруд");const i="yeichko.loadSeconds";let o=20;try{o=Number(localStorage.getItem(i))||o}catch{}n.expect(o);const l=performance.now(),r=await ds.create(pe,s,_=>n.progress(_>=1?1:_*.85,_<.1?"Готовим пруд":"Собираем шейдеры"));try{localStorage.setItem(i,String(Math.round((performance.now()-l)/1e3*10)/10))}catch{}Object.assign(r.environment,fo());let h=JSON.stringify(r.environment.autoDay?{...r.environment,day:0}:r.environment);setInterval(()=>{const _=JSON.stringify(r.environment.autoDay?{...r.environment,day:0}:r.environment);_!==h&&(h=_,uo(r.environment))},500);const c=_=>_ instanceof Element&&_.closest(".keycap, .mouse-button, .touch-button, #joystick, #fullscreen, #control-panel, #object-inspector, #fps, #slow-notice, #problem, #error, #requirements")!==null,d=new wc(window,void 0,c),u=new ka,f=go(un,Tn);f&&u.place(f.x,f.y),`${u.x}${u.y}`;const p=document.createElement("div");p.id="camera-position",p.hidden=!Tn,document.body.append(p),new Tr(u,window,()=>window.innerHeight,c);const m=Kc(),w=Jc(),y=()=>e.start();for(const _ of["pointerdown","keydown"])window.addEventListener(_,y,{once:!0});e.setMuted(_o());const k=new Mc(document.getElementById("fps"),r.environment,{get muted(){return e.isMuted},setMuted:_=>{e.setMuted(_),mo(_)}});setInterval(()=>k.show(),200);const x=document.getElementById("key-swim"),g=document.getElementById("key-boost"),b=document.getElementById("key-squirt"),A=document.getElementById("key-press"),O=(_,B)=>{const M=R=>{R.stopPropagation(),d.setHeld(B,!1)};_.addEventListener("pointerdown",R=>{R.stopPropagation(),R.preventDefault(),_.setPointerCapture?.(R.pointerId),d.setHeld(B,!0)});for(const R of["pointerup","pointercancel","lostpointercapture"])_.addEventListener(R,M);_.addEventListener("contextmenu",R=>R.preventDefault())};O(x,"swim"),O(g,"boost"),O(b,"squirt"),O(A,"press");const F=document.getElementById("touch-squirt"),z=document.getElementById("touch-boost");O(F,"squirt"),O(z,"boost");const D=document.getElementById("joystick");D&&!Tn&&window.matchMedia("(pointer: coarse)").matches&&(d.stickOnly=!0,Fc(D,document.getElementById("joystick-knob"),(_,B)=>d.setStick(_,B)));const U=new Pc({read:_=>r.tunable(_),write:(_,B)=>r.setTunable(_,B)});let j;const P=un==="jiggle"?new(await ma(async()=>{const{JiggleBreasts:_}=await import("./JiggleBreasts-DaVVdTq5.js");return{JiggleBreasts:_}},__vite__mapDeps([2,1]),import.meta.url)).JiggleBreasts(pe,r):void 0;U.closed=()=>{j=void 0};const re=_=>{const B=Lt(_,J.squeeze),M=performance.now(),R=()=>{const v=(performance.now()-M)/1e3;r.setTunable(B,kl(v)),v<Tl?requestAnimationFrame(R):r.setTunable(B,0)};R()},_e=_=>{const B=Ns(_,qh),M=performance.now(),R=()=>{const v=(performance.now()-M)/1e3;r.setTunable(B,zh(v)),v<fn.hold+fn.fade?requestAnimationFrame(R):r.setTunable(B,0)};R()},ne=Uc(),xe=_=>{_.kind==="clit"&&_.action==="contract"&&re(_.index),_.kind==="hole"&&_.action==="spit"&&_e(_.index)},Ne=new Map,We=_=>{P?.clear(),j={kind:_.kind,index:_.index};const B=qi[_.kind],M=(ae,le)=>(Ne.has(le)||Ne.set(le,r.tunable(le)),{tunable:ae,slot:le,initial:Ne.get(le)}),R=B.shared.map(ae=>M(ae,ls[ae.key])),v=B.own.map((ae,le)=>M(ae,_.kind==="hole"?Ns(_.index,le):Lt(_.index,le))),N=ae=>{(_.kind==="clit"||_.kind==="hole")&&Gc(ne,{kind:_.kind,index:_.index,action:ae},xe)};U.show(B,_.index,R,v,N)},Se=async()=>{const _=await r.readObjects(),B=pe.width/pe.height,M=P?P.camera():js(_,r.environment.segments,B);return{objects:dc(_,r.environment.segments,R=>3+Math.min(Math.max(Math.round(r.tunable(Lt(R,Bi))),1),Qt)),camera:M,aspect:B}},Ce=()=>{const _=pe.width/pe.height;return{camera:{x:Ma(u.x,_),y:u.y},aspect:_}},qe=new Dc((_,B,M)=>{let R=-1;for(let v=0;v<Ze;v++)if(r.tunable(Lt(v,J.active))<.5){R=v;break}R<0||(Wi(Sl(_,B,M)).forEach((v,N)=>r.setTunable(Lt(R,N),v)),We({kind:"clit",index:R,x:M.x,y:M.y}))},Tn);let Me=!1;window.matchMedia("(pointer: coarse)").matches||window.addEventListener("keydown",_=>{_.code!=="KeyC"||_.repeat||_.ctrlKey||_.metaKey||_.altKey||_.target instanceof HTMLInputElement||(Me=!Me,document.body.style.cursor=Me?"crosshair":"")});const De=new _c(pe,r,(_,B)=>js(_,r.environment.segments,B));window.addEventListener("keydown",_=>{_.code!=="KeyV"||_.repeat||_.ctrlKey||_.metaKey||_.altKey||_.target instanceof HTMLInputElement||(P?P.toggleBonesOnly():De.toggle())}),window.addEventListener("keydown",_=>{_.ctrlKey||_.metaKey||_.altKey||_.target instanceof HTMLInputElement||(_.code==="KeyF"&&!_.repeat&&r.askSnap(!(P?.snapped??!1)),_.code==="KeyG"&&r.setSucking(!0),_.code==="KeyH"&&!_.repeat&&r.toggleOpaque())}),window.addEventListener("keyup",_=>{_.code==="KeyG"&&r.setSucking(!1)});let dt;window.addEventListener("wheel",_=>{_.target instanceof HTMLCanvasElement&&(_.preventDefault(),vr(_.deltaMode===1?_.deltaY*33:_.deltaY))},{passive:!1}),window.addEventListener("pointerdown",_=>{dt={x:_.clientX,y:_.clientY}}),window.addEventListener("pointerup",_=>{const B=dt;if(dt=void 0,!!Me&&!(!B||Math.hypot(_.clientX-B.x,_.clientY-B.y)>6)&&!(_.target instanceof Element&&_.target.closest(".keycap, .mouse-button, .touch-button, #fullscreen, #control-panel, #object-inspector, #fps, #slow-notice, #problem, #error, #requirements"))){if(qe.active){const{camera:M,aspect:R}=Ce(),v=pa(M,R,window.innerWidth,window.innerHeight,_.clientX,_.clientY);v.x=ko(v.x),qe.addPoint(v);return}if(P){const M=pe.width/pe.height;if(P.choose(pa(P.camera(M),M,window.innerWidth,window.innerHeight,_.clientX,_.clientY))){U.clear();return}}Se().then(({objects:M,camera:R,aspect:v})=>{const N=pa(R,v,window.innerWidth,window.innerHeight,_.clientX,_.clientY),ae=fc(M,N.x,N.y);ae&&We(ae)})}});let E=!1;const C=()=>{!j||E||(E=!0,Se().then(({objects:_,camera:B,aspect:M})=>{const R=j?uc(_,j):void 0;if(U.lost(!R),!R)return;const v=window.innerWidth,N=window.innerHeight,ae=Na(B,M,v,N,R.x,R.y),le=Math.max(16,R.halfWidth*2*N/Q.height),kn=Math.max(16,R.halfHeight*2*N/Q.height);U.frameAt(ae.x-le/2,ae.y-kn/2,le,kn),U.skeletonAt(R.skeleton?.points.map(nn=>Na(B,M,v,N,nn.x,nn.y)),R.skeleton?.bones)}).finally(()=>{E=!1}))};window.addEventListener("pointerdown",_=>{_.button!==0||c(_.target)||qe.active||(performance.now(),_.clientX,_.clientY)}),window.addEventListener("pointermove",_=>{_.clientX,_.clientY,_.buttons&1});for(const _ of["pointerup","pointercancel"])window.addEventListener(_,()=>!1);window.addEventListener("blur",()=>!1);let q=!1,Re=performance.now(),Ee=0,Tt=0,Ue=0;const Ut=2,tn=_=>{if(Ue>=Ut){requestAnimationFrame(tn);return}const B=Math.min(.1,(_-Re)/1e3);if(Ee+=B,Re=_,P){const v=P.update(pe.width/pe.height,B);r.setCamera(v.x,v.y)}const M=d.read();x.classList.toggle("pressed",M.swim),g.classList.toggle("pressed",M.special),b.classList.toggle("pressed",M.secrete),A.classList.toggle("pressed",M.press),F.classList.toggle("pressed",M.secrete),z.classList.toggle("pressed",M.special);const R=Math.min(Vn,Math.floor(Ee/$e));for(let v=0;v<R;v++)r.step(M,v===R-1),Ee-=$e;Vn===1&&(Ee=Math.min(Ee,$e)),t.advance(B),r.setLamp(t.lamp,t.lever),P?.draw(pe.width/pe.height,B),De.draw(pe.width/pe.height),r.render(Ee/$e),Ue++,r.whenGpuIdle().then(()=>{Ue--,n.done()}),m(),w(),C(),!q&&Tt++%3===0&&(q=!0,r.readWorm().then(v=>{const N=v.reserve<L.cost;b.classList.toggle("disabled",N),F.classList.toggle("disabled",N),(Hn?r.readFatty():Promise.resolve(void 0)).then(ae=>{const le=ae??(Hn?_i():void 0)??v.head;e.setDepth(it-le.y),e.setHead(le),t.touch(le)&&e.setCaveLit(t.on),q=!1})})),requestAnimationFrame(tn)};requestAnimationFrame(tn)}Zc().catch(n=>{console.error(n);const e=document.createElement("div");e.id="error",e.textContent=String(n instanceof Error?n.message:n),document.body.replaceChildren(e)});export{fe as A,Oa as B,Qn as C,xt as D,pc as E,Ii as F,J as G,rd as H,Lt as I,as as J,Qt as K,Zn as L,Q as M,$ as N,Pc as O,Xe as P,Li as Q,Bi as R,Y as S,Kn as T,Wn as U,th as V,L as W,Kt as X,Z as Y,td as Z,Be as _,Ms as a,Di as b,bh as c,y0 as d,Fi as e,Hi as f,b0 as g,H as h,Qc as i,T as j,ed as k,Yt as l,hh as m,ad as n,sd as o,G as p,Aa as q,od as r,nd as s,id as t,_h as u,js as v,ar as w,Xi as x,Ma as y,Na as z};
