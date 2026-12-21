(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function t(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(n){if(n.ep)return;n.ep=!0;const s=t(n);fetch(n.href,s)}})();var Re;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(Re||(Re={}));class vi extends Error{constructor(i,t,a){super(i),this.message=i,this.code=t,this.data=a}}const yt=e=>{var i,t;return e?.androidBridge?"android":!((t=(i=e?.webkit)===null||i===void 0?void 0:i.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},kt=e=>{const i=e.CapacitorCustomPlatform||null,t=e.Capacitor||{},a=t.Plugins=t.Plugins||{},n=()=>i!==null?i.name:yt(e),s=()=>n()!=="web",o=m=>{const h=x.get(m);return!!(h?.platforms.has(n())||d(m))},d=m=>{var h;return(h=t.PluginHeaders)===null||h===void 0?void 0:h.find(E=>E.name===m)},f=m=>e.console.error(m),x=new Map,_=(m,h={})=>{const E=x.get(m);if(E)return console.warn(`Capacitor plugin "${m}" already registered. Cannot register plugins twice.`),E.proxy;const r=n(),T=d(m);let V;const A=async()=>(!V&&r in h?V=typeof h[r]=="function"?V=await h[r]():V=h[r]:i!==null&&!V&&"web"in h&&(V=typeof h.web=="function"?V=await h.web():V=h.web),V),q=(b,k)=>{var L,N;if(T){const F=T?.methods.find(Z=>k===Z.name);if(F)return F.rtype==="promise"?Z=>t.nativePromise(m,k.toString(),Z):(Z,u)=>t.nativeCallback(m,k.toString(),Z,u);if(b)return(L=b[k])===null||L===void 0?void 0:L.bind(b)}else{if(b)return(N=b[k])===null||N===void 0?void 0:N.bind(b);throw new vi(`"${m}" plugin is not implemented on ${r}`,Re.Unimplemented)}},j=b=>{let k;const L=(...N)=>{const F=A().then(Z=>{const u=q(Z,b);if(u){const p=u(...N);return k=p?.remove,p}else throw new vi(`"${m}.${b}()" is not implemented on ${r}`,Re.Unimplemented)});return b==="addListener"&&(F.remove=async()=>k()),F};return L.toString=()=>`${b.toString()}() { [capacitor code] }`,Object.defineProperty(L,"name",{value:b,writable:!1,configurable:!1}),L},D=j("addListener"),R=j("removeListener"),U=(b,k)=>{const L=D({eventName:b},k).then(Z=>Z),N=async()=>{const Z=await L;await R({eventName:b,callbackId:Z})},F=new Promise(Z=>L.then(()=>Z({remove:N})));return F.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await N()},F},$=new Proxy({},{get(b,k){switch(k){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return T?U:D;case"removeListener":return R;default:return j(k)}}});return a[m]=$,x.set(m,{name:m,proxy:$,platforms:new Set([...Object.keys(h),...T?[r]:[]])}),$};return t.convertFileSrc||(t.convertFileSrc=m=>m),t.getPlatform=n,t.handleError=f,t.isNativePlatform=s,t.isPluginAvailable=o,t.registerPlugin=_,t.Exception=vi,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},xt=e=>e.Capacitor=kt(e),Ee=xt(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Ce=Ee.registerPlugin;class Pi{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(i,t){let a=!1;this.listeners[i]||(this.listeners[i]=[],a=!0),this.listeners[i].push(t);const s=this.windowListeners[i];s&&!s.registered&&this.addWindowListener(s),a&&this.sendRetainedArgumentsForEvent(i);const o=async()=>this.removeListener(i,t);return Promise.resolve({remove:o})}async removeAllListeners(){this.listeners={};for(const i in this.windowListeners)this.removeWindowListener(this.windowListeners[i]);this.windowListeners={}}notifyListeners(i,t,a){const n=this.listeners[i];if(!n){if(a){let s=this.retainedEventArguments[i];s||(s=[]),s.push(t),this.retainedEventArguments[i]=s}return}n.forEach(s=>s(t))}hasListeners(i){var t;return!!(!((t=this.listeners[i])===null||t===void 0)&&t.length)}registerWindowListener(i,t){this.windowListeners[t]={registered:!1,windowEventName:i,pluginEventName:t,handler:a=>{this.notifyListeners(t,a)}}}unimplemented(i="not implemented"){return new Ee.Exception(i,Re.Unimplemented)}unavailable(i="not available"){return new Ee.Exception(i,Re.Unavailable)}async removeListener(i,t){const a=this.listeners[i];if(!a)return;const n=a.indexOf(t);n!==-1&&this.listeners[i].splice(n,1),this.listeners[i].length||this.removeWindowListener(this.windowListeners[i])}addWindowListener(i){window.addEventListener(i.windowEventName,i.handler),i.registered=!0}removeWindowListener(i){i&&(window.removeEventListener(i.windowEventName,i.handler),i.registered=!1)}sendRetainedArgumentsForEvent(i){const t=this.retainedEventArguments[i];t&&(delete this.retainedEventArguments[i],t.forEach(a=>{this.notifyListeners(i,a)}))}}const Qi=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Fi=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class wt extends Pi{async getCookies(){const i=document.cookie,t={};return i.split(";").forEach(a=>{if(a.length<=0)return;let[n,s]=a.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");n=Fi(n).trim(),s=Fi(s).trim(),t[n]=s}),t}async setCookie(i){try{const t=Qi(i.key),a=Qi(i.value),n=i.expires?`; expires=${i.expires.replace("expires=","")}`:"",s=(i.path||"/").replace("path=",""),o=i.url!=null&&i.url.length>0?`domain=${i.url}`:"";document.cookie=`${t}=${a||""}${n}; path=${s}; ${o};`}catch(t){return Promise.reject(t)}}async deleteCookie(i){try{document.cookie=`${i.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const i=document.cookie.split(";")||[];for(const t of i)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(i){return Promise.reject(i)}}async clearAllCookies(){try{await this.clearCookies()}catch(i){return Promise.reject(i)}}}Ce("CapacitorCookies",{web:()=>new wt});const _t=async e=>new Promise((i,t)=>{const a=new FileReader;a.onload=()=>{const n=a.result;i(n.indexOf(",")>=0?n.split(",")[1]:n)},a.onerror=n=>t(n),a.readAsDataURL(e)}),St=(e={})=>{const i=Object.keys(e);return Object.keys(e).map(n=>n.toLocaleLowerCase()).reduce((n,s,o)=>(n[s]=e[i[o]],n),{})},$t=(e,i=!0)=>e?Object.entries(e).reduce((a,n)=>{const[s,o]=n;let d,f;return Array.isArray(o)?(f="",o.forEach(x=>{d=i?encodeURIComponent(x):x,f+=`${s}=${d}&`}),f.slice(0,-1)):(d=i?encodeURIComponent(o):o,f=`${s}=${d}`),`${a}&${f}`},"").substr(1):null,Et=(e,i={})=>{const t=Object.assign({method:e.method||"GET",headers:e.headers},i),n=St(e.headers)["content-type"]||"";if(typeof e.data=="string")t.body=e.data;else if(n.includes("application/x-www-form-urlencoded")){const s=new URLSearchParams;for(const[o,d]of Object.entries(e.data||{}))s.set(o,d);t.body=s.toString()}else if(n.includes("multipart/form-data")||e.data instanceof FormData){const s=new FormData;if(e.data instanceof FormData)e.data.forEach((d,f)=>{s.append(f,d)});else for(const d of Object.keys(e.data))s.append(d,e.data[d]);t.body=s;const o=new Headers(t.headers);o.delete("content-type"),t.headers=o}else(n.includes("application/json")||typeof e.data=="object")&&(t.body=JSON.stringify(e.data));return t};class Ct extends Pi{async request(i){const t=Et(i,i.webFetchExtra),a=$t(i.params,i.shouldEncodeUrlParams),n=a?`${i.url}?${a}`:i.url,s=await fetch(n,t),o=s.headers.get("content-type")||"";let{responseType:d="text"}=s.ok?i:{};o.includes("application/json")&&(d="json");let f,x;switch(d){case"arraybuffer":case"blob":x=await s.blob(),f=await _t(x);break;case"json":f=await s.json();break;default:f=await s.text()}const _={};return s.headers.forEach((m,h)=>{_[h]=m}),{data:f,headers:_,status:s.status,url:s.url}}async get(i){return this.request(Object.assign(Object.assign({},i),{method:"GET"}))}async post(i){return this.request(Object.assign(Object.assign({},i),{method:"POST"}))}async put(i){return this.request(Object.assign(Object.assign({},i),{method:"PUT"}))}async patch(i){return this.request(Object.assign(Object.assign({},i),{method:"PATCH"}))}async delete(i){return this.request(Object.assign(Object.assign({},i),{method:"DELETE"}))}}Ce("CapacitorHttp",{web:()=>new Ct});var Wi;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(Wi||(Wi={}));var zi;(function(e){e.StatusBar="StatusBar",e.NavigationBar="NavigationBar"})(zi||(zi={}));class Lt extends Pi{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Ce("SystemBars",{web:()=>new Lt});const Vt="modulepreload",Mt=function(e,i){return new URL(e,i).href},Zi={},hi=function(i,t,a){let n=Promise.resolve();if(t&&t.length>0){let x=function(_){return Promise.all(_.map(m=>Promise.resolve(m).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const o=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),f=d?.nonce||d?.getAttribute("nonce");n=x(t.map(_=>{if(_=Mt(_,a),_ in Zi)return;Zi[_]=!0;const m=_.endsWith(".css"),h=m?'[rel="stylesheet"]':"";if(a)for(let r=o.length-1;r>=0;r--){const T=o[r];if(T.href===_&&(!m||T.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${_}"]${h}`))return;const E=document.createElement("link");if(E.rel=m?"stylesheet":Vt,m||(E.as="script"),E.crossOrigin="",E.href=_,f&&E.setAttribute("nonce",f),document.head.appendChild(E),m)return new Promise((r,T)=>{E.addEventListener("load",r),E.addEventListener("error",()=>T(new Error(`Unable to preload CSS for ${_}`)))})}))}function s(o){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=o,window.dispatchEvent(d),!d.defaultPrevented)throw o}return n.then(o=>{for(const d of o||[])d.status==="rejected"&&s(d.reason);return i().catch(s)})},Tt=Ce("App",{web:()=>hi(()=>import("./web-CZiFAwdo.js"),[],import.meta.url).then(e=>new e.AppWeb)}),At=Ce("SplashScreen",{web:()=>hi(()=>import("./web-toGMvxTl.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var ci;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(ci||(ci={}));var Ki;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(Ki||(Ki={}));const qt=Ce("StatusBar"),Se=[{c:"A",en:"apple",vi:"quả táo",e:"🍎",ph:"A for apple",fx:"Ah ah apple! Yum yum!"},{c:"B",en:"ball",vi:"quả bóng",e:"⚽",ph:"B for ball",fx:"Buh buh ball! Bounce bounce!"},{c:"C",en:"cat",vi:"con mèo",e:"🐱",ph:"C for cat",fx:"Kuh kuh cat! Meow meow!"},{c:"D",en:"dog",vi:"con chó",e:"🐶",ph:"D for dog",fx:"Duh duh dog! Woof woof!"},{c:"E",en:"egg",vi:"quả trứng",e:"🥚",ph:"E for egg",fx:"Eh eh egg! Crack, crack!"},{c:"F",en:"fish",vi:"con cá",e:"🐟",ph:"F for fish",fx:"Fff fish! Blub blub!"},{c:"G",en:"grapes",vi:"chùm nho",e:"🍇",ph:"G for grapes",fx:"Guh guh grapes! So yummy!"},{c:"H",en:"hat",vi:"cái mũ",e:"👒",ph:"H for hat",fx:"Huh huh hat! Hat on my head!"},{c:"I",en:"ice cream",vi:"cây kem",e:"🍦",ph:"I for ice cream",fx:"Ih ih ice cream! Brrr, so cold!"},{c:"J",en:"juice",vi:"nước ép",e:"🧃",ph:"J for juice",fx:"Juh juh juice! Glug glug glug!"},{c:"K",en:"kite",vi:"con diều",e:"🪁",ph:"K for kite",fx:"Kuh kuh kite! Fly up high!"},{c:"L",en:"lion",vi:"sư tử",e:"🦁",ph:"L for lion",fx:"Lll lion! Roar!"},{c:"M",en:"moon",vi:"mặt trăng",e:"🌙",ph:"M for moon",fx:"Mmm moon! Good night, moon!"},{c:"N",en:"nose",vi:"cái mũi",e:"👃",ph:"N for nose",fx:"Nnn nose! Beep beep!"},{c:"O",en:"orange",vi:"quả cam",e:"🍊",ph:"O for orange",fx:"Oh oh orange! So juicy!"},{c:"P",en:"pig",vi:"con heo",e:"🐷",ph:"P for pig",fx:"Puh puh pig! Oink oink!"},{c:"Q",en:"queen",vi:"nữ hoàng",e:"👸",ph:"Q for queen",fx:"Kwuh kwuh queen! Hello, your majesty!"},{c:"R",en:"rabbit",vi:"con thỏ",e:"🐰",ph:"R for rabbit",fx:"Rrr rabbit! Hop hop hop!"},{c:"S",en:"sun",vi:"mặt trời",e:"☀️",ph:"S for sun",fx:"Sss sun! Shine, shine, shine!"},{c:"T",en:"tree",vi:"cái cây",e:"🌳",ph:"T for tree",fx:"Tuh tuh tree! Rustle rustle!"},{c:"U",en:"umbrella",vi:"cái ô",e:"☂️",ph:"U for umbrella",fx:"Uh uh umbrella! Splash!"},{c:"V",en:"violin",vi:"đàn vi-ô-lông",e:"🎻",ph:"V for violin",fx:"Vvv violin! La la la!"},{c:"W",en:"water",vi:"nước",e:"💧",ph:"W for water",fx:"Wuh wuh water! Splash splash!"},{c:"X",en:"fox",vi:"con cáo",e:"🦊",ph:"X, like in fox",fx:"Ks ks fox! Fox ends with x!"},{c:"Y",en:"yo-yo",vi:"con quay yo-yo",e:"🪀",ph:"Y for yo-yo",fx:"Yuh yuh yo-yo! Up and down!"},{c:"Z",en:"zebra",vi:"ngựa vằn",e:"🦓",ph:"Z for zebra",fx:"Zzz zebra! Zoom zoom!"}],bi=[{en:"apple",vi:"quả táo",e:"🍎"},{en:"ball",vi:"quả bóng",e:"⚽"},{en:"cup",vi:"cái cốc",e:"☕"},{en:"banana",vi:"quả chuối",e:"🍌"},{en:"bread",vi:"bánh mì",e:"🍞"},{en:"cake",vi:"bánh ngọt",e:"🍰"},{en:"milk",vi:"hộp sữa",e:"🥛"},{en:"strawberry",vi:"quả dâu tây",e:"🍓"}],Bt=[{en:"cup",vi:"cái cốc",e:"☕"},{en:"banana",vi:"quả chuối",e:"🍌"},{en:"bread",vi:"bánh mì",e:"🍞"},{en:"cake",vi:"bánh ngọt",e:"🍰"},{en:"milk",vi:"sữa",e:"🥛"},{en:"bird",vi:"con chim",e:"🐦"},{en:"duck",vi:"con vịt",e:"🦆"},{en:"car",vi:"ô tô",e:"🚗"},{en:"book",vi:"quyển sách",e:"📘"},{en:"house",vi:"ngôi nhà",e:"🏠"},{en:"flower",vi:"bông hoa",e:"🌸"},{en:"star",vi:"ngôi sao",e:"⭐"},{en:"frog",vi:"con ếch",e:"🐸"},{en:"bear",vi:"con gấu",e:"🐻"}],ei=(()=>{const e=new Set,i=[];for(const t of[...Se,...Bt]){const a=t.en.toLowerCase();e.has(a)||(e.add(a),i.push({en:t.en,vi:t.vi,e:t.e}))}return i})(),Pt=[{en:"library",vi:"thư viện",clueEn:"A quiet place full of books"},{en:"elephant",vi:"con voi",clueEn:"Huge gray animal with a trunk"},{en:"beautiful",vi:"xinh đẹp",clueEn:"Very lovely to look at"},{en:"mountain",vi:"ngọn núi",clueEn:"Very tall rocky land"},{en:"kitchen",vi:"nhà bếp",clueEn:"Room where we cook food"},{en:"hospital",vi:"bệnh viện",clueEn:"Place where doctors help you"},{en:"weather",vi:"thời tiết",clueEn:"Sunny, rainy, or windy outside"},{en:"breakfast",vi:"bữa sáng",clueEn:"First meal of the morning"},{en:"holiday",vi:"kỳ nghỉ",clueEn:"Special days off for fun"},{en:"neighbor",vi:"hàng xóm",clueEn:"Person living next door"},{en:"dangerous",vi:"nguy hiểm",clueEn:"Not safe; could hurt you"},{en:"important",vi:"quan trọng",clueEn:"Matters a lot"},{en:"adventure",vi:"cuộc phiêu lưu",clueEn:"An exciting journey"},{en:"knowledge",vi:"kiến thức",clueEn:"What you learn and know"},{en:"vegetable",vi:"rau củ",clueEn:"Healthy plant food like carrots"},{en:"strange",vi:"kỳ lạ",clueEn:"Unusual or surprising"},{en:"science",vi:"khoa học",clueEn:"Study of how nature works"},{en:"planet",vi:"hành tinh",clueEn:"Large world orbiting a star"},{en:"bridge",vi:"cây cầu",clueEn:"Path built across a river"},{en:"journey",vi:"hành trình",clueEn:"A long trip to a new place"},{en:"recycle",vi:"tái chế",clueEn:"Turn old items into new ones"},{en:"friendly",vi:"thân thiện",clueEn:"Kind and nice to others"},{en:"curious",vi:"tò mò",clueEn:"Eager to learn new things"},{en:"universe",vi:"vũ trụ",clueEn:"All of space, stars & planets"}],ze=[{en:"red",vi:"đỏ",hex:"#ef4444",stroke:"#b91c1c"},{en:"blue",vi:"xanh dương",hex:"#3b82f6",stroke:"#1d4ed8"},{en:"yellow",vi:"vàng",hex:"#facc15",stroke:"#ca8a04"},{en:"green",vi:"xanh lá",hex:"#22c55e",stroke:"#15803d"},{en:"purple",vi:"tím",hex:"#a855f7",stroke:"#7e22ce"},{en:"orange",vi:"cam",hex:"#f97316",stroke:"#c2410c"},{en:"pink",vi:"hồng",hex:"#f472b6",stroke:"#be185d"},{en:"brown",vi:"nâu",hex:"#925c36",stroke:"#5c381f"}],Ze=[{en:"circle",vi:"hình tròn",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="#ef4444" stroke="#b91c1c" stroke-width="5"/></svg>'},{en:"square",vi:"hình vuông",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><rect x="16" y="16" width="68" height="68" rx="10" fill="#3b82f6" stroke="#1d4ed8" stroke-width="5"/></svg>'},{en:"triangle",vi:"hình tam giác",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,14 88,84 12,84" stroke-linejoin="round" fill="#22c55e" stroke="#15803d" stroke-width="5"/></svg>'},{en:"star",vi:"ngôi sao",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,10 61,36 90,38 68,57 75,86 50,70 25,86 32,57 10,38 39,36" stroke-linejoin="round" fill="#facc15" stroke="#ca8a04" stroke-width="5"/></svg>'},{en:"heart",vi:"trái tim",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 85 C20 65 10 46 10 31 C10 18 20 10 32 10 C40 10 46 15 50 22 C54 15 60 10 68 10 C80 10 90 18 90 31 C90 46 80 65 50 85 Z" fill="#f472b6" stroke="#be185d" stroke-width="5"/></svg>'},{en:"diamond",vi:"hình thoi",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,10 86,50 50,90 14,50" stroke-linejoin="round" fill="#a855f7" stroke="#7e22ce" stroke-width="5"/></svg>'}],jt=[{id:"cat",e:"🐱",en:"cat",vi:"con mèo"},{id:"dog",e:"🐶",en:"dog",vi:"con chó"},{id:"rabbit",e:"🐰",en:"rabbit",vi:"con thỏ"},{id:"lion",e:"🦁",en:"lion",vi:"sư tử"},{id:"frog",e:"🐸",en:"frog",vi:"con ếch"},{id:"duck",e:"🦆",en:"duck",vi:"con vịt"},{id:"apple",e:"🍎",en:"apple",vi:"quả táo"},{id:"banana",e:"🍌",en:"banana",vi:"quả chuối"},{id:"sun",e:"☀️",en:"sun",vi:"mặt trời"},{id:"moon",e:"🌙",en:"moon",vi:"mặt trăng"},{id:"car",e:"🚗",en:"car",vi:"ô tô"},{id:"flower",e:"🌸",en:"flower",vi:"bông hoa"}],Nt=[["Hooray!","Hoan hô!"],["Yay!","Hoan hô bé!"],["Wow!","Giỏi quá!"],["Super!","Tuyệt vời!"],["Awesome!","Siêu quá!"],["Great job!","Bé giỏi ghê!"],["You did it!","Làm được rồi!"]],Ye=[{id:"bear",emoji:"🐻",label:"Gấu con"},{id:"rabbit",emoji:"🐰",label:"Thỏ trắng"},{id:"cat",emoji:"🐱",label:"Mèo con"},{id:"dog",emoji:"🐶",label:"Cún con"},{id:"fox",emoji:"🦊",label:"Cáo nhỏ"},{id:"panda",emoji:"🐼",label:"Gấu trúc"}],$i=[{id:0,emoji:"🍼",title:"1–2 tuổi",titleEn:"Ages 1–2",subtitle:"8 chủ đề: Động vật, Hoa quả, Xe cộ, Màu sắc, Loài hoa, Đồ dùng, Cơ thể, Gia đình",subtitleEn:"8 topics: Animals, Fruits, Vehicles, Colors, Flowers, Items, Body & Family",color:"#ff6b81",games:["animalExplore","animalFind","animalSound"]},{id:1,emoji:"🧸",title:"2–3 tuổi",titleEn:"Ages 2–3",subtitle:"8 chủ đề: Chữ Việt (+ Tập tô), Chữ số, Động vật, Hoa quả, ABC, Đồ dùng, Cơ thể, Gia đình",subtitleEn:"8 topics: VI ABC (+ Tracing), Numbers, Animals, Fruits, ABC, Items, Body & Family",color:"#ff9f43",games:["learnVi","learn","find","picnic"]},{id:2,emoji:"🎈",title:"3–4 tuổi",titleEn:"Ages 3–4",subtitle:"6 chủ đề: Hình học, Màu sắc, Đếm & Tô số, Tô chữ Việt, Loài hoa, Trí nhớ",subtitleEn:"6 topics: Shapes, Colors, Counting & Tracing, Vietnamese, Flowers & Memory",color:"#ee5253",games:["findVi","count","color","shape","memory1"]},{id:3,emoji:"🎒",title:"5–6 tuổi",titleEn:"Ages 5–6",subtitle:"7 chủ đề: Ghép vần, 6 Dấu thanh, Toán +/- 10, Ghép chữ Anh, Tập tô chữ & số, Trí nhớ",subtitleEn:"7 topics: Phonics, Tones, Math 10, Spelling, Tracing, Words & Memory",color:"#10ac84",games:["ghepVan","dauThanh","spell","wordpic","add10","memory2"]},{id:4,emoji:"🚀",title:"7–8 tuổi",titleEn:"Ages 7–8",subtitle:"Toán vui, dãy số, ghép từ, nghĩa từ",subtitleEn:"Fun math, patterns, spelling & vocab",color:"#2e86de",games:["math2","pat1","spell2","mean1"]},{id:5,emoji:"🔭",title:"9–11 tuổi",titleEn:"Ages 9–11",subtitle:"Toán nhanh, quy luật khó, từ nâng cao",subtitleEn:"Fast math, hard patterns & vocabulary",color:"#8854d0",games:["math3","pat2","mean2"]}],Ot={animalExplore:{emoji:"🐾",title:"Làm quen 12 con vật",titleEn:"Meet 12 Animals",skill:"Con vật",skillEn:"Animals"},animalFind:{emoji:"🐶",title:"Tìm con vật",titleEn:"Find the Animal",skill:"Con vật",skillEn:"Animals"},animalSound:{emoji:"🔊",title:"Con nào kêu thế nhỉ?",titleEn:"Who Says That?",skill:"Âm thanh",skillEn:"Animal Sounds"},learnVi:{emoji:"🇻🇳",title:"29 Chữ cái Tiếng Việt",titleEn:"29 Vietnamese Letters",skill:"Tiếng Việt",skillEn:"Vietnamese"},findVi:{emoji:"🔎",title:"Tìm chữ Ă, Â, Đ, Ê...",titleEn:"Find Vietnamese Letters",skill:"Tiếng Việt",skillEn:"Vietnamese"},ghepVan:{emoji:"🧩",title:"Tập ghép vần & Đánh vần",titleEn:"Vietnamese Syllables",skill:"Tiền tiểu học",skillEn:"Phonics"},dauThanh:{emoji:"🎵",title:"Luyện 6 dấu thanh",titleEn:"Vietnamese Tones",skill:"Tiền tiểu học",skillEn:"Tones"},learn:{emoji:"🔤",title:"Học chữ cái A–Z",titleEn:"Learn ABCs",skill:"Chữ cái Anh",skillEn:"Alphabet"},find:{emoji:"🔍",title:"Tìm chữ cái A–Z",titleEn:"Find the Letter",skill:"Chữ cái Anh",skillEn:"Alphabet"},picnic:{emoji:"🧺",title:"Gấu đi picnic",titleEn:"Bear’s Picnic",skill:"Từ đầu tiên",skillEn:"First Words"},count:{emoji:"🔢",title:"Đếm số",titleEn:"Counting 1–10",skill:"Số học",skillEn:"Numbers"},color:{emoji:"🎨",title:"Màu sắc",titleEn:"Colors",skill:"Nhận biết",skillEn:"Recognition"},shape:{emoji:"🔷",title:"Hình dạng",titleEn:"Shapes",skill:"Nhận biết",skillEn:"Recognition"},memory1:{emoji:"🃏",title:"Lật thẻ trí nhớ",titleEn:"Memory Match",skill:"Trí nhớ",skillEn:"Memory"},spell:{emoji:"🔠",title:"Ghép chữ tiếng Anh",titleEn:"Easy Spelling",skill:"Đánh vần Anh",skillEn:"Spelling"},wordpic:{emoji:"🖼️",title:"Đây là gì?",titleEn:"What Is This?",skill:"Từ vựng",skillEn:"Vocabulary"},add10:{emoji:"➕",title:"Cộng trừ trong 10",titleEn:"Add & Subtract 10",skill:"Toán học",skillEn:"Math"},memory2:{emoji:"🧠",title:"Siêu trí nhớ",titleEn:"Super Memory",skill:"Trí nhớ",skillEn:"Memory"},math2:{emoji:"🧮",title:"Toán vui",titleEn:"Fun Math",skill:"Toán học",skillEn:"Math"},pat1:{emoji:"🔮",title:"Dãy số bí ẩn",titleEn:"Number Patterns",skill:"Tư duy",skillEn:"Logic"},spell2:{emoji:"✍️",title:"Ghép từ nâng cao",titleEn:"Word Spelling+",skill:"Đánh vần Anh",skillEn:"Spelling"},mean1:{emoji:"📖",title:"Nghĩa của từ",titleEn:"Word Match",skill:"Từ vựng",skillEn:"Vocabulary"},math3:{emoji:"⚡",title:"Toán nhanh",titleEn:"Speed Math",skill:"Toán học",skillEn:"Math"},pat2:{emoji:"🧩",title:"Quy luật khó",titleEn:"Logic Sequences",skill:"Tư duy",skillEn:"Logic"},mean2:{emoji:"📚",title:"Từ vựng nâng cao",titleEn:"Advanced Vocab",skill:"Từ vựng",skillEn:"Vocabulary"}},It={alphabetVi:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <text x="50" y="64" text-anchor="middle" font-family="Nunito,Quicksand,sans-serif" font-weight="900" font-size="44" fill="#f43f5e">Aa</text>
    <circle cx="80" cy="24" r="7" fill="#fb7185" opacity="0.45"/>
    <circle cx="20" cy="76" r="5" fill="#fda4af" opacity="0.7"/>
  </svg>`,alphabetEn:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <rect x="14" y="22" width="32" height="32" rx="8" fill="#6366f1"/>
    <text x="30" y="45" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="22" fill="#fff">A</text>
    <rect x="52" y="18" width="32" height="32" rx="8" fill="#ec4899"/>
    <text x="68" y="41" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="22" fill="#fff">B</text>
    <rect x="34" y="54" width="32" height="32" rx="8" fill="#f59e0b"/>
    <text x="50" y="77" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="22" fill="#fff">C</text>
  </svg>`,numbers:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <rect x="26" y="16" width="48" height="68" rx="24" fill="#facc15" stroke="#eab308" stroke-width="5"/>
    <ellipse cx="50" cy="50" rx="11" ry="18" fill="#fff"/>
    <circle cx="38" cy="24" r="7" fill="#fff"/><circle cx="39" cy="24" r="3.5" fill="#1e293b"/>
    <circle cx="52" cy="24" r="7" fill="#fff"/><circle cx="53" cy="24" r="3.5" fill="#1e293b"/>
    <circle cx="34" cy="56" r="5" fill="#84cc16"/><circle cx="65" cy="46" r="5" fill="#fb923c"/><circle cx="62" cy="68" r="4.5" fill="#22c55e"/>
  </svg>`,animals:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <ellipse cx="26" cy="42" rx="14" ry="20" fill="#c28550" transform="rotate(14 26 42)"/>
    <ellipse cx="74" cy="42" rx="14" ry="20" fill="#c28550" transform="rotate(-14 74 42)"/>
    <circle cx="50" cy="54" r="30" fill="#f5cba7" stroke="#c28550" stroke-width="3.5"/>
    <circle cx="39" cy="48" r="5" fill="#3a2a1e"/><circle cx="40.5" cy="46.5" r="1.8" fill="#fff"/>
    <circle cx="61" cy="48" r="5" fill="#3a2a1e"/><circle cx="62.5" cy="46.5" r="1.8" fill="#fff"/>
    <ellipse cx="50" cy="59" rx="7" ry="5" fill="#3a2a1e"/>
    <path d="M43 66 Q50 73 57 66" fill="none" stroke="#3a2a1e" stroke-width="3.2" stroke-linecap="round"/>
    <ellipse cx="50" cy="72" rx="4.5" ry="5.5" fill="#f43f5e"/>
  </svg>`,fruits:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 26 C50 15 62 12 67 16 C64 23 56 26 50 26 Z" fill="#22c55e"/>
    <path d="M49 27 Q47 16 42 13" fill="none" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>
    <path d="M50 30 C32 22 16 38 20 60 C24 80 40 88 50 82 C60 88 76 80 80 60 C84 38 68 22 50 30 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/>
    <ellipse cx="35" cy="48" rx="6" ry="11" fill="#fff" opacity="0.32" transform="rotate(-18 35 48)"/>
  </svg>`,shapes:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <polygon points="50,14 70,48 30,48" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="18" y="54" width="28" height="28" rx="5" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.5"/>
    <circle cx="68" cy="68" r="15" fill="#2563eb" stroke="#1d4ed8" stroke-width="2.5"/>
  </svg>`,items:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M38 26 C38 14 62 14 62 26" fill="none" stroke="#7c3aed" stroke-width="6" stroke-linecap="round"/>
    <rect x="24" y="26" width="52" height="58" rx="18" fill="#a78bfa" stroke="#6d28d9" stroke-width="3.5"/>
    <rect x="32" y="52" width="36" height="24" rx="9" fill="#f472b6" stroke="#db2777" stroke-width="3"/>
    <line x1="36" y1="60" x2="64" y2="60" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <circle cx="50" cy="40" r="7" fill="#fde047"/>
  </svg>`,colors:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M52 16 C28 16 14 34 16 56 C18 76 34 84 50 84 C61 84 64 76 62 70 C60 64 66 59 74 59 C83 59 86 52 86 44 C86 27 71 16 52 16 Z" fill="#c084fc" stroke="#9333ea" stroke-width="3.5"/>
    <circle cx="34" cy="40" r="6.5" fill="#ef4444"/>
    <circle cx="50" cy="30" r="6.5" fill="#facc15"/>
    <circle cx="67" cy="38" r="6.5" fill="#22c55e"/>
    <circle cx="32" cy="58" r="6.5" fill="#3b82f6"/>
    <circle cx="48" cy="68" r="6" fill="#fff"/>
  </svg>`,flowers:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 54 L50 86" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/>
    <path d="M50 74 Q36 68 32 60 Q43 60 50 68 Z" fill="#22c55e"/>
    <path d="M50 72 Q65 65 70 57 Q58 58 50 67 Z" fill="#22c55e"/>
    <circle cx="50" cy="26" r="13" fill="#f472b6"/>
    <circle cx="66" cy="38" r="13" fill="#fb7185"/>
    <circle cx="60" cy="54" r="13" fill="#f472b6"/>
    <circle cx="40" cy="54" r="13" fill="#fb7185"/>
    <circle cx="34" cy="38" r="13" fill="#f472b6"/>
    <circle cx="50" cy="42" r="12" fill="#facc15" stroke="#eab308" stroke-width="2.5"/>
  </svg>`,vehicles:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M22 54 L30 34 Q34 28 42 28 L58 28 Q66 28 70 34 L78 54 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="3"/>
    <rect x="14" y="50" width="72" height="22" rx="10" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/>
    <rect x="33" y="34" width="14" height="14" rx="3" fill="#e0f2fe"/>
    <rect x="53" y="34" width="14" height="14" rx="3" fill="#e0f2fe"/>
    <circle cx="30" cy="74" r="10" fill="#334155"/><circle cx="30" cy="74" r="4.5" fill="#e2e8f0"/>
    <circle cx="70" cy="74" r="10" fill="#334155"/><circle cx="70" cy="74" r="4.5" fill="#e2e8f0"/>
  </svg>`,memory:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <rect x="16" y="24" width="38" height="48" rx="10" fill="#2dd4bf" stroke="#0d9488" stroke-width="3.5" transform="rotate(-10 35 48)"/>
    <rect x="44" y="26" width="38" height="48" rx="10" fill="#fde047" stroke="#ca8a04" stroke-width="3.5" transform="rotate(8 63 50)"/>
    <text x="63" y="58" text-anchor="middle" font-size="24" fill="#ca8a04" font-weight="900">★</text>
  </svg>`,syllables:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <rect x="12" y="30" width="34" height="40" rx="10" fill="#10b981" stroke="#047857" stroke-width="3"/>
    <text x="29" y="57" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="24" fill="#fff">c</text>
    <text x="50" y="57" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="20" fill="#047857">+</text>
    <rect x="54" y="30" width="34" height="40" rx="10" fill="#fb923c" stroke="#c2410c" stroke-width="3"/>
    <text x="71" y="57" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="24" fill="#fff">á</text>
  </svg>`,tones:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="34" cy="68" r="12" fill="#ec4899"/>
    <circle cx="68" cy="60" r="12" fill="#8b5cf6"/>
    <path d="M44 68 L44 26 L78 18 L78 60" fill="none" stroke="#db2777" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="24" y="34" font-family="Nunito,sans-serif" font-weight="900" font-size="22" fill="#f59e0b">á à</text>
  </svg>`,math:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <rect x="14" y="14" width="32" height="32" rx="9" fill="#3b82f6"/>
    <text x="30" y="38" text-anchor="middle" font-weight="900" font-size="26" fill="#fff">+</text>
    <rect x="54" y="14" width="32" height="32" rx="9" fill="#ef4444"/>
    <text x="70" y="37" text-anchor="middle" font-weight="900" font-size="26" fill="#fff">−</text>
    <rect x="14" y="54" width="32" height="32" rx="9" fill="#10b981"/>
    <text x="30" y="78" text-anchor="middle" font-weight="900" font-size="24" fill="#fff">×</text>
    <rect x="54" y="54" width="32" height="32" rx="9" fill="#f59e0b"/>
    <text x="70" y="78" text-anchor="middle" font-weight="900" font-size="24" fill="#fff">=</text>
  </svg>`,spelling:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <rect x="14" y="36" width="22" height="30" rx="7" fill="#3b82f6"/><text x="25" y="58" text-anchor="middle" font-weight="900" font-size="18" fill="#fff">C</text>
    <rect x="39" y="36" width="22" height="30" rx="7" fill="#f59e0b"/><text x="50" y="58" text-anchor="middle" font-weight="900" font-size="18" fill="#fff">A</text>
    <rect x="64" y="36" width="22" height="30" rx="7" fill="#10b981"/><text x="75" y="58" text-anchor="middle" font-weight="900" font-size="18" fill="#fff">T</text>
    <path d="M22 24 Q50 10 78 24" fill="none" stroke="#f43f5e" stroke-width="4" stroke-linecap="round"/>
  </svg>`,vocab:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <rect x="18" y="20" width="64" height="62" rx="12" fill="#f97316" stroke="#c2410c" stroke-width="3.5"/>
    <rect x="26" y="26" width="48" height="46" rx="6" fill="#fff7ed"/>
    <line x1="34" y1="40" x2="66" y2="40" stroke="#fb923c" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="34" y1="52" x2="60" y2="52" stroke="#fdba74" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="34" y1="64" x2="54" y2="64" stroke="#fdba74" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,logic:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="24" cy="50" r="14" fill="#a855f7"/><text x="24" y="56" text-anchor="middle" font-weight="900" font-size="16" fill="#fff">2</text>
    <circle cx="52" cy="50" r="14" fill="#6366f1"/><text x="52" y="56" text-anchor="middle" font-weight="900" font-size="16" fill="#fff">4</text>
    <circle cx="80" cy="50" r="14" fill="#f59e0b"/><text x="80" y="56" text-anchor="middle" font-weight="900" font-size="18" fill="#fff">?</text>
  </svg>`,body:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="52" r="34" fill="#fde68a" stroke="#f59e0b" stroke-width="3.5"/>
    <circle cx="18" cy="52" r="8" fill="#fcd34d"/><circle cx="82" cy="52" r="8" fill="#fcd34d"/>
    <path d="M22 36 Q50 10 78 36 Q66 26 50 28 Q34 26 22 36 Z" fill="#78350f"/>
    <circle cx="38" cy="50" r="5" fill="#1e293b"/><circle cx="62" cy="50" r="5" fill="#1e293b"/>
    <circle cx="39.5" cy="48.5" r="1.8" fill="#fff"/><circle cx="63.5" cy="48.5" r="1.8" fill="#fff"/>
    <ellipse cx="30" cy="60" rx="5.5" ry="3.5" fill="#fb7185" opacity="0.65"/>
    <ellipse cx="70" cy="60" rx="5.5" ry="3.5" fill="#fb7185" opacity="0.65"/>
    <path d="M40 66 Q50 76 60 66" fill="none" stroke="#9f1239" stroke-width="3.8" stroke-linecap="round"/>
  </svg>`,family:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="30" cy="40" r="15" fill="#fde68a" stroke="#0284c7" stroke-width="3"/>
    <path d="M16 78 C16 60 44 60 44 78 Z" fill="#38bdf8"/>
    <circle cx="70" cy="40" r="15" fill="#fde68a" stroke="#db2777" stroke-width="3"/>
    <path d="M56 78 C56 60 84 60 84 78 Z" fill="#f472b6"/>
    <circle cx="50" cy="54" r="12" fill="#fef3c7" stroke="#f59e0b" stroke-width="3"/>
    <path d="M38 82 C38 68 62 68 62 82 Z" fill="#facc15"/>
    <path d="M50 26 C46 18 38 22 42 29 L50 35 L58 29 C62 22 54 18 50 26 Z" fill="#f43f5e"/>
  </svg>`,trace:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
    <text x="42" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="56" fill="none" stroke="#10b981" stroke-width="4" stroke-dasharray="6 4">A</text>
    <g transform="translate(64,26) rotate(35)">
      <rect x="-6" y="-12" width="12" height="36" rx="3" fill="#f59e0b" stroke="#b45309" stroke-width="2.5"/>
      <polygon points="-6,24 6,24 0,36" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
      <polygon points="-2,32 2,32 0,36" fill="#1e293b"/>
    </g>
  </svg>`},I={apple:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M80 42 C80 24 102 18 112 25 C106 38 92 42 80 42 Z" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
    <path d="M78 44 Q75 26 67 20" fill="none" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>
    <path d="M80 46 C50 34 26 60 32 95 C38 128 64 140 80 130 C96 140 122 128 128 95 C134 60 110 34 80 46 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="4"/>
    <ellipse cx="56" cy="76" rx="9" ry="18" fill="#fff" opacity="0.3" transform="rotate(-18 56 76)"/>
    <circle cx="66" cy="86" r="4.5" fill="#450a0a"/><circle cx="94" cy="86" r="4.5" fill="#450a0a"/>
    <path d="M72 98 Q80 106 88 98" fill="none" stroke="#450a0a" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,banana:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M34 102 C48 134 108 136 128 84 C135 66 132 46 124 34 C118 46 112 68 96 86 C80 102 54 104 34 102 Z" fill="#fde047" stroke="#ca8a04" stroke-width="4" stroke-linejoin="round"/>
    <path d="M46 108 C70 122 104 114 118 76" fill="none" stroke="#fef9c3" stroke-width="6" stroke-linecap="round"/>
    <rect x="120" y="26" width="10" height="12" rx="3" fill="#92400e" transform="rotate(15 125 32)"/>
  </svg>`,orange:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M82 36 C86 20 108 18 116 26 C108 38 94 40 82 36 Z" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
    <circle cx="80" cy="88" r="48" fill="#f97316" stroke="#c2410c" stroke-width="4"/>
    <ellipse cx="60" cy="68" rx="10" ry="16" fill="#fff" opacity="0.28" transform="rotate(-24 60 68)"/>
    <circle cx="66" cy="86" r="4.5" fill="#431407"/><circle cx="94" cy="86" r="4.5" fill="#431407"/>
    <path d="M72 98 Q80 106 88 98" fill="none" stroke="#431407" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,grapes:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M80 20 L80 42" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>
    <path d="M80 32 C62 20 46 28 54 42 C64 46 74 42 80 32 Z" fill="#22c55e"/>
    <g fill="#9333ea" stroke="#6b21a8" stroke-width="3">
      <circle cx="58" cy="56" r="15"/><circle cx="80" cy="56" r="15"/><circle cx="102" cy="56" r="15"/>
      <circle cx="64" cy="78" r="15"/><circle cx="86" cy="78" r="15"/><circle cx="96" cy="78" r="15"/>
      <circle cx="70" cy="100" r="15"/><circle cx="90" cy="100" r="15"/>
      <circle cx="80" cy="120" r="15"/>
    </g>
    <circle cx="53" cy="51" r="4" fill="#fff" opacity="0.45"/><circle cx="75" cy="51" r="4" fill="#fff" opacity="0.45"/><circle cx="97" cy="51" r="4" fill="#fff" opacity="0.45"/>
  </svg>`,strawberry:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M80 46 C44 46 34 78 48 108 C58 128 70 138 80 138 C90 138 102 128 112 108 C126 78 116 46 80 46 Z" fill="#f43f5e" stroke="#be123c" stroke-width="4"/>
    <path d="M50 48 Q64 26 80 42 Q96 26 110 48 Q95 56 80 48 Q65 56 50 48 Z" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
    <g fill="#fde047">
      <ellipse cx="62" cy="72" rx="2.5" ry="4"/><ellipse cx="80" cy="68" rx="2.5" ry="4"/><ellipse cx="98" cy="72" rx="2.5" ry="4"/>
      <ellipse cx="68" cy="96" rx="2.5" ry="4"/><ellipse cx="92" cy="96" rx="2.5" ry="4"/><ellipse cx="80" cy="116" rx="2.5" ry="4"/>
    </g>
  </svg>`,watermelon:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M22 64 A58 58 0 0 0 138 64 Z" fill="#16a34a" stroke="#14532d" stroke-width="4"/>
    <path d="M30 64 A50 50 0 0 0 130 64 Z" fill="#dcfce7"/>
    <path d="M35 64 A45 45 0 0 0 125 64 Z" fill="#ef4444"/>
    <g fill="#1e293b">
      <ellipse cx="58" cy="80" rx="3" ry="5" transform="rotate(-15 58 80)"/>
      <ellipse cx="80" cy="84" rx="3" ry="5"/>
      <ellipse cx="102" cy="80" rx="3" ry="5" transform="rotate(15 102 80)"/>
      <ellipse cx="70" cy="98" rx="3" ry="5"/>
      <ellipse cx="90" cy="98" rx="3" ry="5"/>
    </g>
  </svg>`,pineapple:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M80 18 L68 56 L92 56 Z" fill="#16a34a"/>
    <path d="M54 28 L66 60 L82 54 Z" fill="#22c55e"/>
    <path d="M106 28 L94 60 L78 54 Z" fill="#22c55e"/>
    <ellipse cx="80" cy="96" rx="36" ry="42" fill="#f59e0b" stroke="#b45309" stroke-width="4"/>
    <path d="M52 80 L108 112 M52 112 L108 80 M62 64 L106 94 M98 64 L54 94" stroke="#d97706" stroke-width="3" opacity="0.65"/>
  </svg>`,mango:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M82 34 C88 20 108 20 112 30 C102 38 92 38 82 34 Z" fill="#22c55e"/>
    <path d="M74 36 C44 44 34 86 52 118 C64 138 96 142 110 120 C124 98 116 48 86 36 Z" fill="#fbbf24" stroke="#d97706" stroke-width="4"/>
    <path d="M74 36 C56 44 46 66 48 88 C62 72 78 60 98 56 C94 44 86 38 74 36 Z" fill="#fb923c" opacity="0.55"/>
    <ellipse cx="66" cy="78" rx="7" ry="16" fill="#fff" opacity="0.32" transform="rotate(-14 66 78)"/>
  </svg>`,car:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M36 86 L50 52 Q56 42 68 42 L94 42 Q106 42 112 52 L124 86 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="4"/>
    <rect x="20" y="78" width="120" height="36" rx="16" fill="#ef4444" stroke="#b91c1c" stroke-width="4"/>
    <rect x="52" y="52" width="24" height="24" rx="5" fill="#e0f2fe"/>
    <rect x="84" y="52" width="24" height="24" rx="5" fill="#e0f2fe"/>
    <circle cx="132" cy="92" r="6" fill="#fde047"/>
    <circle cx="48" cy="116" r="16" fill="#1e293b"/><circle cx="48" cy="116" r="7" fill="#e2e8f0"/>
    <circle cx="112" cy="116" r="16" fill="#1e293b"/><circle cx="112" cy="116" r="7" fill="#e2e8f0"/>
  </svg>`,bus:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <rect x="18" y="42" width="124" height="72" rx="16" fill="#facc15" stroke="#ca8a04" stroke-width="4"/>
    <rect x="28" y="54" width="26" height="26" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
    <rect x="62" y="54" width="26" height="26" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
    <rect x="96" y="54" width="34" height="26" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
    <rect x="20" y="90" width="120" height="8" fill="#f97316"/>
    <circle cx="46" cy="116" r="15" fill="#1e293b"/><circle cx="46" cy="116" r="6.5" fill="#e2e8f0"/>
    <circle cx="114" cy="116" r="15" fill="#1e293b"/><circle cx="114" cy="116" r="6.5" fill="#e2e8f0"/>
  </svg>`,train:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <circle cx="108" cy="24" r="9" fill="#e2e8f0"/><circle cx="122" cy="18" r="12" fill="#f1f5f9"/>
    <rect x="96" y="34" width="16" height="28" rx="4" fill="#334155"/>
    <rect x="24" y="46" width="44" height="66" rx="10" fill="#ef4444" stroke="#b91c1c" stroke-width="4"/>
    <rect x="34" y="56" width="24" height="22" rx="4" fill="#bae6fd"/>
    <rect x="66" y="62" width="66" height="50" rx="10" fill="#2563eb" stroke="#1d4ed8" stroke-width="4"/>
    <polygon points="132,90 146,112 132,112" fill="#f59e0b"/>
    <circle cx="46" cy="118" r="15" fill="#1e293b"/><circle cx="46" cy="118" r="6" fill="#fde047"/>
    <circle cx="88" cy="118" r="13" fill="#1e293b"/><circle cx="88" cy="118" r="5" fill="#fde047"/>
    <circle cx="116" cy="118" r="13" fill="#1e293b"/><circle cx="116" cy="118" r="5" fill="#fde047"/>
  </svg>`,plane:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M22 86 L62 72 L76 30 L94 30 L86 70 L124 64 L136 48 L146 48 L138 72 L146 92 L136 92 L122 80 L86 86 L94 126 L76 126 L62 88 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="52" cy="80" r="5" fill="#fff"/><circle cx="70" cy="78" r="5" fill="#fff"/><circle cx="88" cy="76" r="5" fill="#fff"/>
  </svg>`,boat:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <line x1="78" y1="26" x2="78" y2="96" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>
    <polygon points="82,30 128,88 82,88" fill="#f43f5e" stroke="#be123c" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="74,40 36,88 74,88" fill="#fde047" stroke="#ca8a04" stroke-width="3" stroke-linejoin="round"/>
    <path d="M22 94 L138 94 L124 122 L36 122 Z" fill="#2563eb" stroke="#1e40af" stroke-width="4" stroke-linejoin="round"/>
    <path d="M16 128 Q34 118 52 128 T88 128 T124 128 T148 128" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
  </svg>`,bike:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <circle cx="42" cy="108" r="24" fill="none" stroke="#334155" stroke-width="6"/>
    <circle cx="118" cy="108" r="24" fill="none" stroke="#334155" stroke-width="6"/>
    <path d="M42 108 L68 68 L108 68 L118 108 M68 68 L82 108 L42 108 M108 68 L102 48 L118 48" fill="none" stroke="#10b981" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="58" y1="62" x2="78" y2="62" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/>
    <circle cx="42" cy="108" r="5" fill="#f59e0b"/><circle cx="118" cy="108" r="5" fill="#f59e0b"/>
  </svg>`,rose:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <line x1="80" y1="84" x2="80" y2="142" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
    <path d="M80 116 Q56 108 48 96 Q66 96 80 108 Z" fill="#22c55e"/>
    <path d="M80 120 Q104 112 112 100 Q94 100 80 112 Z" fill="#22c55e"/>
    <circle cx="80" cy="62" r="32" fill="#e11d48" stroke="#9f1239" stroke-width="3.5"/>
    <path d="M62 62 C62 46 98 46 98 62 C98 76 68 78 68 62 C68 54 90 54 88 64 C86 70 76 70 76 62" fill="none" stroke="#fda4af" stroke-width="4" stroke-linecap="round"/>
  </svg>`,sunflower:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <line x1="80" y1="90" x2="80" y2="144" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
    <g fill="#facc15" stroke="#ca8a04" stroke-width="2.5">
      <ellipse cx="80" cy="30" rx="10" ry="20"/><ellipse cx="80" cy="106" rx="10" ry="20"/>
      <ellipse cx="42" cy="68" rx="20" ry="10"/><ellipse cx="118" cy="68" rx="20" ry="10"/>
      <ellipse cx="52" cy="40" rx="12" ry="18" transform="rotate(-45 52 40)"/>
      <ellipse cx="108" cy="40" rx="12" ry="18" transform="rotate(45 108 40)"/>
      <ellipse cx="52" cy="96" rx="12" ry="18" transform="rotate(45 52 96)"/>
      <ellipse cx="108" cy="96" rx="12" ry="18" transform="rotate(-45 108 96)"/>
    </g>
    <circle cx="80" cy="68" r="24" fill="#78350f" stroke="#451a03" stroke-width="3.5"/>
    <circle cx="72" cy="64" r="3.5" fill="#fff"/><circle cx="88" cy="64" r="3.5" fill="#fff"/>
    <path d="M73 74 Q80 80 87 74" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
  </svg>`,lotus:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <ellipse cx="80" cy="122" rx="54" ry="14" fill="#22c55e" stroke="#15803d" stroke-width="3.5"/>
    <path d="M80 116 C40 110 24 84 36 62 C52 72 68 92 80 116 Z" fill="#f9a8d4" stroke="#db2777" stroke-width="3"/>
    <path d="M80 116 C120 110 136 84 124 62 C108 72 92 92 80 116 Z" fill="#f9a8d4" stroke="#db2777" stroke-width="3"/>
    <path d="M80 116 C52 98 46 60 62 42 C72 62 78 86 80 116 Z" fill="#f472b6" stroke="#db2777" stroke-width="3"/>
    <path d="M80 116 C108 98 114 60 98 42 C88 62 82 86 80 116 Z" fill="#f472b6" stroke="#db2777" stroke-width="3"/>
    <path d="M80 34 C94 58 96 92 80 116 C64 92 66 58 80 34 Z" fill="#ec4899" stroke="#be185d" stroke-width="3"/>
  </svg>`,apricot:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M26 128 Q68 96 132 54" fill="none" stroke="#78350f" stroke-width="7" stroke-linecap="round"/>
    <g transform="translate(64,66)">
      <circle cx="0" cy="-16" r="13" fill="#fde047"/><circle cx="15" cy="-5" r="13" fill="#fde047"/>
      <circle cx="9" cy="13" r="13" fill="#fde047"/><circle cx="-9" cy="13" r="13" fill="#fde047"/>
      <circle cx="-15" cy="-5" r="13" fill="#fde047"/><circle cx="0" cy="0" r="7" fill="#f97316"/>
    </g>
    <g transform="translate(110,94) scale(0.8)">
      <circle cx="0" cy="-16" r="13" fill="#facc15"/><circle cx="15" cy="-5" r="13" fill="#facc15"/>
      <circle cx="9" cy="13" r="13" fill="#facc15"/><circle cx="-9" cy="13" r="13" fill="#facc15"/>
      <circle cx="-15" cy="-5" r="13" fill="#facc15"/><circle cx="0" cy="0" r="7" fill="#ea580c"/>
    </g>
  </svg>`,daisy:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <line x1="80" y1="90" x2="80" y2="144" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
    <g fill="#ffffff" stroke="#cbd5e1" stroke-width="3">
      <ellipse cx="80" cy="34" rx="12" ry="22"/><ellipse cx="80" cy="102" rx="12" ry="22"/>
      <ellipse cx="46" cy="68" rx="22" ry="12"/><ellipse cx="114" cy="68" rx="22" ry="12"/>
      <ellipse cx="56" cy="44" rx="12" ry="20" transform="rotate(-45 56 44)"/>
      <ellipse cx="104" cy="44" rx="12" ry="20" transform="rotate(45 104 44)"/>
      <ellipse cx="56" cy="92" rx="12" ry="20" transform="rotate(45 56 92)"/>
      <ellipse cx="104" cy="92" rx="12" ry="20" transform="rotate(-45 104 92)"/>
    </g>
    <circle cx="80" cy="68" r="20" fill="#facc15" stroke="#eab308" stroke-width="3"/>
  </svg>`,tulip:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <line x1="80" y1="88" x2="80" y2="144" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
    <path d="M80 132 Q46 116 42 88 Q64 98 80 122 Z" fill="#22c55e"/>
    <path d="M80 132 Q114 116 118 88 Q96 98 80 122 Z" fill="#22c55e"/>
    <path d="M46 42 C46 86 62 96 80 96 C98 96 114 86 114 42 L96 60 L80 34 L64 60 Z" fill="#a855f7" stroke="#7e22ce" stroke-width="4" stroke-linejoin="round"/>
  </svg>`,backpack:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M58 42 C58 22 102 22 102 42" fill="none" stroke="#7c3aed" stroke-width="9" stroke-linecap="round"/>
    <rect x="36" y="42" width="88" height="94" rx="28" fill="#a78bfa" stroke="#6d28d9" stroke-width="4.5"/>
    <rect x="50" y="84" width="60" height="38" rx="14" fill="#f472b6" stroke="#db2777" stroke-width="4"/>
    <line x1="56" y1="98" x2="104" y2="98" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="80" cy="64" r="11" fill="#fde047"/>
  </svg>`,cup:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M114 62 C136 62 136 102 114 102" fill="none" stroke="#0284c7" stroke-width="10" stroke-linecap="round"/>
    <path d="M42 46 L118 46 L110 124 Q108 134 96 134 L64 134 Q52 134 50 124 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="68" cy="84" r="4.5" fill="#0c4a6e"/><circle cx="92" cy="84" r="4.5" fill="#0c4a6e"/>
    <path d="M72 96 Q80 104 88 96" fill="none" stroke="#0c4a6e" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,hat:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M36 96 C36 50 124 50 124 96 Z" fill="#f43f5e" stroke="#be123c" stroke-width="4.5"/>
    <ellipse cx="80" cy="100" rx="64" ry="16" fill="#fb7185" stroke="#be123c" stroke-width="4"/>
    <rect x="44" y="80" width="72" height="12" rx="6" fill="#fde047"/>
    <circle cx="80" cy="48" r="10" fill="#fde047"/>
  </svg>`,ball:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <circle cx="80" cy="80" r="52" fill="#ffffff" stroke="#334155" stroke-width="4.5"/>
    <polygon points="80,58 98,71 91,92 69,92 62,71" fill="#1e293b"/>
    <path d="M80 58 L80 28 M98 71 L126 62 M91 92 L110 120 M69 92 L50 120 M62 71 L34 62" stroke="#1e293b" stroke-width="4"/>
    <circle cx="80" cy="28" r="8" fill="#1e293b"/><circle cx="126" cy="62" r="8" fill="#1e293b"/><circle cx="34" cy="62" r="8" fill="#1e293b"/>
  </svg>`,book:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <rect x="34" y="26" width="92" height="108" rx="14" fill="#3b82f6" stroke="#1d4ed8" stroke-width="4.5"/>
    <rect x="46" y="26" width="10" height="108" fill="#1d4ed8"/>
    <rect x="64" y="44" width="48" height="34" rx="8" fill="#fef08a"/>
    <text x="88" y="69" text-anchor="middle" font-weight="900" font-size="22" fill="#ca8a04">★</text>
    <line x1="66" y1="96" x2="110" y2="96" stroke="#bfdbfe" stroke-width="5" stroke-linecap="round"/>
    <line x1="66" y1="110" x2="98" y2="110" stroke="#bfdbfe" stroke-width="5" stroke-linecap="round"/>
  </svg>`,shoes:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M26 106 L26 70 Q26 56 42 56 L66 56 L82 78 L124 84 Q138 86 138 102 L138 112 L26 112 Z" fill="#f97316" stroke="#c2410c" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="24" y="108" width="116" height="14" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="3.5"/>
    <line x1="72" y1="74" x2="86" y2="66" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <line x1="82" y1="84" x2="96" y2="76" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  </svg>`,umbrella:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M80 34 L80 124 Q80 138 66 138 Q56 138 56 128" fill="none" stroke="#92400e" stroke-width="7" stroke-linecap="round"/>
    <path d="M24 84 C24 44 136 44 136 84 Q118 72 100 84 Q80 72 60 84 Q42 72 24 84 Z" fill="#ec4899" stroke="#be185d" stroke-width="4" stroke-linejoin="round"/>
    <path d="M80 42 C68 48 60 66 60 84 Q80 72 100 84 C100 66 92 48 80 42 Z" fill="#fde047"/>
  </svg>`,clock:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <circle cx="42" cy="40" r="16" fill="#f59e0b" stroke="#b45309" stroke-width="4"/>
    <circle cx="118" cy="40" r="16" fill="#f59e0b" stroke="#b45309" stroke-width="4"/>
    <circle cx="80" cy="86" r="48" fill="#fef3c7" stroke="#ef4444" stroke-width="8"/>
    <line x1="80" y1="86" x2="80" y2="54" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
    <line x1="80" y1="86" x2="104" y2="94" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
    <circle cx="80" cy="86" r="6" fill="#1e293b"/>
  </svg>`,eye:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <g transform="translate(0,4)">
      <ellipse cx="52" cy="80" rx="28" ry="22" fill="#fff" stroke="#334155" stroke-width="4.5"/>
      <circle cx="54" cy="80" r="13" fill="#2563eb"/><circle cx="55" cy="80" r="7" fill="#0f172a"/>
      <circle cx="59" cy="75" r="4" fill="#fff"/>
      <path d="M30 58 Q52 44 74 58" fill="none" stroke="#334155" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="108" cy="80" rx="28" ry="22" fill="#fff" stroke="#334155" stroke-width="4.5"/>
      <circle cx="106" cy="80" r="13" fill="#2563eb"/><circle cx="105" cy="80" r="7" fill="#0f172a"/>
      <circle cx="109" cy="75" r="4" fill="#fff"/>
      <path d="M86 58 Q108 44 130 58" fill="none" stroke="#334155" stroke-width="4.5" stroke-linecap="round"/>
    </g>
  </svg>`,nose:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <circle cx="80" cy="80" r="54" fill="#fde68a" stroke="#f59e0b" stroke-width="4"/>
    <path d="M80 42 C72 68 62 84 62 94 C62 108 98 108 98 94 C98 84 88 68 80 42 Z" fill="#fb923c" stroke="#c2410c" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="72" cy="96" r="4" fill="#7c2d12"/><circle cx="88" cy="96" r="4" fill="#7c2d12"/>
  </svg>`,mouth:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M26 70 Q80 56 134 70 C128 118 98 128 80 128 C62 128 32 118 26 70 Z" fill="#f43f5e" stroke="#be123c" stroke-width="5" stroke-linejoin="round"/>
    <path d="M40 72 Q80 65 120 72 L116 86 Q80 82 44 86 Z" fill="#ffffff"/>
    <ellipse cx="80" cy="112" rx="22" ry="11" fill="#fb7185"/>
  </svg>`,ear:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M84 28 C44 28 36 68 48 98 C56 118 68 134 86 134 C104 134 114 118 106 104 C98 92 108 78 116 64 C124 46 108 28 84 28 Z" fill="#fcd34d" stroke="#d97706" stroke-width="5"/>
    <path d="M86 48 C64 48 60 72 70 90 C76 102 88 102 90 92 C92 84 82 78 88 66" fill="none" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
  </svg>`,hand:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <g fill="#fde68a" stroke="#d97706" stroke-width="4" stroke-linejoin="round">
      <rect x="46" y="42" width="16" height="52" rx="8"/>
      <rect x="64" y="28" width="16" height="62" rx="8"/>
      <rect x="82" y="34" width="16" height="58" rx="8"/>
      <rect x="100" y="48" width="15" height="46" rx="7.5"/>
      <rect x="26" y="74" width="26" height="16" rx="8" transform="rotate(28 39 82)"/>
      <rect x="46" y="76" width="69" height="54" rx="24"/>
    </g>
    <circle cx="80" cy="102" r="12" fill="#fca5a5" opacity="0.5"/>
  </svg>`,foot:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <g fill="#fde68a" stroke="#d97706" stroke-width="4">
      <ellipse cx="82" cy="96" rx="30" ry="38" transform="rotate(-10 82 96)"/>
      <circle cx="54" cy="48" r="12"/>
      <circle cx="76" cy="40" r="9.5"/>
      <circle cx="94" cy="46" r="8.5"/>
      <circle cx="108" cy="56" r="7.5"/>
      <circle cx="118" cy="69" r="6.5"/>
    </g>
  </svg>`,grandpa:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M36 144 C36 112 124 112 124 144 Z" fill="#64748b"/>
    <circle cx="80" cy="76" r="42" fill="#fde68a" stroke="#d97706" stroke-width="3.5"/>
    <path d="M38 72 C38 40 52 34 62 42 M122 72 C122 40 108 34 98 42" fill="none" stroke="#e2e8f0" stroke-width="12" stroke-linecap="round"/>
    <circle cx="64" cy="74" r="11" fill="rgba(255,255,255,0.5)" stroke="#334155" stroke-width="3.5"/>
    <circle cx="96" cy="74" r="11" fill="rgba(255,255,255,0.5)" stroke="#334155" stroke-width="3.5"/>
    <line x1="75" y1="74" x2="85" y2="74" stroke="#334155" stroke-width="3.5"/>
    <circle cx="64" cy="74" r="3.5" fill="#1e293b"/><circle cx="96" cy="74" r="3.5" fill="#1e293b"/>
    <path d="M64 94 Q80 86 96 94" fill="none" stroke="#e2e8f0" stroke-width="8" stroke-linecap="round"/>
    <path d="M70 102 Q80 110 90 102" fill="none" stroke="#92400e" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,grandma:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <circle cx="80" cy="28" r="18" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
    <path d="M36 144 C36 112 124 112 124 144 Z" fill="#a855f7"/>
    <circle cx="80" cy="78" r="42" fill="#fde68a" stroke="#d97706" stroke-width="3.5"/>
    <path d="M38 72 C38 36 122 36 122 72 Q100 54 80 56 Q60 54 38 72 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
    <circle cx="64" cy="78" r="10" fill="rgba(255,255,255,0.5)" stroke="#7e22ce" stroke-width="3"/>
    <circle cx="96" cy="78" r="10" fill="rgba(255,255,255,0.5)" stroke="#7e22ce" stroke-width="3"/>
    <line x1="74" y1="78" x2="86" y2="78" stroke="#7e22ce" stroke-width="3"/>
    <circle cx="64" cy="78" r="3.5" fill="#1e293b"/><circle cx="96" cy="78" r="3.5" fill="#1e293b"/>
    <path d="M68 98 Q80 108 92 98" fill="none" stroke="#be123c" stroke-width="3.8" stroke-linecap="round"/>
  </svg>`,dad:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M34 144 C34 110 126 110 126 144 Z" fill="#2563eb"/>
    <polygon points="80,118 73,138 87,138" fill="#ef4444"/>
    <circle cx="80" cy="76" r="42" fill="#fde68a" stroke="#d97706" stroke-width="3.5"/>
    <path d="M38 66 C38 30 122 30 122 66 Q102 48 80 50 Q58 48 38 66 Z" fill="#1e293b"/>
    <circle cx="64" cy="76" r="5" fill="#1e293b"/><circle cx="96" cy="76" r="5" fill="#1e293b"/>
    <path d="M68 96 Q80 106 92 96" fill="none" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/>
  </svg>`,mom:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M32 76 C32 26 128 26 128 76 L132 128 L28 128 Z" fill="#451a03"/>
    <path d="M36 144 C36 112 124 112 124 144 Z" fill="#ec4899"/>
    <circle cx="80" cy="78" r="40" fill="#fde68a" stroke="#d97706" stroke-width="3.5"/>
    <path d="M40 68 Q80 42 120 68 Q100 54 80 56 Q60 54 40 68 Z" fill="#451a03"/>
    <circle cx="65" cy="78" r="4.8" fill="#1e293b"/><circle cx="95" cy="78" r="4.8" fill="#1e293b"/>
    <ellipse cx="56" cy="88" rx="6" ry="3.5" fill="#fb7185" opacity="0.65"/>
    <ellipse cx="104" cy="88" rx="6" ry="3.5" fill="#fb7185" opacity="0.65"/>
    <path d="M68 98 Q80 108 92 98" fill="none" stroke="#be123c" stroke-width="4" stroke-linecap="round"/>
  </svg>`,brother:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M38 144 C38 114 122 114 122 144 Z" fill="#10b981"/>
    <circle cx="80" cy="78" r="40" fill="#fde68a" stroke="#d97706" stroke-width="3.5"/>
    <path d="M42 64 Q80 34 118 64 Z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/>
    <path d="M98 62 L128 60 L124 68 L98 68 Z" fill="#facc15"/>
    <circle cx="65" cy="80" r="4.8" fill="#1e293b"/><circle cx="95" cy="80" r="4.8" fill="#1e293b"/>
    <path d="M68 98 Q80 108 92 98" fill="none" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/>
  </svg>`,baby:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <path d="M44 144 C44 114 116 114 116 144 Z" fill="#38bdf8"/>
    <circle cx="80" cy="80" r="40" fill="#fef3c7" stroke="#f59e0b" stroke-width="3.5"/>
    <path d="M78 40 Q88 26 92 40 Q82 44 78 40 Z" fill="#78350f"/>
    <circle cx="65" cy="78" r="5.5" fill="#1e293b"/><circle cx="95" cy="78" r="5.5" fill="#1e293b"/>
    <circle cx="67" cy="76" r="2" fill="#fff"/><circle cx="97" cy="76" r="2" fill="#fff"/>
    <ellipse cx="54" cy="88" rx="6.5" ry="4" fill="#fb7185" opacity="0.6"/>
    <ellipse cx="106" cy="88" rx="6.5" ry="4" fill="#fb7185" opacity="0.6"/>
    <circle cx="80" cy="100" r="9" fill="#f472b6" stroke="#db2777" stroke-width="3"/>
    <circle cx="80" cy="100" r="3.5" fill="#fde047"/>
  </svg>`};function Ut(e){const i=["#f59e0b","#ef4444","#3b82f6","#22c55e","#a855f7","#ec4899","#06b6d4","#f97316","#10b981","#6366f1","#e11d48"],t=i[e%i.length],a=[];if(e>0){const n=e<=5?e:Math.ceil(e/2),s=e<=5?1:2,o=24,d=s===1?132:120;for(let f=0;f<e;f++){const x=Math.floor(f/n),_=x===s-1?e-x*n:n,m=f%n,h=80-(_-1)*o/2+m*o,E=d+x*22;a.push(`<circle cx="${h}" cy="${E}" r="7.5" fill="${t}" stroke="#fff" stroke-width="2"/>`)}}return`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <text x="80" y="96" text-anchor="middle" font-family="Nunito,Quicksand,sans-serif" font-weight="900" font-size="84" fill="${t}" stroke="#ffffff" stroke-width="6" paint-order="stroke">${e}</text>
    ${a.join("")}
  </svg>`}const Rt=[{id:"apple",bg:"#fee2e2",vi:"quả táo",en:"apple",labelVi:"Quả táo",labelEn:"Apple",art:I.apple},{id:"banana",bg:"#fef9c3",vi:"quả chuối",en:"banana",labelVi:"Quả chuối",labelEn:"Banana",art:I.banana},{id:"orange",bg:"#ffedd5",vi:"quả cam",en:"orange",labelVi:"Quả cam",labelEn:"Orange",art:I.orange},{id:"grapes",bg:"#f3e8ff",vi:"chùm nho",en:"grapes",labelVi:"Chùm nho",labelEn:"Grapes",art:I.grapes},{id:"strawberry",bg:"#ffe4e6",vi:"quả dâu tây",en:"strawberry",labelVi:"Quả dâu tây",labelEn:"Strawberry",art:I.strawberry},{id:"watermelon",bg:"#dcfce7",vi:"quả dưa hấu",en:"watermelon",labelVi:"Quả dưa hấu",labelEn:"Watermelon",art:I.watermelon},{id:"pineapple",bg:"#fef3c7",vi:"quả dứa",en:"pineapple",labelVi:"Quả dứa",labelEn:"Pineapple",art:I.pineapple},{id:"mango",bg:"#fef08a",vi:"quả xoài",en:"mango",labelVi:"Quả xoài",labelEn:"Mango",art:I.mango}],Dt=[{id:"car",bg:"#fee2e2",vi:"xe ô tô",en:"car",labelVi:"Xe ô tô",labelEn:"Car",art:I.car},{id:"bus",bg:"#fef9c3",vi:"xe buýt",en:"bus",labelVi:"Xe buýt",labelEn:"Bus",art:I.bus},{id:"train",bg:"#dbeafe",vi:"tàu hỏa",en:"train",labelVi:"Tàu hỏa",labelEn:"Train",art:I.train},{id:"plane",bg:"#e0f2fe",vi:"máy bay",en:"airplane",labelVi:"Máy bay",labelEn:"Airplane",art:I.plane},{id:"boat",bg:"#cffafe",vi:"tàu thủy",en:"boat",labelVi:"Tàu thủy",labelEn:"Boat",art:I.boat},{id:"bike",bg:"#d1fae5",vi:"xe đạp",en:"bicycle",labelVi:"Xe đạp",labelEn:"Bicycle",art:I.bike}],Ht=[{id:"rose",bg:"#ffe4e6",vi:"hoa hồng",en:"rose",labelVi:"Hoa hồng",labelEn:"Rose",art:I.rose},{id:"sunflower",bg:"#fef9c3",vi:"hoa hướng dương",en:"sunflower",labelVi:"Hoa hướng dương",labelEn:"Sunflower",art:I.sunflower},{id:"lotus",bg:"#fce7f3",vi:"hoa sen",en:"lotus",labelVi:"Hoa sen",labelEn:"Lotus",art:I.lotus},{id:"apricot",bg:"#fef3c7",vi:"hoa mai",en:"apricot blossom",labelVi:"Hoa mai",labelEn:"Apricot Flower",art:I.apricot},{id:"daisy",bg:"#f1f5f9",vi:"hoa cúc",en:"daisy",labelVi:"Hoa cúc",labelEn:"Daisy",art:I.daisy},{id:"tulip",bg:"#f3e8ff",vi:"hoa tulip",en:"tulip",labelVi:"Hoa tulip",labelEn:"Tulip",art:I.tulip}],Gt=[{id:"backpack",bg:"#ede9fe",vi:"cái ba lô",en:"backpack",labelVi:"Cái ba lô",labelEn:"Backpack",art:I.backpack},{id:"cup",bg:"#e0f2fe",vi:"cái cốc",en:"cup",labelVi:"Cái cốc",labelEn:"Cup",art:I.cup},{id:"hat",bg:"#ffe4e6",vi:"cái mũ",en:"hat",labelVi:"Cái mũ",labelEn:"Hat",art:I.hat},{id:"ball",bg:"#f1f5f9",vi:"quả bóng",en:"ball",labelVi:"Quả bóng",labelEn:"Ball",art:I.ball},{id:"book",bg:"#dbeafe",vi:"quyển sách",en:"book",labelVi:"Quyển sách",labelEn:"Book",art:I.book},{id:"shoes",bg:"#ffedd5",vi:"đôi giày",en:"shoes",labelVi:"Đôi giày",labelEn:"Shoes",art:I.shoes},{id:"umbrella",bg:"#fce7f3",vi:"cái ô",en:"umbrella",labelVi:"Cái ô",labelEn:"Umbrella",art:I.umbrella},{id:"clock",bg:"#fef3c7",vi:"đồng hồ",en:"clock",labelVi:"Đồng hồ",labelEn:"Clock",art:I.clock}],Qt=["số không","số một","số hai","số ba","số bốn","số năm","số sáu","số bảy","số tám","số chín","số mười"],Ft=["zero","one","two","three","four","five","six","seven","eight","nine","ten"],Wt=["#fef9c3","#fee2e2","#dbeafe","#dcfce7","#f3e8ff","#fce7f3","#cffafe","#ffedd5","#d1fae5","#e0e7ff","#ffe4e6"],rt=Qt.map((e,i)=>({id:`num_${i}`,bg:Wt[i],vi:e,en:Ft[i],labelVi:`Số ${i}`,labelEn:`Number ${i}`,art:Ut(i)})),zt=ze.map(e=>({id:`col_${e.en}`,bg:`${e.hex}22`,vi:`màu ${e.vi}`,en:e.en,labelVi:`Màu ${e.vi}`,labelEn:e.en.charAt(0).toUpperCase()+e.en.slice(1),art:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="54" fill="${e.hex}" stroke="${e.stroke}" stroke-width="6"/><ellipse cx="62" cy="60" rx="14" ry="8" fill="#fff" opacity="0.35" transform="rotate(-25 62 60)"/></svg>`})),Zt=Ze.map(e=>({id:`shp_${e.en}`,bg:"#eff6ff",vi:e.vi,en:e.en,labelVi:e.vi.charAt(0).toUpperCase()+e.vi.slice(1),labelEn:e.en.charAt(0).toUpperCase()+e.en.slice(1),art:e.svg.replace('class="shape-svg"','class="animal-svg"')})),Kt=[{id:"eye",bg:"#e0f2fe",vi:"đôi mắt",en:"eyes",labelVi:"Đôi mắt",labelEn:"Eyes",art:I.eye},{id:"nose",bg:"#ffedd5",vi:"cái mũi",en:"nose",labelVi:"Cái mũi",labelEn:"Nose",art:I.nose},{id:"mouth",bg:"#ffe4e6",vi:"cái miệng",en:"mouth",labelVi:"Cái miệng",labelEn:"Mouth",art:I.mouth},{id:"ear",bg:"#fef3c7",vi:"đôi tai",en:"ears",labelVi:"Đôi tai",labelEn:"Ears",art:I.ear},{id:"hand",bg:"#fef9c3",vi:"bàn tay",en:"hand",labelVi:"Bàn tay",labelEn:"Hand",art:I.hand},{id:"foot",bg:"#dcfce7",vi:"bàn chân",en:"foot",labelVi:"Bàn chân",labelEn:"Foot",art:I.foot}],Yt=[{id:"grandpa",bg:"#f1f5f9",vi:"ông nội",en:"grandpa",labelVi:"Ông",labelEn:"Grandpa",art:I.grandpa},{id:"grandma",bg:"#f3e8ff",vi:"bà nội",en:"grandma",labelVi:"Bà",labelEn:"Grandma",art:I.grandma},{id:"dad",bg:"#dbeafe",vi:"bố",en:"dad",labelVi:"Bố",labelEn:"Dad",art:I.dad},{id:"mom",bg:"#fce7f3",vi:"mẹ",en:"mom",labelVi:"Mẹ",labelEn:"Mom",art:I.mom},{id:"brother",bg:"#d1fae5",vi:"anh trai",en:"brother",labelVi:"Anh trai",labelEn:"Brother",art:I.brother},{id:"baby",bg:"#e0f2fe",vi:"em bé",en:"baby",labelVi:"Em bé",labelEn:"Baby",art:I.baby}],gi={fruits:Rt,vehicles:Dt,flowers:Ht,items:Gt,body:Kt,family:Yt,numbers:rt,colors:zt,shapes:Zt},Yi={0:[{id:"t0_animals",titleVi:"Động vật",titleEn:"Animals",icon:"animals",bg:"#ecfdf5",border:"#22c55e",pill:"#22c55e",activities:[{key:"animalExplore",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"animalFind",labelVi:"🔎 Tìm con vật",labelEn:"🔎 Find"},{key:"animalSound",labelVi:"🎵 Tiếng kêu",labelEn:"🎵 Sounds"}]},{id:"t0_fruits",titleVi:"Hoa quả",titleEn:"Fruits",icon:"fruits",bg:"#fff7ed",border:"#f97316",pill:"#f97316",activities:[{key:"deck_fruits_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_fruits_quiz",labelVi:"🎮 Tìm quả",labelEn:"🎮 Find Fruit"}]},{id:"t0_vehicles",titleVi:"Phương tiện",titleEn:"Vehicles",icon:"vehicles",bg:"#f0f9ff",border:"#0ea5e9",pill:"#0ea5e9",activities:[{key:"deck_vehicles_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_vehicles_quiz",labelVi:"🎮 Tìm xe",labelEn:"🎮 Find Vehicle"}]},{id:"t0_colors",titleVi:"Màu sắc",titleEn:"Colors",icon:"colors",bg:"#faf5ff",border:"#a855f7",pill:"#a855f7",activities:[{key:"deck_colors_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"color",labelVi:"🎮 Tìm màu",labelEn:"🎮 Find Color"}]},{id:"t0_flowers",titleVi:"Loài hoa",titleEn:"Flowers",icon:"flowers",bg:"#fdf2f8",border:"#ec4899",pill:"#ec4899",activities:[{key:"deck_flowers_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_flowers_quiz",labelVi:"🎮 Tìm hoa",labelEn:"🎮 Find Flower"}]},{id:"t0_items",titleVi:"Đồ dùng",titleEn:"Everyday Items",icon:"items",bg:"#f5f3ff",border:"#7c3aed",pill:"#7c3aed",activities:[{key:"deck_items_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_items_quiz",labelVi:"🎮 Tìm đồ vật",labelEn:"🎮 Find Item"}]},{id:"t0_body",titleVi:"Cơ thể bé",titleEn:"My Body",icon:"body",bg:"#fefce8",border:"#eab308",pill:"#eab308",activities:[{key:"deck_body_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_body_quiz",labelVi:"🎮 Tìm bộ phận",labelEn:"🎮 Find Part"}]},{id:"t0_family",titleVi:"Gia đình",titleEn:"My Family",icon:"family",bg:"#fff1f2",border:"#f43f5e",pill:"#f43f5e",activities:[{key:"deck_family_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_family_quiz",labelVi:"🎮 Tìm người thân",labelEn:"🎮 Find Family"}]}],1:[{id:"t1_alphabetVi",titleVi:"Bảng chữ cái",titleEn:"Vietnamese ABC",icon:"alphabetVi",bg:"#fff1f2",border:"#f43f5e",pill:"#f43f5e",activities:[{key:"learnVi",labelVi:"🔊 Đọc 29 chữ",labelEn:"🔊 29 Letters"},{key:"traceVi",labelVi:"✍️ Tập tô chữ",labelEn:"✍️ Trace"},{key:"findVi",labelVi:"🔎 Tìm chữ Việt",labelEn:"🔎 Find Letter"}]},{id:"t1_numbers",titleVi:"Chữ số",titleEn:"Numbers 0–10",icon:"numbers",bg:"#fefce8",border:"#f59e0b",pill:"#f59e0b",activities:[{key:"deck_numbers_learn",labelVi:"🔊 Đọc số 0–10",labelEn:"🔊 Learn 0–10"},{key:"traceNum",labelVi:"✍️ Tập tô số",labelEn:"✍️ Trace 0–9"},{key:"count",labelVi:"🔢 Đếm số",labelEn:"🔢 Count"}]},{id:"t1_animals",titleVi:"Động vật",titleEn:"Animals",icon:"animals",bg:"#ecfdf5",border:"#22c55e",pill:"#22c55e",activities:[{key:"animalExplore",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"animalFind",labelVi:"🔎 Tìm con vật",labelEn:"🔎 Find"},{key:"animalSound",labelVi:"🎵 Tiếng kêu",labelEn:"🎵 Sounds"}]},{id:"t1_fruits",titleVi:"Hoa quả",titleEn:"Fruits & Picnic",icon:"fruits",bg:"#fff7ed",border:"#f97316",pill:"#f97316",activities:[{key:"deck_fruits_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"picnic",labelVi:"🧺 Gấu đi picnic",labelEn:"🧺 Picnic"}]},{id:"t1_alphabetEn",titleVi:"Chữ cái ABC",titleEn:"English ABC",icon:"alphabetEn",bg:"#eef2ff",border:"#6366f1",pill:"#6366f1",activities:[{key:"learn",labelVi:"🔊 Đọc A–Z",labelEn:"🔊 Learn A–Z"},{key:"traceEn",labelVi:"✍️ Tập tô ABC",labelEn:"✍️ Trace ABC"},{key:"find",labelVi:"🔍 Tìm chữ ABC",labelEn:"🔍 Find ABC"}]},{id:"t1_items",titleVi:"Đồ dùng",titleEn:"Everyday Items",icon:"items",bg:"#f5f3ff",border:"#7c3aed",pill:"#7c3aed",activities:[{key:"deck_items_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_items_quiz",labelVi:"🎮 Tìm đồ vật",labelEn:"🎮 Find Item"}]},{id:"t1_body",titleVi:"Cơ thể bé",titleEn:"My Body",icon:"body",bg:"#f0f9ff",border:"#0ea5e9",pill:"#0ea5e9",activities:[{key:"deck_body_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_body_quiz",labelVi:"🎮 Tìm bộ phận",labelEn:"🎮 Find Part"}]},{id:"t1_family",titleVi:"Gia đình",titleEn:"My Family",icon:"family",bg:"#fdf2f8",border:"#ec4899",pill:"#ec4899",activities:[{key:"deck_family_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_family_quiz",labelVi:"🎮 Tìm người thân",labelEn:"🎮 Find Family"}]}],2:[{id:"t2_shapes",titleVi:"Hình học",titleEn:"Shapes",icon:"shapes",bg:"#eff6ff",border:"#3b82f6",pill:"#3b82f6",activities:[{key:"deck_shapes_learn",labelVi:"🔊 Đọc hình",labelEn:"🔊 Learn Shapes"},{key:"shape",labelVi:"🎮 Tìm hình",labelEn:"🎮 Find Shape"}]},{id:"t2_colors",titleVi:"Màu sắc",titleEn:"Colors",icon:"colors",bg:"#faf5ff",border:"#a855f7",pill:"#a855f7",activities:[{key:"deck_colors_learn",labelVi:"🔊 Đọc màu",labelEn:"🔊 Learn Colors"},{key:"color",labelVi:"🎮 Tìm màu",labelEn:"🎮 Find Color"}]},{id:"t2_numbers",titleVi:"Chữ số",titleEn:"Numbers",icon:"numbers",bg:"#fefce8",border:"#f59e0b",pill:"#f59e0b",activities:[{key:"count",labelVi:"🔢 Đếm số",labelEn:"🔢 Count 1–10"},{key:"traceNum",labelVi:"✍️ Tập tô số",labelEn:"✍️ Trace 0–9"},{key:"deck_numbers_learn",labelVi:"🔊 Đọc số 0–10",labelEn:"🔊 Learn 0–10"}]},{id:"t2_alphabetVi",titleVi:"Chữ cái Việt",titleEn:"Vietnamese Letters",icon:"alphabetVi",bg:"#fff1f2",border:"#f43f5e",pill:"#f43f5e",activities:[{key:"traceVi",labelVi:"✍️ Tập tô chữ",labelEn:"✍️ Trace"},{key:"findVi",labelVi:"🔎 Tìm chữ khó",labelEn:"🔎 Find Letters"},{key:"learnVi",labelVi:"🔊 Ôn 29 chữ",labelEn:"🔊 Review ABC"}]},{id:"t2_flowers",titleVi:"Loài hoa",titleEn:"Flowers",icon:"flowers",bg:"#fdf2f8",border:"#ec4899",pill:"#ec4899",activities:[{key:"deck_flowers_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_flowers_quiz",labelVi:"🎮 Tìm hoa",labelEn:"🎮 Find Flower"}]},{id:"t2_memory",titleVi:"Trí nhớ",titleEn:"Memory",icon:"memory",bg:"#f0fdfa",border:"#14b8a6",pill:"#14b8a6",activities:[{key:"memory1",labelVi:"🃏 Lật thẻ",labelEn:"🃏 Match Pairs"}]}],3:[{id:"t3_syllables",titleVi:"Ghép vần",titleEn:"Phonics",icon:"syllables",bg:"#ecfdf5",border:"#10b981",pill:"#10b981",activities:[{key:"ghepVan",labelVi:"🧩 Ghép vần",labelEn:"🧩 Syllables"}]},{id:"t3_tones",titleVi:"6 Dấu thanh",titleEn:"6 Tones",icon:"tones",bg:"#fdf2f8",border:"#ec4899",pill:"#ec4899",activities:[{key:"dauThanh",labelVi:"🎵 Luyện dấu",labelEn:"🎵 Tones"}]},{id:"t3_math",titleVi:"Toán cộng trừ",titleEn:"Math +/- 10",icon:"math",bg:"#fefce8",border:"#f59e0b",pill:"#f59e0b",activities:[{key:"add10",labelVi:"➕ Cộng trừ 10",labelEn:"➕ Add & Sub"}]},{id:"t3_spelling",titleVi:"Ghép chữ Anh",titleEn:"Spelling",icon:"spelling",bg:"#eff6ff",border:"#3b82f6",pill:"#3b82f6",activities:[{key:"spell",labelVi:"🔠 Ghép chữ",labelEn:"🔠 Spell"}]},{id:"t3_vocab",titleVi:"Từ vựng tranh",titleEn:"Picture Words",icon:"vocab",bg:"#fff7ed",border:"#f97316",pill:"#f97316",activities:[{key:"wordpic",labelVi:"🖼️ Đây là gì?",labelEn:"🖼️ What Is This?"}]},{id:"t3_memory",titleVi:"Siêu trí nhớ",titleEn:"Super Memory",icon:"memory",bg:"#f5f3ff",border:"#8b5cf6",pill:"#8b5cf6",activities:[{key:"memory2",labelVi:"🧠 Lật thẻ",labelEn:"🧠 Super Match"}]},{id:"t3_trace",titleVi:"Tập tô chữ & số",titleEn:"Trace Letters & 0–9",icon:"trace",bg:"#f0fdfa",border:"#14b8a6",pill:"#14b8a6",activities:[{key:"traceVi",labelVi:"✍️ Tập tô 29 chữ",labelEn:"✍️ Trace VI"},{key:"traceNum",labelVi:"✍️ Tập tô 0–9",labelEn:"✍️ Trace 0–9"},{key:"traceEn",labelVi:"✍️ Tập tô ABC",labelEn:"✍️ Trace ABC"}]}],4:[{id:"t4_math",titleVi:"Toán vui",titleEn:"Fun Math",icon:"math",bg:"#eff6ff",border:"#2563eb",pill:"#2563eb",activities:[{key:"math2",labelVi:"🧮 Tính nhanh",labelEn:"🧮 Fun Math"}]},{id:"t4_logic",titleVi:"Quy luật số",titleEn:"Number Logic",icon:"logic",bg:"#faf5ff",border:"#9333ea",pill:"#9333ea",activities:[{key:"pat1",labelVi:"🔮 Dãy số bí ẩn",labelEn:"🔮 Patterns"}]},{id:"t4_spelling",titleVi:"Chính tả Anh",titleEn:"Spelling+",icon:"spelling",bg:"#ecfdf5",border:"#059669",pill:"#059669",activities:[{key:"spell2",labelVi:"✍️ Ghép từ",labelEn:"✍️ Spell+"}]},{id:"t4_vocab",titleVi:"Nghĩa của từ",titleEn:"Word Match",icon:"vocab",bg:"#fff7ed",border:"#ea580c",pill:"#ea580c",activities:[{key:"mean1",labelVi:"📖 Đoán nghĩa",labelEn:"📖 Vocab"}]}],5:[{id:"t5_math",titleVi:"Toán nhanh",titleEn:"Speed Math",icon:"math",bg:"#eef2ff",border:"#4f46e5",pill:"#4f46e5",activities:[{key:"math3",labelVi:"⚡ Tính nhẩm",labelEn:"⚡ Speed Math"}]},{id:"t5_logic",titleVi:"Quy luật khó",titleEn:"Hard Logic",icon:"logic",bg:"#f5f3ff",border:"#7c3aed",pill:"#7c3aed",activities:[{key:"pat2",labelVi:"🧩 Chuỗi số",labelEn:"🧩 Sequences"}]},{id:"t5_vocab",titleVi:"Từ nâng cao",titleEn:"Advanced Vocab",icon:"vocab",bg:"#fff1f2",border:"#e11d48",pill:"#e11d48",activities:[{key:"mean2",labelVi:"📚 Từ học thuật",labelEn:"📚 Advanced"}]}]},Oe=[{id:"welcome_bear",emoji:"🧸",en:"Teddy Bear",vi:"Gấu bông chào bé",rule:"Quà tặng làm quen",ruleEn:"Welcome gift",check:()=>!0},{id:"first_game",emoji:"🌟",en:"Rising Star",vi:"Ngôi sao đầu tiên",rule:"Hoàn thành 1 trò chơi bất kỳ",ruleEn:"Finish your 1st game",check:e=>e.gamesPlayed>=1},{id:"stars_10",emoji:"🍎",en:"Sweet Apple",vi:"Táo đỏ chăm ngoan",rule:"Đạt 10 ngôi sao",ruleEn:"Earn 10 stars",check:e=>e.stars>=10},{id:"stars_25",emoji:"🦋",en:"Butterfly",vi:"Bướm xinh bay cao",rule:"Đạt 25 ngôi sao",ruleEn:"Earn 25 stars",check:e=>e.stars>=25},{id:"stars_50",emoji:"🌈",en:"Rainbow",vi:"Cầu vồng rực rỡ",rule:"Đạt 50 ngôi sao",ruleEn:"Earn 50 stars",check:e=>e.stars>=50},{id:"stars_100",emoji:"🚀",en:"Space Rocket",vi:"Tên lửa siêu sao",rule:"Đạt 100 ngôi sao",ruleEn:"Earn 100 stars",check:e=>e.stars>=100},{id:"stars_200",emoji:"👑",en:"Golden Crown",vi:"Vương miện học giỏi",rule:"Đạt 200 ngôi sao",ruleEn:"Earn 200 stars",check:e=>e.stars>=200},{id:"perfect_1",emoji:"💯",en:"Perfect Score",vi:"Điểm tuyệt đối",rule:"Đạt 3 sao hoàn hảo trong 1 ván",ruleEn:"Get 3 stars in a game",check:e=>Object.values(e.gameStats||{}).some(i=>i.bestStars>=3)},{id:"perfect_5",emoji:"🏆",en:"Champion Trophy",vi:"Cúp vô địch",rule:"Đạt 3 sao ở 5 trò chơi khác nhau",ruleEn:"Get 3 stars in 5 games",check:e=>Object.values(e.gameStats||{}).filter(i=>i.bestStars>=3).length>=5},{id:"explorer_3",emoji:"🧭",en:"Explorer",vi:"Nhà thám hiểm nhí",rule:"Thử 3 trò chơi khác nhau",ruleEn:"Try 3 different games",check:e=>Object.keys(e.gameStats||{}).length>=3},{id:"explorer_8",emoji:"🗺️",en:"Adventurer",vi:"Chinh phục bản đồ",rule:"Thử 8 trò chơi khác nhau",ruleEn:"Try 8 different games",check:e=>Object.keys(e.gameStats||{}).length>=8},{id:"abc_fan",emoji:"🔤",en:"Alphabet Friend",vi:"Bạn của chữ cái",rule:"Hoàn thành Học chữ hoặc Tìm chữ cái",ruleEn:"Play Learn or Find ABCs",check:e=>!!(e.gameStats?.learn?.plays||e.gameStats?.find?.plays)},{id:"picnic_chef",emoji:"🧺",en:"Picnic Basket",vi:"Chuyên gia picnic",rule:"Hoàn thành Gấu đi picnic",ruleEn:"Finish Bear’s Picnic",check:e=>!!e.gameStats?.picnic?.plays},{id:"color_artist",emoji:"🎨",en:"Little Artist",vi:"Họa sĩ nhí",rule:"Hoàn thành Màu sắc hoặc Hình dạng",ruleEn:"Play Colors or Shapes",check:e=>!!(e.gameStats?.color?.plays||e.gameStats?.shape?.plays)},{id:"memory_owl",emoji:"🦉",en:"Wise Owl",vi:"Cú mèo siêu trí nhớ",rule:"Hoàn thành Lật thẻ trí nhớ",ruleEn:"Finish Memory Match",check:e=>!!(e.gameStats?.memory1?.plays||e.gameStats?.memory2?.plays)},{id:"spell_bee",emoji:"🐝",en:"Spelling Bee",vi:"Ong chăm đánh vần",rule:"Hoàn thành Ghép chữ",ruleEn:"Finish a Spelling game",check:e=>!!(e.gameStats?.spell?.plays||e.gameStats?.spell2?.plays)},{id:"math_wizard",emoji:"🧙",en:"Math Wizard",vi:"Phù thủy toán học",rule:"Hoàn thành 1 trò Toán học",ruleEn:"Finish any Math game",check:e=>!!(e.gameStats?.add10?.plays||e.gameStats?.math2?.plays||e.gameStats?.math3?.plays)},{id:"vocab_book",emoji:"📚",en:"Word Master",vi:"Kho từ vựng",rule:"Hoàn thành trò Từ vựng",ruleEn:"Finish a Vocabulary game",check:e=>!!(e.gameStats?.wordpic?.plays||e.gameStats?.mean1?.plays||e.gameStats?.mean2?.plays)},{id:"streak_3",emoji:"🔥",en:"3-Day Streak",vi:"Chăm học 3 ngày liền",rule:"Học 3 ngày liên tiếp",ruleEn:"Play 3 days in a row",check:e=>(e.streakDays||1)>=3},{id:"animal_friend",emoji:"🐾",en:"Animal Friend",vi:"Bạn nhỏ của thú cưng",rule:"Chơi Làm quen hoặc Tìm con vật (1–2 tuổi)",ruleEn:"Meet or Find Animals (Ages 1–2)",check:e=>!!(e.gameStats?.animalExplore?.plays||e.gameStats?.animalFind?.plays)},{id:"animal_ear",emoji:"🦁",en:"Sound Detective",vi:"Tai thính nghe tiếng kêu",rule:"Hoàn thành Con nào kêu thế nhỉ?",ruleEn:"Finish Who Says That?",check:e=>!!e.gameStats?.animalSound?.plays},{id:"vi_abc",emoji:"🪷",en:"Lotus Learner",vi:"Bé yêu Tiếng Việt",rule:"Chơi 29 Chữ cái hoặc Tìm chữ Việt",ruleEn:"Play Vietnamese Letters",check:e=>!!(e.gameStats?.learnVi?.plays||e.gameStats?.findVi?.plays)},{id:"vi_van",emoji:"🎓",en:"Phonics Scholar",vi:"Trạng nguyên ghép vần",rule:"Hoàn thành Tập ghép vần hoặc Luyện dấu thanh",ruleEn:"Finish Syllables or Tones",check:e=>!!(e.gameStats?.ghepVan?.plays||e.gameStats?.dauThanh?.plays)},{id:"games_15",emoji:"🦄",en:"Magic Unicorn",vi:"Kỳ lân diệu kỳ",rule:"Hoàn thành tổng cộng 15 ván chơi",ruleEn:"Complete 15 total games",check:e=>(e.gamesPlayed||0)>=15}];function Ke(e){const i=new Set(e.unlockedStickers||["welcome_bear"]),t=[];for(const a of Oe)!i.has(a.id)&&a.check(e)&&(i.add(a.id),t.push(a));return e.unlockedStickers=Array.from(i),t}const yi="behocchoi_v2";function Te(){const e=new Date,i=e.getFullYear(),t=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0");return`${i}-${t}-${a}`}function Xt(e,i){if(!e||!i)return 0;const t=new Date(`${e}T00:00:00`),a=new Date(`${i}T00:00:00`);return Math.round((a-t)/864e5)}function dt(e,i,t="bear",a=0){return{id:e,name:(i||"Bé Gấu").trim().slice(0,18),avatar:t,preferredAge:null,stars:a,spentStars:0,gamesPlayed:0,totalCorrectFirst:0,totalQuestions:0,gameStats:{},weakItems:{},dailyQuest:{date:Te(),gamesToday:0,target:2,claimed:!1},ownedAccessories:[],equipped:{hat:null,face:null,neck:null},unlockedStickers:["welcome_bear"],hasUnseenSticker:!1,streakDays:1,lastPlayDate:Te(),playSeconds:0}}function ii(){let e=0;try{e=Math.max(0,parseInt(localStorage.getItem("stars")||"0",10)||0)}catch{e=0}const i=dt("p1","Bé Gấu","bear",e);return Ke(i),{version:2,activeProfileId:"p1",profiles:[i],settings:{language:"both",sfx:!0,tts:!0,speechSpeedMode:"auto",speechRate:.82,haptics:!0,theme:"auto",timerLimitMinutes:0,timerElapsedMs:0,timerLocked:!1}}}class Jt{constructor(){this.state=this.load(),this.listeners=new Set,this._playTicks=0,this.touchStreak()}load(){try{const i=localStorage.getItem(yi);if(!i)return ii();const t=JSON.parse(i);if(!t||!Array.isArray(t.profiles)||t.profiles.length===0)return ii();const a=ii();return t.settings={...a.settings,...t.settings||{}},t.profiles=t.profiles.map(n=>({spentStars:0,weakItems:{},dailyQuest:{date:Te(),gamesToday:0,target:2,claimed:!1},ownedAccessories:[],equipped:{hat:null,face:null,neck:null},...n})),t.profiles.some(n=>n.id===t.activeProfileId)||(t.activeProfileId=t.profiles[0].id),t}catch{return ii()}}save(){try{localStorage.setItem(yi,JSON.stringify(this.state))}catch{}this.listeners.forEach(i=>i(this.state))}subscribe(i){return this.listeners.add(i),()=>this.listeners.delete(i)}get settings(){return this.state.settings}get profiles(){return this.state.profiles}get activeProfile(){return this.state.profiles.find(i=>i.id===this.state.activeProfileId)||this.state.profiles[0]}touchStreak(){const i=this.activeProfile,t=Te();if(!i.lastPlayDate){i.lastPlayDate=t,i.streakDays=1,this.save();return}const a=Xt(i.lastPlayDate,t);a===1?(i.streakDays=(i.streakDays||1)+1,i.lastPlayDate=t,Ke(i).length&&(i.hasUnseenSticker=!0),this.save()):a>1&&(i.streakDays=1,i.lastPlayDate=t,this.save())}setActiveProfile(i){this.state.profiles.some(t=>t.id===i)&&(this.state.activeProfileId=i,this.touchStreak(),this.save())}addProfile(i,t="rabbit"){if(this.state.profiles.length>=4)return null;const a="p_"+Date.now().toString(36),n=dt(a,i||`Bé ${this.state.profiles.length+1}`,t,0);return this.state.profiles.push(n),this.state.activeProfileId=a,this.save(),n}updateProfile(i,t){const a=this.state.profiles.find(n=>n.id===i);a&&(typeof t.name=="string"&&t.name.trim()&&(a.name=t.name.trim().slice(0,18)),typeof t.avatar=="string"&&(a.avatar=t.avatar),t.preferredAge!==void 0&&(a.preferredAge=t.preferredAge),this.save())}deleteProfile(i){return this.state.profiles.length<=1?!1:(this.state.profiles=this.state.profiles.filter(t=>t.id!==i),this.state.activeProfileId===i&&(this.state.activeProfileId=this.state.profiles[0].id),this.save(),!0)}addStar(i=1){const t=this.activeProfile;t.stars=(t.stars||0)+i;const a=Ke(t);return a.length&&(t.hasUnseenSticker=!0),this.save(),a}recordGameResult(i,{correctFirst:t,total:a}){const n=this.activeProfile;n.gamesPlayed=(n.gamesPlayed||0)+1,n.totalCorrectFirst=(n.totalCorrectFirst||0)+t,n.totalQuestions=(n.totalQuestions||0)+a;const s=a>0?t/a:1,o=s>=.99?3:s>=.7?2:1;n.gameStats||(n.gameStats={});const d=n.gameStats[i]||{plays:0,bestStars:0,totalCorrect:0,totalQuestions:0};d.plays+=1,d.bestStars=Math.max(d.bestStars,o),d.totalCorrect+=t,d.totalQuestions+=a,n.gameStats[i]=d;const f=Ke(n);f.length&&(n.hasUnseenSticker=!0);const x=Te();(!n.dailyQuest||n.dailyQuest.date!==x)&&(n.dailyQuest={date:x,gamesToday:0,target:2,claimed:!1}),n.dailyQuest.gamesToday+=1;let _=!1;if(n.dailyQuest.gamesToday>=n.dailyQuest.target&&!n.dailyQuest.claimed){n.dailyQuest.claimed=!0,n.stars=(n.stars||0)+3,_=!0;const m=Ke(n);m.length&&(n.hasUnseenSticker=!0,f.push(...m))}return this.save(),{earnedStars:o,newlyUnlocked:f,questCompleted:_}}getDailyQuest(){const i=this.activeProfile,t=Te();return(!i.dailyQuest||i.dailyQuest.date!==t)&&(i.dailyQuest={date:t,gamesToday:0,target:2,claimed:!1}),i.dailyQuest}recordItemOutcome(i,{correct:t,labelVi:a,labelEn:n,gameKey:s}){if(!i)return;const o=this.activeProfile;if(o.weakItems||(o.weakItems={}),t)o.weakItems[i]&&(o.weakItems[i].misses-=1,o.weakItems[i].misses<=0&&delete o.weakItems[i],this.save());else{const d=o.weakItems[i]||{labelVi:a,labelEn:n,gameKey:s,misses:0,lastSeen:0};d.misses=Math.min(5,(d.misses||0)+1),d.labelVi=a||d.labelVi,d.labelEn=n||d.labelEn,d.gameKey=s||d.gameKey,d.lastSeen=Date.now(),o.weakItems[i]=d,this.save()}}getWeakKeys(i){const a=this.activeProfile.weakItems||{};return Object.entries(a).filter(([,n])=>!i||n.gameKey===i).sort((n,s)=>(s[1].misses||0)-(n[1].misses||0)).map(([n])=>n)}getWeakSummary(i=6){const t=this.activeProfile;return Object.entries(t.weakItems||{}).sort((a,n)=>(n[1].misses||0)-(a[1].misses||0)).slice(0,i).map(([a,n])=>({key:a,...n}))}getAvailableStars(){const i=this.activeProfile;return Math.max(0,(i.stars||0)-(i.spentStars||0))}buyAccessory(i){const t=this.activeProfile;return t.ownedAccessories||(t.ownedAccessories=[]),t.ownedAccessories.includes(i.id)?!0:this.getAvailableStars()<i.cost?!1:(t.spentStars=(t.spentStars||0)+i.cost,t.ownedAccessories.push(i.id),t.equipped||(t.equipped={hat:null,face:null,neck:null}),t.equipped[i.slot]=i.id,this.save(),!0)}toggleAccessory(i){const t=this.activeProfile;return t.ownedAccessories?.includes(i.id)?(t.equipped||(t.equipped={hat:null,face:null,neck:null}),t.equipped[i.slot]=t.equipped[i.slot]===i.id?null:i.id,this.save(),!0):!1}markStickersSeen(){const i=this.activeProfile;i.hasUnseenSticker&&(i.hasUnseenSticker=!1,this.save())}resetActiveProfileProgress(){const i=this.activeProfile;i.stars=0,i.spentStars=0,i.gamesPlayed=0,i.totalCorrectFirst=0,i.totalQuestions=0,i.gameStats={},i.weakItems={},i.dailyQuest={date:Te(),gamesToday:0,target:2,claimed:!1},i.ownedAccessories=[],i.equipped={hat:null,face:null,neck:null},i.unlockedStickers=["welcome_bear"],i.hasUnseenSticker=!1,i.playSeconds=0,this.save()}updateSettings(i){this.state.settings={...this.state.settings,...i},this.save()}setTimerLimit(i){this.state.settings.timerLimitMinutes=i,this.state.settings.timerElapsedMs=0,this.state.settings.timerLocked=!1,this.save()}addActivePlayTime(i){if(i<=0)return!1;const t=this.activeProfile;t.playSeconds=(t.playSeconds||0)+i/1e3;const a=this.state.settings.timerLimitMinutes||0;if(a>0&&!this.state.settings.timerLocked&&(this.state.settings.timerElapsedMs=(this.state.settings.timerElapsedMs||0)+i,this.state.settings.timerElapsedMs>=a*6e4))return this.state.settings.timerLocked=!0,this.save(),!0;if(this._playTicks=(this._playTicks||0)+1,this._playTicks>=10){this._playTicks=0;try{localStorage.setItem(yi,JSON.stringify(this.state))}catch{}}return!1}getRemainingTimerMs(){const i=this.state.settings.timerLimitMinutes||0;return i<=0?null:Math.max(0,i*6e4-(this.state.settings.timerElapsedMs||0))}}const w=new Jt;function G(){return w.settings.language||"both"}function $e(e,i){const t=G();return t==="en"?{primary:e||i,secondary:""}:t==="vi"?{primary:i||e,secondary:""}:{primary:e||i,secondary:i&&i!==e?i:""}}function re(e,{keepEnglishWord:i=!1}={}){const t=G();if(t==="both")return e;if(t==="en"){const n=e.filter(([,s])=>s==="sfx"||s.startsWith("en"));return n.some(([,s])=>s.startsWith("en"))?n:e}if(i)return e;const a=e.filter(([,n])=>n==="sfx"||n.startsWith("vi"));return a.some(([,n])=>n.startsWith("vi"))?a:e}const Xe=[{id:"vi",flag:"🌐",short:"VI",label:"Tiếng Việt"},{id:"en",flag:"🌐",short:"EN",label:"English"},{id:"both",flag:"🌐",short:"VI+EN",label:"Song ngữ"}],Xi={vi:{chooseLang:"Chọn ngôn ngữ",langChanged:"🇻🇳 Đã chuyển sang Tiếng Việt",homeAria:"Về trang chủ",profileAria:"Hồ sơ bé",stickersAria:"Sổ Sticker và Số sao",parentAria:"Góc phụ huynh",muteAria:"Bật hoặc tắt âm thanh",closeAria:"Đóng",backTopicsAria:"Quay lại chủ đề",muteOn:"🔊 Đã bật lại âm thanh & giọng đọc",muteOff:"🔇 Đã tạm tắt âm thanh",agePromptEn:"Xin chào",agePromptSub:"Bé chọn nhóm tuổi để bắt đầu nhé",parentHint:"Ba mẹ chạm biểu tượng ⚙️ góc trên để quản lý hồ sơ, hẹn giờ chơi & cài đặt",pickGameSub:"Chọn trò chơi bé thích nào!",changeAge:"🔄 Đổi nhóm tuổi",stickerBookBtn:"🏅 Sổ Sticker",backToPlay:"🏠 Quay lại chơi",stickerTitle:"Sổ Sticker",stickerOf:(e,i,t)=>`Sổ Sticker của ${e} (${i}/${t})`,statStars:"Ngôi sao",statGames:"Ván đã chơi",statStreak:"Ngày liên tiếp",lockedLabel:"Chưa mở",playAgain:"🔄 Chơi lại",moreGames:"🏠 Chọn trò khác",completeTitle:"Giỏi quá!",completeSubOk:(e,i)=>`Bé trả lời đúng ngay lần đầu ${e}/${i} câu!`,completeSubDone:"Bé hoàn thành xuất sắc rồi!",newStickerTitle:"🎁 Bé vừa mở khóa Sticker mới!",toastSticker:(e,i)=>`🎁 Mở khóa Sticker: ${e} ${i}`,tryAgainPrimary:"Thử lại nhé!",tryAgainSpell:"Thử chữ khác nhé!",gateTitle:"🔒 Cổng phụ huynh",gateDesc:"Vui lòng trả lời phép tính dành cho người lớn để tiếp tục:",gateWrong:"Chưa đúng, ba mẹ thử lại nhé!",dashTitle:"👨‍👩‍👧 Góc phụ huynh",tabProfiles:"👶 Hồ sơ",tabTimer:"⏱️ Hẹn giờ",tabSettings:"⚙️ Cài đặt",activeTag:"Đang chọn",gamesShort:"ván",namePlaceholder:"Tên bé (vd: Bông)...",addKid:"+ Thêm bé",maxProfiles:"Đã đạt tối đa 4 hồ sơ bé.",progressOf:e=>`📊 Tiến độ của ${e}`,statDone:"Ván hoàn thành",statAcc:"Đúng lần đầu",statTime:"Thời gian học",noStatsYet:"Bé chơi xong ván đầu tiên sẽ hiện thống kê kỹ năng tại đây.",resetBtn:"Đặt lại sao & tiến trình của bé này",resetConfirm:"Nhấn lần nữa để xác nhận xóa tiến trình",delConfirm:"Xóa?",timerDesc:"Bộ đếm chỉ tính <strong>thời gian bé đang mở ứng dụng</strong> (tự tạm dừng khi tắt màn hình). Thay đổi hẹn giờ không làm mất ván bé đang chơi.",timerRemainLabel:"Thời gian chơi còn lại",unlimited:"Không giới hạn",minutes:e=>`${e} phút`,fmtRemain:(e,i)=>`${e} phút ${String(i).padStart(2,"0")} giây`,unlockNow:"Mở khóa tiếp tục chơi (+10 phút)",setLanguage:"Ngôn ngữ hiển thị & giọng đọc",setTts:"🗣️ Giọng đọc",setSfx:"🎵 Âm thanh hiệu ứng",setHaptics:"📳 Rung phản hồi (iPhone)",setRate:"Tốc độ giọng đọc (tự chậm hơn với bé nhỏ)",rateAuto:"Theo tuổi",rateSlow:"Rất chậm",rateNormal:"Vừa",setTheme:"Giao diện Sáng / Tối",themeAuto:"Tự động",themeLight:"Sáng",themeDark:"Tối",shareBtn:"📤 Chia sẻ link cho phụ huynh khác",shareCopied:"✅ Đã sao chép link để dán vào Zalo / Messenger!",privacySummary:"🛡️ Chính sách quyền riêng tư (Việt / English)",footerMeta:"Phiên bản 2.0.0 · 100% Ngoại tuyến · Không quảng cáo",timeUpTitle:"🌙 Hết giờ chơi rồi!",timeUpDesc:"Bé nghỉ mắt và uống nước nhé. Hẹn gặp lại bé sau!",timeUpUnlock:"🔒 Phụ huynh mở khóa",picnicBasket:"Giỏ picnic",memoryHint:(e,i)=>`Lật 2 thẻ giống nhau nhé! (${e}/${i})`,memoryWin:(e,i)=>`Bé tìm đủ ${e} cặp chỉ trong ${i} lượt lật!`,spellWin:e=>`Bé đã ghép đúng ${e} từ tiếng Anh!`},en:{chooseLang:"Choose Language",langChanged:"🇺🇸 Switched to English",homeAria:"Home",profileAria:"Child profile",stickersAria:"Sticker Book and Stars",parentAria:"Parent Dashboard",muteAria:"Toggle sound",closeAria:"Close",backTopicsAria:"Back to topics",muteOn:"🔊 Sound & voice turned on",muteOff:"🔇 Sound muted",agePromptEn:"Hello",agePromptSub:"Pick an age group to start playing!",parentHint:"Parents: tap the ⚙️ icon above for profiles, play timer & settings",pickGameSub:"Choose a fun game to play!",changeAge:"🔄 Change Age",stickerBookBtn:"🏅 Sticker Book",backToPlay:"🏠 Back to Games",stickerTitle:"Sticker Book!",stickerOf:(e,i,t)=>`${e}’s Stickers (${i}/${t})`,statStars:"Stars",statGames:"Games Played",statStreak:"Day Streak",lockedLabel:"Locked",playAgain:"🔄 Play Again",moreGames:"🏠 More Games",completeTitle:"Awesome Job!",completeSubOk:(e,i)=>`You got ${e}/${i} right on the first try!`,completeSubDone:"You completed every round!",newStickerTitle:"🎁 New Sticker Unlocked!",toastSticker:(e,i)=>`🎁 Unlocked Sticker: ${e} ${i}`,tryAgainPrimary:"Try again!",tryAgainSpell:"Try another letter!",gateTitle:"🔒 Parent Gate",gateDesc:"Please solve this adult math question to continue:",gateWrong:"Not quite right, please try again!",dashTitle:"👨‍👩‍👧 Parent Dashboard",tabProfiles:"👶 Profiles",tabTimer:"⏱️ Timer",tabSettings:"⚙️ Settings",activeTag:"Active",gamesShort:"games",namePlaceholder:"New child name (e.g. Lily)...",addKid:"+ Add",maxProfiles:"Maximum 4 child profiles reached.",progressOf:e=>`📊 ${e}’s Progress`,statDone:"Completed",statAcc:"1st-Try Acc.",statTime:"Play Time",noStatsYet:"Complete a game to see skill progress here.",resetBtn:"Reset stars & progress for this child",resetConfirm:"Tap again to confirm reset",delConfirm:"Delete?",timerDesc:"Counts <strong>active screen time only</strong> (pauses when screen locks). Changing the timer won’t interrupt the current game.",timerRemainLabel:"Play time remaining",unlimited:"Unlimited",minutes:e=>`${e} min`,fmtRemain:(e,i)=>`${e}m ${String(i).padStart(2,"0")}s`,unlockNow:"Unlock & continue (+10 min)",setLanguage:"App Language & Voice",setTts:"🗣️ Voice Reading (TTS)",setSfx:"🎵 Sound Effects",setHaptics:"📳 Haptic Feedback (iPhone)",setRate:"Voice Speed (auto-slower for toddlers)",rateAuto:"By Age",rateSlow:"Very Slow",rateNormal:"Normal",setTheme:"Appearance (Light / Dark)",themeAuto:"Auto",themeLight:"Light",themeDark:"Dark",shareBtn:"📤 Share app link with parents",shareCopied:"✅ Link copied! Paste it to share with friends.",privacySummary:"🛡️ Privacy Policy (Vietnamese / English)",footerMeta:"Version 2.0.0 · 100% Offline · Ad-Free",timeUpTitle:"🌙 Time’s Up!",timeUpDesc:"Time to rest your eyes! See you next time!",timeUpUnlock:"🔒 Parent Unlock",picnicBasket:"Picnic Basket",memoryHint:(e,i)=>`Flip 2 matching cards! (${e}/${i})`,memoryWin:(e,i)=>`You matched all ${e} pairs in ${i} flips!`,spellWin:e=>`You spelled all ${e} words right!`}};function ie(){return G()==="en"?Xi.en:Xi.vi}var Ei;(function(e){e[e.Flush=0]="Flush",e[e.Add=1]="Add"})(Ei||(Ei={}));const Qe=Ce("TextToSpeech",{web:()=>hi(()=>import("./web-D78UvFdb.js"),[],import.meta.url).then(e=>new e.TextToSpeechWeb)}),ti={"vi|đây là bạn chó con nè":"./audio/vi_358499625e.mp3","vi|bạn chó con ở đâu nhỉ?":"./audio/vi_4740630159.mp3","vi|đố bé biết bạn nào vừa kêu thế nhỉ?":"./audio/vi_92f3d93abe.mp3","en|this is a cute puppy dog":"./audio/en_edac531fd2.mp3","en|where is the puppy dog?":"./audio/en_2e8db9fc3b.mp3","en|listen! which animal makes this sound?":"./audio/en_e0147e60d1.mp3","vi|đây là bạn mèo con dễ thương nè":"./audio/vi_cb47178ed4.mp3","vi|bạn mèo con ở đâu nhỉ?":"./audio/vi_1055a3d947.mp3","vi|bé nghe xem, bạn nào vừa kêu thế nhỉ?":"./audio/vi_8c7db524d3.mp3","en|this is a sweet little cat":"./audio/en_6409dfcbb4.mp3","en|where is the little cat?":"./audio/en_476a9ca0e7.mp3","en|who makes this sound?":"./audio/en_2b24525188.mp3","vi|đây là bạn vịt vàng đang bơi nè":"./audio/vi_c04de27a79.mp3","vi|bạn vịt vàng ở đâu nhỉ?":"./audio/vi_ec0cadc091.mp3","vi|bạn nào đang kêu đó bé ơi?":"./audio/vi_3527b75734.mp3","en|this is a happy yellow duck":"./audio/en_9f2858f91b.mp3","en|where is the yellow duck?":"./audio/en_b6ee5ab6df.mp3","vi|đây là chú gà trống nè":"./audio/vi_ab3d9c876a.mp3","vi|chú gà trống ở đâu nhỉ?":"./audio/vi_50d97d3df8.mp3","en|this is a morning rooster":"./audio/en_6143afd705.mp3","en|where is the rooster?":"./audio/en_cb9d882dc5.mp3","vi|đây là bạn bò sữa nè":"./audio/vi_1209b318ad.mp3","vi|bạn bò sữa ở đâu nhỉ?":"./audio/vi_8125d7d646.mp3","en|this is a friendly cow":"./audio/en_ddb0b12594.mp3","en|where is the cow?":"./audio/en_060ebeb328.mp3","vi|đây là bạn heo hồng nè":"./audio/vi_2a6ed78a79.mp3","vi|bạn heo hồng ở đâu nhỉ?":"./audio/vi_909ad71473.mp3","en|this is a chubby pink piggy":"./audio/en_a4536dd4d5.mp3","en|where is the pink piggy?":"./audio/en_881aaa7f86.mp3","vi|đây là bạn ếch xanh nè":"./audio/vi_43759dbe6e.mp3","vi|bạn ếch xanh ở đâu nhỉ?":"./audio/vi_0222103a99.mp3","en|this is a happy green frog":"./audio/en_409b18c60d.mp3","en|where is the green frog?":"./audio/en_653b0d6a12.mp3","vi|đây là bạn cừu trắng lông mềm nè":"./audio/vi_f94f661f3d.mp3","vi|bạn cừu trắng ở đâu nhỉ?":"./audio/vi_f553c71630.mp3","en|this is a fluffy white sheep":"./audio/en_cd4167495d.mp3","en|where is the white sheep?":"./audio/en_f1952837ff.mp3","vi|đây là chú sư tử nè":"./audio/vi_9dca22f095.mp3","vi|chú sư tử ở đâu nhỉ?":"./audio/vi_7f519981ca.mp3","en|this is a brave golden lion":"./audio/en_1b222bbd3c.mp3","en|where is the lion?":"./audio/en_68da8663a2.mp3","vi|đây là chú voi có cái vòi dài nè":"./audio/vi_b8e87e1b89.mp3","vi|chú voi to ở đâu nhỉ?":"./audio/vi_0fc9ea65c5.mp3","en|this is a big gentle elephant":"./audio/en_977a1d182a.mp3","en|where is the elephant?":"./audio/en_59d33f10f5.mp3","vi|đây là bạn khỉ con thích ăn chuối nè":"./audio/vi_446084bb5b.mp3","vi|bạn khỉ con ở đâu nhỉ?":"./audio/vi_9b8dda7d21.mp3","en|this is a playful little monkey":"./audio/en_6e4b349246.mp3","en|where is the monkey?":"./audio/en_b71c1997b5.mp3","vi|đây là bạn cá nhỏ đang bơi dưới nước nè":"./audio/vi_871aa898c8.mp3","vi|bạn cá nhỏ ở đâu nhỉ?":"./audio/vi_a00a510fda.mp3","vi|bạn nào đang bơi tung tăng dưới nước nhỉ?":"./audio/vi_66fb57b7a2.mp3","en|this is a little swimming fish":"./audio/en_f9b0e02f12.mp3","en|where is the little fish?":"./audio/en_9a5da0929f.mp3","en|who swims in the bubbling water?":"./audio/en_6e67beef50.mp3","vi|quả táo":"./audio/vi_40f7f99cbf.mp3","en|apple":"./audio/en_a07ab6975c.mp3","vi|quả táo ở đâu nhỉ?":"./audio/vi_c21ec7b2ec.mp3","en|where is the apple?":"./audio/en_9d248bf44b.mp3","vi|quả chuối":"./audio/vi_624e9f80ae.mp3","en|banana":"./audio/en_9d9310ff5e.mp3","vi|quả chuối ở đâu nhỉ?":"./audio/vi_aebefa6721.mp3","en|where is the banana?":"./audio/en_25aae9bac1.mp3","vi|quả cam":"./audio/vi_4bb7845961.mp3","en|orange":"./audio/en_a5b7ca953a.mp3","vi|quả cam ở đâu nhỉ?":"./audio/vi_af139b60d1.mp3","en|where is the orange?":"./audio/en_f489226b87.mp3","vi|chùm nho":"./audio/vi_83e419329e.mp3","en|grapes":"./audio/en_d1499b8975.mp3","vi|chùm nho ở đâu nhỉ?":"./audio/vi_10f6339b5e.mp3","en|where is the grapes?":"./audio/en_e5485606f6.mp3","vi|quả dâu tây":"./audio/vi_54434fed00.mp3","en|strawberry":"./audio/en_c6f5a0cdb1.mp3","vi|quả dâu tây ở đâu nhỉ?":"./audio/vi_faf4ea6345.mp3","en|where is the strawberry?":"./audio/en_69fc12b81f.mp3","vi|quả dưa hấu":"./audio/vi_d85c34141c.mp3","en|watermelon":"./audio/en_20093742eb.mp3","vi|quả dưa hấu ở đâu nhỉ?":"./audio/vi_d4175628e8.mp3","en|where is the watermelon?":"./audio/en_0b99372837.mp3","vi|quả dứa":"./audio/vi_a4a913e378.mp3","en|pineapple":"./audio/en_92a79723d7.mp3","vi|quả dứa ở đâu nhỉ?":"./audio/vi_5683ee59c7.mp3","en|where is the pineapple?":"./audio/en_32be0636eb.mp3","vi|quả xoài":"./audio/vi_39aa536246.mp3","en|mango":"./audio/en_036a6b88b6.mp3","vi|quả xoài ở đâu nhỉ?":"./audio/vi_77a80e430e.mp3","en|where is the mango?":"./audio/en_2a1c662990.mp3","vi|xe ô tô":"./audio/vi_9bf193b01e.mp3","en|car":"./audio/en_7888d2d9cc.mp3","vi|xe ô tô ở đâu nhỉ?":"./audio/vi_dae2cb77c8.mp3","en|where is the car?":"./audio/en_2a3c29b593.mp3","vi|xe buýt":"./audio/vi_41c3355ee2.mp3","en|bus":"./audio/en_f7deead4b7.mp3","vi|xe buýt ở đâu nhỉ?":"./audio/vi_7e2fbb42b8.mp3","en|where is the bus?":"./audio/en_60c56693f1.mp3","vi|tàu hỏa":"./audio/vi_efe20ce0d8.mp3","en|train":"./audio/en_13fe4c5ba7.mp3","vi|tàu hỏa ở đâu nhỉ?":"./audio/vi_342edce55f.mp3","en|where is the train?":"./audio/en_f44ded3ac6.mp3","vi|máy bay":"./audio/vi_0575db821b.mp3","en|airplane":"./audio/en_2592c510b4.mp3","vi|máy bay ở đâu nhỉ?":"./audio/vi_c01c5682cf.mp3","en|where is the airplane?":"./audio/en_dadaa7ed41.mp3","vi|tàu thủy":"./audio/vi_b79b9d9f57.mp3","en|boat":"./audio/en_d2c44ae66a.mp3","vi|tàu thủy ở đâu nhỉ?":"./audio/vi_9eb7483edf.mp3","en|where is the boat?":"./audio/en_b9ef79537b.mp3","vi|xe đạp":"./audio/vi_b3662ef522.mp3","en|bicycle":"./audio/en_2656746569.mp3","vi|xe đạp ở đâu nhỉ?":"./audio/vi_226bd4fb7f.mp3","en|where is the bicycle?":"./audio/en_f4193b83d0.mp3","vi|hoa hồng":"./audio/vi_c7f9793222.mp3","en|rose":"./audio/en_d5f305e0ce.mp3","vi|hoa hồng ở đâu nhỉ?":"./audio/vi_f09a4f3fa0.mp3","en|where is the rose?":"./audio/en_3f52402e6f.mp3","vi|hoa hướng dương":"./audio/vi_0bb4e89bbe.mp3","en|sunflower":"./audio/en_6e3bea3cd1.mp3","vi|hoa hướng dương ở đâu nhỉ?":"./audio/vi_b5cf0651d1.mp3","en|where is the sunflower?":"./audio/en_1efc5a5814.mp3","vi|hoa sen":"./audio/vi_83e4231eaf.mp3","en|lotus":"./audio/en_116f9b4c0b.mp3","vi|hoa sen ở đâu nhỉ?":"./audio/vi_39ba4729d0.mp3","en|where is the lotus?":"./audio/en_b550ab0176.mp3","vi|hoa mai":"./audio/vi_8c772f9b98.mp3","en|apricot blossom":"./audio/en_394fc0a426.mp3","vi|hoa mai ở đâu nhỉ?":"./audio/vi_264618e162.mp3","en|where is the apricot blossom?":"./audio/en_7af116a282.mp3","vi|hoa cúc":"./audio/vi_1ab79d6490.mp3","en|daisy":"./audio/en_a41d0d75b1.mp3","vi|hoa cúc ở đâu nhỉ?":"./audio/vi_dd7f30b220.mp3","en|where is the daisy?":"./audio/en_aaf99defb1.mp3","vi|hoa tulip":"./audio/vi_2b85bc1033.mp3","en|tulip":"./audio/en_9d8f486ec8.mp3","vi|hoa tulip ở đâu nhỉ?":"./audio/vi_0f0c504ae4.mp3","en|where is the tulip?":"./audio/en_4c60b0cc68.mp3","vi|cái ba lô":"./audio/vi_c3efcae11f.mp3","en|backpack":"./audio/en_74e3246a4a.mp3","vi|cái ba lô ở đâu nhỉ?":"./audio/vi_67193f140f.mp3","en|where is the backpack?":"./audio/en_1f9726a6fd.mp3","vi|cái cốc":"./audio/vi_d35ac5895f.mp3","en|cup":"./audio/en_942152146e.mp3","vi|cái cốc ở đâu nhỉ?":"./audio/vi_1fc96a3f94.mp3","en|where is the cup?":"./audio/en_76b41f0643.mp3","vi|cái mũ":"./audio/vi_b08febbb5f.mp3","en|hat":"./audio/en_af36674316.mp3","vi|cái mũ ở đâu nhỉ?":"./audio/vi_e9aab338a0.mp3","en|where is the hat?":"./audio/en_de64689160.mp3","vi|quả bóng":"./audio/vi_175cdf78be.mp3","en|ball":"./audio/en_282961f0da.mp3","vi|quả bóng ở đâu nhỉ?":"./audio/vi_3802ee1432.mp3","en|where is the ball?":"./audio/en_f89d09c4aa.mp3","vi|quyển sách":"./audio/vi_05be0c5005.mp3","en|book":"./audio/en_a847cc9b46.mp3","vi|quyển sách ở đâu nhỉ?":"./audio/vi_a2c54a8307.mp3","en|where is the book?":"./audio/en_3105c17db7.mp3","vi|đôi giày":"./audio/vi_79f71a16a5.mp3","en|shoes":"./audio/en_a991c33f5f.mp3","vi|đôi giày ở đâu nhỉ?":"./audio/vi_9b2609d3f4.mp3","en|where is the shoes?":"./audio/en_c3922dc2be.mp3","vi|cái ô":"./audio/vi_0e354a117a.mp3","en|umbrella":"./audio/en_d0c1091526.mp3","vi|cái ô ở đâu nhỉ?":"./audio/vi_5dc6710af6.mp3","en|where is the umbrella?":"./audio/en_0c5790b2e3.mp3","vi|đồng hồ":"./audio/vi_b4defad5f1.mp3","en|clock":"./audio/en_434f51b2e0.mp3","vi|đồng hồ ở đâu nhỉ?":"./audio/vi_f92bce7ba8.mp3","en|where is the clock?":"./audio/en_ce0e8fd7ca.mp3","vi|đôi mắt":"./audio/vi_df59033bd7.mp3","en|eyes":"./audio/en_5b5768fb67.mp3","vi|đôi mắt ở đâu nhỉ?":"./audio/vi_a281688f69.mp3","en|where is the eyes?":"./audio/en_2bd9468f4a.mp3","vi|cái mũi":"./audio/vi_4d1ae17dfe.mp3","en|nose":"./audio/en_99931ca91c.mp3","vi|cái mũi ở đâu nhỉ?":"./audio/vi_1dd7d41441.mp3","en|where is the nose?":"./audio/en_2f895f21d9.mp3","vi|cái miệng":"./audio/vi_2bd46c6e1d.mp3","en|mouth":"./audio/en_dc0ba5f0d4.mp3","vi|cái miệng ở đâu nhỉ?":"./audio/vi_0185a19cad.mp3","en|where is the mouth?":"./audio/en_a32abd2469.mp3","vi|đôi tai":"./audio/vi_52f7799265.mp3","en|ears":"./audio/en_c698e86d95.mp3","vi|đôi tai ở đâu nhỉ?":"./audio/vi_6c3e56c45b.mp3","en|where is the ears?":"./audio/en_f23eb0c8d6.mp3","vi|bàn tay":"./audio/vi_b0a2a29c44.mp3","en|hand":"./audio/en_803d33294a.mp3","vi|bàn tay ở đâu nhỉ?":"./audio/vi_39384032ba.mp3","en|where is the hand?":"./audio/en_81e97a8b93.mp3","vi|bàn chân":"./audio/vi_e09344156e.mp3","en|foot":"./audio/en_6d27094b1e.mp3","vi|bàn chân ở đâu nhỉ?":"./audio/vi_5cb2016e86.mp3","en|where is the foot?":"./audio/en_a1f6251888.mp3","vi|ông nội":"./audio/vi_af70dedb86.mp3","en|grandpa":"./audio/en_ab8cabaeae.mp3","vi|ông ở đâu nhỉ?":"./audio/vi_f0ccc53104.mp3","en|where is the grandpa?":"./audio/en_a3e607f7f6.mp3","vi|bà nội":"./audio/vi_e0bfc420e6.mp3","en|grandma":"./audio/en_f610a88426.mp3","vi|bà ở đâu nhỉ?":"./audio/vi_0fbd4e3ac1.mp3","en|where is the grandma?":"./audio/en_2f7492c907.mp3","vi|bố":"./audio/vi_78d6abd961.mp3","en|dad":"./audio/en_38bddff7de.mp3","vi|bố ở đâu nhỉ?":"./audio/vi_d96d54f99b.mp3","en|where is the dad?":"./audio/en_0f6f43f804.mp3","vi|mẹ":"./audio/vi_7148c3b256.mp3","en|mom":"./audio/en_416904793d.mp3","vi|mẹ ở đâu nhỉ?":"./audio/vi_3488033b7c.mp3","en|where is the mom?":"./audio/en_fa6d9cb265.mp3","vi|anh trai":"./audio/vi_c074fa66ef.mp3","en|brother":"./audio/en_c1830a2abf.mp3","vi|anh trai ở đâu nhỉ?":"./audio/vi_e45c5a0952.mp3","en|where is the brother?":"./audio/en_2137364bdc.mp3","vi|em bé":"./audio/vi_4e1ae81f5c.mp3","en|baby":"./audio/en_76ba84fca3.mp3","vi|em bé ở đâu nhỉ?":"./audio/vi_4ca92e03bf.mp3","en|where is the baby?":"./audio/en_06abf18e06.mp3","vi|số không":"./audio/vi_856a9b23d3.mp3","en|zero":"./audio/en_b26701ca31.mp3","vi|số một":"./audio/vi_24f9c679e0.mp3","en|one":"./audio/en_2c61a3ba88.mp3","vi|số hai":"./audio/vi_a6911716c6.mp3","en|two":"./audio/en_fae2c765c3.mp3","vi|số ba":"./audio/vi_5263c64c0e.mp3","en|three":"./audio/en_af56e89de9.mp3","vi|số bốn":"./audio/vi_644a3c754e.mp3","en|four":"./audio/en_c32cac2b76.mp3","vi|số năm":"./audio/vi_99fb57beac.mp3","en|five":"./audio/en_b4608cf38b.mp3","vi|số sáu":"./audio/vi_c886f7ae46.mp3","en|six":"./audio/en_a426614563.mp3","vi|số bảy":"./audio/vi_012b499fe7.mp3","en|seven":"./audio/en_2d47edff38.mp3","vi|số tám":"./audio/vi_1a0770e6ab.mp3","en|eight":"./audio/en_8746921c5f.mp3","vi|số chín":"./audio/vi_42478ef9af.mp3","en|nine":"./audio/en_2c14de06cd.mp3","vi|số mười":"./audio/vi_7f0e56d67e.mp3","en|ten":"./audio/en_543d67143e.mp3","vi|màu đỏ":"./audio/vi_5ce0e0ec49.mp3","en|red":"./audio/en_abec0bd86d.mp3","vi|màu xanh dương":"./audio/vi_ac118a0c54.mp3","en|blue":"./audio/en_0544f340c5.mp3","vi|màu vàng":"./audio/vi_2f6ebf437a.mp3","en|yellow":"./audio/en_26705445f0.mp3","vi|màu xanh lá":"./audio/vi_f4bea69410.mp3","en|green":"./audio/en_c5bc979881.mp3","vi|màu tím":"./audio/vi_3929f8df59.mp3","en|purple":"./audio/en_b9b93cacb6.mp3","vi|màu cam":"./audio/vi_48294b8fff.mp3","vi|màu hồng":"./audio/vi_de9dd73e76.mp3","en|pink":"./audio/en_2f88f0404b.mp3","vi|màu nâu":"./audio/vi_42177bb9d0.mp3","en|brown":"./audio/en_c900340e19.mp3","vi|hình tròn":"./audio/vi_04c9fefed6.mp3","en|circle":"./audio/en_6bcd864982.mp3","vi|hình vuông":"./audio/vi_6ad18edcb5.mp3","en|square":"./audio/en_ef12939ec5.mp3","vi|hình tam giác":"./audio/vi_1a52d99d0e.mp3","en|triangle":"./audio/en_97e3c0d59a.mp3","vi|ngôi sao":"./audio/vi_a74ad7150c.mp3","en|star":"./audio/en_7cc936bfe2.mp3","vi|trái tim":"./audio/vi_3c78648e84.mp3","en|heart":"./audio/en_640716fc7c.mp3","vi|hình thoi":"./audio/vi_7412672d2d.mp3","en|diamond":"./audio/en_a9553f8b91.mp3","vi|chữ a, cái áo":"./audio/vi_2567fae647.mp3","vi|chữ a":"./audio/vi_9dfabf0114.mp3","vi|chữ a đâu nhỉ?":"./audio/vi_130b32bc61.mp3","vi|chữ ắ, mặt trăng":"./audio/vi_e3aa7bd762.mp3","vi|chữ ắ":"./audio/vi_df5b8e8e4d.mp3","vi|chữ ắ đâu nhỉ?":"./audio/vi_282ba592b4.mp3","vi|chữ ấ, con gấu":"./audio/vi_03683990eb.mp3","vi|chữ ấ":"./audio/vi_edbc11dc67.mp3","vi|chữ ấ đâu nhỉ?":"./audio/vi_33a56d8629.mp3","vi|chữ bờ, quả bóng":"./audio/vi_1fe88dee96.mp3","vi|chữ bờ":"./audio/vi_0e5b8b6903.mp3","vi|chữ bờ đâu nhỉ?":"./audio/vi_6ca8c8aaa7.mp3","vi|chữ cờ, con cá":"./audio/vi_2de21b1d3f.mp3","vi|chữ cờ":"./audio/vi_ebd588bd48.mp3","vi|chữ cờ đâu nhỉ?":"./audio/vi_1b34652a10.mp3","vi|chữ dờ, con dê":"./audio/vi_abd8720d6d.mp3","vi|chữ dờ":"./audio/vi_d187305f55.mp3","vi|chữ dờ đâu nhỉ?":"./audio/vi_4c30348c9f.mp3","vi|chữ đờ, đồng hồ":"./audio/vi_40b7e25243.mp3","vi|chữ đờ":"./audio/vi_93b1549d5b.mp3","vi|chữ đờ đâu nhỉ?":"./audio/vi_89f8751b1a.mp3","vi|chữ e, em bé":"./audio/vi_7487e122f2.mp3","vi|chữ e":"./audio/vi_95a64b7077.mp3","vi|chữ e đâu nhỉ?":"./audio/vi_45a41bc5d2.mp3","vi|chữ ê, con ếch":"./audio/vi_d72568e8b3.mp3","vi|chữ ê":"./audio/vi_b5b8d57a68.mp3","vi|chữ ê đâu nhỉ?":"./audio/vi_716c4ee35c.mp3","vi|chữ gờ, con gà":"./audio/vi_ce9cac9084.mp3","vi|chữ gờ":"./audio/vi_490c73aae0.mp3","vi|chữ gờ đâu nhỉ?":"./audio/vi_9ff24afdcf.mp3","vi|chữ hờ, bông hoa":"./audio/vi_074b887918.mp3","vi|chữ hờ":"./audio/vi_5f1ba31f64.mp3","vi|chữ hờ đâu nhỉ?":"./audio/vi_e65eff431b.mp3","vi|chữ i ngắn, con vịt":"./audio/vi_44c123f708.mp3","vi|chữ i ngắn":"./audio/vi_df25f1ccff.mp3","vi|chữ i ngắn đâu nhỉ?":"./audio/vi_97315d53ee.mp3","vi|chữ ca, cái kéo":"./audio/vi_27925913f7.mp3","vi|chữ ca":"./audio/vi_4b489dbbd0.mp3","vi|chữ ca đâu nhỉ?":"./audio/vi_c2fac40646.mp3","vi|chữ lờ, chiếc lá":"./audio/vi_f79b877395.mp3","vi|chữ lờ":"./audio/vi_e99be5e240.mp3","vi|chữ lờ đâu nhỉ?":"./audio/vi_78d911d306.mp3","vi|chữ mờ, con mèo":"./audio/vi_79ffd6d8d2.mp3","vi|chữ mờ":"./audio/vi_af3caf7fc2.mp3","vi|chữ mờ đâu nhỉ?":"./audio/vi_56eb2576e5.mp3","vi|chữ nờ, cái nơ":"./audio/vi_a3be2c0774.mp3","vi|chữ nờ":"./audio/vi_17b718ef72.mp3","vi|chữ nờ đâu nhỉ?":"./audio/vi_73485b1678.mp3","vi|chữ o, con ong":"./audio/vi_832d0a05b3.mp3","vi|chữ o":"./audio/vi_a1debdd5fc.mp3","vi|chữ o đâu nhỉ?":"./audio/vi_2075700a9b.mp3","vi|chữ ô, cái ô":"./audio/vi_8af3450cc0.mp3","vi|chữ ô":"./audio/vi_91ef962c09.mp3","vi|chữ ô đâu nhỉ?":"./audio/vi_663b5508fa.mp3","vi|chữ ơ, quả bơ":"./audio/vi_8fe4abfd19.mp3","vi|chữ ơ":"./audio/vi_a62f16aa07.mp3","vi|chữ ơ đâu nhỉ?":"./audio/vi_11495fb484.mp3","vi|chữ pờ, cục pin":"./audio/vi_d772ee8ec7.mp3","vi|chữ pờ":"./audio/vi_b241c25cec.mp3","vi|chữ pờ đâu nhỉ?":"./audio/vi_d5f9704f20.mp3","vi|chữ quờ, hộp quà":"./audio/vi_0424865689.mp3","vi|chữ quờ":"./audio/vi_95eaedf6fb.mp3","vi|chữ quờ đâu nhỉ?":"./audio/vi_b82c845709.mp3","vi|chữ rờ cong lưỡi, con rùa":"./audio/vi_a6653e8e90.mp3","vi|chữ rờ cong lưỡi":"./audio/vi_a4e302f945.mp3","vi|chữ rờ cong lưỡi đâu nhỉ?":"./audio/vi_c27153065e.mp3","vi|chữ sờ nặng, sư tử":"./audio/vi_789b37dc44.mp3","vi|chữ sờ nặng":"./audio/vi_d8085cff7b.mp3","vi|chữ sờ nặng đâu nhỉ?":"./audio/vi_20709d30ff.mp3","vi|chữ tờ, quả táo":"./audio/vi_64f86e6a36.mp3","vi|chữ tờ":"./audio/vi_61e63f43b9.mp3","vi|chữ tờ đâu nhỉ?":"./audio/vi_ded7955b83.mp3","vi|chữ u, quả đu đủ":"./audio/vi_707991aab5.mp3","vi|chữ u":"./audio/vi_1526767b96.mp3","vi|chữ u đâu nhỉ?":"./audio/vi_ac663e8858.mp3","vi|chữ ư, con cừu":"./audio/vi_81fde5a605.mp3","vi|chữ ư":"./audio/vi_c7b914a97e.mp3","vi|chữ ư đâu nhỉ?":"./audio/vi_ebb0109db9.mp3","vi|chữ vờ, con voi":"./audio/vi_7adf45967a.mp3","vi|chữ vờ":"./audio/vi_c1020419d9.mp3","vi|chữ vờ đâu nhỉ?":"./audio/vi_1166350f2d.mp3","vi|chữ xờ nhẹ, xe đạp":"./audio/vi_7d391c806b.mp3","vi|chữ xờ nhẹ":"./audio/vi_53d5e068f7.mp3","vi|chữ xờ nhẹ đâu nhỉ?":"./audio/vi_69c5468bb6.mp3","vi|chữ i dài, y tá":"./audio/vi_415218aec4.mp3","vi|chữ i dài":"./audio/vi_abdcfb4d3b.mp3","vi|chữ i dài đâu nhỉ?":"./audio/vi_a82357d743.mp3","vi|ghép vần từ con cá nhé":"./audio/vi_68db9547f6.mp3","vi|cờ, a, ca, sắc, cá. con cá":"./audio/vi_7a317cd8ed.mp3","vi|ghép vần từ con mèo nhé":"./audio/vi_b95cd89cab.mp3","vi|mờ, eo, meo, huyền, mèo. con mèo":"./audio/vi_7839f974d9.mp3","vi|ghép vần từ ngôi nhà nhé":"./audio/vi_369adbcf5e.mp3","vi|nhờ, a, nha, huyền, nhà. ngôi nhà":"./audio/vi_acc8c9d047.mp3","vi|ghép vần từ con gà nhé":"./audio/vi_6a535bf123.mp3","vi|gờ, a, ga, huyền, gà. con gà":"./audio/vi_5a88b1ec3b.mp3","vi|ghép vần từ con bò nhé":"./audio/vi_a0933ee3bd.mp3","vi|bờ, o, bo, huyền, bò. con bò":"./audio/vi_23e1d4fa1a.mp3","vi|ghép vần từ quyển vở nhé":"./audio/vi_bd240f4945.mp3","vi|vờ, ơ, vơ, hỏi, vở. quyển vở":"./audio/vi_0e72fba706.mp3","vi|ghép vần từ con hổ nhé":"./audio/vi_2cd4fd9f95.mp3","vi|hờ, ô, hô, hỏi, hổ. con hổ":"./audio/vi_5035d7bd02.mp3","vi|ghép vần từ con chó nhé":"./audio/vi_375bd0b79b.mp3","vi|chờ, o, cho, sắc, chó. con chó":"./audio/vi_4846094890.mp3","vi|ghép vần từ quả táo nhé":"./audio/vi_8e0c852252.mp3","vi|tờ, ao, tao, sắc, táo. quả táo":"./audio/vi_aef9d9a546.mp3","vi|ghép vần từ chiếc xe nhé":"./audio/vi_4d072a393f.mp3","vi|xờ, e, xe. chiếc xe":"./audio/vi_bf04f3fc24.mp3","vi|ghép vần từ con thỏ nhé":"./audio/vi_62ce02163f.mp3","vi|thờ, o, tho, hỏi, thỏ. con thỏ":"./audio/vi_433923ccb1.mp3","vi|ghép vần từ con rùa nhé":"./audio/vi_610030e39b.mp3","vi|rờ, ua, rua, huyền, rùa. con rùa":"./audio/vi_32bb06a963.mp3","vi|ghép vần từ con cua nhé":"./audio/vi_4b9ff0e1a1.mp3","vi|cờ, ua, cua. con cua":"./audio/vi_942dc14551.mp3","vi|ghép vần từ chiếc lá nhé":"./audio/vi_01e9f164c3.mp3","vi|lờ, a, la, sắc, lá. chiếc lá":"./audio/vi_d50763080b.mp3","vi|ghép vần từ con ngựa nhé":"./audio/vi_52a8daa280.mp3","vi|ngờ, ưa, ngưa, nặng, ngựa. con ngựa":"./audio/vi_7fe1ed0909.mp3","vi|ghép vần từ cái nơ nhé":"./audio/vi_c8e75e8d11.mp3","vi|nờ, ơ, nơ. cái nơ":"./audio/vi_413480647a.mp3","vi|từ nào viết đúng: con cá?":"./audio/vi_53823af8f1.mp3","vi|con cá, dấu sắc":"./audio/vi_ba416fc52f.mp3","vi|từ nào viết đúng: con mèo?":"./audio/vi_cfb7f09584.mp3","vi|con mèo, dấu huyền":"./audio/vi_eaf68ace03.mp3","vi|từ nào viết đúng: con thỏ?":"./audio/vi_af49105ffc.mp3","vi|con thỏ, dấu hỏi":"./audio/vi_212404cce2.mp3","vi|từ nào viết đúng: con ngựa?":"./audio/vi_b47e26c066.mp3","vi|con ngựa, dấu nặng":"./audio/vi_9d21ff2633.mp3","vi|từ nào viết đúng: cái mũ?":"./audio/vi_eaf22a5356.mp3","vi|cái mũ, dấu ngã":"./audio/vi_dc642e4b80.mp3","vi|từ nào viết đúng: hộp sữa?":"./audio/vi_cc459bd46f.mp3","vi|hộp sữa, dấu ngã":"./audio/vi_7e62643806.mp3","vi|từ nào viết đúng: con gấu?":"./audio/vi_a8ed576255.mp3","vi|con gấu, dấu sắc":"./audio/vi_d5b934a093.mp3","vi|từ nào viết đúng: quả táo?":"./audio/vi_b005f5b490.mp3","vi|quả táo, dấu sắc":"./audio/vi_f5171e55d4.mp3","vi|từ nào viết đúng: quả dừa?":"./audio/vi_842d89b663.mp3","vi|quả dừa, dấu huyền":"./audio/vi_4511b76829.mp3","vi|từ nào viết đúng: quả dứa?":"./audio/vi_1ad3c5582b.mp3","vi|quả dứa, dấu sắc":"./audio/vi_802d7604db.mp3","vi|từ nào viết đúng: con bò?":"./audio/vi_13636c1927.mp3","vi|con bò, dấu huyền":"./audio/vi_6bff365e85.mp3","vi|từ nào viết đúng: con gà?":"./audio/vi_9f0982f813.mp3","vi|con gà, dấu huyền":"./audio/vi_467df4b69d.mp3","vi|từ nào viết đúng: con chó?":"./audio/vi_8593db9376.mp3","vi|con chó, dấu sắc":"./audio/vi_7623ff7b75.mp3","vi|từ nào viết đúng: chùm nho?":"./audio/vi_83322e2392.mp3","vi|chùm nho, không dấu":"./audio/vi_ec903dc5be.mp3","en|where is the letter":"./audio/en_2302374ea2.mp3","vi|tìm chữ cái tiếng anh này nhé":"./audio/vi_e1e24f2346.mp3","en|a":"./audio/en_c1a26ae596.mp3","en|ah ah apple! yum yum":"./audio/en_8d5e394095.mp3","en|b":"./audio/en_d9579cccb2.mp3","en|buh buh ball! bounce bounce":"./audio/en_865b5541bc.mp3","en|c":"./audio/en_6ced7a202e.mp3","en|kuh kuh cat! meow meow":"./audio/en_b1b0a3032a.mp3","en|cat":"./audio/en_df1d5c972d.mp3","vi|con mèo":"./audio/vi_d93bd9f7d7.mp3","en|d":"./audio/en_db050e19de.mp3","en|duh duh dog! woof woof":"./audio/en_6b90f368cf.mp3","en|dog":"./audio/en_c3dd1cc798.mp3","vi|con chó":"./audio/vi_4d35b0f3c5.mp3","en|e":"./audio/en_572cc3922d.mp3","en|eh eh egg! crack, crack":"./audio/en_9548d30e89.mp3","en|egg":"./audio/en_c21b1707ed.mp3","vi|quả trứng":"./audio/vi_78ca8afe1b.mp3","en|f":"./audio/en_6be1ec41d1.mp3","en|fff fish! blub blub":"./audio/en_e12693f585.mp3","en|fish":"./audio/en_f3c6270268.mp3","vi|con cá":"./audio/vi_323b508488.mp3","en|g":"./audio/en_ec6391e6f8.mp3","en|guh guh grapes! so yummy":"./audio/en_76a24feb83.mp3","en|h":"./audio/en_f7532b2b65.mp3","en|huh huh hat! hat on my head":"./audio/en_23a2605d88.mp3","en|i":"./audio/en_876fdff21f.mp3","en|ih ih ice cream! brrr, so cold":"./audio/en_a7a096e1fa.mp3","en|ice cream":"./audio/en_9cf9f6c138.mp3","vi|cây kem":"./audio/vi_62a785498e.mp3","en|j":"./audio/en_3ccbfcbb8d.mp3","en|juh juh juice! glug glug glug":"./audio/en_af07ea88fc.mp3","en|juice":"./audio/en_2f6c522cdc.mp3","vi|nước ép":"./audio/vi_1c226763ab.mp3","en|k":"./audio/en_43ff3a08f0.mp3","en|kuh kuh kite! fly up high":"./audio/en_9869abd3d7.mp3","en|kite":"./audio/en_93f1476004.mp3","vi|con diều":"./audio/vi_97bc5d8e7b.mp3","en|l":"./audio/en_38be7512c0.mp3","en|lll lion! roar":"./audio/en_01ab66053c.mp3","en|lion":"./audio/en_2a7a4c1454.mp3","vi|sư tử":"./audio/vi_200449db5d.mp3","en|m":"./audio/en_ee93b0dd13.mp3","en|mmm moon! good night, moon":"./audio/en_4d5b8fa887.mp3","en|moon":"./audio/en_dc0f12bf8e.mp3","vi|mặt trăng":"./audio/vi_7e23d19e99.mp3","en|n":"./audio/en_b3798ab7bf.mp3","en|nnn nose! beep beep":"./audio/en_5420ad43ba.mp3","en|o":"./audio/en_27935baf88.mp3","en|oh oh orange! so juicy":"./audio/en_cb1067a8ec.mp3","en|p":"./audio/en_0a2361277c.mp3","en|puh puh pig! oink oink":"./audio/en_3e0d58be5c.mp3","en|pig":"./audio/en_e62564550e.mp3","vi|con heo":"./audio/vi_74dcd17970.mp3","en|q":"./audio/en_01219c7a20.mp3","en|kwuh kwuh queen! hello, your majesty":"./audio/en_81310b69a8.mp3","en|queen":"./audio/en_6bd0efdf69.mp3","vi|nữ hoàng":"./audio/vi_500749b4df.mp3","en|r":"./audio/en_dae48b9810.mp3","en|rrr rabbit! hop hop hop":"./audio/en_8c6886aeec.mp3","en|rabbit":"./audio/en_0c264cb9f8.mp3","vi|con thỏ":"./audio/vi_dc26502e65.mp3","en|s":"./audio/en_51c63e5c97.mp3","en|sss sun! shine, shine, shine":"./audio/en_142c5f0a8b.mp3","en|sun":"./audio/en_e53351e494.mp3","vi|mặt trời":"./audio/vi_01cf24b979.mp3","en|t":"./audio/en_51b62d5b08.mp3","en|tuh tuh tree! rustle rustle":"./audio/en_3ab3971406.mp3","en|tree":"./audio/en_c26fdcf0ce.mp3","vi|cái cây":"./audio/vi_f124b29f59.mp3","en|u":"./audio/en_862e1ced55.mp3","en|uh uh umbrella! splash":"./audio/en_2a43f44829.mp3","en|v":"./audio/en_503e3fd22c.mp3","en|vvv violin! la la la":"./audio/en_7935e574a7.mp3","en|violin":"./audio/en_79507146f3.mp3","vi|đàn vi-ô-lông":"./audio/vi_3cff6759a2.mp3","en|w":"./audio/en_3ec4e81ad7.mp3","en|wuh wuh water! splash splash":"./audio/en_e03c260822.mp3","en|water":"./audio/en_fcb29491f4.mp3","vi|nước":"./audio/vi_d68ac98699.mp3","en|x":"./audio/en_c2c86d4199.mp3","en|ks ks fox! fox ends with x":"./audio/en_dca64128bc.mp3","en|fox":"./audio/en_eeb8cfab05.mp3","vi|con cáo":"./audio/vi_75b9d975b3.mp3","en|y":"./audio/en_cd49d3299e.mp3","en|yuh yuh yo-yo! up and down":"./audio/en_b9140dbd69.mp3","en|yo-yo":"./audio/en_3e7394302d.mp3","vi|con quay yo-yo":"./audio/vi_a4542d0143.mp3","en|z":"./audio/en_0d64d84ab9.mp3","en|zzz zebra! zoom zoom":"./audio/en_e4cc02b69d.mp3","en|zebra":"./audio/en_1a0379e4b7.mp3","vi|ngựa vằn":"./audio/vi_cb15743c70.mp3","vi|quả táo đâu nhỉ?":"./audio/vi_adf8c0ec7b.mp3","vi|quả bóng đâu nhỉ?":"./audio/vi_e32a4d256b.mp3","vi|cái cốc đâu nhỉ?":"./audio/vi_3bae93eff9.mp3","vi|quả chuối đâu nhỉ?":"./audio/vi_6e18bdf88f.mp3","en|where is the bread?":"./audio/en_76dae61f92.mp3","en|bread":"./audio/en_33ad2b356e.mp3","vi|bánh mì đâu nhỉ?":"./audio/vi_4a6c1c3cf0.mp3","vi|bánh mì":"./audio/vi_32add1b73f.mp3","en|where is the cake?":"./audio/en_a79b5eb5c0.mp3","en|cake":"./audio/en_ca629d7863.mp3","vi|bánh ngọt đâu nhỉ?":"./audio/vi_d8e56c5896.mp3","vi|bánh ngọt":"./audio/vi_56638001f8.mp3","en|where is the milk?":"./audio/en_be640394aa.mp3","en|milk":"./audio/en_c216c84a26.mp3","vi|hộp sữa đâu nhỉ?":"./audio/vi_0e430af73a.mp3","vi|hộp sữa":"./audio/vi_212f2a56b8.mp3","vi|quả dâu tây đâu nhỉ?":"./audio/vi_d7f212ac3b.mp3","en|where is the red one?":"./audio/en_42d6b8a543.mp3","vi|màu đỏ đâu nhỉ?":"./audio/vi_d378a6f6d3.mp3","en|where is the blue one?":"./audio/en_96e78b710a.mp3","vi|màu xanh dương đâu nhỉ?":"./audio/vi_b36f6a6709.mp3","en|where is the yellow one?":"./audio/en_8fc07679d0.mp3","vi|màu vàng đâu nhỉ?":"./audio/vi_49375c62db.mp3","en|where is the green one?":"./audio/en_3a2fa5b8a8.mp3","vi|màu xanh lá đâu nhỉ?":"./audio/vi_05c940bb4d.mp3","en|where is the purple one?":"./audio/en_c0c787d2c4.mp3","vi|màu tím đâu nhỉ?":"./audio/vi_85e6c5792e.mp3","en|where is the orange one?":"./audio/en_2dcdf34fbb.mp3","vi|màu cam đâu nhỉ?":"./audio/vi_9e89ea6e06.mp3","en|where is the pink one?":"./audio/en_18e8df16b5.mp3","vi|màu hồng đâu nhỉ?":"./audio/vi_77619bbf57.mp3","en|where is the brown one?":"./audio/en_76988e7586.mp3","vi|màu nâu đâu nhỉ?":"./audio/vi_fb4724a98d.mp3","en|where is the circle?":"./audio/en_6866ad88c3.mp3","vi|hình tròn đâu nhỉ?":"./audio/vi_686562e666.mp3","en|where is the square?":"./audio/en_cdcae3a139.mp3","vi|hình vuông đâu nhỉ?":"./audio/vi_d266fb2a14.mp3","en|where is the triangle?":"./audio/en_fa0a1e5bd6.mp3","vi|hình tam giác đâu nhỉ?":"./audio/vi_5fdd62ea9c.mp3","en|where is the star?":"./audio/en_cfbbc9060f.mp3","vi|ngôi sao đâu nhỉ?":"./audio/vi_3a79c0d41f.mp3","en|where is the heart?":"./audio/en_2616b017b6.mp3","vi|trái tim đâu nhỉ?":"./audio/vi_81e66694d6.mp3","en|where is the diamond?":"./audio/en_10a1f8a19f.mp3","vi|hình thoi đâu nhỉ?":"./audio/vi_922f8a9987.mp3","en|1":"./audio/en_5af247669b.mp3","vi|có 1":"./audio/vi_2773a25d82.mp3","en|2":"./audio/en_acc9c12024.mp3","vi|có 2":"./audio/vi_a445b76ce3.mp3","en|3":"./audio/en_a3c44e6069.mp3","vi|có 3":"./audio/vi_d094a87e8c.mp3","en|4":"./audio/en_73bd2ec2a9.mp3","vi|có 4":"./audio/vi_a327978267.mp3","en|5":"./audio/en_19b9acefd5.mp3","vi|có 5":"./audio/vi_c3df74eecd.mp3","en|6":"./audio/en_8f86a6f0f5.mp3","vi|có 6":"./audio/vi_344fab897f.mp3","en|7":"./audio/en_305c91bee5.mp3","vi|có 7":"./audio/vi_6a6825bf24.mp3","en|8":"./audio/en_c2bcef795c.mp3","vi|có 8":"./audio/vi_7814522b41.mp3","en|9":"./audio/en_ddba3136bf.mp3","vi|có 9":"./audio/vi_70bd6616fd.mp3","en|10":"./audio/en_4b53d22192.mp3","vi|có 10":"./audio/vi_c11873a02c.mp3","en|frog":"./audio/en_0cc123dfc2.mp3","vi|con ếch":"./audio/vi_d0f896251d.mp3","en|duck":"./audio/en_be4ac8d440.mp3","vi|con vịt":"./audio/vi_419e8f35a9.mp3","vi|ô tô":"./audio/vi_428ba0d87b.mp3","en|flower":"./audio/en_4e391809a4.mp3","vi|bông hoa":"./audio/vi_bbdc26e321.mp3","vi|sữa":"./audio/vi_bd223cd984.mp3","en|bird":"./audio/en_043e8d6ff5.mp3","vi|con chim":"./audio/vi_621d186d67.mp3","en|house":"./audio/en_dab15eb18e.mp3","vi|ngôi nhà":"./audio/vi_52e2888d31.mp3","en|bear":"./audio/en_d6502fa1e5.mp3","vi|con gấu":"./audio/vi_7b025016cd.mp3","en|hooray":"./audio/en_0f07381ed5.mp3","vi|hoan hô":"./audio/vi_1a553fbcd8.mp3","en|yay":"./audio/en_fbfb1ebd81.mp3","vi|hoan hô bé":"./audio/vi_8d9cd66192.mp3","en|wow":"./audio/en_4f15b358f7.mp3","vi|giỏi quá":"./audio/vi_de548dd6bc.mp3","en|super":"./audio/en_59fad05cb3.mp3","vi|tuyệt vời":"./audio/vi_9fe2922180.mp3","en|awesome":"./audio/en_89198630f3.mp3","vi|siêu quá":"./audio/vi_11af7b208e.mp3","en|great job":"./audio/en_0aa9a1c926.mp3","vi|bé giỏi ghê":"./audio/vi_7b8c20d401.mp3","en|you did it":"./audio/en_c1a2cb02a3.mp3","vi|làm được rồi":"./audio/vi_eb6a9fa38f.mp3","vi|bé giỏi quá":"./audio/vi_92ca286a74.mp3","vi|thử lại nhé":"./audio/vi_f39c3b3bdc.mp3","vi|xin chào bé yêu! cùng học chơi nào":"./audio/vi_f216e30645.mp3","vi|chọn trò chơi bé thích nào":"./audio/vi_b6c35bdfba.mp3","vi|có mấy cái nhỉ? bé đếm nào":"./audio/vi_a63c952a30.mp3","vi|lật 2 thẻ giống nhau nhé":"./audio/vi_5dd640cf7c.mp3","vi|ghép chữ thành từ nhé":"./audio/vi_9193865f51.mp3","vi|đây là gì nhỉ?":"./audio/vi_58c4f3734c.mp3","vi|số tiếp theo là số nào?":"./audio/vi_88982c9e11.mp3","en|yay! you did it":"./audio/en_1eb849d29b.mp3","en|try again":"./audio/en_121ec1c004.mp3","en|hello! let’s play together":"./audio/en_cbd50d36a8.mp3","en|pick a fun game":"./audio/en_cc267ff018.mp3","en|how many? let’s count":"./audio/en_aadf314257.mp3","en|match the pairs":"./audio/en_94bc4ae3ca.mp3","en|spell the word":"./audio/en_b143815e3c.mp3","en|what is this?":"./audio/en_8dcfe2de8c.mp3","en|what comes next?":"./audio/en_91a1516626.mp3"},qe=Ee.isNativePlatform(),Ji={0:{mp3Rate:1,ttsRate:.78,pauseMs:420,nextDelayMs:740,labelVi:"Chậm êm dịu (1–2 tuổi)",labelEn:"Gentle & slow (Ages 1–2)"},1:{mp3Rate:1,ttsRate:.8,pauseMs:380,nextDelayMs:600,labelVi:"Chậm rõ (2–3 tuổi)",labelEn:"Slow & clear (Ages 2–3)"},2:{mp3Rate:1,ttsRate:.84,pauseMs:340,nextDelayMs:480,labelVi:"Vừa chậm (3–4 tuổi)",labelEn:"Easy pace (Ages 3–4)"},3:{mp3Rate:1,ttsRate:.88,pauseMs:280,nextDelayMs:380,labelVi:"Chậm vừa (5–6 tuổi)",labelEn:"Balanced (Ages 5–6)"},4:{mp3Rate:1,ttsRate:.94,pauseMs:220,nextDelayMs:290,labelVi:"Vừa phải (7–8 tuổi)",labelEn:"Moderate (Ages 7–8)"},5:{mp3Rate:1.02,ttsRate:.98,pauseMs:180,nextDelayMs:220,labelVi:"Tự nhiên (9–11 tuổi)",labelEn:"Natural (Ages 9–11)"}},en={dog:"./audio/sfx_dog.mp3",cat:"./audio/sfx_cat.mp3",duck:"./audio/sfx_duck.mp3",chicken:"./audio/sfx_chicken.mp3",cow:"./audio/sfx_cow.mp3",pig:"./audio/sfx_pig.mp3",frog:"./audio/sfx_frog.mp3",sheep:"./audio/sfx_sheep.mp3",lion:"./audio/sfx_lion.mp3",elephant:"./audio/sfx_elephant.mp3",monkey:"./audio/sfx_monkey.mp3",fish:"./audio/sfx_fish.mp3"};let Ci=null,Ne=null,pe=null,Ie=null,Ue=null,de=0,si={},Fe=null;function ht(e){Ci=typeof e=="number"?e:null}function fi(){const e=w.settings.speechSpeedMode||"auto";if(e==="very_slow")return{mp3Rate:.92,ttsRate:.72,pauseMs:520,nextDelayMs:720,labelVi:"Rất chậm",labelEn:"Very slow"};if(e==="normal")return{mp3Rate:1.02,ttsRate:.94,pauseMs:210,nextDelayMs:250,labelVi:"Vừa",labelEn:"Normal"};const i=Ci!==null?Ci:w.activeProfile?.preferredAge??0;return Ji[i]||Ji[0]}function ft(){try{if(!Ne){const e=window.AudioContext||window.webkitAudioContext;e&&(Ne=new e)}Ne&&Ne.state==="suspended"&&Ne.resume().catch(()=>{})}catch{}return Ne}function ut(){return!pe&&typeof Audio<"u"&&(pe=new Audio,pe.preload="auto"),pe}function tn(){const e=()=>{ft(),ut(),window.removeEventListener("pointerdown",e),window.removeEventListener("touchstart",e)};window.addEventListener("pointerdown",e,{passive:!0}),window.addEventListener("touchstart",e,{passive:!0})}function xe(e,i,t,a="sine",n=.14){if(!w.settings.sfx)return;const s=ft();if(s)try{const o=s.createOscillator(),d=s.createGain(),f=s.currentTime+i;o.type=a,o.frequency.setValueAtTime(e,f),d.gain.setValueAtTime(1e-4,f),d.gain.linearRampToValueAtTime(n,f+.018),d.gain.exponentialRampToValueAtTime(.001,f+t),o.connect(d),d.connect(s.destination),o.start(f),o.stop(f+t+.04)}catch{}}function M(e){w.settings.sfx&&(e==="pop"?(xe(880,0,.07,"sine",.12),xe(1320,.045,.08,"sine",.12)):e==="flip"?(xe(660,0,.06,"triangle",.11),xe(990,.04,.07,"triangle",.11)):e==="good"?[523,659,784,1047,1319].forEach((i,t)=>xe(i,t*.07,.19,"triangle",.13)):e==="bad"?(xe(330,0,.14,"sine",.1),xe(262,.13,.2,"sine",.1)):e==="sticker"?[587,740,880,1175,1480].forEach((i,t)=>xe(i,t*.08,.22,"sine",.13)):e==="win"&&[523,659,784,659,784,1047,988,1047,1319].forEach((i,t)=>xe(i,t*.095,.24,"triangle",.12)))}const nn=["số không","số một","số hai","số ba","số bốn","số năm","số sáu","số bảy","số tám","số chín","số mười"];function an(e,i){if(!e||!i)return null;const t=i.slice(0,2).toLowerCase(),a=String(e).trim().toLowerCase().replace(/[!.,]+$/g,"");if(ti[`${t}|${a}`])return ti[`${t}|${a}`];if(t==="vi"&&/^\d+$/.test(a)){const n=parseInt(a,10);if(n>=0&&n<=10)return ti[`vi|${nn[n]}`]||null}return t==="en"&&a==="0"?ti["en|zero"]:null}function et(e){if(pe)try{pe.muted=!!e}catch{}if(e){if(Ue){const i=Ue;Ue=null,i()}if(qe)Qe.stop().catch(()=>{});else if(typeof window<"u"&&"speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}}function ji(){if(Ie){const e=Ie;Ie=null,e()}if(pe)try{pe.pause(),pe.onended=null,pe.onerror=null,pe.onloadedmetadata=null,pe.onplay=null}catch{}}function Li(e,i){return new Promise(t=>{if(e<=0||i!==de){t();return}setTimeout(t,e)})}function it(e,i,t=!1){return new Promise(a=>{if(i!==de){a("aborted");return}const n=ut();if(!n){a("fallback");return}const s=t?1:fi().mp3Rate;let o=!1;const d=()=>{clearTimeout(m),n.onended=null,n.onerror=null,n.onloadedmetadata=null,n.onplay=null,Ie===x&&(Ie=null),Ue===_&&(Ue=null)},f=E=>{o||(o=!0,d(),a(E))},x=()=>{try{n.pause()}catch{}f("aborted")},_=()=>{try{n.pause()}catch{}f("ok")};Ie=x,Ue=_;const m=setTimeout(()=>f("ok"),12e3),h=()=>{try{"preservesPitch"in n&&(n.preservesPitch=!0),"mozPreservesPitch"in n&&(n.mozPreservesPitch=!0),"webkitPreservesPitch"in n&&(n.webkitPreservesPitch=!0),n.defaultPlaybackRate=s,n.playbackRate=s}catch{}};try{n.pause(),h(),n.onloadedmetadata=h,n.onplay=h,n.onended=()=>f("ok"),n.onerror=()=>f("fallback"),n.src=e,n.load(),h();const E=n.play();E&&typeof E.catch=="function"&&E.catch(r=>{r&&r.name==="NotAllowedError"?f("ok"):f("fallback")})}catch{f("fallback")}})}async function sn(e){if(qe)try{if(!Fe){const t=(await Qe.getSupportedVoices())?.voices||[];Fe={};const a=(n,s)=>{const o=t.map((f,x)=>({v:f,idx:x})).filter(({v:f})=>(f.lang||"").replace("_","-").toLowerCase().startsWith(n));return o.length?(o.find(({v:f})=>s.test(f.name||""))||o[0]).idx:void 0};Fe.en=a("en",/samantha|ava|allison|nicky|karen|siri/i),Fe.vi=a("vi",/linh|mai|siri/i)}return Fe[e.slice(0,2)]}catch{return}}function cn(e){const i=e.slice(0,2);if(si[i]!==void 0)return si[i];let t=null;try{const a=window.speechSynthesis.getVoices().filter(n=>(n.lang||"").replace("_","-").toLowerCase().startsWith(i));t=a.find(n=>/hoaimy|linh|mai|an|female|samantha|aria|jenny|zira|google/i.test(n.name))||a[0]||null}catch{t=null}return t&&(si[i]=t),t}if(!qe&&typeof window<"u"&&"speechSynthesis"in window)try{window.speechSynthesis.onvoiceschanged=()=>{si={}}}catch{}function ne(){if(de++,ji(),qe)Qe.stop().catch(()=>{});else if(typeof window<"u"&&"speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}function ln(e,i,t){return new Promise(a=>{if(t!==de){a();return}const{ttsRate:n}=fi(),s=Math.min(8500,Math.max(2600,e.length*185));let o=!1;const d=()=>{o||(o=!0,clearTimeout(f),a())},f=setTimeout(d,s);if(qe){sn(i).then(_=>{if(t!==de){d();return}const m={text:e,lang:i,rate:n,pitch:1,volume:1,category:"playback",queueStrategy:Ei.Flush};return _!==void 0&&(m.voice=_),Qe.speak(m)}).then(d).catch(d);return}if(typeof window>"u"||!("speechSynthesis"in window)){clearTimeout(f),setTimeout(a,350);return}const x=cn(i);if(i.startsWith("vi")&&!x){clearTimeout(f),setTimeout(a,450);return}setTimeout(()=>{if(t!==de){d();return}try{const _=new SpeechSynthesisUtterance(e);_.lang=i,_.rate=n,_.pitch=1,x&&(_.voice=x),_.onend=d,_.onerror=d,window.speechSynthesis.speak(_)}catch{d()}},55)})}async function Vi(e,i,t){if(t!==de)return;if(!e){await Li(200,t);return}if(i==="sfx"&&String(e).startsWith("__sfx:")){if(!w.settings.sfx)return;const n=String(e).slice(6),s=en[n];s&&await it(s,t,!0);return}if(!w.settings.tts){await Li(280,t);return}const a=an(e,i);if(a){const n=await it(a,t,!1);if(n==="ok"||n==="aborted"||t!==de)return}await ln(e,i,t)}function tt(e,i="en-US"){const t=++de;if(ji(),qe)Qe.stop().catch(()=>{}).finally(()=>{t===de&&Vi(e,i,t)});else{try{window.speechSynthesis?.cancel()}catch{}Vi(e,i,t)}}function X(e,i){const t=++de;if(ji(),qe)Qe.stop().catch(()=>{});else try{window.speechSynthesis?.cancel()}catch{}(async()=>{const{pauseMs:a}=fi();for(let n=0;n<e.length;n++){if(t!==de)return;const[s,o]=e[n];if(await Vi(s,o,t),t!==de)return;n<e.length-1&&await Li(o==="sfx"?220:a,t)}t===de&&typeof i=="function"&&i()})()}var Mi;(function(e){e.Heavy="HEAVY",e.Medium="MEDIUM",e.Light="LIGHT"})(Mi||(Mi={}));var li;(function(e){e.Success="SUCCESS",e.Warning="WARNING",e.Error="ERROR"})(li||(li={}));const Ni=Ce("Haptics",{web:()=>hi(()=>import("./web-DAgwOsUl.js"),[],import.meta.url).then(e=>new e.HapticsWeb)}),on=Ee.isNativePlatform();function Oi(){return on&&w.settings.haptics}async function B(){if(Oi())try{await Ni.impact({style:Mi.Light})}catch{}}async function be(){if(Oi())try{await Ni.notification({type:li.Success})}catch{}}async function ui(){if(Oi())try{await Ni.notification({type:li.Warning})}catch{}}const Me=`
  <svg class="scene-hills" viewBox="0 0 1440 360" preserveAspectRatio="none" aria-hidden="true">
    <path class="hill-back" d="M0,170 C240,70 520,220 820,130 C1080,55 1290,140 1440,110 L1440,360 L0,360 Z"/>
    <path class="hill-front" d="M0,220 C310,130 620,270 980,175 C1190,120 1350,185 1440,165 L1440,360 L0,360 Z"/>
  </svg>
`,nt={home:`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <div class="cloud c3"></div>
    <span class="float-prop p1">✨</span>
    <span class="float-prop p2">🦋</span>
    <span class="float-prop p3">🌸</span>
    <span class="float-prop p4">⭐</span>
    ${Me}
  `,"age-0":`
    <svg class="scene-rainbow" viewBox="0 0 600 300" aria-hidden="true">
      <path d="M40,290 A260,260 0 0,1 560,290" fill="none" stroke="#ff7675" stroke-width="22" opacity="0.45"/>
      <path d="M62,290 A238,238 0 0,1 538,290" fill="none" stroke="#fdcb6e" stroke-width="22" opacity="0.5"/>
      <path d="M84,290 A216,216 0 0,1 516,290" fill="none" stroke="#55efc4" stroke-width="22" opacity="0.45"/>
      <path d="M106,290 A194,194 0 0,1 494,290" fill="none" stroke="#74b9ff" stroke-width="22" opacity="0.45"/>
    </svg>
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <span class="float-prop p1">🌼</span>
    <span class="float-prop p2">🦋</span>
    <span class="float-prop p3">🐾</span>
    <span class="float-prop p4">🌻</span>
    ${Me}
  `,"age-1":`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <div class="cloud c3"></div>
    <span class="float-prop p1">🍬</span>
    <span class="float-prop p2">🧸</span>
    <span class="float-prop p3">🌟</span>
    <span class="float-prop p4">🍭</span>
    ${Me}
  `,"age-2":`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <span class="float-prop p1">🎈</span>
    <span class="float-prop p2">🎨</span>
    <span class="float-prop p3">🫧</span>
    <span class="float-prop p4">🎈</span>
    ${Me}
  `,"age-3":`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <div class="cloud c3"></div>
    <span class="float-prop p1">✏️</span>
    <span class="float-prop p2">✈️</span>
    <span class="float-prop p3">📚</span>
    <span class="float-prop p4">⭐</span>
    ${Me}
  `,"age-4":`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <span class="float-prop p1">🎈</span>
    <span class="float-prop p2">🧭</span>
    <span class="float-prop p3">⚡</span>
    <span class="float-prop p4">✨</span>
    ${Me}
  `,"age-5":`
    <div class="space-stars" aria-hidden="true">
      <i style="top:10%;left:12%"></i><i style="top:18%;left:32%"></i><i style="top:8%;left:54%"></i>
      <i style="top:16%;left:78%"></i><i style="top:28%;left:88%"></i><i style="top:34%;left:16%"></i>
      <i style="top:42%;left:68%"></i><i style="top:24%;left:45%"></i><i style="top:52%;left:85%"></i>
      <i style="top:48%;left:8%"></i><i style="top:62%;left:26%"></i><i style="top:58%;left:72%"></i>
    </div>
    <div class="planet-saturn" aria-hidden="true"></div>
    <span class="float-prop p1">🪐</span>
    <span class="float-prop p2">🚀</span>
    <span class="float-prop p3">✨</span>
    <span class="float-prop p4">🌙</span>
    ${Me}
  `};let pt="home";function rn(){return pt}function mt(e){const i=typeof e=="number"?`age-${e}`:"home";if(pt=i,typeof document<"u"){document.body.dataset.world=i;const t=document.getElementById("world-scene");t&&t.dataset.rendered!==i&&(t.dataset.rendered=i,t.innerHTML=nt[i]||nt.home)}}const Ti=[{id:"crown",slot:"hat",emoji:"👑",vi:"Vương miện vàng",en:"Golden Crown",cost:4,svg:`
      <polygon points="48,34 54,10 66,24 75,6 84,24 96,10 102,34" fill="#facc15" stroke="#ca8a04" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="54" cy="10" r="3.5" fill="#f43f5e"/><circle cx="75" cy="6" r="4" fill="#3b82f6"/><circle cx="96" cy="10" r="3.5" fill="#22c55e"/>
    `},{id:"pink_bow",slot:"hat",emoji:"🎀",vi:"Nơ hồng xinh",en:"Pink Bow",cost:3,svg:`
      <g transform="translate(102,30) rotate(22)">
        <ellipse cx="-14" cy="0" rx="13" ry="9" fill="#f472b6" stroke="#db2777" stroke-width="2.5"/>
        <ellipse cx="14" cy="0" rx="13" ry="9" fill="#f472b6" stroke="#db2777" stroke-width="2.5"/>
        <circle cx="0" cy="0" r="6" fill="#fbcfe8" stroke="#db2777" stroke-width="2.5"/>
      </g>
    `},{id:"flower_hair",slot:"hat",emoji:"🌸",vi:"Bông hoa nhỏ",en:"Cute Flower",cost:5,svg:`
      <g transform="translate(46,30)">
        <circle cx="0" cy="-9" r="7" fill="#fb7185"/><circle cx="9" cy="-3" r="7" fill="#fb7185"/>
        <circle cx="5" cy="8" r="7" fill="#fb7185"/><circle cx="-5" cy="8" r="7" fill="#fb7185"/>
        <circle cx="-9" cy="-3" r="7" fill="#fb7185"/><circle cx="0" cy="0" r="6" fill="#fde047"/>
      </g>
    `},{id:"wizard_hat",slot:"hat",emoji:"🧙",vi:"Mũ phù thủy",en:"Wizard Hat",cost:10,svg:`
      <ellipse cx="75" cy="34" rx="40" ry="9" fill="#7c3aed" stroke="#4c1d95" stroke-width="2.5"/>
      <polygon points="48,33 78,2 102,33" fill="#8b5cf6" stroke="#4c1d95" stroke-width="2.5" stroke-linejoin="round"/>
      <text x="74" y="27" text-anchor="middle" font-size="14" fill="#fde047">★</text>
    `},{id:"sunglasses",slot:"face",emoji:"🕶️",vi:"Kính râm ngầu",en:"Cool Shades",cost:6,svg:`
      <rect x="38" y="57" width="32" height="21" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
      <rect x="80" y="57" width="32" height="21" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
      <line x1="70" y1="65" x2="80" y2="65" stroke="#0f172a" stroke-width="3.5"/>
      <line x1="44" y1="63" x2="54" y2="63" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>
      <line x1="86" y1="63" x2="96" y2="63" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>
    `},{id:"star_glasses",slot:"face",emoji:"⭐",vi:"Kính ngôi sao",en:"Star Glasses",cost:9,svg:`
      <circle cx="55" cy="68" r="14" fill="rgba(253,224,71,0.35)" stroke="#f59e0b" stroke-width="3.5"/>
      <circle cx="95" cy="68" r="14" fill="rgba(253,224,71,0.35)" stroke="#f59e0b" stroke-width="3.5"/>
      <line x1="69" y1="68" x2="81" y2="68" stroke="#f59e0b" stroke-width="3.5"/>
    `},{id:"scarf",slot:"neck",emoji:"🧣",vi:"Khăn choàng ấm",en:"Cozy Scarf",cost:7,svg:`
      <path d="M44,122 Q75,137 106,122 Q103,134 75,140 Q47,134 44,122 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="2.5"/>
      <rect x="84" y="126" width="14" height="22" rx="5" fill="#ef4444" stroke="#b91c1c" stroke-width="2.5"/>
      <line x1="86" y1="136" x2="96" y2="136" stroke="#fde047" stroke-width="3"/>
      <line x1="86" y1="143" x2="96" y2="143" stroke="#fde047" stroke-width="3"/>
    `},{id:"super_cape",slot:"neck",emoji:"🦸",vi:"Khăn siêu nhân",en:"Hero Cape",cost:12,svg:`
      <path d="M36,122 L22,148 L128,148 L114,122 Q75,136 36,122 Z" fill="#2563eb" stroke="#1d4ed8" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="75,127 79,136 89,136 81,142 84,150 75,145 66,150 69,142 61,136 71,136" fill="#fde047"/>
    `}];function dn(){const e=w.activeProfile?.equipped||{},i=[e.neck,e.face,e.hat].filter(Boolean);if(!i.length)return{hasCustomHat:!1,hasCustomNeck:!1,svg:""};const t=new Map(Ti.map(n=>[n.id,n])),a=i.map(n=>t.get(n)?.svg||"").join("");return{hasCustomHat:!!e.hat,hasCustomNeck:!!e.neck,svg:a}}function hn(e){switch(e){case"age-0":return`
        <path d="M47,125 Q75,146 103,125 Q95,114 75,118 Q55,114 47,125 Z" fill="#ffd24a" stroke="#e59a1a" stroke-width="2.5"/>
        <text x="75" y="135" text-anchor="middle" font-size="13">⭐</text>
      `;case"age-1":return`
        <polygon points="75,2 53,36 97,36" fill="#ff6b81" stroke="#c44569" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="75" cy="4" r="6" fill="#ffd24a"/>
        <circle cx="67" cy="24" r="3.2" fill="#fff"/>
        <circle cx="82" cy="28" r="3" fill="#ffd24a"/>
        <circle cx="76" cy="16" r="2.6" fill="#70a1ff"/>
      `;case"age-2":return`
        <ellipse cx="75" cy="28" rx="34" ry="12" fill="#e8503a" stroke="#b93221" stroke-width="2.5" transform="rotate(-8 75 28)"/>
        <path d="M74,17 Q77,9 82,11" stroke="#b93221" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      `;case"age-3":return`
        <path d="M43,35 Q75,8 107,35 Z" fill="#10ac84" stroke="#0c8566" stroke-width="2.5"/>
        <path d="M88,33 Q118,30 120,39 Q100,42 84,38 Z" fill="#ffd24a" stroke="#d49b1a" stroke-width="2"/>
        <circle cx="75" cy="24" r="4" fill="#fff" opacity="0.85"/>
      `;case"age-4":return`
        <rect x="36" y="34" width="78" height="10" rx="5" fill="#2e86de"/>
        <circle cx="57" cy="39" r="12" fill="#74b9ff" stroke="#1b4f9c" stroke-width="3.5"/>
        <circle cx="93" cy="39" r="12" fill="#74b9ff" stroke="#1b4f9c" stroke-width="3.5"/>
        <path d="M51,35 L58,32" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
        <path d="M87,35 L94,32" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
      `;case"age-5":return`
        <circle cx="75" cy="77" r="64" fill="rgba(147,197,253,0.16)" stroke="#e0e7ff" stroke-width="4"/>
        <path d="M35,44 A50,50 0 0,1 85,22" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
        <circle cx="131" cy="60" r="5" fill="#ffd24a"/>
      `;default:return`
        <polygon points="75,127 58,119 58,135" fill="#e8503a" stroke="#b93221" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="75,127 92,119 92,135" fill="#e8503a" stroke="#b93221" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="75" cy="127" r="4.5" fill="#ffd24a"/>
      `}}function _e(e="happy",i="md",t=null){const a=t||rn(),n=i==="sm"?"bear sm":i==="lg"?"bear lg":"bear";let s=`
    <circle cx="55" cy="68" r="6.5" fill="#3a2a1e"/>
    <circle cx="95" cy="68" r="6.5" fill="#3a2a1e"/>
    <circle cx="57" cy="66" r="2.2" fill="#fff"/>
    <circle cx="97" cy="66" r="2.2" fill="#fff"/>
  `,o='<path d="M64 98 q11 10 22 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>',d=`
    <ellipse cx="43" cy="84" rx="7.5" ry="4.8" fill="#f58b7c" opacity="0.6"/>
    <ellipse cx="107" cy="84" rx="7.5" ry="4.8" fill="#f58b7c" opacity="0.6"/>
  `,f="";e==="cheer"?(s=`
      <path d="M47 68 q8 -10 16 0" stroke="#3a2a1e" stroke-width="4.2" fill="none" stroke-linecap="round"/>
      <path d="M87 68 q8 -10 16 0" stroke="#3a2a1e" stroke-width="4.2" fill="none" stroke-linecap="round"/>
    `,o='<path d="M62 96 q13 15 26 0 Z" fill="#e8503a" stroke="#3a2a1e" stroke-width="3" stroke-linejoin="round"/>',f=`
      <text x="8" y="34" font-size="18">✨</text>
      <text x="124" y="34" font-size="18">✨</text>
    `):e==="think"?o='<path d="M67 101 q8 -4 16 0" stroke="#3a2a1e" stroke-width="3.6" fill="none" stroke-linecap="round"/>':e==="sleep"&&(s=`
      <path d="M47 70 q8 7 16 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>
      <path d="M87 70 q8 7 16 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>
    `,o='<circle cx="75" cy="100" r="4" fill="#3a2a1e" opacity="0.7"/>',f='<text x="114" y="28" font-size="18" font-weight="800" fill="#ffd24a">Zzz</text>');const x=dn(),_=x.hasCustomHat||x.hasCustomNeck?"":hn(a);return`
    <svg class="${n}" data-bear="1" viewBox="0 0 150 150" role="img" aria-label="Chú gấu thân thiện">
      <circle cx="38" cy="38" r="21" fill="#b9783f"/>
      <circle cx="112" cy="38" r="21" fill="#b9783f"/>
      <circle cx="38" cy="38" r="11" fill="#ecc092"/>
      <circle cx="112" cy="38" r="11" fill="#ecc092"/>
      <circle cx="75" cy="80" r="52" fill="#b9783f"/>
      <ellipse cx="75" cy="96" rx="26" ry="20" fill="#ecc092"/>
      ${d}
      ${s}
      <ellipse cx="75" cy="87" rx="8.5" ry="6.2" fill="#3a2a1e"/>
      <ellipse cx="73" cy="85" rx="2.2" ry="1.4" fill="#fff" opacity="0.65"/>
      ${o}
      ${_}
      ${x.svg}
      ${f}
    </svg>
  `}function ge(e,i){const t=e.querySelector('[data-bear="1"]');t&&(t.classList.remove("dance","tilt"),t.getBoundingClientRect(),t.classList.add(i))}function fn(e,i){ne(),w.markStickersSeen();const t=w.activeProfile,a=new Set(t.unlockedStickers||["welcome_bear"]),n=Oe.filter(f=>a.has(f.id)).length,s=G(),o=ie(),d=$e("Sticker Book!",`Sổ Sticker của ${t.name} (${n}/${Oe.length})`);e.innerHTML=`
    <section class="sticker-screen">
      <div class="sticker-hero">
        ${_e("cheer","sm")}
        <div class="say">
          <div class="en">${We(s==="en"?o.stickerOf(t.name,n,Oe.length):d.primary)}</div>
          ${d.secondary?`<div class="vi">${We(d.secondary)}</div>`:""}
        </div>
      </div>

      <div class="summary-strip">
        <div class="stat-chip"><strong>⭐ ${t.stars||0}</strong><span>${o.statStars}</span></div>
        <div class="stat-chip"><strong>🎮 ${t.gamesPlayed||0}</strong><span>${o.statGames}</span></div>
        <div class="stat-chip"><strong>🔥 ${t.streakDays||1}</strong><span>${o.statStreak}</span></div>
      </div>

      <div class="sticker-grid" id="sticker-grid">
        ${Oe.map(f=>{const x=a.has(f.id),_=s==="en"?f.en:f.vi,m=x?s==="both"?f.en:s==="en"?"Unlocked":"Đã mở":s==="en"?f.ruleEn:f.rule;return`
            <button class="sticker-card ${x?"unlocked":"locked"}" data-sid="${f.id}" aria-label="${We(_)}">
              <div class="sticker-emoji">${x?f.emoji:"🔒"}</div>
              <div class="sticker-name">${x?We(_):o.lockedLabel}</div>
              <div class="sticker-rule">${We(m)}</div>
            </button>
          `}).join("")}
      </div>

      <button class="big alt" id="sticker-back">${o.backToPlay}</button>
    </section>
  `,e.querySelectorAll(".sticker-card").forEach(f=>{f.addEventListener("click",()=>{const x=Oe.find(_=>_.id===f.dataset.sid);x&&(B(),a.has(x.id)?(M("sticker"),f.classList.remove("pop-anim"),f.getBoundingClientRect(),f.classList.add("pop-anim"),X(re([[x.en+"!","en-US"],[x.vi,"vi-VN"]]))):(M("pop"),X(s==="en"?[[x.ruleEn,"en-US"]]:[[x.rule,"vi-VN"]])))})}),e.querySelector("#sticker-back").addEventListener("click",()=>{M("pop"),B(),i()})}function We(e){return String(e).replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i])}function un(e,{onBack:i,onCelebrate:t,onToast:a}){ne();function n(){const s=G(),o=ie(),d=w.activeProfile,f=w.getAvailableStars(),x=new Set(d.ownedAccessories||[]),_=d.equipped||{},m=s==="en"?"Bear’s Wardrobe":"Tủ đồ của bạn Gấu",h=s==="en"?`Spend earned stars to dress up Bear! (${f} ⭐ available)`:`Bé dùng sao kiếm được để hóa trang cho bạn Gấu nhé! (Còn ${f} ⭐ để đổi)`;e.innerHTML=`
      <section class="wardrobe-screen">
        <div class="topic-hub-head">
          <button type="button" class="topic-circle-back" id="wb-back" aria-label="${o.backToPlay}">⬅</button>
          <div class="topic-banner-pill">
            <span class="banner-star">★</span>
            <span>🐻 ${m.toUpperCase()}</span>
            <span class="banner-star">★</span>
          </div>
        </div>

        <div class="wardrobe-preview">
          ${_e("cheer","lg","home")}
          <div class="say">
            <div class="en">⭐ ${f} ${s==="en"?"stars to spend":"sao để đổi quà"}</div>
            <div class="vi">${h}</div>
          </div>
        </div>

        <div class="wardrobe-grid">
          ${Ti.map(E=>{const r=x.has(E.id),T=_[E.slot]===E.id,V=f>=E.cost,A=T?s==="en"?"✓ Wearing":"✓ Đang đội":r?s==="en"?"Put on":"Mặc ngay":`⭐ ${E.cost}`;return`
              <button
                type="button"
                class="wardrobe-card ${T?"equipped":r?"owned":V?"can-buy":"locked"}"
                data-acc="${E.id}"
              >
                <span class="wb-emo">${E.emoji}</span>
                <strong class="wb-name">${s==="en"?E.en:E.vi}</strong>
                <span class="wb-btn">${A}</span>
              </button>
            `}).join("")}
        </div>

        <button class="big alt" id="wb-back-bottom">${o.backToPlay}</button>
      </section>
    `,e.querySelector("#wb-back").addEventListener("click",()=>{B(),M("pop"),i()}),e.querySelector("#wb-back-bottom").addEventListener("click",()=>{B(),M("pop"),i()}),e.querySelectorAll("[data-acc]").forEach(E=>{E.addEventListener("click",()=>{const r=Ti.find(V=>V.id===E.dataset.acc);if(!r)return;if((w.activeProfile.ownedAccessories||[]).includes(r.id)){w.toggleAccessory(r),B(),M("pop"),n(),ge(e,"dance");return}if(w.buyAccessory(r))be(),M("sticker"),typeof t=="function"&&t(),typeof a=="function"&&a(s==="en"?`🎉 Bear got a new ${r.en}!`:`🎉 Bạn Gấu vừa nhận ${r.emoji} ${r.vi}!`),n(),ge(e,"dance");else{ui(),M("bad");const V=r.cost-w.getAvailableStars();typeof a=="function"&&a(s==="en"?`Play more to earn ${V} more ⭐!`:`Bé chơi thêm để kiếm ${V} ⭐ nữa nhé!`)}})})}n()}const pn="20/12/2026",mn=`
  <div class="privacy-doc">
    <h4>Tiếng Việt</h4>
    <p><strong>Cập nhật lần cuối:</strong> ${pn}</p>
    <p>Ứng dụng <strong>Bé học chơi cùng Gấu</strong> được thiết kế dành riêng cho trẻ em và tuân thủ nghiêm ngặt tiêu chuẩn bảo vệ quyền riêng tư trẻ em (Apple Kids Category &amp; COPPA).</p>
    <ul>
      <li><strong>Không thu thập dữ liệu cá nhân:</strong> Ứng dụng không yêu cầu đăng nhập tài khoản, không thu thập tên thật, email, số điện thoại, vị trí, hình ảnh, giọng nói hay mã nhận dạng thiết bị, và không truyền bất kỳ dữ liệu nào ra máy chủ bên ngoài.</li>
      <li><strong>Lưu trữ hoàn toàn trên thiết bị:</strong> Hồ sơ bé, số ngôi sao, sticker đã mở khóa, thống kê học tập và cài đặt phụ huynh chỉ được lưu cục bộ trên thiết bị của bạn và sẽ bị xóa hoàn toàn khi gỡ cài đặt ứng dụng.</li>
      <li><strong>Không quảng cáo, không theo dõi:</strong> Ứng dụng không chứa quảng cáo, không có mua hàng ẩn cho trẻ, không tích hợp công cụ phân tích hay SDK theo dõi của bên thứ ba.</li>
      <li><strong>Cổng phụ huynh (Parental Gate):</strong> Mọi cài đặt quản lý đều được bảo vệ bằng câu hỏi xác thực dành cho người lớn.</li>
      <li><strong>Liên hệ:</strong> nguyenchikhoa197@gmail.com</li>
    </ul>

    <hr class="divider">

    <h4>English</h4>
    <p><strong>Last Updated:</strong> December 20, 2026</p>
    <p><strong>Bé học chơi cùng Gấu</strong> (Learn &amp; Play with Bear) is built for children and designed with privacy first, compliant with Apple App Store Kids Category guidelines and COPPA.</p>
    <ul>
      <li><strong>No Personal Data Collected:</strong> We do not require accounts and do not collect names, emails, location, photos, audio recordings, or device identifiers. No data is transmitted to any external server.</li>
      <li><strong>On-Device Storage Only:</strong> Child profiles, earned stars, unlocked stickers, learning progress, and parent settings are stored strictly locally on your device and removed when the app is uninstalled.</li>
      <li><strong>No Ads, No Third-Party Tracking:</strong> The app contains zero advertisements, zero third-party analytics, and zero external links accessible to children.</li>
      <li><strong>Parental Gate:</strong> Parent settings and controls are protected by an adult math verification gate.</li>
      <li><strong>Contact:</strong> nguyenchikhoa197@gmail.com</li>
    </ul>
  </div>
`,ki={fruits:{vi:"Hoa quả",en:"Fruits"},vehicles:{vi:"Phương tiện",en:"Vehicles"},flowers:{vi:"Loài hoa",en:"Flowers"},items:{vi:"Đồ dùng",en:"Everyday Items"},body:{vi:"Cơ thể bé",en:"Body Parts"},family:{vi:"Gia đình",en:"Family"},numbers:{vi:"Số học",en:"Numbers"},colors:{vi:"Màu sắc",en:"Colors"},shapes:{vi:"Hình học",en:"Shapes"}};function vn(e,i){const t=Ot[e];if(t)return i==="en"?t.skillEn:t.skill;if(e.startsWith("trace"))return i==="en"?"Tracing":"Tập tô nét";const a=/^deck_([a-z]+)_/.exec(e);return a&&ki[a[1]]?i==="en"?ki[a[1]].en:ki[a[1]].vi:i==="en"?"Topics":"Chủ đề"}function xi(e){return String(e).replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i])}function bn(){const e=Math.floor(Math.random()*3);if(e===0){const a=6+Math.floor(Math.random()*4),n=4+Math.floor(Math.random()*5);return{text:`${a} × ${n} = ?`,answer:a*n}}if(e===1){const a=15+Math.floor(Math.random()*14),n=12+Math.floor(Math.random()*13);return{text:`${a} + ${n} = ?`,answer:a+n}}const i=32+Math.floor(Math.random()*18),t=13+Math.floor(Math.random()*12);return{text:`${i} − ${t} = ?`,answer:i-t}}function at(e){const i=ie();if(e===null)return i.unlimited;const t=Math.ceil(e/1e3),a=Math.floor(t/60),n=t%60;return i.fmtRemain(a,n)}function gn({overlayEl:e,onThemeChange:i,onLanguageChange:t,onProfileSwitched:a,onUnlocked:n}){let s="profiles",o=null;function d(){o&&(clearInterval(o),o=null)}function f(){if(d(),w.settings.timerLocked){E();return}e.hidden=!0,e.innerHTML=""}function x(r){ne(),d();const T=bn(),V=ie();let A="";e.hidden=!1,e.innerHTML=`
      <div class="modal-box gate-box">
        <div class="modal-head">
          <h2>${V.gateTitle}</h2>
          ${w.settings.timerLocked?"":`<button class="close-x" id="gate-close" aria-label="${V.closeAria}">✕</button>`}
        </div>
        <p class="muted">${V.gateDesc}</p>
        <div class="gate-question">${T.text}</div>
        <div class="gate-display" id="gate-val" aria-live="polite">_</div>
        <div class="gate-msg" id="gate-err" aria-live="assertive"></div>
        <div class="numpad">
          ${[1,2,3,4,5,6,7,8,9,"C",0,"OK"].map(U=>`<button class="pad-btn ${U==="OK"?"ok":U==="C"?"clear":""}" data-k="${U}">${U}</button>`).join("")}
        </div>
      </div>
    `;const q=e.querySelector("#gate-val"),j=e.querySelector("#gate-err"),D=e.querySelector("#gate-close");D&&D.addEventListener("click",()=>{M("pop"),f()});const R=()=>{parseInt(A,10)===T.answer?(be(),M("pop"),r()):(ui(),M("bad"),A="",q.textContent="_",j.textContent=V.gateWrong)};e.querySelectorAll(".pad-btn").forEach(U=>{U.addEventListener("click",()=>{const $=U.dataset.k;B(),j.textContent="",$==="C"?(A=A.slice(0,-1),q.textContent=A||"_"):$==="OK"?R():A.length<3&&(A+=$,q.textContent=A)})})}function _(){ne(),d();const r=G(),T=ie();e.hidden=!1,e.innerHTML=`
      <div class="modal-box">
        <div class="modal-head">
          <h2>🌐 ${T.chooseLang}</h2>
          <button class="close-x" id="lang-close" aria-label="${T.closeAria}">✕</button>
        </div>
        <div class="lang-modal-list">
          ${Xe.map(V=>{const A=V.id==="vi"?r==="en"?"Vietnamese UI & voice":"Giao diện & giọng đọc Tiếng Việt":V.id==="en"?"Full English UI & voice":r==="en"?"Bilingual English + Vietnamese":"Hiển thị & đọc cả Tiếng Anh + Tiếng Việt";return`
              <button class="lang-modal-opt ${r===V.id?"active":""}" data-pick-lang="${V.id}">
                <span>${V.flag} ${V.label}<small style="display:block;font-size:12.5px;font-weight:600;opacity:.75">${A}</small></span>
                <span>${r===V.id?"✓":""}</span>
              </button>
            `}).join("")}
        </div>
      </div>
    `,e.querySelector("#lang-close").addEventListener("click",()=>{M("pop"),f()}),e.querySelectorAll("[data-pick-lang]").forEach(V=>{V.addEventListener("click",()=>{const A=V.dataset.pickLang;B(),M("pop"),w.updateSettings({language:A}),f(),t&&t(A)})})}function m(){d(),e.hidden=!1,h()}function h(){d();const r=ie(),T=G(),V=w.activeProfile,A=w.settings,q=V.totalQuestions>0?Math.round(V.totalCorrectFirst/V.totalQuestions*100):0,j=Math.max(1,Math.round((V.playSeconds||0)/60)),D={};Object.entries(V.gameStats||{}).forEach(([$,b])=>{const k=vn($,T);D[k]||(D[k]={c:0,t:0,plays:0}),D[k].c+=b.totalCorrect||0,D[k].t+=b.totalQuestions||0,D[k].plays+=b.plays||0});const R=Object.entries(D).sort(($,b)=>b[1].plays-$[1].plays).slice(0,5);let U="";if(s==="profiles")U=`
        <div class="dash-section">
          <div class="profile-list">
            ${w.profiles.map($=>{const b=Ye.find(L=>L.id===$.avatar)||Ye[0],k=$.id===V.id;return`
                  <div class="profile-row ${k?"active":""}">
                    <button class="profile-select" data-pid="${$.id}">
                      <span class="av">${b.emoji}</span>
                      <span class="p-info">
                        <strong>${xi($.name)}</strong>
                        <small>⭐ ${$.stars||0} · ${$.gamesPlayed||0} ${r.gamesShort}</small>
                      </span>
                      ${k?`<span class="pill-tag">${r.activeTag}</span>`:""}
                    </button>
                    ${w.profiles.length>1?`<button class="mini-del" data-del="${$.id}" aria-label="Delete">🗑️</button>`:""}
                  </div>
                `}).join("")}
          </div>

          ${w.profiles.length<4?`
            <div class="add-profile-box">
              <div class="field-row">
                <input id="new-name" type="text" maxlength="16" placeholder="${r.namePlaceholder}" />
                <button class="btn-sm primary" id="add-profile-btn">${r.addKid}</button>
              </div>
              <div class="avatar-picker" id="av-picker">
                ${Ye.map(($,b)=>`<button type="button" class="av-opt ${b===1?"selected":""}" data-av="${$.id}" title="${$.label}">${$.emoji}</button>`).join("")}
              </div>
            </div>
          `:`<p class="muted small">${r.maxProfiles}</p>`}

          <div class="stats-panel">
            <h3>${r.progressOf(xi(V.name))}</h3>
            <div class="stats-mini-grid">
              <div><strong>${V.gamesPlayed||0}</strong><span>${r.statDone}</span></div>
              <div><strong>${q}%</strong><span>${r.statAcc}</span></div>
              <div><strong>${j}m</strong><span>${r.statTime}</span></div>
            </div>
            ${R.length?`<div class="skill-bars">
                    ${R.map(([$,b])=>{const k=b.t>0?Math.round(b.c/b.t*100):100;return`<div class="skill-row"><span>${$} (${b.plays})</span><div class="bar"><i style="width:${k}%"></i></div><b>${k}%</b></div>`}).join("")}
                  </div>`:`<p class="muted small">${r.noStatsYet}</p>`}
            ${(()=>{const $=w.getWeakSummary(6),b=T==="en"?"📌 Recommended review (auto-repeated in games)":"📌 Bé cần ôn thêm (app tự lặp lại nhẹ nhàng)";return $.length?`
                <div class="weak-box">
                  <div class="weak-title">${b}</div>
                  <div class="weak-chips">
                    ${$.map(k=>`<span class="weak-chip">${xi(T==="en"?k.labelEn||k.labelVi:k.labelVi||k.labelEn)}</span>`).join("")}
                  </div>
                </div>
              `:`<p class="muted small" style="margin-top:8px">${T==="en"?"🌟 Great job! No tricky items right now.":"🌟 Bé đang nắm rất chắc, chưa có mục nào hay nhầm!"}</p>`})()}
            <button class="btn-sm danger-outline" id="reset-progress-btn">${r.resetBtn}</button>
          </div>
        </div>
      `;else if(s==="timer"){const $=w.getRemainingTimerMs();U=`
        <div class="dash-section">
          <p class="muted">${r.timerDesc}</p>
          <div class="timer-status-card">
            <span>${r.timerRemainLabel}</span>
            <strong id="timer-remaining">${at($)}</strong>
          </div>
          <div class="timer-grid">
            ${[5,10,15,30,0].map(b=>`<button class="timer-opt ${A.timerLimitMinutes===b&&!A.timerLocked?"active":""}" data-m="${b}">${b===0?r.unlimited:r.minutes(b)}</button>`).join("")}
          </div>
          ${A.timerLocked?`<button class="big" id="unlock-now">${r.unlockNow}</button>`:""}
        </div>
      `}else U=`
        <div class="dash-section">
          <div class="seg-group">
            <span>🌐 ${r.setLanguage}</span>
            <div class="seg-btns">
              ${Xe.map($=>`<button class="seg-btn ${T===$.id?"active":""}" data-lang="${$.id}">${$.flag} ${$.label}</button>`).join("")}
            </div>
          </div>

          <div class="toggle-list">
            <label class="toggle-row">
              <span>${r.setTts}</span>
              <input type="checkbox" id="set-tts" ${A.tts?"checked":""} />
            </label>
            <label class="toggle-row">
              <span>${r.setSfx}</span>
              <input type="checkbox" id="set-sfx" ${A.sfx?"checked":""} />
            </label>
            <label class="toggle-row">
              <span>${r.setHaptics}</span>
              <input type="checkbox" id="set-haptics" ${A.haptics?"checked":""} />
            </label>
          </div>

          <div class="seg-group">
            <span>${r.setRate}</span>
            <div class="seg-btns">
              <button class="seg-btn ${(A.speechSpeedMode||"auto")==="auto"?"active":""}" data-speed="auto">${r.rateAuto}</button>
              <button class="seg-btn ${A.speechSpeedMode==="very_slow"?"active":""}" data-speed="very_slow">${r.rateSlow}</button>
              <button class="seg-btn ${A.speechSpeedMode==="normal"?"active":""}" data-speed="normal">${r.rateNormal}</button>
            </div>
          </div>

          <div class="seg-group">
            <span>${r.setTheme}</span>
            <div class="seg-btns">
              <button class="seg-btn ${A.theme==="auto"?"active":""}" data-theme="auto">${r.themeAuto}</button>
              <button class="seg-btn ${A.theme==="light"?"active":""}" data-theme="light">${r.themeLight}</button>
              <button class="seg-btn ${A.theme==="dark"?"active":""}" data-theme="dark">${r.themeDark}</button>
            </div>
          </div>

          <button class="btn-sm primary" id="share-app-btn" style="width:100%;padding:11px 14px">${r.shareBtn}</button>
          <p class="muted small center" id="share-app-msg" style="min-height:16px"></p>

          <details class="privacy-accordion">
            <summary>${r.privacySummary}</summary>
            ${mn}
          </details>
          <p class="muted small center">${r.footerMeta}</p>
        </div>
      `;if(e.innerHTML=`
      <div class="modal-box dash-box">
        <div class="modal-head">
          <h2>${r.dashTitle}</h2>
          <button class="close-x" id="dash-close" aria-label="${r.closeAria}">✕</button>
        </div>
        <div class="dash-tabs" role="tablist">
          <button class="tab-btn ${s==="profiles"?"active":""}" data-tab="profiles">${r.tabProfiles}</button>
          <button class="tab-btn ${s==="timer"?"active":""}" data-tab="timer">${r.tabTimer}</button>
          <button class="tab-btn ${s==="settings"?"active":""}" data-tab="settings">${r.tabSettings}</button>
        </div>
        <div class="dash-body">${U}</div>
      </div>
    `,e.querySelector("#dash-close").addEventListener("click",()=>{M("pop"),f()}),e.querySelectorAll(".tab-btn").forEach($=>{$.addEventListener("click",()=>{B(),s=$.dataset.tab,h()})}),s==="profiles"){let $="rabbit";e.querySelectorAll(".av-opt").forEach(L=>{L.addEventListener("click",()=>{$=L.dataset.av,e.querySelectorAll(".av-opt").forEach(N=>N.classList.toggle("selected",N===L))})}),e.querySelectorAll(".profile-select").forEach(L=>{L.addEventListener("click",()=>{B(),M("pop"),w.setActiveProfile(L.dataset.pid),a(),h()})}),e.querySelectorAll("[data-del]").forEach(L=>{L.addEventListener("click",()=>{const N=w.profiles.find(F=>F.id===L.dataset.del);N&&(L.dataset.confirm==="1"?(w.deleteProfile(N.id),a(),h()):(L.dataset.confirm="1",L.textContent=r.delConfirm))})});const b=e.querySelector("#add-profile-btn");b&&b.addEventListener("click",()=>{const N=(e.querySelector("#new-name")?.value||"").trim()||`Kid ${w.profiles.length+1}`;w.addProfile(N,$),be(),M("pop"),a(),h()});const k=e.querySelector("#reset-progress-btn");k&&k.addEventListener("click",()=>{k.dataset.confirm==="1"?(w.resetActiveProfileProgress(),be(),M("pop"),a(),h()):(k.dataset.confirm="1",k.textContent=r.resetConfirm)})}else if(s==="timer"){e.querySelectorAll(".timer-opt").forEach(b=>{b.addEventListener("click",()=>{const k=parseInt(b.dataset.m,10);w.setTimerLimit(k),be(),M("pop"),n(),h()})});const $=e.querySelector("#unlock-now");$&&$.addEventListener("click",()=>{w.setTimerLimit(10),be(),M("pop"),n(),f()}),o=setInterval(()=>{const b=e.querySelector("#timer-remaining");b&&(b.textContent=at(w.getRemainingTimerMs()))},1e3)}else{e.querySelectorAll("[data-lang]").forEach(k=>{k.addEventListener("click",()=>{const L=k.dataset.lang;B(),M("pop"),w.updateSettings({language:L}),t&&t(L),h()})}),e.querySelector("#set-tts").addEventListener("change",k=>{w.updateSettings({tts:k.target.checked})}),e.querySelector("#set-sfx").addEventListener("change",k=>{w.updateSettings({sfx:k.target.checked}),k.target.checked&&M("pop")}),e.querySelector("#set-haptics").addEventListener("change",k=>{w.updateSettings({haptics:k.target.checked}),k.target.checked&&B()}),e.querySelectorAll("[data-speed]").forEach(k=>{k.addEventListener("click",()=>{w.updateSettings({speechSpeedMode:k.dataset.speed}),h()})}),e.querySelectorAll("[data-theme]").forEach(k=>{k.addEventListener("click",()=>{w.updateSettings({theme:k.dataset.theme}),i(),h()})});const $=e.querySelector("#share-app-btn"),b=e.querySelector("#share-app-msg");$&&$.addEventListener("click",()=>{const k="https://nck197.github.io/be-hoc-choi-cung-gau/app/";B(),M("pop"),navigator.share?navigator.share({title:"Bé học chơi cùng Gấu",text:"Ứng dụng học theo chủ đề song ngữ miễn phí cho bé 1–11 tuổi: Động vật tiếng kêu thật, Hoa quả, Phương tiện, 29 chữ cái Việt, Ghép vần, Toán & Tiếng Anh — không quảng cáo!",url:k}).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText&&navigator.clipboard.writeText(k).then(()=>{b&&(b.textContent=r.shareCopied)}).catch(()=>{})})}}function E(){ne(),d();const r=ie();e.hidden=!1,e.innerHTML=`
      <div class="modal-box lock-box">
        ${_e("sleep","md")}
        <h2>${r.timeUpTitle}</h2>
        <p>${r.timeUpDesc}</p>
        <button class="big alt" id="lock-parent-btn">${r.timeUpUnlock}</button>
      </div>
    `,e.querySelector("#lock-parent-btn").addEventListener("click",()=>{s="timer",x(()=>m())})}return{openFromGear(){x(()=>m())},openLanguagePicker:_,showTimeUpLock:E,isOpen(){return!e.hidden}}}const ye=[{c:"A",low:"a",word:"cái áo",e:"👕",label:"Chữ A",call:"Chữ A",read:"Chữ A, cái áo.",conf:["Ă","Â"]},{c:"Ă",low:"ă",word:"mặt trăng",e:"🌙",label:"Chữ Ă",call:"Chữ ắ",read:"Chữ ắ, mặt trăng.",special:!0,conf:["A","Â"]},{c:"Â",low:"â",word:"con gấu",e:"🐻",label:"Chữ Â",call:"Chữ ấ",read:"Chữ ấ, con gấu.",special:!0,conf:["A","Ă"]},{c:"B",low:"b",word:"quả bóng",e:"⚽",label:"Chữ B (bờ)",call:"Chữ bờ",read:"Chữ bờ, quả bóng.",conf:["D","Đ"]},{c:"C",low:"c",word:"con cá",e:"🐟",label:"Chữ C (cờ)",call:"Chữ cờ",read:"Chữ cờ, con cá.",conf:["O","G"]},{c:"D",low:"d",word:"con dê",e:"🐐",label:"Chữ D (dờ)",call:"Chữ dờ",read:"Chữ dờ, con dê.",conf:["Đ","B"]},{c:"Đ",low:"đ",word:"đồng hồ",e:"⏰",label:"Chữ Đ (đờ)",call:"Chữ đờ",read:"Chữ đờ, đồng hồ.",special:!0,conf:["D","B"]},{c:"E",low:"e",word:"em bé",e:"👶",label:"Chữ E",call:"Chữ E",read:"Chữ E, em bé.",conf:["Ê","C"]},{c:"Ê",low:"ê",word:"con ếch",e:"🐸",label:"Chữ Ê",call:"Chữ Ê",read:"Chữ Ê, con ếch.",special:!0,conf:["E","O"]},{c:"G",low:"g",word:"con gà",e:"🐓",label:"Chữ G (gờ)",call:"Chữ gờ",read:"Chữ gờ, con gà.",conf:["C","Q"]},{c:"H",low:"h",word:"bông hoa",e:"🌸",label:"Chữ H (hờ)",call:"Chữ hờ",read:"Chữ hờ, bông hoa.",conf:["N","M"]},{c:"I",low:"i",word:"con vịt",e:"🦆",label:"Chữ I (i ngắn)",call:"Chữ i ngắn",read:"Chữ i ngắn, con vịt.",conf:["Y","L"]},{c:"K",low:"k",word:"cái kéo",e:"✂️",label:"Chữ K (ca)",call:"Chữ ca",read:"Chữ ca, cái kéo.",conf:["H","X"]},{c:"L",low:"l",word:"chiếc lá",e:"🍃",label:"Chữ L (lờ)",call:"Chữ lờ",read:"Chữ lờ, chiếc lá.",conf:["I","T"]},{c:"M",low:"m",word:"con mèo",e:"🐱",label:"Chữ M (mờ)",call:"Chữ mờ",read:"Chữ mờ, con mèo.",conf:["N","H"]},{c:"N",low:"n",word:"cái nơ",e:"🎀",label:"Chữ N (nờ)",call:"Chữ nờ",read:"Chữ nờ, cái nơ.",conf:["M","U"]},{c:"O",low:"o",word:"con ong",e:"🐝",label:"Chữ O",call:"Chữ O",read:"Chữ O, con ong.",conf:["Ô","Ơ"]},{c:"Ô",low:"ô",word:"cái ô",e:"☂️",label:"Chữ Ô",call:"Chữ Ô",read:"Chữ Ô, cái ô.",special:!0,conf:["O","Ơ"]},{c:"Ơ",low:"ơ",word:"quả bơ",e:"🥑",label:"Chữ Ơ",call:"Chữ Ơ",read:"Chữ Ơ, quả bơ.",special:!0,conf:["O","Ô"]},{c:"P",low:"p",word:"cục pin",e:"🔋",label:"Chữ P (pờ)",call:"Chữ pờ",read:"Chữ pờ, cục pin.",conf:["B","Q"]},{c:"Q",low:"q",word:"hộp quà",e:"🎁",label:"Chữ Q (quờ)",call:"Chữ quờ",read:"Chữ quờ, hộp quà.",conf:["O","P"]},{c:"R",low:"r",word:"con rùa",e:"🐢",label:"Chữ R (rờ cong lưỡi)",call:"Chữ rờ cong lưỡi",read:"Chữ rờ cong lưỡi, con rùa.",conf:["K","N"]},{c:"S",low:"s",word:"sư tử",e:"🦁",label:"Chữ S (sờ nặng)",call:"Chữ sờ nặng",read:"Chữ sờ nặng, sư tử.",conf:["X","C"]},{c:"T",low:"t",word:"quả táo",e:"🍎",label:"Chữ T (tờ)",call:"Chữ tờ",read:"Chữ tờ, quả táo.",conf:["L","I"]},{c:"U",low:"u",word:"quả đu đủ",e:"🍈",label:"Chữ U",call:"Chữ U",read:"Chữ U, quả đu đủ.",conf:["Ư","N"]},{c:"Ư",low:"ư",word:"con cừu",e:"🐑",label:"Chữ Ư",call:"Chữ Ư",read:"Chữ Ư, con cừu.",special:!0,conf:["U","O"]},{c:"V",low:"v",word:"con voi",e:"🐘",label:"Chữ V (vờ)",call:"Chữ vờ",read:"Chữ vờ, con voi.",conf:["U","Y"]},{c:"X",low:"x",word:"xe đạp",e:"🚲",label:"Chữ X (xờ nhẹ)",call:"Chữ xờ nhẹ",read:"Chữ xờ nhẹ, xe đạp.",conf:["S","K"]},{c:"Y",low:"y",word:"y tá",e:"🩺",label:"Chữ Y (i dài)",call:"Chữ i dài",read:"Chữ i dài, y tá.",conf:["I","V"]}],yn=[{id:"ca",e:"🐟",onset:"c",rime:"á",word:"cá",full:"con cá",spell:"Cờ, a, ca, sắc, cá. Con cá.",wrongs:["ô","ư"]},{id:"meo",e:"🐱",onset:"m",rime:"èo",word:"mèo",full:"con mèo",spell:"Mờ, eo, meo, huyền, mèo. Con mèo.",wrongs:["ua","ây"]},{id:"nha",e:"🏠",onset:"nh",rime:"à",word:"nhà",full:"ngôi nhà",spell:"Nhờ, a, nha, huyền, nhà. Ngôi nhà.",wrongs:["ô","e"]},{id:"ga",e:"🐓",onset:"g",rime:"à",word:"gà",full:"con gà",spell:"Gờ, a, ga, huyền, gà. Con gà.",wrongs:["ô","ư"]},{id:"bo",e:"🐄",onset:"b",rime:"ò",word:"bò",full:"con bò",spell:"Bờ, o, bo, huyền, bò. Con bò.",wrongs:["ê","a"]},{id:"vo",e:"📓",onset:"v",rime:"ở",word:"vở",full:"quyển vở",spell:"Vờ, ơ, vơ, hỏi, vở. Quyển vở.",wrongs:["á","ô"]},{id:"ho",e:"🐯",onset:"h",rime:"ổ",word:"hổ",full:"con hổ",spell:"Hờ, ô, hô, hỏi, hổ. Con hổ.",wrongs:["ư","é"]},{id:"cho",e:"🐶",onset:"ch",rime:"ó",word:"chó",full:"con chó",spell:"Chờ, o, cho, sắc, chó. Con chó.",wrongs:["à","ê"]},{id:"tao",e:"🍎",onset:"t",rime:"áo",word:"táo",full:"quả táo",spell:"Tờ, ao, tao, sắc, táo. Quả táo.",wrongs:["ôi","ư"]},{id:"xe",e:"🚗",onset:"x",rime:"e",word:"xe",full:"chiếc xe",spell:"Xờ, e, xe. Chiếc xe.",wrongs:["ô","a"]},{id:"tho",e:"🐰",onset:"th",rime:"ỏ",word:"thỏ",full:"con thỏ",spell:"Thờ, o, tho, hỏi, thỏ. Con thỏ.",wrongs:["ư","ê"]},{id:"rua",e:"🐢",onset:"r",rime:"ùa",word:"rùa",full:"con rùa",spell:"Rờ, ua, rua, huyền, rùa. Con rùa.",wrongs:["á","ơi"]},{id:"cua",e:"🦀",onset:"c",rime:"ua",word:"cua",full:"con cua",spell:"Cờ, ua, cua. Con cua.",wrongs:["ó","ê"]},{id:"la",e:"🍃",onset:"l",rime:"á",word:"lá",full:"chiếc lá",spell:"Lờ, a, la, sắc, lá. Chiếc lá.",wrongs:["ô","ư"]},{id:"ngua",e:"🐴",onset:"ng",rime:"ựa",word:"ngựa",full:"con ngựa",spell:"Ngờ, ưa, ngưa, nặng, ngựa. Con ngựa.",wrongs:["ô","á"]},{id:"no",e:"🎀",onset:"n",rime:"ơ",word:"nơ",full:"cái nơ",spell:"Nờ, ơ, nơ. Cái nơ.",wrongs:["á","u"]}],kn=[{id:"t_ca",e:"🐟",base:"ca",word:"cá",toneName:"dấu sắc",full:"con cá",wrongs:["cà","cả"]},{id:"t_meo",e:"🐱",base:"meo",word:"mèo",toneName:"dấu huyền",full:"con mèo",wrongs:["méo","mẻo"]},{id:"t_tho",e:"🐰",base:"tho",word:"thỏ",toneName:"dấu hỏi",full:"con thỏ",wrongs:["thò","thọ"]},{id:"t_ngua",e:"🐴",base:"ngưa",word:"ngựa",toneName:"dấu nặng",full:"con ngựa",wrongs:["ngửa","ngứa"]},{id:"t_mu",e:"🧢",base:"mu",word:"mũ",toneName:"dấu ngã",full:"cái mũ",wrongs:["mù","mú"]},{id:"t_sua",e:"🥛",base:"sưa",word:"sữa",toneName:"dấu ngã",full:"hộp sữa",wrongs:["sửa","sứa"]},{id:"t_gau",e:"🐻",base:"gâu",word:"gấu",toneName:"dấu sắc",full:"con gấu",wrongs:["gầu","gẩu"]},{id:"t_tao",e:"🍎",base:"tao",word:"táo",toneName:"dấu sắc",full:"quả táo",wrongs:["tào","tảo"]},{id:"t_dua",e:"🥥",base:"dưa",word:"dừa",toneName:"dấu huyền",full:"quả dừa",wrongs:["dứa","dưa"]},{id:"t_thom",e:"🍍",base:"dưa",word:"dứa",toneName:"dấu sắc",full:"quả dứa",wrongs:["dừa","dưa"]},{id:"t_bo",e:"🐄",base:"bo",word:"bò",toneName:"dấu huyền",full:"con bò",wrongs:["bó","bỏ"]},{id:"t_ga",e:"🐓",base:"ga",word:"gà",toneName:"dấu huyền",full:"con gà",wrongs:["gá","gả"]},{id:"t_cho",e:"🐶",base:"cho",word:"chó",toneName:"dấu sắc",full:"con chó",wrongs:["chò","chỏ"]},{id:"t_nho",e:"🍇",base:"nho",word:"nho",toneName:"không dấu",full:"chùm nho",wrongs:["nhỏ","nhớ"]}],le=[{id:"dog",e:"🐶",bg:"#fef3c7",vi:"con chó",en:"puppy dog",labelVi:"Chó con",labelEn:"Puppy Dog",exploreVi:"Đây là bạn chó con nè.",exploreEn:"This is a cute puppy dog.",findVi:"Bạn chó con ở đâu nhỉ?",findEn:"Where is the puppy dog?",whoVi:"Đố bé biết bạn nào vừa kêu thế nhỉ?",whoEn:"Listen! Which animal makes this sound?"},{id:"cat",e:"🐱",bg:"#fce7f3",vi:"con mèo",en:"little cat",labelVi:"Mèo con",labelEn:"Little Cat",exploreVi:"Đây là bạn mèo con dễ thương nè.",exploreEn:"This is a sweet little cat.",findVi:"Bạn mèo con ở đâu nhỉ?",findEn:"Where is the little cat?",whoVi:"Bé nghe xem, bạn nào vừa kêu thế nhỉ?",whoEn:"Who makes this sound?"},{id:"duck",e:"🦆",bg:"#dbeafe",vi:"con vịt",en:"yellow duck",labelVi:"Vịt vàng",labelEn:"Yellow Duck",exploreVi:"Đây là bạn vịt vàng đang bơi nè.",exploreEn:"This is a happy yellow duck.",findVi:"Bạn vịt vàng ở đâu nhỉ?",findEn:"Where is the yellow duck?",whoVi:"Bạn nào đang kêu đó bé ơi?",whoEn:"Listen! Which animal makes this sound?"},{id:"chicken",e:"🐓",bg:"#ffedd5",vi:"con gà trống",en:"rooster",labelVi:"Gà trống",labelEn:"Rooster",exploreVi:"Đây là chú gà trống nè.",exploreEn:"This is a morning rooster.",findVi:"Chú gà trống ở đâu nhỉ?",findEn:"Where is the rooster?",whoVi:"Đố bé biết bạn nào vừa kêu thế nhỉ?",whoEn:"Who makes this sound?"},{id:"cow",e:"🐄",bg:"#dcfce7",vi:"con bò sữa",en:"spotted cow",labelVi:"Bò sữa",labelEn:"Cow",exploreVi:"Đây là bạn bò sữa nè.",exploreEn:"This is a friendly cow.",findVi:"Bạn bò sữa ở đâu nhỉ?",findEn:"Where is the cow?",whoVi:"Bé nghe xem, bạn nào vừa kêu thế nhỉ?",whoEn:"Listen! Which animal makes this sound?"},{id:"pig",e:"🐷",bg:"#ffe4e6",vi:"con heo",en:"pink piggy",labelVi:"Heo hồng",labelEn:"Pink Piggy",exploreVi:"Đây là bạn heo hồng nè.",exploreEn:"This is a chubby pink piggy.",findVi:"Bạn heo hồng ở đâu nhỉ?",findEn:"Where is the pink piggy?",whoVi:"Bạn nào đang kêu đó bé ơi?",whoEn:"Who makes this sound?"},{id:"frog",e:"🐸",bg:"#d1fae5",vi:"con ếch",en:"green frog",labelVi:"Ếch xanh",labelEn:"Green Frog",exploreVi:"Đây là bạn ếch xanh nè.",exploreEn:"This is a happy green frog.",findVi:"Bạn ếch xanh ở đâu nhỉ?",findEn:"Where is the green frog?",whoVi:"Đố bé biết bạn nào vừa kêu thế nhỉ?",whoEn:"Listen! Which animal makes this sound?"},{id:"sheep",e:"🐑",bg:"#f1f5f9",vi:"con cừu",en:"white sheep",labelVi:"Cừu trắng",labelEn:"White Sheep",exploreVi:"Đây là bạn cừu trắng lông mềm nè.",exploreEn:"This is a fluffy white sheep.",findVi:"Bạn cừu trắng ở đâu nhỉ?",findEn:"Where is the white sheep?",whoVi:"Bé nghe xem, bạn nào vừa kêu thế nhỉ?",whoEn:"Who makes this sound?"},{id:"lion",e:"🦁",bg:"#fef08a",vi:"sư tử",en:"lion",labelVi:"Sư tử",labelEn:"Lion",exploreVi:"Đây là chú sư tử nè.",exploreEn:"This is a brave golden lion.",findVi:"Chú sư tử ở đâu nhỉ?",findEn:"Where is the lion?",whoVi:"Bạn nào đang kêu đó bé ơi?",whoEn:"Listen! Which animal makes this sound?"},{id:"elephant",e:"🐘",bg:"#e0e7ff",vi:"con voi",en:"elephant",labelVi:"Chú voi",labelEn:"Elephant",exploreVi:"Đây là chú voi có cái vòi dài nè.",exploreEn:"This is a big gentle elephant.",findVi:"Chú voi to ở đâu nhỉ?",findEn:"Where is the elephant?",whoVi:"Đố bé biết bạn nào vừa kêu thế nhỉ?",whoEn:"Who makes this sound?"},{id:"monkey",e:"🐵",bg:"#fde68a",vi:"con khỉ",en:"monkey",labelVi:"Khỉ con",labelEn:"Monkey",exploreVi:"Đây là bạn khỉ con thích ăn chuối nè.",exploreEn:"This is a playful little monkey.",findVi:"Bạn khỉ con ở đâu nhỉ?",findEn:"Where is the monkey?",whoVi:"Bé nghe xem, bạn nào vừa kêu thế nhỉ?",whoEn:"Listen! Which animal makes this sound?"},{id:"fish",e:"🐟",bg:"#cffafe",vi:"con cá",en:"little fish",labelVi:"Cá nhỏ",labelEn:"Little Fish",exploreVi:"Đây là bạn cá nhỏ đang bơi dưới nước nè.",exploreEn:"This is a little swimming fish.",findVi:"Bạn cá nhỏ ở đâu nhỉ?",findEn:"Where is the little fish?",whoVi:"Bạn nào đang bơi tung tăng dưới nước nhỉ?",whoEn:"Who swims in the bubbling water?"}],ni={dog:`<svg class="animal-svg" viewBox="0 0 160 160" role="img" aria-label="Con chó">
    <ellipse cx="32" cy="86" rx="22" ry="42" fill="#9a5b2c" transform="rotate(14 32 86)"/>
    <ellipse cx="128" cy="86" rx="22" ry="42" fill="#9a5b2c" transform="rotate(-14 128 86)"/>
    <circle cx="80" cy="82" r="52" fill="#d98a4e"/>
    <ellipse cx="58" cy="70" rx="18" ry="20" fill="#a8622f" opacity="0.55"/>
    <ellipse cx="80" cy="100" rx="28" ry="22" fill="#fce4c4"/>
    <circle cx="59" cy="72" r="7.5" fill="#2d1e14"/><circle cx="61.5" cy="69.5" r="2.6" fill="#fff"/>
    <circle cx="101" cy="72" r="7.5" fill="#2d1e14"/><circle cx="103.5" cy="69.5" r="2.6" fill="#fff"/>
    <ellipse cx="45" cy="90" rx="8" ry="5" fill="#f78b8b" opacity="0.55"/>
    <ellipse cx="115" cy="90" rx="8" ry="5" fill="#f78b8b" opacity="0.55"/>
    <ellipse cx="80" cy="92" rx="11" ry="8" fill="#2d1e14"/>
    <ellipse cx="77" cy="89.5" rx="3" ry="1.8" fill="#fff" opacity="0.6"/>
    <path d="M80 100 v7 M66 108 q7 8 14 0 q7 8 14 0" stroke="#2d1e14" stroke-width="3.6" fill="none" stroke-linecap="round"/>
    <path d="M73 111 q7 16 14 0 Z" fill="#ff6b81"/>
  </svg>`,cat:`<svg class="animal-svg" viewBox="0 0 160 160" role="img" aria-label="Con mèo">
    <polygon points="32,70 40,22 72,46" fill="#f7a955" stroke="#d98026" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="128,70 120,22 88,46" fill="#f7a955" stroke="#d98026" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="40,60 45,33 64,48" fill="#ffb8c6"/>
    <polygon points="120,60 115,33 96,48" fill="#ffb8c6"/>
    <ellipse cx="80" cy="88" rx="54" ry="48" fill="#ffb866"/>
    <path d="M68 42 v14 M80 40 v18 M92 42 v14" stroke="#d98026" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="80" cy="102" rx="22" ry="16" fill="#fff5e6"/>
    <circle cx="58" cy="80" r="8" fill="#2d1e14"/><circle cx="60.5" cy="77.5" r="2.8" fill="#fff"/>
    <circle cx="102" cy="80" r="8" fill="#2d1e14"/><circle cx="104.5" cy="77.5" r="2.8" fill="#fff"/>
    <ellipse cx="44" cy="95" rx="8" ry="5" fill="#ff8fa3" opacity="0.6"/>
    <ellipse cx="116" cy="95" rx="8" ry="5" fill="#ff8fa3" opacity="0.6"/>
    <polygon points="73,93 87,93 80,101" fill="#ff6b81"/>
    <path d="M67 107 q6.5 7 13 0 q6.5 7 13 0" stroke="#2d1e14" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M22 88 l24 4 M20 98 l25 0 M24 108 l22 -4" stroke="#7c4d25" stroke-width="3" stroke-linecap="round"/>
    <path d="M138 88 l-24 4 M140 98 l-25 0 M136 108 l-22 -4" stroke="#7c4d25" stroke-width="3" stroke-linecap="round"/>
  </svg>`,duck:`<svg class="animal-svg" viewBox="0 0 160 160" role="img" aria-label="Con vịt">
    <path d="M74 28 q6 -14 14 -6 q8 -10 12 6" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="80" cy="112" rx="52" ry="34" fill="#fde047"/>
    <path d="M36 106 q-14 14 8 24" fill="#facc15" stroke="#eab308" stroke-width="3"/>
    <path d="M124 106 q14 14 -8 24" fill="#facc15" stroke="#eab308" stroke-width="3"/>
    <circle cx="80" cy="68" r="40" fill="#fde047"/>
    <circle cx="64" cy="62" r="7" fill="#2d1e14"/><circle cx="66.2" cy="59.8" r="2.5" fill="#fff"/>
    <circle cx="96" cy="62" r="7" fill="#2d1e14"/><circle cx="98.2" cy="59.8" r="2.5" fill="#fff"/>
    <ellipse cx="50" cy="76" rx="7" ry="4.5" fill="#fb7185" opacity="0.5"/>
    <ellipse cx="110" cy="76" rx="7" ry="4.5" fill="#fb7185" opacity="0.5"/>
    <ellipse cx="80" cy="82" rx="22" ry="12" fill="#f97316"/>
    <path d="M62 82 q18 10 36 0" stroke="#c2410c" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`,chicken:`<svg class="animal-svg" viewBox="0 0 160 160" role="img" aria-label="Con gà">
    <path d="M64 36 c-4,-18 14,-22 16,-6 c4,-16 22,-12 16,6 c12,-8 22,6 10,16 h-42 c-10,-8 -6,-18 0,-16 z" fill="#ef4444"/>
    <circle cx="80" cy="88" r="50" fill="#fff7ed" stroke="#fed7aa" stroke-width="4"/>
    <ellipse cx="32" cy="98" rx="14" ry="22" fill="#ffedd5" transform="rotate(18 32 98)"/>
    <ellipse cx="128" cy="98" rx="14" ry="22" fill="#ffedd5" transform="rotate(-18 128 98)"/>
    <circle cx="60" cy="76" r="7.5" fill="#2d1e14"/><circle cx="62" cy="73.5" r="2.6" fill="#fff"/>
    <circle cx="100" cy="76" r="7.5" fill="#2d1e14"/><circle cx="102" cy="73.5" r="2.6" fill="#fff"/>
    <ellipse cx="46" cy="90" rx="8" ry="5" fill="#fda4af" opacity="0.65"/>
    <ellipse cx="114" cy="90" rx="8" ry="5" fill="#fda4af" opacity="0.65"/>
    <ellipse cx="73" cy="110" rx="7" ry="10" fill="#ef4444"/>
    <ellipse cx="87" cy="110" rx="7" ry="10" fill="#ef4444"/>
    <polygon points="66,90 94,90 80,108" fill="#f59e0b" stroke="#d97706" stroke-width="2.5" stroke-linejoin="round"/>
  </svg>`,cow:`<svg class="animal-svg" viewBox="0 0 160 160" role="img" aria-label="Con bò">
    <path d="M46 42 q-14 -18 4 -24 q6 10 10 18" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/>
    <path d="M114 42 q14 -18 -4 -24 q-6 10 -10 18" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/>
    <ellipse cx="26" cy="64" rx="20" ry="12" fill="#374151" transform="rotate(-22 26 64)"/>
    <ellipse cx="134" cy="64" rx="20" ry="12" fill="#374151" transform="rotate(22 134 64)"/>
    <ellipse cx="80" cy="84" rx="52" ry="48" fill="#ffffff" stroke="#d1d5db" stroke-width="3"/>
    <path d="M38 56 q22 -14 28 10 q-10 18 -28 8 z" fill="#374151"/>
    <circle cx="112" cy="66" r="14" fill="#374151"/>
    <circle cx="60" cy="74" r="7.5" fill="#1f2937"/><circle cx="62" cy="71.5" r="2.5" fill="#fff"/>
    <circle cx="100" cy="74" r="7.5" fill="#1f2937"/><circle cx="102" cy="71.5" r="2.5" fill="#fff"/>
    <ellipse cx="80" cy="108" rx="40" ry="26" fill="#fbcfe8"/>
    <ellipse cx="64" cy="104" rx="5.5" ry="7.5" fill="#9d174d"/>
    <ellipse cx="96" cy="104" rx="5.5" ry="7.5" fill="#9d174d"/>
    <path d="M68 121 q12 9 24 0" stroke="#9d174d" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  </svg>`,pig:`<svg class="animal-svg" viewBox="0 0 160 160" role="img" aria-label="Con heo">
    <ellipse cx="38" cy="44" rx="20" ry="24" fill="#f472b6" transform="rotate(-30 38 44)"/>
    <ellipse cx="122" cy="44" rx="20" ry="24" fill="#f472b6" transform="rotate(30 122 44)"/>
    <ellipse cx="40" cy="46" rx="11" ry="14" fill="#fbcfe8" transform="rotate(-30 40 46)"/>
    <ellipse cx="120" cy="46" rx="11" ry="14" fill="#fbcfe8" transform="rotate(30 120 46)"/>
    <circle cx="80" cy="86" r="54" fill="#f9a8d4"/>
    <circle cx="58" cy="72" r="7.5" fill="#2d1e14"/><circle cx="60" cy="69.5" r="2.6" fill="#fff"/>
    <circle cx="102" cy="72" r="7.5" fill="#2d1e14"/><circle cx="104" cy="69.5" r="2.6" fill="#fff"/>
    <ellipse cx="42" cy="90" rx="9" ry="5.5" fill="#fb7185" opacity="0.55"/>
    <ellipse cx="118" cy="90" rx="9" ry="5.5" fill="#fb7185" opacity="0.55"/>
    <ellipse cx="80" cy="96" rx="26" ry="19" fill="#f472b6" stroke="#db2777" stroke-width="2.5"/>
    <ellipse cx="70" cy="96" rx="4.8" ry="7" fill="#831843"/>
    <ellipse cx="90" cy="96" rx="4.8" ry="7" fill="#831843"/>
    <path d="M68 122 q12 8 24 0" stroke="#831843" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  </svg>`,frog:`<svg class="animal-svg" viewBox="0 0 160 160" role="img" aria-label="Con ếch">
    <circle cx="48" cy="48" r="24" fill="#4ade80"/>
    <circle cx="112" cy="48" r="24" fill="#4ade80"/>
    <circle cx="48" cy="48" r="15" fill="#ffffff"/>
    <circle cx="112" cy="48" r="15" fill="#ffffff"/>
    <circle cx="50" cy="48" r="8" fill="#14532d"/><circle cx="52.5" cy="45.5" r="3" fill="#fff"/>
    <circle cx="110" cy="48" r="8" fill="#14532d"/><circle cx="112.5" cy="45.5" r="3" fill="#fff"/>
    <ellipse cx="80" cy="94" rx="58" ry="44" fill="#4ade80"/>
    <ellipse cx="80" cy="112" rx="40" ry="22" fill="#dcfce7"/>
    <ellipse cx="38" cy="96" rx="10" ry="6" fill="#fda4af" opacity="0.65"/>
    <ellipse cx="122" cy="96" rx="10" ry="6" fill="#fda4af" opacity="0.65"/>
    <circle cx="72" cy="84" r="3" fill="#166534"/>
    <circle cx="88" cy="84" r="3" fill="#166534"/>
    <path d="M52 100 q28 24 56 0" stroke="#14532d" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  </svg>`,sheep:`<svg class="animal-svg" viewBox="0 0 160 160" role="img" aria-label="Con cừu">
    <circle cx="46" cy="54" r="24" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
    <circle cx="114" cy="54" r="24" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
    <circle cx="34" cy="90" r="24" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
    <circle cx="126" cy="90" r="24" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
    <circle cx="56" cy="120" r="24" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
    <circle cx="104" cy="120" r="24" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
    <circle cx="80" cy="38" r="24" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
    <ellipse cx="30" cy="76" rx="16" ry="9" fill="#fed7aa" transform="rotate(-20 30 76)"/>
    <ellipse cx="130" cy="76" rx="16" ry="9" fill="#fed7aa" transform="rotate(20 130 76)"/>
    <ellipse cx="80" cy="88" rx="40" ry="38" fill="#ffedd5"/>
    <circle cx="62" cy="54" r="14" fill="#ffffff"/>
    <circle cx="80" cy="49" r="16" fill="#ffffff"/>
    <circle cx="98" cy="54" r="14" fill="#ffffff"/>
    <circle cx="64" cy="82" r="7" fill="#2d1e14"/><circle cx="66" cy="79.5" r="2.4" fill="#fff"/>
    <circle cx="96" cy="82" r="7" fill="#2d1e14"/><circle cx="98" cy="79.5" r="2.4" fill="#fff"/>
    <ellipse cx="52" cy="96" rx="7" ry="4.5" fill="#fda4af" opacity="0.65"/>
    <ellipse cx="108" cy="96" rx="7" ry="4.5" fill="#fda4af" opacity="0.65"/>
    <path d="M74 96 l6 6 l6 -6 M80 102 v6 M71 110 q9 7 18 0" stroke="#7c4d25" stroke-width="3.2" fill="none" stroke-linecap="round"/>
  </svg>`,lion:`<svg class="animal-svg" viewBox="0 0 160 160" role="img" aria-label="Sư tử">
    <circle cx="80" cy="82" r="64" fill="#ea580c"/>
    <circle cx="80" cy="24" r="16" fill="#ea580c"/><circle cx="122" cy="40" r="16" fill="#ea580c"/>
    <circle cx="138" cy="82" r="16" fill="#ea580c"/><circle cx="122" cy="124" r="16" fill="#ea580c"/>
    <circle cx="80" cy="138" r="16" fill="#ea580c"/><circle cx="38" cy="124" r="16" fill="#ea580c"/>
    <circle cx="22" cy="82" r="16" fill="#ea580c"/><circle cx="38" cy="40" r="16" fill="#ea580c"/>
    <circle cx="46" cy="48" r="14" fill="#facc15"/><circle cx="114" cy="48" r="14" fill="#facc15"/>
    <circle cx="80" cy="84" r="46" fill="#facc15"/>
    <ellipse cx="80" cy="100" rx="22" ry="16" fill="#fef9c3"/>
    <circle cx="62" cy="76" r="7" fill="#2d1e14"/><circle cx="64" cy="73.5" r="2.4" fill="#fff"/>
    <circle cx="98" cy="76" r="7" fill="#2d1e14"/><circle cx="100" cy="73.5" r="2.4" fill="#fff"/>
    <polygon points="71,90 89,90 80,100" fill="#9a3412"/>
    <path d="M80 100 v7 M66 108 q7 8 14 0 q7 8 14 0" stroke="#7c2d12" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  </svg>`,elephant:`<svg class="animal-svg" viewBox="0 0 160 160" role="img" aria-label="Con voi">
    <ellipse cx="28" cy="78" rx="28" ry="42" fill="#94a3b8"/>
    <ellipse cx="132" cy="78" rx="28" ry="42" fill="#94a3b8"/>
    <ellipse cx="31" cy="80" rx="17" ry="27" fill="#fbcfe8" opacity="0.7"/>
    <ellipse cx="129" cy="80" rx="17" ry="27" fill="#fbcfe8" opacity="0.7"/>
    <circle cx="80" cy="78" r="48" fill="#cbd5e1"/>
    <circle cx="60" cy="70" r="7.5" fill="#1e293b"/><circle cx="62" cy="67.5" r="2.5" fill="#fff"/>
    <circle cx="100" cy="70" r="7.5" fill="#1e293b"/><circle cx="102" cy="67.5" r="2.5" fill="#fff"/>
    <ellipse cx="47" cy="86" rx="8" ry="5" fill="#fda4af" opacity="0.55"/>
    <ellipse cx="113" cy="86" rx="8" ry="5" fill="#fda4af" opacity="0.55"/>
    <path d="M68 88 q0 48 26 48 q14 0 12 -14 q-2 -10 -12 -6 q-8 2 -10 -28 z" fill="#94a3b8" stroke="#64748b" stroke-width="2.5"/>
    <path d="M58 106 q4 12 10 14" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
    <path d="M102 106 q-4 12 -10 14" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
  </svg>`,monkey:`<svg class="animal-svg" viewBox="0 0 160 160" role="img" aria-label="Con khỉ">
    <circle cx="28" cy="80" r="20" fill="#92400e"/><circle cx="28" cy="80" r="11" fill="#fde68a"/>
    <circle cx="132" cy="80" r="20" fill="#92400e"/><circle cx="132" cy="80" r="11" fill="#fde68a"/>
    <circle cx="80" cy="82" r="52" fill="#92400e"/>
    <circle cx="63" cy="72" r="24" fill="#fde68a"/>
    <circle cx="97" cy="72" r="24" fill="#fde68a"/>
    <ellipse cx="80" cy="102" rx="40" ry="28" fill="#fde68a"/>
    <circle cx="62" cy="72" r="7.5" fill="#2d1e14"/><circle cx="64" cy="69.5" r="2.6" fill="#fff"/>
    <circle cx="98" cy="72" r="7.5" fill="#2d1e14"/><circle cx="100" cy="69.5" r="2.6" fill="#fff"/>
    <ellipse cx="46" cy="94" rx="8" ry="5" fill="#fb7185" opacity="0.5"/>
    <ellipse cx="114" cy="94" rx="8" ry="5" fill="#fb7185" opacity="0.5"/>
    <circle cx="74" cy="90" r="3.2" fill="#78350f"/>
    <circle cx="86" cy="90" r="3.2" fill="#78350f"/>
    <path d="M60 105 q20 18 40 0" stroke="#78350f" stroke-width="4" fill="none" stroke-linecap="round"/>
  </svg>`,fish:`<svg class="animal-svg" viewBox="0 0 160 160" role="img" aria-label="Con cá">
    <polygon points="116,80 152,44 146,80 152,116" fill="#fb923c" stroke="#ea580c" stroke-width="3" stroke-linejoin="round"/>
    <path d="M56 42 q22 -24 44 0" fill="#fb923c" stroke="#ea580c" stroke-width="3"/>
    <path d="M62 118 q18 20 36 0" fill="#fb923c" stroke="#ea580c" stroke-width="3"/>
    <ellipse cx="74" cy="80" rx="54" ry="40" fill="#38bdf8" stroke="#0284c7" stroke-width="3"/>
    <path d="M72 41 q12 39 0 78 M92 46 q10 34 0 68" stroke="#fde047" stroke-width="9" fill="none" opacity="0.85"/>
    <circle cx="48" cy="70" r="11" fill="#ffffff"/>
    <circle cx="46" cy="70" r="6" fill="#0f172a"/><circle cx="48" cy="68" r="2.2" fill="#fff"/>
    <path d="M24 88 q10 9 20 2" stroke="#0369a1" stroke-width="3.8" fill="none" stroke-linecap="round"/>
    <circle cx="14" cy="54" r="6" fill="#bae6fd" stroke="#38bdf8" stroke-width="2"/>
    <circle cx="22" cy="36" r="4.5" fill="#bae6fd" stroke="#38bdf8" stroke-width="2"/>
  </svg>`},Q=e=>Math.floor(Math.random()*e),Ai=e=>e[Q(e.length)];function ae(e){const i=[...e];for(let t=i.length-1;t>0;t--){const a=Q(t+1);[i[t],i[a]]=[i[a],i[t]]}return i}function we(e,i,t,a){const n=new Set(w.getWeakKeys(t));if(!n.size)return ae(e).slice(0,a);const s=ae(e.filter(f=>n.has(i(f)))).slice(0,Math.min(2,a)),o=new Set(s.map(i)),d=ae(e.filter(f=>!o.has(i(f)))).slice(0,a-s.length);return ae([...s,...d])}function vt(e,i){const t=ae([e,...i]);return{opts:t,answerIndex:t.indexOf(e)}}function ve(e,i,t,a=2){const n=t(e),s=ae(i.filter(d=>d!==e&&t(d)!==n)),o=[];for(const d of s){const f=t(d);if(o.includes(f)||o.push(f),o.length>=a)break}return vt(n,o)}function wi(e,{min:i=0,max:t=1/0}={}){const a=e>=40?[1,-1,2,-2,5,-5,10,-10,12,-12]:[1,-1,2,-2,3,-3,10,-10],n=[];for(const o of ae(a)){const d=e+o;if(d>=i&&d<=t&&d!==e&&!n.includes(d)&&(n.push(d),n.length>=2))break}let s=Math.max(i,e+1);for(;n.length<2;)s!==e&&!n.includes(s)&&n.push(s),s++;return vt(String(e),n.map(String))}function z(e){return e?e.charAt(0).toUpperCase()+e.slice(1):""}function bt(e,i){return`
    <div class="progress-dots" aria-label="${i+1}/${e}">
      ${Array.from({length:e},(t,a)=>`<span class="${a<i?"dot done":a===i?"dot cur":"dot"}"></span>`).join("")}
    </div>
  `}function qi({viewEl:e,gameKey:i,title:t,subtitle:a,emoji:n="🎉",correctFirst:s,total:o,onAgain:d,onMenu:f,onCelebrate:x}){ne();const _=ie(),m=G(),h=t||_.completeTitle,{earnedStars:E,newlyUnlocked:r,questCompleted:T}=w.recordGameResult(i,{correctFirst:s,total:o}),V=[1,2,3].map(j=>`<span class="res-star ${j<=E?"lit":""}">⭐</span>`).join(""),A=T?`<div class="quest-win-banner">${m==="en"?"🎯 Daily Goal Complete! Bonus +3 ⭐!":"🎯 Hoàn thành Nhiệm vụ hôm nay! Thưởng +3 ⭐!"}</div>`:"",q=r.length?`
      <div class="unlock-banner">
        <div class="unlock-title">${_.newStickerTitle}</div>
        <div class="unlock-items">
          ${r.map(j=>`<div class="unlock-chip"><span>${j.emoji}</span><b>${m==="en"?j.en:j.vi}</b></div>`).join("")}
        </div>
      </div>
    `:"";e.innerHTML=`
    <section class="complete-screen">
      <div class="complete-emo">${n}</div>
      ${_e("cheer","md")}
      <div class="res-stars" aria-label="${E}/3">${V}</div>
      <div class="say">
        <div class="en">${h}</div>
        <div class="vi">${a}</div>
      </div>
      ${A}
      ${q}
      <div class="complete-actions">
        <button class="big" id="btn-again">${_.playAgain}</button>
        <button class="big alt" id="btn-menu">${_.moreGames}</button>
      </div>
    </section>
  `,e.querySelector("#btn-again").addEventListener("click",()=>{M("pop"),B(),d()}),e.querySelector("#btn-menu").addEventListener("click",()=>{M("pop"),B(),f()}),ge(e,"dance"),M(r.length?"sticker":"win"),be(),typeof x=="function"&&x(),X(re([["Yay! You did it!","en-US"],["Bé giỏi quá!","vi-VN"]]))}function se({viewEl:e,gameKey:i,rounds:t,buildRound:a,hintOnMiss:n=!0,showScore:s=!1,keepEnglishWord:o=!1,forceVietnamese:d=!1,onAgain:f,onMenu:x,onCelebrate:_,onToast:m}){ne();let h=0,E=0,r=null,T=!1,V=!1;function A(){r=a(h),T=!1,V=!1;const j=G(),D=ie(),R=r.say||[[r.en,"en-US"],[r.vi,"vi-VN"]],U=d?R.filter(([,L])=>L==="sfx"||L.startsWith("vi")):re(R,{keepEnglishWord:o});e.innerHTML=`
      <section class="game-stage">
        ${bt(t,h)}
        <div class="stage-head">
          ${_e("happy","sm")}
          <button class="say say-btn" id="say-box" aria-label="Replay">
            <span class="say-replay" aria-hidden="true">🔊</span>
            <div class="en" id="en"></div>
            <div class="vi" id="vi"></div>
          </button>
        </div>
        ${r.vis?`<div class="vis">${r.vis}</div>`:""}
        <div id="choices" class="choices"></div>
      </section>
    `;const $=(L,N)=>{const F=e.querySelector("#en"),Z=e.querySelector("#vi"),u=$e(L,N);F&&(F.textContent=u.primary),Z&&(Z.textContent=u.secondary,Z.hidden=!u.secondary)};$(r.en,r.vi),e.querySelector("#say-box").addEventListener("click",()=>{V||(B(),M("pop"),X(U))});const b=e.querySelector("#replay-sfx");b&&b.addEventListener("click",()=>{V||(B(),X(U))});const k=e.querySelector("#choices");r.opts.forEach((L,N)=>{const F=document.createElement("button");F.className="pick"+(r.txt?" txt":"")+(r.num?" num":"")+(r.giant?" giant":"")+(r.svgOpt?" svg-opt":""),F.innerHTML=L,F.addEventListener("click",()=>q(N,F,$,j,D)),k.appendChild(F)}),X(U)}function q(j,D,R,U,$){if(!V)if(j===r.answerIndex){V=!0,T||(E++,r.itemKey&&w.recordItemOutcome(r.itemKey,{correct:!0,labelVi:r.itemLabelVi,labelEn:r.itemLabelEn,gameKey:i})),D.classList.add("correct"),ge(e,"dance"),be(),M("good");const b=w.addStar(1);if(b.length&&m){const N=b[0];m($.toastSticker(N.emoji,U==="en"?N.en:N.vi))}const k=Ai(Nt);R(`${k[0]} ${r.we}`,`${k[1]} ${r.wv}`);const L=d?[[k[1],"vi-VN"],...r.win.filter(([,N])=>N==="sfx"||N.startsWith("vi"))]:re([[k[0],"en-US"],[k[1],"vi-VN"],...r.win],{keepEnglishWord:o});X(L,()=>{const{nextDelayMs:N}=fi();setTimeout(()=>{h++,h<t?A():qi({viewEl:e,gameKey:i,subtitle:s?$.completeSubOk(E,t):$.completeSubDone,correctFirst:E,total:t,onAgain:f,onMenu:x,onCelebrate:_})},N)})}else{!T&&r.itemKey&&w.recordItemOutcome(r.itemKey,{correct:!1,labelVi:r.itemLabelVi,labelEn:r.itemLabelEn,gameKey:i}),T=!0,ui(),M("bad"),ge(e,"tilt");const b=r.nm&&r.nm[r.opts[j]],k=r.nmVi&&r.nmVi[r.opts[j]];if(R(b||"Try again!",k||"Thử lại nhé!"),n){const N=e.querySelector("#choices")?.children[r.answerIndex];N&&N.classList.add("hint")}else D.disabled=!0;const L=[];d||U==="vi"?(k?L.push([k,"vi-VN"]):b&&o&&L.push([b,"en-US"]),L.push(["Thử lại nhé!","vi-VN"])):U==="en"?(b&&L.push([b,"en-US"]),L.push(["Try again!","en-US"])):(b&&L.push([b,"en-US"]),L.push(["Try again!","en-US"])),X(L)}}A()}function st(e,i,t){const a={};return e.forEach(n=>{a[i(n)]=t(n)}),a}function xn({viewEl:e,onMenu:i,onCelebrate:t,onToast:a,getAgeId:n}){const s={viewEl:e,onMenu:i,onCelebrate:t,onToast:a};function o(x){return function(){ne();const m=gi[x]||[],h=new Set;let E=0,r=!1,T=null;const V=G(),A=V==="en"?"⏸️ Pause":"⏸️ Dừng",q=V==="en"?"▶️ Auto":"▶️ Tự chạy";e.innerHTML=`
        <section class="animal-explore">
          <button class="say animal-stage-card" id="dk-stage" aria-label="Chạm để đọc theo"></button>
          <div class="nav">
            <button class="big" id="dk-pv" aria-label="Thẻ trước">◀</button>
            <button class="big" id="dk-sp" aria-label="Đọc lại">🔊</button>
            <button class="big" id="dk-nx" aria-label="Thẻ sau">▶</button>
            <button class="big alt auto-btn" id="dk-auto" aria-label="Tự động đọc">${q}</button>
          </div>
          <div class="animal-grid" id="dk-grid">
            ${m.map((b,k)=>`
              <button class="animal-tile" data-di="${k}" style="background:${b.bg}" aria-label="${b.labelVi}">
                <span class="an-art-sm">${b.art}</span>
                <span class="an-lbl">${G()==="en"?b.labelEn:b.labelVi}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `;const j=e.querySelector("#dk-grid"),D=e.querySelector("#dk-stage"),R=e.querySelector("#dk-auto");function U(){r=!1,clearTimeout(T),R&&(R.textContent=q,R.classList.remove("active"))}function $(b,k=!1){if(!e.contains(D)){U();return}clearTimeout(T),!k&&r&&U(),E=b;const L=m[b],N=G(),F=ie();if(!h.has(b)){if(h.add(b),h.size%4===0){const p=w.addStar(1);p.length&&a&&a(F.toastSticker(p[0].emoji,N==="en"?p[0].en:p[0].vi))}h.size===Math.min(4,m.length)&&w.recordGameResult(`deck_${x}_learn`,{correctFirst:4,total:4}).questCompleted&&a&&a(N==="en"?"🎯 Daily Goal Complete! +3 ⭐":"🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐")}const Z=N==="en"?L.labelEn:L.labelVi,u=N==="both"?`${L.labelEn} • Chạm để đọc theo`:N==="en"?"🔊 Tap the picture to repeat!":"🔊 Bé chạm vào hình để đọc theo nhé!";D.style.background=L.bg,D.innerHTML=`
          <div class="an-stage-art"><span class="b">${L.art}</span></div>
          <div class="en">${Z}</div>
          <div class="vi">${u}</div>
        `,Array.from(j.children).forEach((p,l)=>{p.classList.toggle("active",l===b)}),B(),M("pop"),X(re([[`${L.en}!`,"en-US"],[L.vi,"vi-VN"]]),()=>{r&&e.contains(D)&&(T=setTimeout(()=>{r&&e.contains(D)&&$((E+1)%m.length,!0)},1300))})}j.querySelectorAll("[data-di]").forEach(b=>{b.addEventListener("click",()=>$(parseInt(b.dataset.di,10)))}),D.addEventListener("click",()=>$(E)),e.querySelector("#dk-pv").addEventListener("click",()=>$((E+m.length-1)%m.length)),e.querySelector("#dk-nx").addEventListener("click",()=>$((E+1)%m.length)),e.querySelector("#dk-sp").addEventListener("click",()=>$(E)),R.addEventListener("click",()=>{B(),r?U():(r=!0,R.textContent=A,R.classList.add("active"),$(E,!0))}),$(0)}}function d(x){return function _(){const m=gi[x]||[],E=(typeof n=="function"?n():0)===0,r=E?1:2,T=`deck_${x}_quiz`,V=we(m,q=>`${x}:${q.id}`,T,Math.min(5,m.length)),A=q=>`<span class="giant-animal-wrap" style="background:${q.bg}">${q.art}</span>`;se({...s,gameKey:T,rounds:V.length,hintOnMiss:!0,onAgain:_,buildRound:q=>{const j=V[q],D=ve(j,m,A,r);return{itemKey:`${x}:${j.id}`,itemLabelVi:j.labelVi,itemLabelEn:j.labelEn,en:`Where is the ${j.en}?`,vi:`${j.labelVi} ở đâu nhỉ?`,say:[[`Where is the ${j.en}?`,"en-US"],[`${j.labelVi} ở đâu nhỉ?`,"vi-VN"]],opts:D.opts,answerIndex:D.answerIndex,giant:E,svgOpt:!E,nm:st(m,A,R=>`${R.en}!`),nmVi:st(m,A,R=>R.vi),win:[[`${j.en}!`,"en-US"],[j.vi,"vi-VN"]],we:`${j.labelEn}!`,wv:`${j.labelVi} nè!`}}})}}const f={};return Object.keys(gi).forEach(x=>{f[`deck_${x}_learn`]=o(x),f[`deck_${x}_quiz`]=d(x)}),f}const _i=["#ff6b81","#ff9f43","#10ac84","#2e86de","#8854d0","#ec4899"];function wn(e){return e==="traceVi"?ye.map(i=>({glyph:i.c,titleVi:`${i.label} · ${i.word}`,titleEn:`Trace Vietnamese "${i.c}"`,emoji:i.e,special:!!i.special,speech:()=>[[i.read,"vi-VN"]]})):e==="traceNum"?rt.slice(0,10).map((i,t)=>({glyph:String(t),titleVi:i.labelVi,titleEn:i.labelEn,emoji:"🔢",special:!1,speech:()=>re([[`${i.en}!`,"en-US"],[i.vi,"vi-VN"]])})):Se.map(i=>({glyph:i.c,titleVi:`Chữ ${i.c} · ${i.vi}`,titleEn:`${i.c} for ${i.en}`,emoji:i.e,special:!1,speech:()=>re([[`${i.c}!`,"en-US"],[i.fx,"en-US"],[i.vi,"vi-VN"]])}))}function _n({viewEl:e,onCelebrate:i,onToast:t}){function a(n){ne();const s=wn(n),o=new Set;let d=0,f=!1;const _=G()==="en"?"✍️ Drag your finger along the dotted lines!":"✍️ Bé dùng ngón tay tô theo nét đứt nhé!";e.innerHTML=`
      <section class="trace-screen">
        <div class="trace-head">
          <div class="trace-title" id="tr-title"></div>
          <div class="trace-sub">${_}</div>
        </div>

        <div class="trace-pad-wrap">
          <canvas id="tr-canvas" class="trace-canvas" width="320" height="320"></canvas>
          <div class="trace-done-badge" id="tr-badge" hidden>🎉 Tuyệt vời!</div>
        </div>

        <div class="trace-meter">
          <div class="trace-meter-bar"><i id="tr-bar" style="width:0%"></i></div>
          <span id="tr-pct">0%</span>
        </div>

        <div class="nav trace-nav">
          <button class="big" id="tr-pv" aria-label="Trước">◀</button>
          <button class="big alt" id="tr-clear" aria-label="Tô lại">🧹</button>
          <button class="big" id="tr-sp" aria-label="Nghe lại">🔊</button>
          <button class="big" id="tr-nx" aria-label="Tiếp theo">▶</button>
        </div>

        <div class="grid trace-grid ${n==="traceVi"?"vi-grid":""}" id="tr-grid"></div>
      </section>
    `;const m=e.querySelector("#tr-canvas"),h=m.getContext("2d"),E=e.querySelector("#tr-title"),r=e.querySelector("#tr-bar"),T=e.querySelector("#tr-pct"),V=e.querySelector("#tr-badge"),A=e.querySelector("#tr-grid"),q=320,j=Math.min(window.devicePixelRatio||1,2);m.width=q*j,m.height=q*j,h.scale(j,j);const D=document.createElement("canvas");D.width=q,D.height=q;const R=D.getContext("2d",{willReadFrequently:!0});let U=[],$=[],b=null,k=!1,L=_i[0];s.forEach((v,S)=>{const C=document.createElement("button");C.className="lt"+(v.special?" special":""),C.textContent=v.glyph,C.addEventListener("click",()=>p(S)),A.appendChild(C)});function N(v){R.clearRect(0,0,q,q),R.fillStyle="#000",R.textAlign="center",R.textBaseline="middle",R.font='900 208px ui-rounded, "SF Pro Rounded", "Nunito", "Segoe UI", sans-serif',R.fillText(v,q/2,q/2+12);const S=R.getImageData(0,0,q,q).data,C=[],P=16;for(let H=16;H<q-16;H+=P)for(let O=16;O<q-16;O+=P)S[(H*q+O)*4+3]>120&&C.push({x:O,y:H,hit:!1});return C}function F(){h.clearRect(0,0,q,q),h.save(),h.strokeStyle="rgba(59, 130, 246, 0.16)",h.lineWidth=1.5,h.setLineDash([6,6]),[76,162,248].forEach(S=>{h.beginPath(),h.moveTo(18,S),h.lineTo(q-18,S),h.stroke()}),h.restore();const v=s[d].glyph;if(h.save(),h.textAlign="center",h.textBaseline="middle",h.font='900 208px ui-rounded, "SF Pro Rounded", "Nunito", "Segoe UI", sans-serif',h.fillStyle=k?L:"rgba(148, 163, 184, 0.18)",h.fillText(v,q/2,q/2+12),k||(h.strokeStyle="rgba(100, 116, 139, 0.45)",h.lineWidth=3,h.setLineDash([7,6]),h.strokeText(v,q/2,q/2+12)),h.restore(),!k){h.save(),h.strokeStyle=L,h.lineWidth=24,h.lineCap="round",h.lineJoin="round",$.forEach(C=>{if(C.length<2){C.length===1&&(h.fillStyle=L,h.beginPath(),h.arc(C[0].x,C[0].y,12,0,Math.PI*2),h.fill());return}h.beginPath(),h.moveTo(C[0].x,C[0].y);for(let P=1;P<C.length;P++)h.lineTo(C[P].x,C[P].y);h.stroke()}),h.restore();const S=U.find(C=>!C.hit);S&&(h.save(),h.fillStyle="rgba(250, 204, 21, 0.42)",h.beginPath(),h.arc(S.x,S.y,18,0,Math.PI*2),h.fill(),h.fillStyle="#f59e0b",h.beginPath(),h.arc(S.x,S.y,9,0,Math.PI*2),h.fill(),h.fillStyle="#fff",h.beginPath(),h.arc(S.x,S.y,3.5,0,Math.PI*2),h.fill(),h.restore())}}function Z(){const v=U.length||1,S=U.filter(P=>P.hit).length,C=k?100:Math.min(100,Math.round(S/(v*.78)*100));if(r.style.width=`${C}%`,T.textContent=`${C}%`,!k&&S>=v*.78){k=!0,b=null,r.style.width="100%",T.textContent="100%",V.textContent=G()==="en"?"🎉 Awesome!":"🎉 Bé tô đẹp quá!",V.hidden=!1,F(),be(),M("good"),typeof i=="function"&&i();const P=s[d];if(!o.has(d)){o.add(d);const H=w.addStar(1);if(H.length&&t){const O=ie(),W=G();t(O.toastSticker(H[0].emoji,W==="en"?H[0].en:H[0].vi))}!f&&o.size>=3&&(f=!0,w.recordGameResult(n,{correctFirst:3,total:3}).questCompleted&&t&&t(G()==="en"?"🎯 Daily Goal Complete! +3 ⭐":"🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐"))}u(),X(P.speech())}}function u(){Array.from(A.children).forEach((v,S)=>{v.classList.toggle("on",S===d),v.classList.toggle("seen",o.has(S))})}function p(v,S=!0){d=v;const C=s[d];L=_i[d%_i.length],k=!1,$=[],b=null,V.hidden=!0,U=N(C.glyph);const P=G();E.textContent=`${C.emoji} ${P==="en"?C.titleEn:C.titleVi}`,r.style.width="0%",T.textContent="0%",u(),F(),S&&(B(),M("pop"),X(C.speech()))}function l(v){const S=m.getBoundingClientRect();return{x:(v.clientX-S.left)/S.width*q,y:(v.clientY-S.top)/S.height*q}}function c(v){return U.some(S=>{const C=S.x-v.x,P=S.y-v.y;return C*C+P*P<=1156})}function y(v){let S=!1;U.forEach(C=>{if(!C.hit){const P=C.x-v.x,H=C.y-v.y;P*P+H*H<=784&&(C.hit=!0,S=!0)}}),S&&Z()}m.addEventListener("pointerdown",v=>{if(k)return;v.preventDefault();try{m.setPointerCapture(v.pointerId)}catch{}const S=l(v);c(S)&&(b=[S],$.push(b),y(S),F())}),m.addEventListener("pointermove",v=>{if(!b||k)return;v.preventDefault();const S=l(v);c(S)?(b.push(S),y(S),F()):b=null});const g=()=>{b=null};m.addEventListener("pointerup",g),m.addEventListener("pointercancel",g),e.querySelector("#tr-pv").addEventListener("click",()=>p((d+s.length-1)%s.length)),e.querySelector("#tr-nx").addEventListener("click",()=>p((d+1)%s.length)),e.querySelector("#tr-sp").addEventListener("click",()=>{B(),X(s[d].speech())}),e.querySelector("#tr-clear").addEventListener("click",()=>{B(),M("pop"),p(d,!1)}),p(0,!0)}return{traceVi:()=>a("traceVi"),traceNum:()=>a("traceNum"),traceEn:()=>a("traceEn")}}function oe(e,i,t){const a={};return e.forEach(n=>{a[i(n)]=t(n)}),a}function Si(e){return`<svg class="shape-svg" viewBox="0 0 100 100" aria-label="${e.vi}"><circle cx="50" cy="50" r="38" fill="${e.hex}" stroke="${e.stroke}" stroke-width="5"/><ellipse cx="38" cy="36" rx="10" ry="6" fill="#fff" opacity="0.35" transform="rotate(-25 38 36)"/></svg>`}function Sn({viewEl:e,onMenu:i,onCelebrate:t,onToast:a,getAgeId:n}){const s={viewEl:e,onMenu:i,onCelebrate:t,onToast:a},o=xn({viewEl:e,onMenu:i,onCelebrate:t,onToast:a,getAgeId:n}),d=_n({viewEl:e,onCelebrate:t,onToast:a});function f(){ne();const u=new Set;let p=0,l=!1,c=null;const y=G(),g=y==="en"?"⏸️ Pause":"⏸️ Dừng",v=y==="en"?"▶️ Auto":"▶️ Tự chạy";e.innerHTML=`
      <section class="animal-explore">
        <button class="say animal-stage-card" id="an-stage" aria-label="Chạm để nghe lại"></button>
        <div class="nav">
          <button class="big" id="an-pv" aria-label="Con vật trước">◀</button>
          <button class="big" id="an-sp" aria-label="Nghe lại">🔊</button>
          <button class="big" id="an-nx" aria-label="Con vật sau">▶</button>
          <button class="big alt auto-btn" id="an-auto" aria-label="Tự động chạy">${v}</button>
        </div>
        <div class="animal-grid" id="an-grid">
          ${le.map((W,Y)=>`
            <button class="animal-tile" data-ai="${Y}" style="background:${W.bg}" aria-label="${z(W.vi)}">
              <span class="an-art-sm">${ni[W.id]}</span>
              <span class="an-lbl">${G()==="en"?W.labelEn:W.labelVi}</span>
            </button>
          `).join("")}
        </div>
      </section>
    `;const S=e.querySelector("#an-grid"),C=e.querySelector("#an-stage"),P=e.querySelector("#an-auto");function H(){l=!1,clearTimeout(c),P&&(P.textContent=v,P.classList.remove("active"))}function O(W,Y=!1){if(!e.contains(C)){H();return}clearTimeout(c),!Y&&l&&H(),p=W;const K=le[W],J=G(),Be=ie();if(!u.has(W)){if(u.add(W),u.size%4===0){const he=w.addStar(1);he.length&&a&&a(Be.toastSticker(he[0].emoji,J==="en"?he[0].en:he[0].vi))}u.size===4&&w.recordGameResult("animalExplore",{correctFirst:4,total:4}).questCompleted&&a&&a(J==="en"?"🎯 Daily Goal Complete! +3 ⭐":"🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐")}const ce=J==="en"?K.labelEn:K.labelVi,ke=J==="both"?`${K.labelEn} • Chạm để nghe lại`:J==="en"?"🔊 Tap to hear the animal again!":"🔊 Bé chạm vào hình để nghe lại nhé!";C.style.background=K.bg,C.innerHTML=`
        <div class="an-stage-art"><span class="b">${ni[K.id]}</span></div>
        <div class="en">${ce}</div>
        <div class="vi">${ke}</div>
      `,Array.from(S.children).forEach((he,Le)=>{he.classList.toggle("active",Le===W)}),B(),X(re([[`__sfx:${K.id}`,"sfx"],[K.exploreEn,"en-US"],[K.exploreVi,"vi-VN"]]),()=>{l&&e.contains(C)&&(c=setTimeout(()=>{l&&e.contains(C)&&O((p+1)%le.length,!0)},1400))})}S.querySelectorAll("[data-ai]").forEach(W=>{W.addEventListener("click",()=>O(parseInt(W.dataset.ai,10)))}),C.addEventListener("click",()=>O(p)),e.querySelector("#an-pv").addEventListener("click",()=>O((p+le.length-1)%le.length)),e.querySelector("#an-nx").addEventListener("click",()=>O((p+1)%le.length)),e.querySelector("#an-sp").addEventListener("click",()=>O(p)),P.addEventListener("click",()=>{B(),l?H():(l=!0,P.textContent=g,P.classList.add("active"),O(p,!0))}),O(0)}function x(){const u=we(le,l=>`animal:${l.id}`,"animalFind",5),p=l=>`<span class="giant-animal-wrap" style="background:${l.bg}">${ni[l.id]}</span>`;se({...s,gameKey:"animalFind",rounds:u.length,hintOnMiss:!0,onAgain:x,buildRound:l=>{const c=u[l],y=ve(c,le,p,1);return{itemKey:`animal:${c.id}`,itemLabelVi:c.labelVi,itemLabelEn:c.labelEn,en:c.findEn,vi:c.findVi,say:[[c.findEn,"en-US"],[c.findVi,"vi-VN"]],opts:y.opts,answerIndex:y.answerIndex,giant:!0,nm:oe(le,p,g=>g.exploreEn),nmVi:oe(le,p,g=>g.exploreVi),win:[[`__sfx:${c.id}`,"sfx"],[c.exploreEn,"en-US"],[c.exploreVi,"vi-VN"]],we:`${c.labelEn}! ${c.e}`,wv:`${c.labelVi} nè! ${c.e}`}}})}function _(){const u=we(le,l=>`animalSnd:${l.id}`,"animalSound",5),p=l=>`<span class="giant-animal-wrap" style="background:${l.bg}">${ni[l.id]}</span>`;se({...s,gameKey:"animalSound",rounds:u.length,hintOnMiss:!0,onAgain:_,buildRound:l=>{const c=u[l],y=ve(c,le,p,1),g=G()==="en"?"🔊 Tap to hear the sound again!":"🔊 Chạm để nghe lại tiếng kêu!";return{itemKey:`animalSnd:${c.id}`,itemLabelVi:`Tiếng kêu: ${c.labelVi}`,itemLabelEn:`Sound: ${c.labelEn}`,vis:`<button type="button" class="sound-bubble" id="replay-sfx">${g}</button>`,en:c.whoEn,vi:c.whoVi,say:[[`__sfx:${c.id}`,"sfx"],[c.whoEn,"en-US"],[c.whoVi,"vi-VN"]],opts:y.opts,answerIndex:y.answerIndex,giant:!0,nm:oe(le,p,v=>v.exploreEn),nmVi:oe(le,p,v=>v.exploreVi),win:[[`__sfx:${c.id}`,"sfx"],[c.exploreEn,"en-US"],[c.exploreVi,"vi-VN"]],we:`${c.labelEn}! ${c.e}`,wv:`${c.labelVi} nè! ${c.e}`}}})}function m(){ne();let u=0;const p=new Set;let l=!1,c=null;const y=G()==="en"?"⏸️ Pause":"⏸️ Dừng",g=G()==="en"?"▶️ Auto":"▶️ Tự chạy";e.innerHTML=`
      <section class="learn-layout">
        <div class="learn-left">
          <button class="say learn-card" id="card" aria-label="Chạm để nghe lại"></button>
          <div class="nav">
            <button class="big" id="pv" aria-label="Chữ trước">◀</button>
            <button class="big" id="sp" aria-label="Nghe lại">🔊</button>
            <button class="big" id="nx" aria-label="Chữ sau">▶</button>
            <button class="big alt auto-btn" id="vi-auto" aria-label="Tự chạy">${g}</button>
          </div>
        </div>
        <div class="learn-right">
          <div class="grid vi-grid" id="letter-grid"></div>
          <div class="vi-legend"><span class="legend-dot"></span> 7 chữ đặc trưng Tiếng Việt: Ă, Â, Đ, Ê, Ô, Ơ, Ư</div>
        </div>
      </section>
    `;const v=e.querySelector("#letter-grid"),S=e.querySelector("#card"),C=e.querySelector("#vi-auto");ye.forEach((O,W)=>{const Y=document.createElement("button");Y.className="lt"+(O.special?" special":""),Y.textContent=O.c,Y.addEventListener("click",()=>H(W)),v.appendChild(Y)});function P(){l=!1,clearTimeout(c),C&&(C.textContent=g,C.classList.remove("active"))}function H(O,W=!1){if(!e.contains(S)){P();return}clearTimeout(c),!W&&l&&P(),u=O;const Y=ye[O];p.has(O)||(p.add(O),p.size===6&&w.recordGameResult("learnVi",{correctFirst:6,total:6}).questCompleted&&a&&a(G()==="en"?"🎯 Daily Goal Complete! +3 ⭐":"🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐")),S.innerHTML=`
        <div class="L">${Y.c} ${Y.low}</div>
        <div class="E"><span class="b">${Y.e}</span></div>
        <div class="en">${Y.label}</div>
        <div class="vi">${z(Y.word)}</div>
      `,Array.from(v.children).forEach((K,J)=>{K.classList.toggle("on",J===O),K.classList.toggle("seen",p.has(J))}),B(),M("pop"),X([[Y.read,"vi-VN"]],()=>{l&&e.contains(S)&&(c=setTimeout(()=>{l&&e.contains(S)&&H((u+1)%ye.length,!0)},1250))})}e.querySelector("#pv").addEventListener("click",()=>H((u+ye.length-1)%ye.length)),e.querySelector("#nx").addEventListener("click",()=>H((u+1)%ye.length)),e.querySelector("#sp").addEventListener("click",()=>H(u)),S.addEventListener("click",()=>H(u)),C.addEventListener("click",()=>{B(),l?P():(l=!0,C.textContent=y,C.classList.add("active"),H(u,!0))}),H(0)}function h(){const u=we(ye,p=>`viLetter:${p.c}`,"findVi",6);se({...s,gameKey:"findVi",rounds:u.length,hintOnMiss:!0,forceVietnamese:!0,onAgain:h,buildRound:p=>{const l=u[p],c=ae([l.c,...l.conf.slice(0,2)]);return{itemKey:`viLetter:${l.c}`,itemLabelVi:l.label,itemLabelEn:`Letter ${l.c}`,en:"Listen & find the Vietnamese letter!",vi:"Bé nghe và chạm vào chữ đúng nhé!",say:[[`${l.call} đâu nhỉ?`,"vi-VN"]],opts:c,answerIndex:c.indexOf(l.c),nm:oe(ye,y=>y.c,y=>y.call),nmVi:oe(ye,y=>y.c,y=>y.call),win:[[l.read,"vi-VN"]],we:`${l.c}  ${l.e}`,wv:`${l.label} · ${z(l.word)} ${l.e}`}}})}function E(){const u=we(yn,p=>`syl:${p.id}`,"ghepVan",6);se({...s,gameKey:"ghepVan",rounds:u.length,hintOnMiss:!0,forceVietnamese:!0,onAgain:E,buildRound:p=>{const l=u[p],c=ae([l.rime,...l.wrongs]);return{itemKey:`syl:${l.id}`,itemLabelVi:`Ghép vần: ${l.word}`,itemLabelEn:`Syllable: ${l.word}`,vis:`
            <div class="spell-emo">${l.e}</div>
            <div class="syl-eq">
              <span class="syl-part">${l.onset}</span>
              <span class="syl-plus">+</span>
              <span class="syl-blank">?</span>
            </div>
          `,en:"Blend the syllable!",vi:"Nghe và ghép vần đúng nhé!",say:[[`Ghép vần từ ${l.full} nhé!`,"vi-VN"]],opts:c,answerIndex:c.indexOf(l.rime),num:!0,win:[[l.spell,"vi-VN"]],we:`${l.onset} + ${l.rime} = ${l.word}!`,wv:`${l.onset} + ${l.rime} = ${l.word} (${l.full})`}}})}function r(){const u=we(kn,p=>`tone:${p.id}`,"dauThanh",6);se({...s,gameKey:"dauThanh",rounds:u.length,hintOnMiss:!0,forceVietnamese:!0,onAgain:r,buildRound:p=>{const l=u[p],c=ae([l.word,...l.wrongs]);return{itemKey:`tone:${l.id}`,itemLabelVi:`${z(l.word)} (${l.toneName})`,itemLabelEn:`Tone: ${l.word}`,vis:`<div class="wordpic-emo">${l.e}</div>`,en:"Listen & choose the right tone!",vi:"Nghe và chọn từ viết đúng dấu nhé!",say:[[`Từ nào viết đúng: ${l.full}?`,"vi-VN"]],opts:c,answerIndex:c.indexOf(l.word),txt:!0,win:[[`${z(l.full)}, ${l.toneName}.`,"vi-VN"]],we:`${l.word} (${l.toneName})`,wv:`${z(l.word)} · ${l.toneName}`}}})}function T(){ne();let u=0;const p=new Set;e.innerHTML=`
      <section class="learn-layout">
        <div class="learn-left">
          <button class="say learn-card" id="card" aria-label="Replay"></button>
          <div class="nav">
            <button class="big" id="pv" aria-label="Previous">◀</button>
            <button class="big" id="sp" aria-label="Replay">🔊</button>
            <button class="big" id="nx" aria-label="Next">▶</button>
          </div>
        </div>
        <div class="learn-right">
          <div class="grid" id="letter-grid"></div>
        </div>
      </section>
    `;const l=e.querySelector("#letter-grid");Se.forEach((y,g)=>{const v=document.createElement("button");v.className="lt",v.textContent=y.c,v.addEventListener("click",()=>c(g)),l.appendChild(v)});function c(y){u=y;const g=Se[y],v=G();p.has(y)||(p.add(y),p.size===5&&w.recordGameResult("learn",{correctFirst:5,total:5})),e.querySelector("#card").innerHTML=`
        <div class="L">${g.c} ${g.c.toLowerCase()}</div>
        <div class="E"><span class="b">${g.e}</span></div>
        <div class="en">${v==="vi"?z(g.vi):g.ph}</div>
        ${v==="en"?"":`<div class="vi">${v==="vi"?g.ph:g.vi}</div>`}
      `,Array.from(l.children).forEach((C,P)=>{C.classList.toggle("on",P===y),C.classList.toggle("seen",p.has(P))}),B(),M("pop");const S=v==="en"?[[`${g.c}!`,"en-US"],[g.fx,"en-US"]]:v==="vi"?[[`${g.c}!`,"en-US"],[g.vi,"vi-VN"]]:[[`${g.c}!`,"en-US"],[g.fx,"en-US"],[g.vi,"vi-VN"]];X(S)}e.querySelector("#pv").addEventListener("click",()=>c((u+25)%26)),e.querySelector("#nx").addEventListener("click",()=>c((u+1)%26)),e.querySelector("#sp").addEventListener("click",()=>c(u)),e.querySelector("#card").addEventListener("click",()=>c(u)),c(0)}function V(){const u=we(Se,l=>`abc:${l.c}`,"find",5),p=G();se({...s,gameKey:"find",rounds:5,hintOnMiss:!0,keepEnglishWord:!0,onAgain:V,buildRound:l=>{const c=u[l],y=ve(c,Se,g=>g.c);return{itemKey:`abc:${c.c}`,itemLabelVi:`ABC: ${c.c}`,itemLabelEn:`ABC: ${c.c}`,en:`Where is the letter ${c.c}?`,vi:`Tìm chữ cái tiếng Anh "${c.c}" nhé!`,say:p==="vi"?[["Tìm chữ cái tiếng Anh này nhé!","vi-VN"],[`${c.c}!`,"en-US"]]:[["Where is the letter","en-US"],[`${c.c}!`,"en-US"]],opts:y.opts,answerIndex:y.answerIndex,nm:oe(Se,g=>g.c,g=>`${g.c}!`),nmVi:oe(Se,g=>g.c,g=>""),win:[[c.fx,"en-US"],[c.vi,"vi-VN"]],we:`${c.c}  ${c.e}`,wv:`${c.c} · ${c.vi}`}}})}function A(){const u=ae(bi).slice(0,5),p=ie();se({...s,gameKey:"picnic",rounds:5,hintOnMiss:!0,onAgain:A,buildRound:l=>{const c=u[l],y=ve(c,u,g=>g.e);return{vis:`<div id="basket"><small>${p.picnicBasket}</small>${u.slice(0,l).map(g=>g.e).join(" ")||"🧺"}</div>`,en:`Where is the ${c.en}?`,vi:`${z(c.vi)} đâu nhỉ?`,say:[[`Where is the ${c.en}?`,"en-US"],[`${c.vi} đâu nhỉ?`,"vi-VN"]],opts:y.opts,answerIndex:y.answerIndex,nm:oe(bi,g=>g.e,g=>g.en),nmVi:oe(bi,g=>g.e,g=>g.vi),win:[[`${c.en}!`,"en-US"],[c.vi,"vi-VN"]],we:`${c.en}!  ${c.e}`,wv:`${z(c.vi)} ${c.e}`}}})}function q(){se({...s,gameKey:"count",rounds:6,hintOnMiss:!0,onAgain:q,buildRound:()=>{const u=1+Q(10),p=Ai(["🍎","⭐","🐟","🚗","🌸","🐶","🦋"]),l=wi(u,{min:1,max:12});return{vis:`<div class="count-items">${(p+" ").repeat(u).trim()}</div>`,en:"How many?",vi:"Có mấy cái nhỉ?",say:[["How many? Let’s count!","en-US"],["Có mấy cái nhỉ? Bé đếm nào!","vi-VN"]],opts:l.opts,answerIndex:l.answerIndex,num:!0,win:[[`${u}!`,"en-US"],[`có ${u}`,"vi-VN"]],we:`${u}!`,wv:`Có ${u}`}}})}function j(){const u=typeof n=="function"&&n()===0,p=we(ze,l=>`color:${l.en}`,"color",u?5:6);se({...s,gameKey:"color",rounds:p.length,hintOnMiss:!0,onAgain:j,buildRound:l=>{const c=p[l],y=ve(c,ze,g=>Si(g),u?1:2);return{itemKey:`color:${c.en}`,itemLabelVi:`Màu ${c.vi}`,itemLabelEn:z(c.en),en:`Where is the ${c.en} one?`,vi:`Màu ${c.vi} đâu nhỉ?`,say:[[`Where is the ${c.en} one?`,"en-US"],[`Màu ${c.vi} đâu nhỉ?`,"vi-VN"]],opts:y.opts,answerIndex:y.answerIndex,giant:u,svgOpt:!u,nm:oe(ze,g=>Si(g),g=>g.en),nmVi:oe(ze,g=>Si(g),g=>`Màu ${g.vi}`),win:[[`${c.en}!`,"en-US"],[`màu ${c.vi}`,"vi-VN"]],we:`${z(c.en)}!`,wv:`Màu ${c.vi}`}}})}function D(){const u=we(Ze,p=>`shape:${p.en}`,"shape",6);se({...s,gameKey:"shape",rounds:6,hintOnMiss:!0,onAgain:D,buildRound:p=>{const l=u[p],c=ve(l,Ze,y=>y.svg);return{itemKey:`shape:${l.en}`,itemLabelVi:z(l.vi),itemLabelEn:z(l.en),en:`Where is the ${l.en}?`,vi:`${z(l.vi)} đâu nhỉ?`,say:[[`Where is the ${l.en}?`,"en-US"],[`${l.vi} đâu nhỉ?`,"vi-VN"]],opts:c.opts,answerIndex:c.answerIndex,svgOpt:!0,nm:oe(Ze,y=>y.svg,y=>y.en),nmVi:oe(Ze,y=>y.svg,y=>y.vi),win:[[`${l.en}!`,"en-US"],[l.vi,"vi-VN"]],we:`${z(l.en)}!`,wv:z(l.vi)}}})}function R(u,p){ne();const l=ie(),c=G(),y=ae(jt).slice(0,u),g=ae(y.flatMap((K,J)=>[{uid:J*2,...K},{uid:J*2+1,...K}]));let v=[],S=new Set,C=0,P=!1;const H=$e("Match the pairs!",l.memoryHint(0,u));e.innerHTML=`
      <section class="game-stage">
        <div class="stage-head">
          ${_e("happy","sm")}
          <div class="say">
            <div class="en" id="mem-en">${H.primary}</div>
            <div class="vi" id="mem-vi" ${H.secondary?"":"hidden"}>${H.secondary}</div>
          </div>
        </div>
        <div class="mem-grid" id="mem-grid">
          ${g.map((K,J)=>`
              <button class="mem-card" data-idx="${J}" aria-label="${J+1}">
                <span class="mem-front">❓</span>
                <span class="mem-back">${K.e}</span>
              </button>
            `).join("")}
        </div>
      </section>
    `,X(re([["Match the pairs!","en-US"],["Lật 2 thẻ giống nhau nhé!","vi-VN"]]));const O=Array.from(e.querySelectorAll(".mem-card")),W=e.querySelector("#mem-en"),Y=e.querySelector("#mem-vi");O.forEach((K,J)=>{K.addEventListener("click",()=>{if(P)return;const Be=g[J];if(!(S.has(Be.id)||v.some(ce=>ce.idx===J))&&(B(),M("flip"),K.classList.add("open"),v.push({idx:J,btn:K,card:Be}),v.length===2)){C++,P=!0;const[ce,ke]=v;if(ce.card.id===ke.card.id){S.add(ce.card.id),ce.btn.classList.add("matched"),ke.btn.classList.add("matched"),ge(e,"dance"),be(),M("good");const he=w.addStar(1);if(he.length&&a){const fe=he[0];a(l.toastSticker(fe.emoji,c==="en"?fe.en:fe.vi))}const Le=$e(`${z(ce.card.en)}! ${ce.card.e} (${S.size}/${u})`,`${z(ce.card.vi)} ${ce.card.e} (${S.size}/${u})`);W.textContent=Le.primary,Y.textContent=Le.secondary,Y.hidden=!Le.secondary,v=[],X(re([[`${ce.card.en}!`,"en-US"],[ce.card.vi,"vi-VN"]]),()=>{if(P=!1,S.size===u){const fe=C<=u+2?u:Math.max(1,u-1);qi({viewEl:e,gameKey:p,emoji:"🧠",subtitle:l.memoryWin(u,C),correctFirst:fe,total:u,onAgain:()=>R(u,p),onMenu:i,onCelebrate:t})}})}else M("bad"),ge(e,"tilt"),setTimeout(()=>{ce.btn.classList.remove("open"),ke.btn.classList.remove("open"),v=[],P=!1},720)}})})}function U({minLen:u,maxLen:p,count:l,gameKey:c}){ne();const y=ie(),g=G(),v=ei.filter(O=>new RegExp(`^[a-z]{${u},${p}}$`).test(O.en)),S=ae(v).slice(0,l);let C=0,P=0;function H(){const O=S[C],W=O.en.toUpperCase();let Y=0,K=!1;const J=W.split("").map(()=>"_"),Be=ae("AEIOUSTMNPRBCDLKH".split("").filter(fe=>!W.includes(fe))).slice(0,2),ce=ae([...W.split(""),...Be]),ke=$e("Spell the word!",`Ghép chữ tiếng Anh: ${O.vi}`);e.innerHTML=`
        <section class="game-stage">
          ${bt(S.length,C)}
          <div class="stage-head">
            ${_e("happy","sm")}
            <button class="say say-btn" id="sp-replay" aria-label="Replay">
              <span class="say-replay" aria-hidden="true">🔊</span>
              <div class="en" id="en">${ke.primary}</div>
              <div class="vi" id="vi" ${ke.secondary?"":"hidden"}>${ke.secondary}</div>
            </button>
          </div>
          <div class="vis">
            <div class="spell-emo">${O.e}</div>
            <div class="bigt spell-slots" id="sl"></div>
          </div>
          <div id="choices" class="choices"></div>
        </section>
      `;const he=()=>{e.querySelector("#sl").textContent=J.join(" ")};he(),e.querySelector("#sp-replay").addEventListener("click",()=>{B(),X(re([[O.en,"en-US"],[O.vi,"vi-VN"]],{keepEnglishWord:!0}))});const Le=e.querySelector("#choices");ce.forEach(fe=>{const Ve=document.createElement("button");Ve.className="pick sp",Ve.textContent=fe,Ve.addEventListener("click",()=>{if(!Ve.disabled)if(fe===W[Y])if(J[Y]=fe,Y++,he(),Ve.disabled=!0,Ve.classList.add("correct"),B(),M("pop"),Y===W.length){K||P++,ge(e,"dance"),be(),M("good");const Pe=w.addStar(1);if(Pe.length&&a){const mi=Pe[0];a(y.toastSticker(mi.emoji,g==="en"?mi.en:mi.vi))}const je=$e(`${z(O.en)}!`,`${z(O.en)} · ${z(O.vi)}`);e.querySelector("#en").textContent=je.primary;const Gi=e.querySelector("#vi");Gi.textContent=je.secondary,Gi.hidden=!je.secondary,X(re([[`${O.en}!`,"en-US"],[O.vi,"vi-VN"]],{keepEnglishWord:!0}),()=>{C++,C<S.length?H():qi({viewEl:e,gameKey:c,emoji:"🔠",subtitle:y.spellWin(S.length),correctFirst:P,total:S.length,onAgain:()=>U({minLen:u,maxLen:p,count:l,gameKey:c}),onMenu:i,onCelebrate:t})})}else tt(fe,"en-US");else{K=!0,ui(),M("bad"),ge(e,"tilt");const Pe=$e("Try again!",y.tryAgainSpell);e.querySelector("#en").textContent=Pe.primary;const je=e.querySelector("#vi");je.textContent=Pe.secondary,je.hidden=!Pe.secondary,tt(fe,"en-US")}}),Le.appendChild(Ve)}),X(g==="en"?[["Spell the word!","en-US"],[O.en,"en-US"]]:g==="vi"?[["Ghép chữ thành từ nhé!","vi-VN"],[O.vi,"vi-VN"]]:[["Spell the word!","en-US"],[O.vi,"vi-VN"]])}H()}function $(){const u=G(),p=ae(ei).slice(0,6);se({...s,gameKey:"wordpic",rounds:6,hintOnMiss:!0,keepEnglishWord:u!=="vi",onAgain:$,buildRound:l=>{const c=p[l],y=ve(c,ei,g=>u==="vi"?z(g.vi):g.en);return{vis:`<div class="wordpic-emo">${c.e}</div>`,en:"What is this?",vi:"Đây là gì nhỉ?",say:[["What is this?","en-US"],["Đây là gì nhỉ?","vi-VN"]],opts:y.opts,answerIndex:y.answerIndex,txt:!0,win:[[`${c.en}!`,"en-US"],[c.vi,"vi-VN"]],we:`${z(c.en)}!`,wv:z(c.vi)}}})}function b(u,p,l,c,y){const g=wi(y,{min:0});return{vis:`${u?`<div class="math-vis">${u}</div>`:""}<div class="bigt">${p} = ?</div>`,en:"Calculate!",vi:"Bằng mấy nhỉ?",say:[[`What is ${c}?`,"en-US"],[`${l} bằng mấy?`,"vi-VN"]],opts:g.opts,answerIndex:g.answerIndex,num:!0,win:[[String(y),"en-US"],[String(y),"vi-VN"]],we:`${p} = ${y}`,wv:`${p} = ${y}`}}function k(){se({...s,gameKey:"add10",rounds:6,hintOnMiss:!0,onAgain:k,buildRound:()=>{const u=Ai(["🍎","🐟","🌸","⭐"]);if(Q(2)){const g=1+Q(5),v=1+Q(5);return b(`${u.repeat(g)} <span class="op">+</span> ${u.repeat(v)}`,`${g} + ${v}`,`${g} cộng ${v}`,`${g} plus ${v}`,g+v)}const p=2+Q(8),l=1+Q(p-1),c=u.repeat(p-l),y=Array.from({length:l},()=>`<span class="crossed">${u}</span>`).join("");return b(`${c}${y}`,`${p} − ${l}`,`${p} trừ ${l}`,`${p} minus ${l}`,p-l)}})}function L(){se({...s,gameKey:"math2",rounds:8,hintOnMiss:!1,showScore:!0,onAgain:L,buildRound:()=>{const u=Q(3);if(u===0){const c=10+Q(41),y=10+Q(90-c);return b("",`${c} + ${y}`,`${c} cộng ${y}`,`${c} plus ${y}`,c+y)}if(u===1){const c=30+Q(70),y=10+Q(c-19);return b("",`${c} − ${y}`,`${c} trừ ${y}`,`${c} minus ${y}`,c-y)}const p=2+Q(9),l=2+Q(9);return b("",`${p} × ${l}`,`${p} nhân ${l}`,`${p} times ${l}`,p*l)}})}function N(){se({...s,gameKey:"math3",rounds:8,hintOnMiss:!1,showScore:!0,onAgain:N,buildRound:()=>{const u=Q(3);if(u===0){const y=6+Q(7),g=6+Q(7);return b("",`${y} × ${g}`,`${y} nhân ${g}`,`${y} times ${g}`,y*g)}if(u===1){const y=2+Q(11),g=2+Q(11),v=y*g;return b("",`${v} ÷ ${y}`,`${v} chia ${y}`,`${v} divided by ${y}`,g)}const p=1+Q(9),l=1+Q(9),c=2+Q(8);return b("",`(${p} + ${l}) × ${c}`,`mở ngoặc ${p} cộng ${l}, đóng ngoặc, nhân ${c}`,`${p} plus ${l}, times ${c}`,(p+l)*c)}})}function F(u,p){se({...s,gameKey:p,rounds:8,hintOnMiss:!1,showScore:!0,onAgain:()=>F(u,p),buildRound:()=>{const l=u?Q(4):0;let c;if(l===0){const g=u?5+Q(20):1+Q(10),v=u?4+Q(9):2+Q(4);c=[0,1,2,3,4].map(S=>g+v*S)}else if(l===1){const g=1+Q(3),v=2+Q(2);c=[0,1,2,3,4].map(S=>g*Math.pow(v,S))}else if(l===2){const g=2+Q(5);c=[0,1,2,3,4].map(v=>(g+v)*(g+v))}else for(c=[1+Q(3),2+Q(3)];c.length<5;)c.push(c[c.length-1]+c[c.length-2]);const y=wi(c[4],{min:1});return{vis:`<div class="bigt pattern-seq">${c.slice(0,4).join(", ")}, ?</div>`,en:"What comes next?",vi:"Số tiếp theo là số nào?",say:[["What comes next?","en-US"],["Số tiếp theo là số nào?","vi-VN"]],opts:y.opts,answerIndex:y.answerIndex,num:!0,win:[[String(c[4]),"en-US"],[String(c[4]),"vi-VN"]],we:`Next is ${c[4]}!`,wv:`Số tiếp theo là ${c[4]}`}}})}function Z(u,p,l=!1){const c=G(),y=ae(u).slice(0,8);se({...s,gameKey:p,rounds:8,hintOnMiss:!1,showScore:!0,keepEnglishWord:!0,onAgain:()=>Z(u,p,l),buildRound:g=>{const v=y[g];if(c==="en"){if(l){const P=ve(v,u,H=>H.clueEn);return{vis:`<div class="bigt">${v.en}</div>`,en:"What does this word mean?",vi:"Từ này nghĩa là gì?",say:[[v.en,"en-US"]],opts:P.opts,answerIndex:P.answerIndex,txt:!0,win:[[`${v.en}!`,"en-US"]],we:`${z(v.en)}!`,wv:v.vi}}const C=ve(v,u,P=>P.e);return{vis:`<div class="bigt">${v.en}</div>`,en:"Match the picture!",vi:"Chọn hình đúng nhé!",say:[[v.en,"en-US"]],opts:C.opts,answerIndex:C.answerIndex,win:[[`${v.en}!`,"en-US"]],we:`${z(v.en)} ${v.e}`,wv:v.vi}}const S=ve(v,u,C=>C.vi);return{vis:`<div class="bigt">${v.en}</div>`,en:"What does it mean?",vi:"Từ này nghĩa là gì?",say:[[v.en,"en-US"]],opts:S.opts,answerIndex:S.answerIndex,txt:!0,win:[[`${v.en}!`,"en-US"],[v.vi,"vi-VN"]],we:z(v.en),wv:z(v.vi)}}})}return{animalExplore:f,animalFind:x,animalSound:_,learnVi:m,findVi:h,ghepVan:E,dauThanh:r,learn:T,find:V,picnic:A,count:q,color:j,shape:D,memory1:()=>R(4,"memory1"),spell:()=>U({minLen:3,maxLen:4,count:4,gameKey:"spell"}),wordpic:$,add10:k,memory2:()=>R(6,"memory2"),math2:L,pat1:()=>F(!1,"pat1"),spell2:()=>U({minLen:5,maxLen:6,count:4,gameKey:"spell2"}),mean1:()=>Z(ei,"mean1",!1),math3:N,pat2:()=>F(!0,"pat2"),mean2:()=>Z(Pt,"mean2",!0),...o,...d}}const ee=e=>document.getElementById(e),te=ee("view"),$n=ee("ov"),ai=ee("toast");let De=null,oi=null,He=null,ue="ages",ri=!0,ct=null;const di=document.createElement("div");di.className="topic-stage";function gt(){if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=ee("confetti");if(!e)return;const i=e.getContext("2d");if(!i)return;e.width=window.innerWidth,e.height=window.innerHeight;const t=["#ff6b6b","#ffd93d","#6bcb77","#4d96ff","#c77dff","#ff9f43"],a=Array.from({length:55},()=>({x:Math.random()*e.width,y:-20-Math.random()*140,w:8+Math.random()*6,h:5+Math.random()*5,vx:(Math.random()-.5)*4,vy:2.5+Math.random()*4,rot:Math.random()*Math.PI*2,vrot:(Math.random()-.5)*.25,color:t[Math.floor(Math.random()*t.length)]}));let n=0;function s(){n++,i.clearRect(0,0,e.width,e.height),a.forEach(o=>{o.x+=o.vx,o.y+=o.vy,o.vy+=.06,o.rot+=o.vrot,i.save(),i.translate(o.x,o.y),i.rotate(o.rot),i.fillStyle=o.color,i.fillRect(-o.w/2,-o.h/2,o.w,o.h),i.restore()}),n<95?requestAnimationFrame(s):i.clearRect(0,0,e.width,e.height)}requestAnimationFrame(s)}function Ge(e){ai&&(clearTimeout(ct),ai.textContent=e,ai.hidden=!1,ct=setTimeout(()=>{ai.hidden=!0},3e3))}function Ii(){const e=w.settings.theme||"auto";e==="auto"?document.documentElement.removeAttribute("data-theme"):document.documentElement.setAttribute("data-theme",e);const i=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches,t=e==="dark"||e==="auto"&&i;Ee.isNativePlatform()&&qt.setStyle({style:t?ci.Dark:ci.Light}).catch(()=>{})}function pi(){const e=w.activeProfile,i=Ye.find(d=>d.id===e.avatar)||Ye[0],t=G(),a=ie(),n=Xe.find(d=>d.id===t)||Xe[2];document.documentElement.lang=t==="en"?"en":"vi",ee("profile-avatar").textContent=i.emoji,ee("profile-name").textContent=e.name,ee("stars").textContent=`⭐ ${e.stars||0}`,ee("sticker-dot").hidden=!e.hasUnseenSticker;const s=ee("lang-btn");s&&(s.textContent=`${n.flag} ${n.short}`,s.setAttribute("aria-label",a.chooseLang)),ee("home").setAttribute("aria-label",a.homeAria),ee("profile-pill").setAttribute("aria-label",a.profileAria),ee("stickers-btn").setAttribute("aria-label",a.stickersAria),ee("gear").setAttribute("aria-label",a.parentAria);const o=!w.settings.tts&&!w.settings.sfx;ee("mute-btn").textContent=o?"🔇":"🔊",ee("mute-btn").setAttribute("aria-label",a.muteAria)}function lt(e){return String(e).replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i])}function Bi(){pi(),ue==="ages"?Ae():ue==="games"?Ui(De??0):ue==="stickers"?Di():ue==="wardrobe"?Hi():ue==="play"&&oi&&He&&Ri(oi,He)}function En(e){w.updateSettings({language:e}),Ge(e==="vi"?"🌐 Đã chuyển sang Tiếng Việt":e==="en"?"🌐 Switched to English":"🌐 Chế độ Song ngữ (Việt + Anh)"),Bi()}function Ae(){ne(),ht(null),mt(null),ue="ages",De=null,He=null;const e=w.activeProfile,i=G(),t=ie(),a=$e(`Hello, ${e.name}!`,`Xin chào, ${e.name}!`),n=t.agePromptSub,s=w.getDailyQuest(),o=Math.min(s.gamesToday,s.target),d=Math.round(o/s.target*100),f=w.getAvailableStars(),x=s.claimed?i==="en"?"🎯 Daily Quest Done! (+3 ⭐ earned)":"🎯 Đã hoàn thành nhiệm vụ hôm nay! (+3 ⭐)":i==="en"?`🎯 Today’s Quest: Play ${o}/${s.target} games → +3 ⭐`:`🎯 Nhiệm vụ hôm nay: Chơi ${o}/${s.target} ván → Thưởng +3 ⭐`,_=i==="en"?`🐻 Dress Bear (${f}⭐)`:`🐻 Tủ đồ Gấu (${f}⭐)`;te.innerHTML=`
    <section class="menu-screen">
      <div class="lang-bar" role="group" aria-label="${t.chooseLang}">
        ${Xe.map(m=>`<button type="button" class="lang-chip ${i===m.id?"active":""}" data-set-lang="${m.id}">${m.label}</button>`).join("")}
      </div>

      <div class="hero-row">
        <button class="bear-tap" id="bear-greet" aria-label="Bear">
          ${_e("happy","md")}
        </button>
        <div class="say">
          <div class="en">${lt(a.primary)}</div>
          <div class="vi">${lt(n)}</div>
        </div>
      </div>

      <div class="quest-strip ${s.claimed?"done":""}">
        <div class="quest-info">
          <div class="quest-title">${x}</div>
          <div class="quest-bar"><i style="width:${d}%"></i></div>
        </div>
        <button type="button" class="wardrobe-pill-btn" id="open-wardrobe-home">${_}</button>
      </div>

      <div class="age-grid">
        ${$i.map(m=>{const h=i==="en"?m.titleEn:m.title,E=i==="en"?m.subtitleEn:m.subtitle;return`
            <button class="tile age-tile" data-age="${m.id}" style="--accent:${m.color}">
              <span class="tile-emo">${m.emoji}</span>
              <span class="tile-text">
                <strong>${h}</strong>
                <small>${E}</small>
              </span>
            </button>
          `}).join("")}
      </div>

      <div class="hint-p">${t.parentHint}</div>
    </section>
  `,te.querySelectorAll("[data-set-lang]").forEach(m=>{m.addEventListener("click",()=>{B(),M("pop"),En(m.dataset.setLang)})}),te.querySelector("#bear-greet").addEventListener("click",()=>{B(),M("pop"),ge(te,"dance"),X(re([["Hello! Let’s play together!","en-US"],["Xin chào bé yêu! Cùng học chơi nào!","vi-VN"]]))}),te.querySelector("#open-wardrobe-home").addEventListener("click",()=>{B(),M("pop"),Hi()}),te.querySelectorAll("[data-age]").forEach(m=>{m.addEventListener("click",()=>{B(),M("pop");const h=parseInt(m.dataset.age,10);w.updateProfile(w.activeProfile.id,{preferredAge:h}),Ui(h)})})}function Ui(e){ne(),ht(e),mt(e),ue="games",De=e,oi=null,He=null;const i=$i[e]||$i[0],t=Yi[e]||Yi[0],a=w.activeProfile.gameStats||{},n=G(),s=ie(),o=(n==="en"?i.titleEn:i.title).toUpperCase(),d=n==="en"?`TOPICS · <span class="nowrap">${o}</span>`:`CHỦ ĐỀ · <span class="nowrap">${o}</span>`;te.innerHTML=`
    <section class="menu-screen topic-hub-screen">
      <div class="topic-hub-head">
        <button type="button" class="topic-circle-back" id="hub-back-age" aria-label="${s.changeAge}">⬅</button>
        <div class="topic-banner-pill" id="bear-encourage" role="button" tabindex="0">
          <span class="banner-star">★</span>
          <span class="banner-text">${d}</span>
          <span class="banner-star">★</span>
        </div>
        <button type="button" class="bear-tap topic-mini-bear" id="bear-hub-tap" aria-label="Bear">
          ${_e("happy","sm")}
        </button>
      </div>

      <div class="topic-card-grid">
        ${t.map(x=>{const _=Math.max(0,...x.activities.map(E=>a[E.key]?.bestStars||0)),m=_>0?`<div class="topic-card-stars" aria-label="${_}/3">${[1,2,3].map(E=>`<span class="mini-st ${E<=_?"on":""}">★</span>`).join("")}</div>`:"",h=x.activities.length>1?`<span class="topic-mode-badge">${n==="en"?`${x.activities.length} modes`:`${x.activities.length} chế độ`}</span>`:"";return`
              <button
                type="button"
                class="topic-card"
                data-topic="${x.id}"
                style="--t-bg:${x.bg};--t-border:${x.border};--t-pill:${x.pill}"
              >
                ${m}
                ${h}
                <span class="topic-circle">${It[x.icon]||""}</span>
                <span class="topic-pill-label">${n==="en"?x.titleEn:x.titleVi}</span>
              </button>
            `}).join("")}
      </div>

      <div class="menu-footer-actions">
        <button class="big alt" id="change-age-btn">${s.changeAge}</button>
        <button class="big alt" id="open-wardrobe-btn">${n==="en"?"🐻 Dress Bear":"🐻 Tủ đồ Gấu"}</button>
        <button class="big alt" id="open-stickers-btn">${s.stickerBookBtn}</button>
      </div>
    </section>
  `;const f=()=>{B(),M("pop"),ge(te,"dance"),X(re([["Pick a fun game!","en-US"],["Chọn trò chơi bé thích nào!","vi-VN"]]))};te.querySelector("#bear-encourage").addEventListener("click",f),te.querySelector("#bear-hub-tap").addEventListener("click",f),te.querySelector("#hub-back-age").addEventListener("click",()=>{B(),M("pop"),Ae()}),te.querySelectorAll("[data-topic]").forEach(x=>{x.addEventListener("click",()=>{B(),M("pop");const _=t.find(m=>m.id===x.dataset.topic);_&&_.activities.length&&Ri(_,_.activities[0].key)})}),te.querySelector("#change-age-btn").addEventListener("click",()=>{B(),M("pop"),Ae()}),te.querySelector("#open-wardrobe-btn").addEventListener("click",()=>{B(),M("pop"),Hi()}),te.querySelector("#open-stickers-btn").addEventListener("click",()=>{B(),M("pop"),Di()})}function Ri(e,i){ne(),ue="play",oi=e,He=i;const t=G();te.innerHTML="";const a=document.createElement("section");a.className="topic-workspace";const n=document.createElement("div");n.className="topic-bar",n.style.setProperty("--t-pill",e.pill),n.innerHTML=`
    <button type="button" class="topic-circle-back sm" id="topic-back-btn" aria-label="${ie().backTopicsAria}">⬅</button>
    <div class="topic-bar-title">${t==="en"?e.titleEn:e.titleVi}</div>
    ${e.activities.length>1?`<div class="topic-tabs" role="tablist">
            ${e.activities.map(s=>`
              <button
                type="button"
                class="topic-tab ${s.key===i?"active":""}"
                data-act="${s.key}"
              >${t==="en"?s.labelEn:s.labelVi}</button>
            `).join("")}
          </div>`:""}
  `,a.appendChild(n),di.innerHTML="",a.appendChild(di),te.appendChild(a),n.querySelector("#topic-back-btn").addEventListener("click",()=>{B(),M("pop"),Je()}),n.querySelectorAll("[data-act]").forEach(s=>{s.addEventListener("click",()=>{s.dataset.act!==He&&(B(),M("pop"),Ri(e,s.dataset.act))})}),ot[i]&&ot[i]()}function Je(){De===null?Ae():Ui(De)}function Di(){ue="stickers",fn(te,Je)}function Hi(){ue="wardrobe",un(te,{onBack:Je,onCelebrate:gt,onToast:Ge})}const ot=Sn({viewEl:di,onMenu:Je,onCelebrate:gt,onToast:Ge,getAgeId:()=>De??0}),me=gn({overlayEl:$n,onThemeChange:Ii,onLanguageChange:e=>{Ge(e==="vi"?"🌐 Đã chuyển sang Tiếng Việt":e==="en"?"🌐 Switched to English":"🌐 Chế độ Song ngữ (Việt + Anh)"),Bi()},onProfileSwitched:Bi,onUnlocked:pi});ee("home").addEventListener("click",()=>{w.settings.timerLocked||me.isOpen()||(B(),M("pop"),ue==="play"||ue==="stickers"||ue==="wardrobe"?Je():Ae())});ee("profile-pill").addEventListener("click",()=>{w.settings.timerLocked||me.isOpen()||(B(),M("pop"),me.openFromGear())});ee("stickers-btn").addEventListener("click",()=>{w.settings.timerLocked||me.isOpen()||(B(),M("pop"),Di())});ee("lang-btn").addEventListener("click",()=>{w.settings.timerLocked||me.isOpen()||(B(),M("pop"),me.openLanguagePicker())});ee("mute-btn").addEventListener("click",()=>{if(me.isOpen())return;B();const e=ie();!w.settings.tts&&!w.settings.sfx?(w.updateSettings({tts:!0,sfx:!0}),et(!1),M("pop"),Ge(e.muteOn)):(w.updateSettings({tts:!1,sfx:!1}),et(!0),Ge(e.muteOff))});ee("gear").addEventListener("click",()=>{me.isOpen()||(B(),M("pop"),me.openFromGear())});document.addEventListener("visibilitychange",()=>{ri=document.visibilityState==="visible",ri||ne()});Ee.isNativePlatform()&&Tt.addListener("appStateChange",({isActive:e})=>{ri=e,e||ne()}).catch(()=>{});setInterval(()=>{if(!ri||me.isOpen()||w.settings.timerLocked)return;w.addActivePlayTime(1e3)&&me.showTimeUpLock()},1e3);w.subscribe(pi);tn();Ii();pi();if(window.matchMedia)try{window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Ii)}catch{}w.settings.timerLocked?(Ae(),me.showTimeUpLock()):Ae();Ee.isNativePlatform()&&At.hide({fadeOutDuration:280}).catch(()=>{});export{Mi as I,li as N,Pi as W};
