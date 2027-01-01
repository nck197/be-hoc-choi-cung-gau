(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const c of s.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function t(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(n){if(n.ep)return;n.ep=!0;const s=t(n);fetch(n.href,s)}})();var ii;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(ii||(ii={}));class Di extends Error{constructor(i,t,a){super(i),this.message=i,this.code=t,this.data=a}}const en=e=>{var i,t;return e?.androidBridge?"android":!((t=(i=e?.webkit)===null||i===void 0?void 0:i.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},tn=e=>{const i=e.CapacitorCustomPlatform||null,t=e.Capacitor||{},a=t.Plugins=t.Plugins||{},n=()=>i!==null?i.name:en(e),s=()=>n()!=="web",c=b=>{const p=m.get(b);return!!(p?.platforms.has(n())||o(b))},o=b=>{var p;return(p=t.PluginHeaders)===null||p===void 0?void 0:p.find(M=>M.name===b)},d=b=>e.console.error(b),m=new Map,_=(b,p={})=>{const M=m.get(b);if(M)return console.warn(`Capacitor plugin "${b}" already registered. Cannot register plugins twice.`),M.proxy;const x=n(),q=o(b);let D;const k=async()=>(!D&&x in p?D=typeof p[x]=="function"?D=await p[x]():D=p[x]:i!==null&&!D&&"web"in p&&(D=typeof p.web=="function"?D=await p.web():D=p.web),D),E=(S,B)=>{var g,L;if(q){const V=q?.methods.find($=>B===$.name);if(V)return V.rtype==="promise"?$=>t.nativePromise(b,B.toString(),$):($,j)=>t.nativeCallback(b,B.toString(),$,j);if(S)return(g=S[B])===null||g===void 0?void 0:g.bind(S)}else{if(S)return(L=S[B])===null||L===void 0?void 0:L.bind(S);throw new Di(`"${b}" plugin is not implemented on ${x}`,ii.Unimplemented)}},C=S=>{let B;const g=(...L)=>{const V=k().then($=>{const j=E($,S);if(j){const Z=j(...L);return B=Z?.remove,Z}else throw new Di(`"${b}.${S}()" is not implemented on ${x}`,ii.Unimplemented)});return S==="addListener"&&(V.remove=async()=>B()),V};return g.toString=()=>`${S.toString()}() { [capacitor code] }`,Object.defineProperty(g,"name",{value:S,writable:!1,configurable:!1}),g},P=C("addListener"),R=C("removeListener"),W=(S,B)=>{const g=P({eventName:S},B).then($=>$),L=async()=>{const $=await g;await R({eventName:S,callbackId:$})},V=new Promise($=>g.then(()=>$({remove:L})));return V.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await L()},V},U=new Proxy({},{get(S,B){switch(B){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return q?W:P;case"removeListener":return R;default:return C(B)}}});return a[b]=U,m.set(b,{name:b,proxy:U,platforms:new Set([...Object.keys(p),...q?[x]:[]])}),U};return t.convertFileSrc||(t.convertFileSrc=b=>b),t.getPlatform=n,t.handleError=d,t.isNativePlatform=s,t.isPluginAvailable=c,t.registerPlugin=_,t.Exception=Di,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},nn=e=>e.Capacitor=tn(e),De=nn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Re=De.registerPlugin;class lt{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(i,t){let a=!1;this.listeners[i]||(this.listeners[i]=[],a=!0),this.listeners[i].push(t);const s=this.windowListeners[i];s&&!s.registered&&this.addWindowListener(s),a&&this.sendRetainedArgumentsForEvent(i);const c=async()=>this.removeListener(i,t);return Promise.resolve({remove:c})}async removeAllListeners(){this.listeners={};for(const i in this.windowListeners)this.removeWindowListener(this.windowListeners[i]);this.windowListeners={}}notifyListeners(i,t,a){const n=this.listeners[i];if(!n){if(a){let s=this.retainedEventArguments[i];s||(s=[]),s.push(t),this.retainedEventArguments[i]=s}return}n.forEach(s=>s(t))}hasListeners(i){var t;return!!(!((t=this.listeners[i])===null||t===void 0)&&t.length)}registerWindowListener(i,t){this.windowListeners[t]={registered:!1,windowEventName:i,pluginEventName:t,handler:a=>{this.notifyListeners(t,a)}}}unimplemented(i="not implemented"){return new De.Exception(i,ii.Unimplemented)}unavailable(i="not available"){return new De.Exception(i,ii.Unavailable)}async removeListener(i,t){const a=this.listeners[i];if(!a)return;const n=a.indexOf(t);n!==-1&&this.listeners[i].splice(n,1),this.listeners[i].length||this.removeWindowListener(this.windowListeners[i])}addWindowListener(i){window.addEventListener(i.windowEventName,i.handler),i.registered=!0}removeWindowListener(i){i&&(window.removeEventListener(i.windowEventName,i.handler),i.registered=!1)}sendRetainedArgumentsForEvent(i){const t=this.retainedEventArguments[i];t&&(delete this.retainedEventArguments[i],t.forEach(a=>{this.notifyListeners(i,a)}))}}const yt=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),kt=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class an extends lt{async getCookies(){const i=document.cookie,t={};return i.split(";").forEach(a=>{if(a.length<=0)return;let[n,s]=a.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");n=kt(n).trim(),s=kt(s).trim(),t[n]=s}),t}async setCookie(i){try{const t=yt(i.key),a=yt(i.value),n=i.expires?`; expires=${i.expires.replace("expires=","")}`:"",s=(i.path||"/").replace("path=",""),c=i.url!=null&&i.url.length>0?`domain=${i.url}`:"";document.cookie=`${t}=${a||""}${n}; path=${s}; ${c};`}catch(t){return Promise.reject(t)}}async deleteCookie(i){try{document.cookie=`${i.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const i=document.cookie.split(";")||[];for(const t of i)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(i){return Promise.reject(i)}}async clearAllCookies(){try{await this.clearCookies()}catch(i){return Promise.reject(i)}}}Re("CapacitorCookies",{web:()=>new an});const sn=async e=>new Promise((i,t)=>{const a=new FileReader;a.onload=()=>{const n=a.result;i(n.indexOf(",")>=0?n.split(",")[1]:n)},a.onerror=n=>t(n),a.readAsDataURL(e)}),on=(e={})=>{const i=Object.keys(e);return Object.keys(e).map(n=>n.toLocaleLowerCase()).reduce((n,s,c)=>(n[s]=e[i[c]],n),{})},cn=(e,i=!0)=>e?Object.entries(e).reduce((a,n)=>{const[s,c]=n;let o,d;return Array.isArray(c)?(d="",c.forEach(m=>{o=i?encodeURIComponent(m):m,d+=`${s}=${o}&`}),d.slice(0,-1)):(o=i?encodeURIComponent(c):c,d=`${s}=${o}`),`${a}&${d}`},"").substr(1):null,ln=(e,i={})=>{const t=Object.assign({method:e.method||"GET",headers:e.headers},i),n=on(e.headers)["content-type"]||"";if(typeof e.data=="string")t.body=e.data;else if(n.includes("application/x-www-form-urlencoded")){const s=new URLSearchParams;for(const[c,o]of Object.entries(e.data||{}))s.set(c,o);t.body=s.toString()}else if(n.includes("multipart/form-data")||e.data instanceof FormData){const s=new FormData;if(e.data instanceof FormData)e.data.forEach((o,d)=>{s.append(d,o)});else for(const o of Object.keys(e.data))s.append(o,e.data[o]);t.body=s;const c=new Headers(t.headers);c.delete("content-type"),t.headers=c}else(n.includes("application/json")||typeof e.data=="object")&&(t.body=JSON.stringify(e.data));return t};class rn extends lt{async request(i){const t=ln(i,i.webFetchExtra),a=cn(i.params,i.shouldEncodeUrlParams),n=a?`${i.url}?${a}`:i.url,s=await fetch(n,t),c=s.headers.get("content-type")||"";let{responseType:o="text"}=s.ok?i:{};c.includes("application/json")&&(o="json");let d,m;switch(o){case"arraybuffer":case"blob":m=await s.blob(),d=await sn(m);break;case"json":d=await s.json();break;default:d=await s.text()}const _={};return s.headers.forEach((b,p)=>{_[p]=b}),{data:d,headers:_,status:s.status,url:s.url}}async get(i){return this.request(Object.assign(Object.assign({},i),{method:"GET"}))}async post(i){return this.request(Object.assign(Object.assign({},i),{method:"POST"}))}async put(i){return this.request(Object.assign(Object.assign({},i),{method:"PUT"}))}async patch(i){return this.request(Object.assign(Object.assign({},i),{method:"PATCH"}))}async delete(i){return this.request(Object.assign(Object.assign({},i),{method:"DELETE"}))}}Re("CapacitorHttp",{web:()=>new rn});var xt;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(xt||(xt={}));var wt;(function(e){e.StatusBar="StatusBar",e.NavigationBar="NavigationBar"})(wt||(wt={}));class dn extends lt{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Re("SystemBars",{web:()=>new dn});const un="modulepreload",hn=function(e,i){return new URL(e,i).href},_t={},Bi=function(i,t,a){let n=Promise.resolve();if(t&&t.length>0){let m=function(_){return Promise.all(_.map(b=>Promise.resolve(b).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const c=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),d=o?.nonce||o?.getAttribute("nonce");n=m(t.map(_=>{if(_=hn(_,a),_ in _t)return;_t[_]=!0;const b=_.endsWith(".css"),p=b?'[rel="stylesheet"]':"";if(a)for(let x=c.length-1;x>=0;x--){const q=c[x];if(q.href===_&&(!b||q.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${_}"]${p}`))return;const M=document.createElement("link");if(M.rel=b?"stylesheet":un,b||(M.as="script"),M.crossOrigin="",M.href=_,d&&M.setAttribute("nonce",d),document.head.appendChild(M),b)return new Promise((x,q)=>{M.addEventListener("load",x),M.addEventListener("error",()=>q(new Error(`Unable to preload CSS for ${_}`)))})}))}function s(c){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=c,window.dispatchEvent(o),!o.defaultPrevented)throw c}return n.then(c=>{for(const o of c||[])o.status==="rejected"&&s(o.reason);return i().catch(s)})},fn=Re("App",{web:()=>Bi(()=>import("./web-CXtoFBEl.js"),[],import.meta.url).then(e=>new e.AppWeb)}),pn=Re("SplashScreen",{web:()=>Bi(()=>import("./web-Cb6hocdY.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var Li;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(Li||(Li={}));var St;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(St||(St={}));const mn=Re("StatusBar"),Ue=[{c:"A",en:"apple",vi:"quả táo",e:"🍎",ph:"A for apple",fx:"Ah ah apple! Yum yum!"},{c:"B",en:"ball",vi:"quả bóng",e:"⚽",ph:"B for ball",fx:"Buh buh ball! Bounce bounce!"},{c:"C",en:"cat",vi:"con mèo",e:"🐱",ph:"C for cat",fx:"Kuh kuh cat! Meow meow!"},{c:"D",en:"dog",vi:"con chó",e:"🐶",ph:"D for dog",fx:"Duh duh dog! Woof woof!"},{c:"E",en:"egg",vi:"quả trứng",e:"🥚",ph:"E for egg",fx:"Eh eh egg! Crack, crack!"},{c:"F",en:"fish",vi:"con cá",e:"🐟",ph:"F for fish",fx:"Fff fish! Blub blub!"},{c:"G",en:"grapes",vi:"chùm nho",e:"🍇",ph:"G for grapes",fx:"Guh guh grapes! So yummy!"},{c:"H",en:"hat",vi:"cái mũ",e:"👒",ph:"H for hat",fx:"Huh huh hat! Hat on my head!"},{c:"I",en:"ice cream",vi:"cây kem",e:"🍦",ph:"I for ice cream",fx:"Ih ih ice cream! Brrr, so cold!"},{c:"J",en:"juice",vi:"nước ép",e:"🧃",ph:"J for juice",fx:"Juh juh juice! Glug glug glug!"},{c:"K",en:"kite",vi:"con diều",e:"🪁",ph:"K for kite",fx:"Kuh kuh kite! Fly up high!"},{c:"L",en:"lion",vi:"sư tử",e:"🦁",ph:"L for lion",fx:"Lll lion! Roar!"},{c:"M",en:"moon",vi:"mặt trăng",e:"🌙",ph:"M for moon",fx:"Mmm moon! Good night, moon!"},{c:"N",en:"nose",vi:"cái mũi",e:"👃",ph:"N for nose",fx:"Nnn nose! Beep beep!"},{c:"O",en:"orange",vi:"quả cam",e:"🍊",ph:"O for orange",fx:"Oh oh orange! So juicy!"},{c:"P",en:"pig",vi:"con heo",e:"🐷",ph:"P for pig",fx:"Puh puh pig! Oink oink!"},{c:"Q",en:"queen",vi:"nữ hoàng",e:"👸",ph:"Q for queen",fx:"Kwuh kwuh queen! Hello, your majesty!"},{c:"R",en:"rabbit",vi:"con thỏ",e:"🐰",ph:"R for rabbit",fx:"Rrr rabbit! Hop hop hop!"},{c:"S",en:"sun",vi:"mặt trời",e:"☀️",ph:"S for sun",fx:"Sss sun! Shine, shine, shine!"},{c:"T",en:"tree",vi:"cái cây",e:"🌳",ph:"T for tree",fx:"Tuh tuh tree! Rustle rustle!"},{c:"U",en:"umbrella",vi:"cái ô",e:"☂️",ph:"U for umbrella",fx:"Uh uh umbrella! Splash!"},{c:"V",en:"violin",vi:"đàn vi-ô-lông",e:"🎻",ph:"V for violin",fx:"Vvv violin! La la la!"},{c:"W",en:"water",vi:"nước",e:"💧",ph:"W for water",fx:"Wuh wuh water! Splash splash!"},{c:"X",en:"fox",vi:"con cáo",e:"🦊",ph:"X, like in fox",fx:"Ks ks fox! Fox ends with x!"},{c:"Y",en:"yo-yo",vi:"con quay yo-yo",e:"🪀",ph:"Y for yo-yo",fx:"Yuh yuh yo-yo! Up and down!"},{c:"Z",en:"zebra",vi:"ngựa vằn",e:"🦓",ph:"Z for zebra",fx:"Zzz zebra! Zoom zoom!"}],Ri=[{en:"apple",vi:"quả táo",e:"🍎"},{en:"ball",vi:"quả bóng",e:"⚽"},{en:"cup",vi:"cái cốc",e:"☕"},{en:"banana",vi:"quả chuối",e:"🍌"},{en:"bread",vi:"bánh mì",e:"🍞"},{en:"cake",vi:"bánh ngọt",e:"🍰"},{en:"milk",vi:"hộp sữa",e:"🥛"},{en:"strawberry",vi:"quả dâu tây",e:"🍓"}],vn=[{en:"cup",vi:"cái cốc",e:"☕"},{en:"banana",vi:"quả chuối",e:"🍌"},{en:"bread",vi:"bánh mì",e:"🍞"},{en:"cake",vi:"bánh ngọt",e:"🍰"},{en:"milk",vi:"sữa",e:"🥛"},{en:"bird",vi:"con chim",e:"🐦"},{en:"duck",vi:"con vịt",e:"🦆"},{en:"car",vi:"ô tô",e:"🚗"},{en:"book",vi:"quyển sách",e:"📘"},{en:"house",vi:"ngôi nhà",e:"🏠"},{en:"flower",vi:"bông hoa",e:"🌸"},{en:"star",vi:"ngôi sao",e:"⭐"},{en:"frog",vi:"con ếch",e:"🐸"},{en:"bear",vi:"con gấu",e:"🐻"}],Ke=(()=>{const e=new Set,i=[];for(const t of[...Ue,...vn]){const a=t.en.toLowerCase();e.has(a)||(e.add(a),i.push({en:t.en,vi:t.vi,e:t.e}))}return i})(),bn=[{en:"library",vi:"thư viện",clueEn:"A quiet place full of books"},{en:"elephant",vi:"con voi",clueEn:"Huge gray animal with a trunk"},{en:"beautiful",vi:"xinh đẹp",clueEn:"Very lovely to look at"},{en:"mountain",vi:"ngọn núi",clueEn:"Very tall rocky land"},{en:"kitchen",vi:"nhà bếp",clueEn:"Room where we cook food"},{en:"hospital",vi:"bệnh viện",clueEn:"Place where doctors help you"},{en:"weather",vi:"thời tiết",clueEn:"Sunny, rainy, or windy outside"},{en:"breakfast",vi:"bữa sáng",clueEn:"First meal of the morning"},{en:"holiday",vi:"kỳ nghỉ",clueEn:"Special days off for fun"},{en:"neighbor",vi:"hàng xóm",clueEn:"Person living next door"},{en:"dangerous",vi:"nguy hiểm",clueEn:"Not safe; could hurt you"},{en:"important",vi:"quan trọng",clueEn:"Matters a lot"},{en:"adventure",vi:"cuộc phiêu lưu",clueEn:"An exciting journey"},{en:"knowledge",vi:"kiến thức",clueEn:"What you learn and know"},{en:"vegetable",vi:"rau củ",clueEn:"Healthy plant food like carrots"},{en:"strange",vi:"kỳ lạ",clueEn:"Unusual or surprising"},{en:"science",vi:"khoa học",clueEn:"Study of how nature works"},{en:"planet",vi:"hành tinh",clueEn:"Large world orbiting a star"},{en:"bridge",vi:"cây cầu",clueEn:"Path built across a river"},{en:"journey",vi:"hành trình",clueEn:"A long trip to a new place"},{en:"recycle",vi:"tái chế",clueEn:"Turn old items into new ones"},{en:"friendly",vi:"thân thiện",clueEn:"Kind and nice to others"},{en:"curious",vi:"tò mò",clueEn:"Eager to learn new things"},{en:"universe",vi:"vũ trụ",clueEn:"All of space, stars & planets"}],ui=[{en:"red",vi:"đỏ",hex:"#ef4444",stroke:"#b91c1c"},{en:"blue",vi:"xanh dương",hex:"#3b82f6",stroke:"#1d4ed8"},{en:"yellow",vi:"vàng",hex:"#facc15",stroke:"#ca8a04"},{en:"green",vi:"xanh lá",hex:"#22c55e",stroke:"#15803d"},{en:"purple",vi:"tím",hex:"#a855f7",stroke:"#7e22ce"},{en:"orange",vi:"cam",hex:"#f97316",stroke:"#c2410c"},{en:"pink",vi:"hồng",hex:"#f472b6",stroke:"#be185d"},{en:"brown",vi:"nâu",hex:"#925c36",stroke:"#5c381f"}],hi=[{en:"circle",vi:"hình tròn",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="#ef4444" stroke="#b91c1c" stroke-width="5"/></svg>'},{en:"square",vi:"hình vuông",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><rect x="16" y="16" width="68" height="68" rx="10" fill="#3b82f6" stroke="#1d4ed8" stroke-width="5"/></svg>'},{en:"triangle",vi:"hình tam giác",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,14 88,84 12,84" stroke-linejoin="round" fill="#22c55e" stroke="#15803d" stroke-width="5"/></svg>'},{en:"star",vi:"ngôi sao",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,10 61,36 90,38 68,57 75,86 50,70 25,86 32,57 10,38 39,36" stroke-linejoin="round" fill="#facc15" stroke="#ca8a04" stroke-width="5"/></svg>'},{en:"heart",vi:"trái tim",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 85 C20 65 10 46 10 31 C10 18 20 10 32 10 C40 10 46 15 50 22 C54 15 60 10 68 10 C80 10 90 18 90 31 C90 46 80 65 50 85 Z" fill="#f472b6" stroke="#be185d" stroke-width="5"/></svg>'},{en:"diamond",vi:"hình thoi",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,10 86,50 50,90 14,50" stroke-linejoin="round" fill="#a855f7" stroke="#7e22ce" stroke-width="5"/></svg>'}],gn=[{id:"cat",e:"🐱",en:"cat",vi:"con mèo"},{id:"dog",e:"🐶",en:"dog",vi:"con chó"},{id:"rabbit",e:"🐰",en:"rabbit",vi:"con thỏ"},{id:"lion",e:"🦁",en:"lion",vi:"sư tử"},{id:"frog",e:"🐸",en:"frog",vi:"con ếch"},{id:"duck",e:"🦆",en:"duck",vi:"con vịt"},{id:"apple",e:"🍎",en:"apple",vi:"quả táo"},{id:"banana",e:"🍌",en:"banana",vi:"quả chuối"},{id:"sun",e:"☀️",en:"sun",vi:"mặt trời"},{id:"moon",e:"🌙",en:"moon",vi:"mặt trăng"},{id:"car",e:"🚗",en:"car",vi:"ô tô"},{id:"flower",e:"🌸",en:"flower",vi:"bông hoa"}],yn=[["Hooray!","Hoan hô!"],["Yay!","Hoan hô bé!"],["Wow!","Giỏi quá!"],["Super!","Tuyệt vời!"],["Awesome!","Siêu quá!"],["Great job!","Bé giỏi ghê!"],["You did it!","Làm được rồi!"]],pi=[{id:"bear",emoji:"🐻",label:"Gấu con"},{id:"rabbit",emoji:"🐰",label:"Thỏ trắng"},{id:"cat",emoji:"🐱",label:"Mèo con"},{id:"dog",emoji:"🐶",label:"Cún con"},{id:"fox",emoji:"🦊",label:"Cáo nhỏ"},{id:"panda",emoji:"🐼",label:"Gấu trúc"}],Ki=[{id:0,emoji:"🍼",title:"1–2 tuổi",titleEn:"Ages 1–2",subtitle:"8 chủ đề: Động vật, Hoa quả, Xe cộ, Màu sắc, Loài hoa, Đồ dùng, Cơ thể, Gia đình",subtitleEn:"8 topics: Animals, Fruits, Vehicles, Colors, Flowers, Items, Body & Family",color:"#ff6b81",games:["animalExplore","animalFind","animalSound"]},{id:1,emoji:"🧸",title:"2–3 tuổi",titleEn:"Ages 2–3",subtitle:"8 chủ đề: Chữ Việt (+ Tập tô), Chữ số, Động vật, Hoa quả, ABC, Đồ dùng, Cơ thể, Gia đình",subtitleEn:"8 topics: VI ABC (+ Tracing), Numbers, Animals, Fruits, ABC, Items, Body & Family",color:"#ff9f43",games:["learnVi","learn","find","picnic"]},{id:2,emoji:"🎈",title:"3–4 tuổi",titleEn:"Ages 3–4",subtitle:"6 chủ đề: Hình học, Màu sắc, Đếm & Tô số, Tô chữ Việt, Loài hoa, Trí nhớ",subtitleEn:"6 topics: Shapes, Colors, Counting & Tracing, Vietnamese, Flowers & Memory",color:"#ee5253",games:["findVi","count","color","shape","memory1"]},{id:3,emoji:"🎒",title:"5–6 tuổi",titleEn:"Ages 5–6",subtitle:"7 chủ đề: Ghép vần, 6 Dấu thanh, Toán +/- 10, Ghép chữ Anh, Tập tô chữ & số, Trí nhớ",subtitleEn:"7 topics: Phonics, Tones, Math 10, Spelling, Tracing, Words & Memory",color:"#10ac84",games:["ghepVan","dauThanh","spell","wordpic","add10","memory2"]},{id:4,emoji:"🚀",title:"7–8 tuổi",titleEn:"Ages 7–8",subtitle:"Toán vui, dãy số, ghép từ, nghĩa từ",subtitleEn:"Fun math, patterns, spelling & vocab",color:"#2e86de",games:["math2","pat1","spell2","mean1"]},{id:5,emoji:"🔭",title:"9–11 tuổi",titleEn:"Ages 9–11",subtitle:"Toán nhanh, quy luật khó, từ nâng cao",subtitleEn:"Fast math, hard patterns & vocabulary",color:"#8854d0",games:["math3","pat2","mean2"]}],kn={animalExplore:{emoji:"🐾",title:"Làm quen 12 con vật",titleEn:"Meet 12 Animals",skill:"Con vật",skillEn:"Animals"},animalFind:{emoji:"🐶",title:"Tìm con vật",titleEn:"Find the Animal",skill:"Con vật",skillEn:"Animals"},animalSound:{emoji:"🔊",title:"Con nào kêu thế nhỉ?",titleEn:"Who Says That?",skill:"Âm thanh",skillEn:"Animal Sounds"},learnVi:{emoji:"🇻🇳",title:"29 Chữ cái Tiếng Việt",titleEn:"29 Vietnamese Letters",skill:"Tiếng Việt",skillEn:"Vietnamese"},findVi:{emoji:"🔎",title:"Tìm chữ Ă, Â, Đ, Ê...",titleEn:"Find Vietnamese Letters",skill:"Tiếng Việt",skillEn:"Vietnamese"},ghepVan:{emoji:"🧩",title:"Tập ghép vần & Đánh vần",titleEn:"Vietnamese Syllables",skill:"Tiền tiểu học",skillEn:"Phonics"},dauThanh:{emoji:"🎵",title:"Luyện 6 dấu thanh",titleEn:"Vietnamese Tones",skill:"Tiền tiểu học",skillEn:"Tones"},learn:{emoji:"🔤",title:"Học chữ cái A–Z",titleEn:"Learn ABCs",skill:"Chữ cái Anh",skillEn:"Alphabet"},find:{emoji:"🔍",title:"Tìm chữ cái A–Z",titleEn:"Find the Letter",skill:"Chữ cái Anh",skillEn:"Alphabet"},picnic:{emoji:"🧺",title:"Gấu đi picnic",titleEn:"Bear’s Picnic",skill:"Từ đầu tiên",skillEn:"First Words"},count:{emoji:"🔢",title:"Đếm số",titleEn:"Counting 1–10",skill:"Số học",skillEn:"Numbers"},color:{emoji:"🎨",title:"Màu sắc",titleEn:"Colors",skill:"Nhận biết",skillEn:"Recognition"},shape:{emoji:"🔷",title:"Hình dạng",titleEn:"Shapes",skill:"Nhận biết",skillEn:"Recognition"},memory1:{emoji:"🃏",title:"Lật thẻ trí nhớ",titleEn:"Memory Match",skill:"Trí nhớ",skillEn:"Memory"},spell:{emoji:"🔠",title:"Ghép chữ tiếng Anh",titleEn:"Easy Spelling",skill:"Đánh vần Anh",skillEn:"Spelling"},wordpic:{emoji:"🖼️",title:"Đây là gì?",titleEn:"What Is This?",skill:"Từ vựng",skillEn:"Vocabulary"},add10:{emoji:"➕",title:"Cộng trừ trong 10",titleEn:"Add & Subtract 10",skill:"Toán học",skillEn:"Math"},memory2:{emoji:"🧠",title:"Siêu trí nhớ",titleEn:"Super Memory",skill:"Trí nhớ",skillEn:"Memory"},math2:{emoji:"🧮",title:"Toán vui",titleEn:"Fun Math",skill:"Toán học",skillEn:"Math"},pat1:{emoji:"🔮",title:"Dãy số bí ẩn",titleEn:"Number Patterns",skill:"Tư duy",skillEn:"Logic"},spell2:{emoji:"✍️",title:"Ghép từ nâng cao",titleEn:"Word Spelling+",skill:"Đánh vần Anh",skillEn:"Spelling"},mean1:{emoji:"📖",title:"Nghĩa của từ",titleEn:"Word Match",skill:"Từ vựng",skillEn:"Vocabulary"},math3:{emoji:"⚡",title:"Toán nhanh",titleEn:"Speed Math",skill:"Toán học",skillEn:"Math"},pat2:{emoji:"🧩",title:"Quy luật khó",titleEn:"Logic Sequences",skill:"Tư duy",skillEn:"Logic"},mean2:{emoji:"📚",title:"Từ vựng nâng cao",titleEn:"Advanced Vocab",skill:"Từ vựng",skillEn:"Vocabulary"}},xn={alphabetVi:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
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
  </svg>`},z={apple:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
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
  </svg>`};function wn(e){const i=["#f59e0b","#ef4444","#3b82f6","#22c55e","#a855f7","#ec4899","#06b6d4","#f97316","#10b981","#6366f1","#e11d48"],t=i[e%i.length],a=[];if(e>0){const n=e<=5?e:Math.ceil(e/2),s=e<=5?1:2,c=24,o=s===1?132:120;for(let d=0;d<e;d++){const m=Math.floor(d/n),_=m===s-1?e-m*n:n,b=d%n,p=80-(_-1)*c/2+b*c,M=o+m*22;a.push(`<circle cx="${p}" cy="${M}" r="7.5" fill="${t}" stroke="#fff" stroke-width="2"/>`)}}return`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <text x="80" y="96" text-anchor="middle" font-family="Nunito,Quicksand,sans-serif" font-weight="900" font-size="84" fill="${t}" stroke="#ffffff" stroke-width="6" paint-order="stroke">${e}</text>
    ${a.join("")}
  </svg>`}const _n=[{id:"apple",bg:"#fee2e2",vi:"quả táo",en:"apple",labelVi:"Quả táo",labelEn:"Apple",art:z.apple},{id:"banana",bg:"#fef9c3",vi:"quả chuối",en:"banana",labelVi:"Quả chuối",labelEn:"Banana",art:z.banana},{id:"orange",bg:"#ffedd5",vi:"quả cam",en:"orange",labelVi:"Quả cam",labelEn:"Orange",art:z.orange},{id:"grapes",bg:"#f3e8ff",vi:"chùm nho",en:"grapes",labelVi:"Chùm nho",labelEn:"Grapes",art:z.grapes},{id:"strawberry",bg:"#ffe4e6",vi:"quả dâu tây",en:"strawberry",labelVi:"Quả dâu tây",labelEn:"Strawberry",art:z.strawberry},{id:"watermelon",bg:"#dcfce7",vi:"quả dưa hấu",en:"watermelon",labelVi:"Quả dưa hấu",labelEn:"Watermelon",art:z.watermelon},{id:"pineapple",bg:"#fef3c7",vi:"quả dứa",en:"pineapple",labelVi:"Quả dứa",labelEn:"Pineapple",art:z.pineapple},{id:"mango",bg:"#fef08a",vi:"quả xoài",en:"mango",labelVi:"Quả xoài",labelEn:"Mango",art:z.mango}],Sn=[{id:"car",bg:"#fee2e2",vi:"xe ô tô",en:"car",labelVi:"Xe ô tô",labelEn:"Car",art:z.car},{id:"bus",bg:"#fef9c3",vi:"xe buýt",en:"bus",labelVi:"Xe buýt",labelEn:"Bus",art:z.bus},{id:"train",bg:"#dbeafe",vi:"tàu hỏa",en:"train",labelVi:"Tàu hỏa",labelEn:"Train",art:z.train},{id:"plane",bg:"#e0f2fe",vi:"máy bay",en:"airplane",labelVi:"Máy bay",labelEn:"Airplane",art:z.plane},{id:"boat",bg:"#cffafe",vi:"tàu thủy",en:"boat",labelVi:"Tàu thủy",labelEn:"Boat",art:z.boat},{id:"bike",bg:"#d1fae5",vi:"xe đạp",en:"bicycle",labelVi:"Xe đạp",labelEn:"Bicycle",art:z.bike}],$n=[{id:"rose",bg:"#ffe4e6",vi:"hoa hồng",en:"rose",labelVi:"Hoa hồng",labelEn:"Rose",art:z.rose},{id:"sunflower",bg:"#fef9c3",vi:"hoa hướng dương",en:"sunflower",labelVi:"Hoa hướng dương",labelEn:"Sunflower",art:z.sunflower},{id:"lotus",bg:"#fce7f3",vi:"hoa sen",en:"lotus",labelVi:"Hoa sen",labelEn:"Lotus",art:z.lotus},{id:"apricot",bg:"#fef3c7",vi:"hoa mai",en:"apricot blossom",labelVi:"Hoa mai",labelEn:"Apricot Flower",art:z.apricot},{id:"daisy",bg:"#f1f5f9",vi:"hoa cúc",en:"daisy",labelVi:"Hoa cúc",labelEn:"Daisy",art:z.daisy},{id:"tulip",bg:"#f3e8ff",vi:"hoa tulip",en:"tulip",labelVi:"Hoa tulip",labelEn:"Tulip",art:z.tulip}],En=[{id:"backpack",bg:"#ede9fe",vi:"cái ba lô",en:"backpack",labelVi:"Cái ba lô",labelEn:"Backpack",art:z.backpack},{id:"cup",bg:"#e0f2fe",vi:"cái cốc",en:"cup",labelVi:"Cái cốc",labelEn:"Cup",art:z.cup},{id:"hat",bg:"#ffe4e6",vi:"cái mũ",en:"hat",labelVi:"Cái mũ",labelEn:"Hat",art:z.hat},{id:"ball",bg:"#f1f5f9",vi:"quả bóng",en:"ball",labelVi:"Quả bóng",labelEn:"Ball",art:z.ball},{id:"book",bg:"#dbeafe",vi:"quyển sách",en:"book",labelVi:"Quyển sách",labelEn:"Book",art:z.book},{id:"shoes",bg:"#ffedd5",vi:"đôi giày",en:"shoes",labelVi:"Đôi giày",labelEn:"Shoes",art:z.shoes},{id:"umbrella",bg:"#fce7f3",vi:"cái ô",en:"umbrella",labelVi:"Cái ô",labelEn:"Umbrella",art:z.umbrella},{id:"clock",bg:"#fef3c7",vi:"đồng hồ",en:"clock",labelVi:"Đồng hồ",labelEn:"Clock",art:z.clock}],Cn=["số không","số một","số hai","số ba","số bốn","số năm","số sáu","số bảy","số tám","số chín","số mười"],Ln=["zero","one","two","three","four","five","six","seven","eight","nine","ten"],Mn=["#fef9c3","#fee2e2","#dbeafe","#dcfce7","#f3e8ff","#fce7f3","#cffafe","#ffedd5","#d1fae5","#e0e7ff","#ffe4e6"],Ft=Cn.map((e,i)=>({id:`num_${i}`,bg:Mn[i],vi:e,en:Ln[i],labelVi:`Số ${i}`,labelEn:`Number ${i}`,art:wn(i)})),Vn=ui.map(e=>({id:`col_${e.en}`,bg:`${e.hex}22`,vi:`màu ${e.vi}`,en:e.en,labelVi:`Màu ${e.vi}`,labelEn:e.en.charAt(0).toUpperCase()+e.en.slice(1),art:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="54" fill="${e.hex}" stroke="${e.stroke}" stroke-width="6"/><ellipse cx="62" cy="60" rx="14" ry="8" fill="#fff" opacity="0.35" transform="rotate(-25 62 60)"/></svg>`})),Tn=hi.map(e=>({id:`shp_${e.en}`,bg:"#eff6ff",vi:e.vi,en:e.en,labelVi:e.vi.charAt(0).toUpperCase()+e.vi.slice(1),labelEn:e.en.charAt(0).toUpperCase()+e.en.slice(1),art:e.svg.replace('class="shape-svg"','class="animal-svg"')})),An=[{id:"eye",bg:"#e0f2fe",vi:"đôi mắt",en:"eyes",labelVi:"Đôi mắt",labelEn:"Eyes",art:z.eye},{id:"nose",bg:"#ffedd5",vi:"cái mũi",en:"nose",labelVi:"Cái mũi",labelEn:"Nose",art:z.nose},{id:"mouth",bg:"#ffe4e6",vi:"cái miệng",en:"mouth",labelVi:"Cái miệng",labelEn:"Mouth",art:z.mouth},{id:"ear",bg:"#fef3c7",vi:"đôi tai",en:"ears",labelVi:"Đôi tai",labelEn:"Ears",art:z.ear},{id:"hand",bg:"#fef9c3",vi:"bàn tay",en:"hand",labelVi:"Bàn tay",labelEn:"Hand",art:z.hand},{id:"foot",bg:"#dcfce7",vi:"bàn chân",en:"foot",labelVi:"Bàn chân",labelEn:"Foot",art:z.foot}],qn=[{id:"grandpa",bg:"#f1f5f9",vi:"ông nội",en:"grandpa",labelVi:"Ông",labelEn:"Grandpa",art:z.grandpa},{id:"grandma",bg:"#f3e8ff",vi:"bà nội",en:"grandma",labelVi:"Bà",labelEn:"Grandma",art:z.grandma},{id:"dad",bg:"#dbeafe",vi:"bố",en:"dad",labelVi:"Bố",labelEn:"Dad",art:z.dad},{id:"mom",bg:"#fce7f3",vi:"mẹ",en:"mom",labelVi:"Mẹ",labelEn:"Mom",art:z.mom},{id:"brother",bg:"#d1fae5",vi:"anh trai",en:"brother",labelVi:"Anh trai",labelEn:"Brother",art:z.brother},{id:"baby",bg:"#e0f2fe",vi:"em bé",en:"baby",labelVi:"Em bé",labelEn:"Baby",art:z.baby}],Hi={fruits:_n,vehicles:Sn,flowers:$n,items:En,body:An,family:qn,numbers:Ft,colors:Vn,shapes:Tn},$t={0:[{id:"t0_animals",titleVi:"Động vật",titleEn:"Animals",icon:"animals",bg:"#ecfdf5",border:"#22c55e",pill:"#22c55e",activities:[{key:"animalExplore",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"animalFind",labelVi:"🔎 Tìm con vật",labelEn:"🔎 Find"},{key:"animalSound",labelVi:"🎵 Tiếng kêu",labelEn:"🎵 Sounds"}]},{id:"t0_fruits",titleVi:"Hoa quả",titleEn:"Fruits",icon:"fruits",bg:"#fff7ed",border:"#f97316",pill:"#f97316",activities:[{key:"deck_fruits_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_fruits_quiz",labelVi:"🎮 Tìm quả",labelEn:"🎮 Find Fruit"}]},{id:"t0_vehicles",titleVi:"Phương tiện",titleEn:"Vehicles",icon:"vehicles",bg:"#f0f9ff",border:"#0ea5e9",pill:"#0ea5e9",activities:[{key:"deck_vehicles_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_vehicles_quiz",labelVi:"🎮 Tìm xe",labelEn:"🎮 Find Vehicle"}]},{id:"t0_colors",titleVi:"Màu sắc",titleEn:"Colors",icon:"colors",bg:"#faf5ff",border:"#a855f7",pill:"#a855f7",activities:[{key:"deck_colors_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"color",labelVi:"🎮 Tìm màu",labelEn:"🎮 Find Color"}]},{id:"t0_flowers",titleVi:"Loài hoa",titleEn:"Flowers",icon:"flowers",bg:"#fdf2f8",border:"#ec4899",pill:"#ec4899",activities:[{key:"deck_flowers_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_flowers_quiz",labelVi:"🎮 Tìm hoa",labelEn:"🎮 Find Flower"}]},{id:"t0_items",titleVi:"Đồ dùng",titleEn:"Everyday Items",icon:"items",bg:"#f5f3ff",border:"#7c3aed",pill:"#7c3aed",activities:[{key:"deck_items_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_items_quiz",labelVi:"🎮 Tìm đồ vật",labelEn:"🎮 Find Item"}]},{id:"t0_body",titleVi:"Cơ thể bé",titleEn:"My Body",icon:"body",bg:"#fefce8",border:"#eab308",pill:"#eab308",activities:[{key:"deck_body_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_body_quiz",labelVi:"🎮 Tìm bộ phận",labelEn:"🎮 Find Part"}]},{id:"t0_family",titleVi:"Gia đình",titleEn:"My Family",icon:"family",bg:"#fff1f2",border:"#f43f5e",pill:"#f43f5e",activities:[{key:"deck_family_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_family_quiz",labelVi:"🎮 Tìm người thân",labelEn:"🎮 Find Family"}]}],1:[{id:"t1_alphabetVi",titleVi:"Bảng chữ cái",titleEn:"Vietnamese ABC",icon:"alphabetVi",bg:"#fff1f2",border:"#f43f5e",pill:"#f43f5e",activities:[{key:"learnVi",labelVi:"🔊 Đọc 29 chữ",labelEn:"🔊 29 Letters"},{key:"traceVi",labelVi:"✍️ Tập tô chữ",labelEn:"✍️ Trace"},{key:"findVi",labelVi:"🔎 Tìm chữ Việt",labelEn:"🔎 Find Letter"}]},{id:"t1_numbers",titleVi:"Chữ số",titleEn:"Numbers 0–10",icon:"numbers",bg:"#fefce8",border:"#f59e0b",pill:"#f59e0b",activities:[{key:"deck_numbers_learn",labelVi:"🔊 Đọc số 0–10",labelEn:"🔊 Learn 0–10"},{key:"traceNum",labelVi:"✍️ Tập tô số",labelEn:"✍️ Trace 0–9"},{key:"count",labelVi:"🔢 Đếm số",labelEn:"🔢 Count"}]},{id:"t1_animals",titleVi:"Động vật",titleEn:"Animals",icon:"animals",bg:"#ecfdf5",border:"#22c55e",pill:"#22c55e",activities:[{key:"animalExplore",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"animalFind",labelVi:"🔎 Tìm con vật",labelEn:"🔎 Find"},{key:"animalSound",labelVi:"🎵 Tiếng kêu",labelEn:"🎵 Sounds"}]},{id:"t1_fruits",titleVi:"Hoa quả",titleEn:"Fruits & Picnic",icon:"fruits",bg:"#fff7ed",border:"#f97316",pill:"#f97316",activities:[{key:"deck_fruits_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"picnic",labelVi:"🧺 Gấu đi picnic",labelEn:"🧺 Picnic"}]},{id:"t1_alphabetEn",titleVi:"Chữ cái ABC",titleEn:"English ABC",icon:"alphabetEn",bg:"#eef2ff",border:"#6366f1",pill:"#6366f1",activities:[{key:"learn",labelVi:"🔊 Đọc A–Z",labelEn:"🔊 Learn A–Z"},{key:"traceEn",labelVi:"✍️ Tập tô ABC",labelEn:"✍️ Trace ABC"},{key:"find",labelVi:"🔍 Tìm chữ ABC",labelEn:"🔍 Find ABC"}]},{id:"t1_items",titleVi:"Đồ dùng",titleEn:"Everyday Items",icon:"items",bg:"#f5f3ff",border:"#7c3aed",pill:"#7c3aed",activities:[{key:"deck_items_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_items_quiz",labelVi:"🎮 Tìm đồ vật",labelEn:"🎮 Find Item"}]},{id:"t1_body",titleVi:"Cơ thể bé",titleEn:"My Body",icon:"body",bg:"#f0f9ff",border:"#0ea5e9",pill:"#0ea5e9",activities:[{key:"deck_body_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_body_quiz",labelVi:"🎮 Tìm bộ phận",labelEn:"🎮 Find Part"}]},{id:"t1_family",titleVi:"Gia đình",titleEn:"My Family",icon:"family",bg:"#fdf2f8",border:"#ec4899",pill:"#ec4899",activities:[{key:"deck_family_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_family_quiz",labelVi:"🎮 Tìm người thân",labelEn:"🎮 Find Family"}]}],2:[{id:"t2_shapes",titleVi:"Hình học",titleEn:"Shapes",icon:"shapes",bg:"#eff6ff",border:"#3b82f6",pill:"#3b82f6",activities:[{key:"deck_shapes_learn",labelVi:"🔊 Đọc hình",labelEn:"🔊 Learn Shapes"},{key:"shape",labelVi:"🎮 Tìm hình",labelEn:"🎮 Find Shape"}]},{id:"t2_colors",titleVi:"Màu sắc",titleEn:"Colors",icon:"colors",bg:"#faf5ff",border:"#a855f7",pill:"#a855f7",activities:[{key:"deck_colors_learn",labelVi:"🔊 Đọc màu",labelEn:"🔊 Learn Colors"},{key:"color",labelVi:"🎮 Tìm màu",labelEn:"🎮 Find Color"}]},{id:"t2_numbers",titleVi:"Chữ số",titleEn:"Numbers",icon:"numbers",bg:"#fefce8",border:"#f59e0b",pill:"#f59e0b",activities:[{key:"count",labelVi:"🔢 Đếm số",labelEn:"🔢 Count 1–10"},{key:"traceNum",labelVi:"✍️ Tập tô số",labelEn:"✍️ Trace 0–9"},{key:"deck_numbers_learn",labelVi:"🔊 Đọc số 0–10",labelEn:"🔊 Learn 0–10"}]},{id:"t2_alphabetVi",titleVi:"Chữ cái Việt",titleEn:"Vietnamese Letters",icon:"alphabetVi",bg:"#fff1f2",border:"#f43f5e",pill:"#f43f5e",activities:[{key:"traceVi",labelVi:"✍️ Tập tô chữ",labelEn:"✍️ Trace"},{key:"findVi",labelVi:"🔎 Tìm chữ khó",labelEn:"🔎 Find Letters"},{key:"learnVi",labelVi:"🔊 Ôn 29 chữ",labelEn:"🔊 Review ABC"}]},{id:"t2_flowers",titleVi:"Loài hoa",titleEn:"Flowers",icon:"flowers",bg:"#fdf2f8",border:"#ec4899",pill:"#ec4899",activities:[{key:"deck_flowers_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_flowers_quiz",labelVi:"🎮 Tìm hoa",labelEn:"🎮 Find Flower"}]},{id:"t2_memory",titleVi:"Trí nhớ",titleEn:"Memory",icon:"memory",bg:"#f0fdfa",border:"#14b8a6",pill:"#14b8a6",activities:[{key:"memory1",labelVi:"🃏 Lật thẻ",labelEn:"🃏 Match Pairs"}]}],3:[{id:"t3_syllables",titleVi:"Ghép vần",titleEn:"Phonics",icon:"syllables",bg:"#ecfdf5",border:"#10b981",pill:"#10b981",activities:[{key:"ghepVan",labelVi:"🧩 Ghép vần",labelEn:"🧩 Syllables"}]},{id:"t3_tones",titleVi:"6 Dấu thanh",titleEn:"6 Tones",icon:"tones",bg:"#fdf2f8",border:"#ec4899",pill:"#ec4899",activities:[{key:"dauThanh",labelVi:"🎵 Luyện dấu",labelEn:"🎵 Tones"}]},{id:"t3_math",titleVi:"Toán cộng trừ",titleEn:"Math +/- 10",icon:"math",bg:"#fefce8",border:"#f59e0b",pill:"#f59e0b",activities:[{key:"add10",labelVi:"➕ Cộng trừ 10",labelEn:"➕ Add & Sub"}]},{id:"t3_spelling",titleVi:"Ghép chữ Anh",titleEn:"Spelling",icon:"spelling",bg:"#eff6ff",border:"#3b82f6",pill:"#3b82f6",activities:[{key:"spell",labelVi:"🔠 Ghép chữ",labelEn:"🔠 Spell"}]},{id:"t3_vocab",titleVi:"Từ vựng tranh",titleEn:"Picture Words",icon:"vocab",bg:"#fff7ed",border:"#f97316",pill:"#f97316",activities:[{key:"wordpic",labelVi:"🖼️ Đây là gì?",labelEn:"🖼️ What Is This?"}]},{id:"t3_memory",titleVi:"Siêu trí nhớ",titleEn:"Super Memory",icon:"memory",bg:"#f5f3ff",border:"#8b5cf6",pill:"#8b5cf6",activities:[{key:"memory2",labelVi:"🧠 Lật thẻ",labelEn:"🧠 Super Match"}]},{id:"t3_trace",titleVi:"Tập tô chữ & số",titleEn:"Trace Letters & 0–9",icon:"trace",bg:"#f0fdfa",border:"#14b8a6",pill:"#14b8a6",activities:[{key:"traceVi",labelVi:"✍️ Tập tô 29 chữ",labelEn:"✍️ Trace VI"},{key:"traceNum",labelVi:"✍️ Tập tô 0–9",labelEn:"✍️ Trace 0–9"},{key:"traceEn",labelVi:"✍️ Tập tô ABC",labelEn:"✍️ Trace ABC"}]}],4:[{id:"t4_math",titleVi:"Toán vui",titleEn:"Fun Math",icon:"math",bg:"#eff6ff",border:"#2563eb",pill:"#2563eb",activities:[{key:"math2",labelVi:"🧮 Tính nhanh",labelEn:"🧮 Fun Math"}]},{id:"t4_logic",titleVi:"Quy luật số",titleEn:"Number Logic",icon:"logic",bg:"#faf5ff",border:"#9333ea",pill:"#9333ea",activities:[{key:"pat1",labelVi:"🔮 Dãy số bí ẩn",labelEn:"🔮 Patterns"}]},{id:"t4_spelling",titleVi:"Chính tả Anh",titleEn:"Spelling+",icon:"spelling",bg:"#ecfdf5",border:"#059669",pill:"#059669",activities:[{key:"spell2",labelVi:"✍️ Ghép từ",labelEn:"✍️ Spell+"}]},{id:"t4_vocab",titleVi:"Nghĩa của từ",titleEn:"Word Match",icon:"vocab",bg:"#fff7ed",border:"#ea580c",pill:"#ea580c",activities:[{key:"mean1",labelVi:"📖 Đoán nghĩa",labelEn:"📖 Vocab"}]}],5:[{id:"t5_math",titleVi:"Toán nhanh",titleEn:"Speed Math",icon:"math",bg:"#eef2ff",border:"#4f46e5",pill:"#4f46e5",activities:[{key:"math3",labelVi:"⚡ Tính nhẩm",labelEn:"⚡ Speed Math"}]},{id:"t5_logic",titleVi:"Quy luật khó",titleEn:"Hard Logic",icon:"logic",bg:"#f5f3ff",border:"#7c3aed",pill:"#7c3aed",activities:[{key:"pat2",labelVi:"🧩 Chuỗi số",labelEn:"🧩 Sequences"}]},{id:"t5_vocab",titleVi:"Từ nâng cao",titleEn:"Advanced Vocab",icon:"vocab",bg:"#fff1f2",border:"#e11d48",pill:"#e11d48",activities:[{key:"mean2",labelVi:"📚 Từ học thuật",labelEn:"📚 Advanced"}]}]},Xe=[{id:"welcome_bear",emoji:"🧸",en:"Teddy Bear",vi:"Gấu bông chào bé",rule:"Quà tặng làm quen",ruleEn:"Welcome gift",check:()=>!0},{id:"first_game",emoji:"🌟",en:"Rising Star",vi:"Ngôi sao đầu tiên",rule:"Hoàn thành 1 trò chơi bất kỳ",ruleEn:"Finish your 1st game",check:e=>e.gamesPlayed>=1},{id:"stars_10",emoji:"🍎",en:"Sweet Apple",vi:"Táo đỏ chăm ngoan",rule:"Đạt 10 ngôi sao",ruleEn:"Earn 10 stars",check:e=>e.stars>=10},{id:"stars_25",emoji:"🦋",en:"Butterfly",vi:"Bướm xinh bay cao",rule:"Đạt 25 ngôi sao",ruleEn:"Earn 25 stars",check:e=>e.stars>=25},{id:"stars_50",emoji:"🌈",en:"Rainbow",vi:"Cầu vồng rực rỡ",rule:"Đạt 50 ngôi sao",ruleEn:"Earn 50 stars",check:e=>e.stars>=50},{id:"stars_100",emoji:"🚀",en:"Space Rocket",vi:"Tên lửa siêu sao",rule:"Đạt 100 ngôi sao",ruleEn:"Earn 100 stars",check:e=>e.stars>=100},{id:"stars_200",emoji:"👑",en:"Golden Crown",vi:"Vương miện học giỏi",rule:"Đạt 200 ngôi sao",ruleEn:"Earn 200 stars",check:e=>e.stars>=200},{id:"perfect_1",emoji:"💯",en:"Perfect Score",vi:"Điểm tuyệt đối",rule:"Đạt 3 sao hoàn hảo trong 1 ván",ruleEn:"Get 3 stars in a game",check:e=>Object.values(e.gameStats||{}).some(i=>i.bestStars>=3)},{id:"perfect_5",emoji:"🏆",en:"Champion Trophy",vi:"Cúp vô địch",rule:"Đạt 3 sao ở 5 trò chơi khác nhau",ruleEn:"Get 3 stars in 5 games",check:e=>Object.values(e.gameStats||{}).filter(i=>i.bestStars>=3).length>=5},{id:"explorer_3",emoji:"🧭",en:"Explorer",vi:"Nhà thám hiểm nhí",rule:"Thử 3 trò chơi khác nhau",ruleEn:"Try 3 different games",check:e=>Object.keys(e.gameStats||{}).length>=3},{id:"explorer_8",emoji:"🗺️",en:"Adventurer",vi:"Chinh phục bản đồ",rule:"Thử 8 trò chơi khác nhau",ruleEn:"Try 8 different games",check:e=>Object.keys(e.gameStats||{}).length>=8},{id:"abc_fan",emoji:"🔤",en:"Alphabet Friend",vi:"Bạn của chữ cái",rule:"Hoàn thành Học chữ hoặc Tìm chữ cái",ruleEn:"Play Learn or Find ABCs",check:e=>!!(e.gameStats?.learn?.plays||e.gameStats?.find?.plays)},{id:"picnic_chef",emoji:"🧺",en:"Picnic Basket",vi:"Chuyên gia picnic",rule:"Hoàn thành Gấu đi picnic",ruleEn:"Finish Bear’s Picnic",check:e=>!!e.gameStats?.picnic?.plays},{id:"color_artist",emoji:"🎨",en:"Little Artist",vi:"Họa sĩ nhí",rule:"Hoàn thành Màu sắc hoặc Hình dạng",ruleEn:"Play Colors or Shapes",check:e=>!!(e.gameStats?.color?.plays||e.gameStats?.shape?.plays)},{id:"memory_owl",emoji:"🦉",en:"Wise Owl",vi:"Cú mèo siêu trí nhớ",rule:"Hoàn thành Lật thẻ trí nhớ",ruleEn:"Finish Memory Match",check:e=>!!(e.gameStats?.memory1?.plays||e.gameStats?.memory2?.plays)},{id:"spell_bee",emoji:"🐝",en:"Spelling Bee",vi:"Ong chăm đánh vần",rule:"Hoàn thành Ghép chữ",ruleEn:"Finish a Spelling game",check:e=>!!(e.gameStats?.spell?.plays||e.gameStats?.spell2?.plays)},{id:"math_wizard",emoji:"🧙",en:"Math Wizard",vi:"Phù thủy toán học",rule:"Hoàn thành 1 trò Toán học",ruleEn:"Finish any Math game",check:e=>!!(e.gameStats?.add10?.plays||e.gameStats?.math2?.plays||e.gameStats?.math3?.plays)},{id:"vocab_book",emoji:"📚",en:"Word Master",vi:"Kho từ vựng",rule:"Hoàn thành trò Từ vựng",ruleEn:"Finish a Vocabulary game",check:e=>!!(e.gameStats?.wordpic?.plays||e.gameStats?.mean1?.plays||e.gameStats?.mean2?.plays)},{id:"streak_3",emoji:"🔥",en:"3-Day Streak",vi:"Chăm học 3 ngày liền",rule:"Học 3 ngày liên tiếp",ruleEn:"Play 3 days in a row",check:e=>(e.streakDays||1)>=3},{id:"animal_friend",emoji:"🐾",en:"Animal Friend",vi:"Bạn nhỏ của thú cưng",rule:"Chơi Làm quen hoặc Tìm con vật (1–2 tuổi)",ruleEn:"Meet or Find Animals (Ages 1–2)",check:e=>!!(e.gameStats?.animalExplore?.plays||e.gameStats?.animalFind?.plays)},{id:"animal_ear",emoji:"🦁",en:"Sound Detective",vi:"Tai thính nghe tiếng kêu",rule:"Hoàn thành Con nào kêu thế nhỉ?",ruleEn:"Finish Who Says That?",check:e=>!!e.gameStats?.animalSound?.plays},{id:"vi_abc",emoji:"🪷",en:"Lotus Learner",vi:"Bé yêu Tiếng Việt",rule:"Chơi 29 Chữ cái hoặc Tìm chữ Việt",ruleEn:"Play Vietnamese Letters",check:e=>!!(e.gameStats?.learnVi?.plays||e.gameStats?.findVi?.plays)},{id:"vi_van",emoji:"🎓",en:"Phonics Scholar",vi:"Trạng nguyên ghép vần",rule:"Hoàn thành Tập ghép vần hoặc Luyện dấu thanh",ruleEn:"Finish Syllables or Tones",check:e=>!!(e.gameStats?.ghepVan?.plays||e.gameStats?.dauThanh?.plays)},{id:"games_15",emoji:"🦄",en:"Magic Unicorn",vi:"Kỳ lân diệu kỳ",rule:"Hoàn thành tổng cộng 15 ván chơi",ruleEn:"Complete 15 total games",check:e=>(e.gamesPlayed||0)>=15}];function fi(e){const i=new Set(e.unlockedStickers||["welcome_bear"]),t=[];for(const a of Xe)!i.has(a.id)&&a.check(e)&&(i.add(a.id),t.push(a));return e.unlockedStickers=Array.from(i),t}const Fi="behocchoi_v2";function Ge(){const e=new Date,i=e.getFullYear(),t=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0");return`${i}-${t}-${a}`}function Bn(e,i){if(!e||!i)return 0;const t=new Date(`${e}T00:00:00`),a=new Date(`${i}T00:00:00`);return Math.round((a-t)/864e5)}function Gt(e,i,t="bear",a=0){return{id:e,name:(i||"Bé Gấu").trim().slice(0,18),avatar:t,preferredAge:null,stars:a,spentStars:0,gamesPlayed:0,totalCorrectFirst:0,totalQuestions:0,gameStats:{},weakItems:{},dailyQuest:{date:Ge(),gamesToday:0,target:2,claimed:!1},ownedAccessories:[],equipped:{hat:null,face:null,neck:null},unlockedStickers:["welcome_bear"],hasUnseenSticker:!1,streakDays:1,lastPlayDate:Ge(),playSeconds:0}}function ki(){let e=0;try{e=Math.max(0,parseInt(localStorage.getItem("stars")||"0",10)||0)}catch{e=0}const i=Gt("p1","Bé Gấu","bear",e);return fi(i),{version:2,activeProfileId:"p1",profiles:[i],settings:{language:"both",sfx:!0,tts:!0,speechSpeedMode:"auto",customSpeed:1,autoPlayDelayMs:1300,speechRate:.82,haptics:!0,theme:"auto",timerLimitMinutes:0,timerElapsedMs:0,timerLocked:!1}}}class Pn{constructor(){this.state=this.load(),this.listeners=new Set,this._playTicks=0,this.touchStreak()}load(){try{const i=localStorage.getItem(Fi);if(!i)return ki();const t=JSON.parse(i);if(!t||!Array.isArray(t.profiles)||t.profiles.length===0)return ki();const a=ki();return t.settings={...a.settings,...t.settings||{}},t.profiles=t.profiles.map(n=>({spentStars:0,weakItems:{},dailyQuest:{date:Ge(),gamesToday:0,target:2,claimed:!1},ownedAccessories:[],equipped:{hat:null,face:null,neck:null},...n})),t.profiles.some(n=>n.id===t.activeProfileId)||(t.activeProfileId=t.profiles[0].id),t}catch{return ki()}}save(){try{localStorage.setItem(Fi,JSON.stringify(this.state))}catch{}this.listeners.forEach(i=>i(this.state))}subscribe(i){return this.listeners.add(i),()=>this.listeners.delete(i)}get settings(){return this.state.settings}get profiles(){return this.state.profiles}get activeProfile(){return this.state.profiles.find(i=>i.id===this.state.activeProfileId)||this.state.profiles[0]}touchStreak(){const i=this.activeProfile,t=Ge();if(!i.lastPlayDate){i.lastPlayDate=t,i.streakDays=1,this.save();return}const a=Bn(i.lastPlayDate,t);a===1?(i.streakDays=(i.streakDays||1)+1,i.lastPlayDate=t,fi(i).length&&(i.hasUnseenSticker=!0),this.save()):a>1&&(i.streakDays=1,i.lastPlayDate=t,this.save())}setActiveProfile(i){this.state.profiles.some(t=>t.id===i)&&(this.state.activeProfileId=i,this.touchStreak(),this.save())}addProfile(i,t="rabbit"){if(this.state.profiles.length>=4)return null;const a="p_"+Date.now().toString(36),n=Gt(a,i||`Bé ${this.state.profiles.length+1}`,t,0);return this.state.profiles.push(n),this.state.activeProfileId=a,this.save(),n}updateProfile(i,t){const a=this.state.profiles.find(n=>n.id===i);a&&(typeof t.name=="string"&&t.name.trim()&&(a.name=t.name.trim().slice(0,18)),typeof t.avatar=="string"&&(a.avatar=t.avatar),t.preferredAge!==void 0&&(a.preferredAge=t.preferredAge),this.save())}deleteProfile(i){return this.state.profiles.length<=1?!1:(this.state.profiles=this.state.profiles.filter(t=>t.id!==i),this.state.activeProfileId===i&&(this.state.activeProfileId=this.state.profiles[0].id),this.save(),!0)}addStar(i=1){const t=this.activeProfile;t.stars=(t.stars||0)+i;const a=fi(t);return a.length&&(t.hasUnseenSticker=!0),this.save(),a}recordGameResult(i,{correctFirst:t,total:a}){const n=this.activeProfile;n.gamesPlayed=(n.gamesPlayed||0)+1,n.totalCorrectFirst=(n.totalCorrectFirst||0)+t,n.totalQuestions=(n.totalQuestions||0)+a;const s=a>0?t/a:1,c=s>=.99?3:s>=.7?2:1;n.gameStats||(n.gameStats={});const o=n.gameStats[i]||{plays:0,bestStars:0,totalCorrect:0,totalQuestions:0};o.plays+=1,o.bestStars=Math.max(o.bestStars,c),o.totalCorrect+=t,o.totalQuestions+=a,n.gameStats[i]=o;const d=fi(n);d.length&&(n.hasUnseenSticker=!0);const m=Ge();(!n.dailyQuest||n.dailyQuest.date!==m)&&(n.dailyQuest={date:m,gamesToday:0,target:2,claimed:!1}),n.dailyQuest.gamesToday+=1;let _=!1;if(n.dailyQuest.gamesToday>=n.dailyQuest.target&&!n.dailyQuest.claimed){n.dailyQuest.claimed=!0,n.stars=(n.stars||0)+3,_=!0;const b=fi(n);b.length&&(n.hasUnseenSticker=!0,d.push(...b))}return this.save(),{earnedStars:c,newlyUnlocked:d,questCompleted:_}}getDailyQuest(){const i=this.activeProfile,t=Ge();return(!i.dailyQuest||i.dailyQuest.date!==t)&&(i.dailyQuest={date:t,gamesToday:0,target:2,claimed:!1}),i.dailyQuest}recordItemOutcome(i,{correct:t,labelVi:a,labelEn:n,gameKey:s}){if(!i)return;const c=this.activeProfile;if(c.weakItems||(c.weakItems={}),t)c.weakItems[i]&&(c.weakItems[i].misses-=1,c.weakItems[i].misses<=0&&delete c.weakItems[i],this.save());else{const o=c.weakItems[i]||{labelVi:a,labelEn:n,gameKey:s,misses:0,lastSeen:0};o.misses=Math.min(5,(o.misses||0)+1),o.labelVi=a||o.labelVi,o.labelEn=n||o.labelEn,o.gameKey=s||o.gameKey,o.lastSeen=Date.now(),c.weakItems[i]=o,this.save()}}getWeakKeys(i){const a=this.activeProfile.weakItems||{};return Object.entries(a).filter(([,n])=>!i||n.gameKey===i).sort((n,s)=>(s[1].misses||0)-(n[1].misses||0)).map(([n])=>n)}getWeakSummary(i=6){const t=this.activeProfile;return Object.entries(t.weakItems||{}).sort((a,n)=>(n[1].misses||0)-(a[1].misses||0)).slice(0,i).map(([a,n])=>({key:a,...n}))}getAvailableStars(){const i=this.activeProfile;return Math.max(0,(i.stars||0)-(i.spentStars||0))}buyAccessory(i){const t=this.activeProfile;return t.ownedAccessories||(t.ownedAccessories=[]),t.ownedAccessories.includes(i.id)?!0:this.getAvailableStars()<i.cost?!1:(t.spentStars=(t.spentStars||0)+i.cost,t.ownedAccessories.push(i.id),t.equipped||(t.equipped={hat:null,face:null,neck:null}),t.equipped[i.slot]=i.id,this.save(),!0)}toggleAccessory(i){const t=this.activeProfile;return t.ownedAccessories?.includes(i.id)?(t.equipped||(t.equipped={hat:null,face:null,neck:null}),t.equipped[i.slot]=t.equipped[i.slot]===i.id?null:i.id,this.save(),!0):!1}markStickersSeen(){const i=this.activeProfile;i.hasUnseenSticker&&(i.hasUnseenSticker=!1,this.save())}resetActiveProfileProgress(){const i=this.activeProfile;i.stars=0,i.spentStars=0,i.gamesPlayed=0,i.totalCorrectFirst=0,i.totalQuestions=0,i.gameStats={},i.weakItems={},i.dailyQuest={date:Ge(),gamesToday:0,target:2,claimed:!1},i.ownedAccessories=[],i.equipped={hat:null,face:null,neck:null},i.unlockedStickers=["welcome_bear"],i.hasUnseenSticker=!1,i.playSeconds=0,this.save()}updateSettings(i){this.state.settings={...this.state.settings,...i},this.save()}setTimerLimit(i){this.state.settings.timerLimitMinutes=i,this.state.settings.timerElapsedMs=0,this.state.settings.timerLocked=!1,this.save()}addActivePlayTime(i){if(i<=0)return!1;const t=this.activeProfile;t.playSeconds=(t.playSeconds||0)+i/1e3;const a=this.state.settings.timerLimitMinutes||0;if(a>0&&!this.state.settings.timerLocked&&(this.state.settings.timerElapsedMs=(this.state.settings.timerElapsedMs||0)+i,this.state.settings.timerElapsedMs>=a*6e4))return this.state.settings.timerLocked=!0,this.save(),!0;if(this._playTicks=(this._playTicks||0)+1,this._playTicks>=10){this._playTicks=0;try{localStorage.setItem(Fi,JSON.stringify(this.state))}catch{}}return!1}getRemainingTimerMs(){const i=this.state.settings.timerLimitMinutes||0;return i<=0?null:Math.max(0,i*6e4-(this.state.settings.timerElapsedMs||0))}}const v=new Pn;function G(){return v.settings.language||"both"}function Ie(e,i){const t=G();return t==="en"?{primary:e||i,secondary:""}:t==="vi"?{primary:i||e,secondary:""}:{primary:e||i,secondary:i&&i!==e?i:""}}function ke(e,{keepEnglishWord:i=!1}={}){const t=G();if(t==="both")return e;if(t==="en"){const n=e.filter(([,s])=>s==="sfx"||s.startsWith("en"));return n.some(([,s])=>s.startsWith("en"))?n:e}if(i)return e;const a=e.filter(([,n])=>n==="sfx"||n.startsWith("vi"));return a.some(([,n])=>n.startsWith("vi"))?a:e}const vi=[{id:"vi",flag:"🌐",short:"VI",label:"Tiếng Việt"},{id:"en",flag:"🌐",short:"EN",label:"English"},{id:"both",flag:"🌐",short:"VI+EN",label:"Song ngữ"}],Et={vi:{chooseLang:"Chọn ngôn ngữ",langChanged:"🇻🇳 Đã chuyển sang Tiếng Việt",homeAria:"Về trang chủ",profileAria:"Hồ sơ bé",stickersAria:"Sổ Sticker và Số sao",parentAria:"Góc phụ huynh",muteAria:"Bật hoặc tắt âm thanh",speedAria:"Tự chỉnh tốc độ đọc và chạy thẻ",speedTitle:"Tự chỉnh tốc độ",speedVoiceLabel:"🗣️ Tốc độ giọng đọc",speedAutoDelayLabel:"▶️ Nhịp chuyển thẻ khi Tự chạy",speedPresetAuto:"✨ Theo tuổi",speedTestBtn:"🔊 Nghe thử tốc độ này",speedSeconds:e=>`${e} giây`,speedToast:e=>`⚡ Tốc độ: ${e}`,closeAria:"Đóng",backTopicsAria:"Quay lại chủ đề",muteOn:"🔊 Đã bật lại âm thanh & giọng đọc",muteOff:"🔇 Đã tạm tắt âm thanh",agePromptEn:"Xin chào",agePromptSub:"Bé chọn nhóm tuổi để bắt đầu nhé",parentHint:"Ba mẹ chạm biểu tượng ⚙️ góc trên để quản lý hồ sơ, hẹn giờ chơi & cài đặt",pickGameSub:"Chọn trò chơi bé thích nào!",changeAge:"🔄 Đổi nhóm tuổi",stickerBookBtn:"🏅 Sổ Sticker",backToPlay:"🏠 Quay lại chơi",stickerTitle:"Sổ Sticker",stickerOf:(e,i,t)=>`Sổ Sticker của ${e} (${i}/${t})`,statStars:"Ngôi sao",statGames:"Ván đã chơi",statStreak:"Ngày liên tiếp",lockedLabel:"Chưa mở",playAgain:"🔄 Chơi lại",moreGames:"🏠 Chọn trò khác",completeTitle:"Giỏi quá!",completeSubOk:(e,i)=>`Bé trả lời đúng ngay lần đầu ${e}/${i} câu!`,completeSubDone:"Bé hoàn thành xuất sắc rồi!",newStickerTitle:"🎁 Bé vừa mở khóa Sticker mới!",toastSticker:(e,i)=>`🎁 Mở khóa Sticker: ${e} ${i}`,tryAgainPrimary:"Thử lại nhé!",tryAgainSpell:"Thử chữ khác nhé!",gateTitle:"🔒 Cổng phụ huynh",gateDesc:"Vui lòng trả lời phép tính dành cho người lớn để tiếp tục:",gateWrong:"Chưa đúng, ba mẹ thử lại nhé!",dashTitle:"👨‍👩‍👧 Góc phụ huynh",tabProfiles:"👶 Hồ sơ",tabTimer:"⏱️ Hẹn giờ",tabSettings:"⚙️ Cài đặt",activeTag:"Đang chọn",gamesShort:"ván",namePlaceholder:"Tên bé (vd: Bông)...",addKid:"+ Thêm bé",maxProfiles:"Đã đạt tối đa 4 hồ sơ bé.",progressOf:e=>`📊 Tiến độ của ${e}`,statDone:"Ván hoàn thành",statAcc:"Đúng lần đầu",statTime:"Thời gian học",noStatsYet:"Bé chơi xong ván đầu tiên sẽ hiện thống kê kỹ năng tại đây.",resetBtn:"Đặt lại sao & tiến trình của bé này",resetConfirm:"Nhấn lần nữa để xác nhận xóa tiến trình",delConfirm:"Xóa?",timerDesc:"Bộ đếm chỉ tính <strong>thời gian bé đang mở ứng dụng</strong> (tự tạm dừng khi tắt màn hình). Thay đổi hẹn giờ không làm mất ván bé đang chơi.",timerRemainLabel:"Thời gian chơi còn lại",unlimited:"Không giới hạn",minutes:e=>`${e} phút`,fmtRemain:(e,i)=>`${e} phút ${String(i).padStart(2,"0")} giây`,unlockNow:"Mở khóa tiếp tục chơi (+10 phút)",setLanguage:"Ngôn ngữ hiển thị & giọng đọc",setTts:"🗣️ Giọng đọc",setSfx:"🎵 Âm thanh hiệu ứng",setHaptics:"📳 Rung phản hồi (iPhone)",setRate:"Tốc độ giọng đọc (tự chậm hơn với bé nhỏ)",rateAuto:"Theo tuổi",rateSlow:"Rất chậm",rateNormal:"Vừa",setTheme:"Giao diện Sáng / Tối",themeAuto:"Tự động",themeLight:"Sáng",themeDark:"Tối",shareBtn:"📤 Chia sẻ link cho phụ huynh khác",shareCopied:"✅ Đã sao chép link để dán vào Zalo / Messenger!",privacySummary:"🛡️ Chính sách quyền riêng tư (Việt / English)",footerMeta:"Phiên bản 2.0.0 · 100% Ngoại tuyến · Không quảng cáo",timeUpTitle:"🌙 Hết giờ chơi rồi!",timeUpDesc:"Bé nghỉ mắt và uống nước nhé. Hẹn gặp lại bé sau!",timeUpUnlock:"🔒 Phụ huynh mở khóa",picnicBasket:"Giỏ picnic",memoryHint:(e,i)=>`Lật 2 thẻ giống nhau nhé! (${e}/${i})`,memoryWin:(e,i)=>`Bé tìm đủ ${e} cặp chỉ trong ${i} lượt lật!`,spellWin:e=>`Bé đã ghép đúng ${e} từ tiếng Anh!`},en:{chooseLang:"Choose Language",langChanged:"🇺🇸 Switched to English",homeAria:"Home",profileAria:"Child profile",stickersAria:"Sticker Book and Stars",parentAria:"Parent Dashboard",muteAria:"Toggle sound",speedAria:"Adjust reading and auto-play speed",speedTitle:"Custom Speed",speedVoiceLabel:"🗣️ Voice Reading Speed",speedAutoDelayLabel:"▶️ Auto-Play Card Pace",speedPresetAuto:"✨ By Age",speedTestBtn:"🔊 Preview This Speed",speedSeconds:e=>`${e}s`,speedToast:e=>`⚡ Speed: ${e}`,closeAria:"Close",backTopicsAria:"Back to topics",muteOn:"🔊 Sound & voice turned on",muteOff:"🔇 Sound muted",agePromptEn:"Hello",agePromptSub:"Pick an age group to start playing!",parentHint:"Parents: tap the ⚙️ icon above for profiles, play timer & settings",pickGameSub:"Choose a fun game to play!",changeAge:"🔄 Change Age",stickerBookBtn:"🏅 Sticker Book",backToPlay:"🏠 Back to Games",stickerTitle:"Sticker Book!",stickerOf:(e,i,t)=>`${e}’s Stickers (${i}/${t})`,statStars:"Stars",statGames:"Games Played",statStreak:"Day Streak",lockedLabel:"Locked",playAgain:"🔄 Play Again",moreGames:"🏠 More Games",completeTitle:"Awesome Job!",completeSubOk:(e,i)=>`You got ${e}/${i} right on the first try!`,completeSubDone:"You completed every round!",newStickerTitle:"🎁 New Sticker Unlocked!",toastSticker:(e,i)=>`🎁 Unlocked Sticker: ${e} ${i}`,tryAgainPrimary:"Try again!",tryAgainSpell:"Try another letter!",gateTitle:"🔒 Parent Gate",gateDesc:"Please solve this adult math question to continue:",gateWrong:"Not quite right, please try again!",dashTitle:"👨‍👩‍👧 Parent Dashboard",tabProfiles:"👶 Profiles",tabTimer:"⏱️ Timer",tabSettings:"⚙️ Settings",activeTag:"Active",gamesShort:"games",namePlaceholder:"New child name (e.g. Lily)...",addKid:"+ Add",maxProfiles:"Maximum 4 child profiles reached.",progressOf:e=>`📊 ${e}’s Progress`,statDone:"Completed",statAcc:"1st-Try Acc.",statTime:"Play Time",noStatsYet:"Complete a game to see skill progress here.",resetBtn:"Reset stars & progress for this child",resetConfirm:"Tap again to confirm reset",delConfirm:"Delete?",timerDesc:"Counts <strong>active screen time only</strong> (pauses when screen locks). Changing the timer won’t interrupt the current game.",timerRemainLabel:"Play time remaining",unlimited:"Unlimited",minutes:e=>`${e} min`,fmtRemain:(e,i)=>`${e}m ${String(i).padStart(2,"0")}s`,unlockNow:"Unlock & continue (+10 min)",setLanguage:"App Language & Voice",setTts:"🗣️ Voice Reading (TTS)",setSfx:"🎵 Sound Effects",setHaptics:"📳 Haptic Feedback (iPhone)",setRate:"Voice Speed (auto-slower for toddlers)",rateAuto:"By Age",rateSlow:"Very Slow",rateNormal:"Normal",setTheme:"Appearance (Light / Dark)",themeAuto:"Auto",themeLight:"Light",themeDark:"Dark",shareBtn:"📤 Share app link with parents",shareCopied:"✅ Link copied! Paste it to share with friends.",privacySummary:"🛡️ Privacy Policy (Vietnamese / English)",footerMeta:"Version 2.0.0 · 100% Offline · Ad-Free",timeUpTitle:"🌙 Time’s Up!",timeUpDesc:"Time to rest your eyes! See you next time!",timeUpUnlock:"🔒 Parent Unlock",picnicBasket:"Picnic Basket",memoryHint:(e,i)=>`Flip 2 matching cards! (${e}/${i})`,memoryWin:(e,i)=>`You matched all ${e} pairs in ${i} flips!`,spellWin:e=>`You spelled all ${e} words right!`}};function ae(){return G()==="en"?Et.en:Et.vi}var Yi;(function(e){e[e.Flush=0]="Flush",e[e.Add=1]="Add"})(Yi||(Yi={}));const si=Re("TextToSpeech",{web:()=>Bi(()=>import("./web-DUwYG7vr.js"),[],import.meta.url).then(e=>new e.TextToSpeechWeb)}),xi={"vi|đây là bạn chó con nè":"./audio/vi_358499625e.mp3","vi|bạn chó con ở đâu nhỉ?":"./audio/vi_4740630159.mp3","vi|đố bé biết bạn nào vừa kêu thế nhỉ?":"./audio/vi_92f3d93abe.mp3","en|this is a cute puppy dog":"./audio/en_edac531fd2.mp3","en|where is the puppy dog?":"./audio/en_2e8db9fc3b.mp3","en|listen! which animal makes this sound?":"./audio/en_e0147e60d1.mp3","vi|đây là bạn mèo con dễ thương nè":"./audio/vi_cb47178ed4.mp3","vi|bạn mèo con ở đâu nhỉ?":"./audio/vi_1055a3d947.mp3","vi|bé nghe xem, bạn nào vừa kêu thế nhỉ?":"./audio/vi_8c7db524d3.mp3","en|this is a sweet little cat":"./audio/en_6409dfcbb4.mp3","en|where is the little cat?":"./audio/en_476a9ca0e7.mp3","en|who makes this sound?":"./audio/en_2b24525188.mp3","vi|đây là bạn vịt vàng đang bơi nè":"./audio/vi_c04de27a79.mp3","vi|bạn vịt vàng ở đâu nhỉ?":"./audio/vi_ec0cadc091.mp3","vi|bạn nào đang kêu đó bé ơi?":"./audio/vi_3527b75734.mp3","en|this is a happy yellow duck":"./audio/en_9f2858f91b.mp3","en|where is the yellow duck?":"./audio/en_b6ee5ab6df.mp3","vi|đây là chú gà trống nè":"./audio/vi_ab3d9c876a.mp3","vi|chú gà trống ở đâu nhỉ?":"./audio/vi_50d97d3df8.mp3","en|this is a morning rooster":"./audio/en_6143afd705.mp3","en|where is the rooster?":"./audio/en_cb9d882dc5.mp3","vi|đây là bạn bò sữa nè":"./audio/vi_1209b318ad.mp3","vi|bạn bò sữa ở đâu nhỉ?":"./audio/vi_8125d7d646.mp3","en|this is a friendly cow":"./audio/en_ddb0b12594.mp3","en|where is the cow?":"./audio/en_060ebeb328.mp3","vi|đây là bạn heo hồng nè":"./audio/vi_2a6ed78a79.mp3","vi|bạn heo hồng ở đâu nhỉ?":"./audio/vi_909ad71473.mp3","en|this is a chubby pink piggy":"./audio/en_a4536dd4d5.mp3","en|where is the pink piggy?":"./audio/en_881aaa7f86.mp3","vi|đây là bạn ếch xanh nè":"./audio/vi_43759dbe6e.mp3","vi|bạn ếch xanh ở đâu nhỉ?":"./audio/vi_0222103a99.mp3","en|this is a happy green frog":"./audio/en_409b18c60d.mp3","en|where is the green frog?":"./audio/en_653b0d6a12.mp3","vi|đây là bạn cừu trắng lông mềm nè":"./audio/vi_f94f661f3d.mp3","vi|bạn cừu trắng ở đâu nhỉ?":"./audio/vi_f553c71630.mp3","en|this is a fluffy white sheep":"./audio/en_cd4167495d.mp3","en|where is the white sheep?":"./audio/en_f1952837ff.mp3","vi|đây là chú sư tử nè":"./audio/vi_9dca22f095.mp3","vi|chú sư tử ở đâu nhỉ?":"./audio/vi_7f519981ca.mp3","en|this is a brave golden lion":"./audio/en_1b222bbd3c.mp3","en|where is the lion?":"./audio/en_68da8663a2.mp3","vi|đây là chú voi có cái vòi dài nè":"./audio/vi_b8e87e1b89.mp3","vi|chú voi to ở đâu nhỉ?":"./audio/vi_0fc9ea65c5.mp3","en|this is a big gentle elephant":"./audio/en_977a1d182a.mp3","en|where is the elephant?":"./audio/en_59d33f10f5.mp3","vi|đây là bạn khỉ con thích ăn chuối nè":"./audio/vi_446084bb5b.mp3","vi|bạn khỉ con ở đâu nhỉ?":"./audio/vi_9b8dda7d21.mp3","en|this is a playful little monkey":"./audio/en_6e4b349246.mp3","en|where is the monkey?":"./audio/en_b71c1997b5.mp3","vi|đây là bạn cá nhỏ đang bơi dưới nước nè":"./audio/vi_871aa898c8.mp3","vi|bạn cá nhỏ ở đâu nhỉ?":"./audio/vi_a00a510fda.mp3","vi|bạn nào đang bơi tung tăng dưới nước nhỉ?":"./audio/vi_66fb57b7a2.mp3","en|this is a little swimming fish":"./audio/en_f9b0e02f12.mp3","en|where is the little fish?":"./audio/en_9a5da0929f.mp3","en|who swims in the bubbling water?":"./audio/en_6e67beef50.mp3","vi|quả táo":"./audio/vi_40f7f99cbf.mp3","en|apple":"./audio/en_a07ab6975c.mp3","vi|quả táo ở đâu nhỉ?":"./audio/vi_c21ec7b2ec.mp3","en|where is the apple?":"./audio/en_9d248bf44b.mp3","vi|quả chuối":"./audio/vi_624e9f80ae.mp3","en|banana":"./audio/en_9d9310ff5e.mp3","vi|quả chuối ở đâu nhỉ?":"./audio/vi_aebefa6721.mp3","en|where is the banana?":"./audio/en_25aae9bac1.mp3","vi|quả cam":"./audio/vi_4bb7845961.mp3","en|orange":"./audio/en_a5b7ca953a.mp3","vi|quả cam ở đâu nhỉ?":"./audio/vi_af139b60d1.mp3","en|where is the orange?":"./audio/en_f489226b87.mp3","vi|chùm nho":"./audio/vi_83e419329e.mp3","en|grapes":"./audio/en_d1499b8975.mp3","vi|chùm nho ở đâu nhỉ?":"./audio/vi_10f6339b5e.mp3","en|where is the grapes?":"./audio/en_e5485606f6.mp3","vi|quả dâu tây":"./audio/vi_54434fed00.mp3","en|strawberry":"./audio/en_c6f5a0cdb1.mp3","vi|quả dâu tây ở đâu nhỉ?":"./audio/vi_faf4ea6345.mp3","en|where is the strawberry?":"./audio/en_69fc12b81f.mp3","vi|quả dưa hấu":"./audio/vi_d85c34141c.mp3","en|watermelon":"./audio/en_20093742eb.mp3","vi|quả dưa hấu ở đâu nhỉ?":"./audio/vi_d4175628e8.mp3","en|where is the watermelon?":"./audio/en_0b99372837.mp3","vi|quả dứa":"./audio/vi_a4a913e378.mp3","en|pineapple":"./audio/en_92a79723d7.mp3","vi|quả dứa ở đâu nhỉ?":"./audio/vi_5683ee59c7.mp3","en|where is the pineapple?":"./audio/en_32be0636eb.mp3","vi|quả xoài":"./audio/vi_39aa536246.mp3","en|mango":"./audio/en_036a6b88b6.mp3","vi|quả xoài ở đâu nhỉ?":"./audio/vi_77a80e430e.mp3","en|where is the mango?":"./audio/en_2a1c662990.mp3","vi|xe ô tô":"./audio/vi_9bf193b01e.mp3","en|car":"./audio/en_7888d2d9cc.mp3","vi|xe ô tô ở đâu nhỉ?":"./audio/vi_dae2cb77c8.mp3","en|where is the car?":"./audio/en_2a3c29b593.mp3","vi|xe buýt":"./audio/vi_41c3355ee2.mp3","en|bus":"./audio/en_f7deead4b7.mp3","vi|xe buýt ở đâu nhỉ?":"./audio/vi_7e2fbb42b8.mp3","en|where is the bus?":"./audio/en_60c56693f1.mp3","vi|tàu hỏa":"./audio/vi_efe20ce0d8.mp3","en|train":"./audio/en_13fe4c5ba7.mp3","vi|tàu hỏa ở đâu nhỉ?":"./audio/vi_342edce55f.mp3","en|where is the train?":"./audio/en_f44ded3ac6.mp3","vi|máy bay":"./audio/vi_0575db821b.mp3","en|airplane":"./audio/en_2592c510b4.mp3","vi|máy bay ở đâu nhỉ?":"./audio/vi_c01c5682cf.mp3","en|where is the airplane?":"./audio/en_dadaa7ed41.mp3","vi|tàu thủy":"./audio/vi_b79b9d9f57.mp3","en|boat":"./audio/en_d2c44ae66a.mp3","vi|tàu thủy ở đâu nhỉ?":"./audio/vi_9eb7483edf.mp3","en|where is the boat?":"./audio/en_b9ef79537b.mp3","vi|xe đạp":"./audio/vi_b3662ef522.mp3","en|bicycle":"./audio/en_2656746569.mp3","vi|xe đạp ở đâu nhỉ?":"./audio/vi_226bd4fb7f.mp3","en|where is the bicycle?":"./audio/en_f4193b83d0.mp3","vi|hoa hồng":"./audio/vi_c7f9793222.mp3","en|rose":"./audio/en_d5f305e0ce.mp3","vi|hoa hồng ở đâu nhỉ?":"./audio/vi_f09a4f3fa0.mp3","en|where is the rose?":"./audio/en_3f52402e6f.mp3","vi|hoa hướng dương":"./audio/vi_0bb4e89bbe.mp3","en|sunflower":"./audio/en_6e3bea3cd1.mp3","vi|hoa hướng dương ở đâu nhỉ?":"./audio/vi_b5cf0651d1.mp3","en|where is the sunflower?":"./audio/en_1efc5a5814.mp3","vi|hoa sen":"./audio/vi_83e4231eaf.mp3","en|lotus":"./audio/en_116f9b4c0b.mp3","vi|hoa sen ở đâu nhỉ?":"./audio/vi_39ba4729d0.mp3","en|where is the lotus?":"./audio/en_b550ab0176.mp3","vi|hoa mai":"./audio/vi_8c772f9b98.mp3","en|apricot blossom":"./audio/en_394fc0a426.mp3","vi|hoa mai ở đâu nhỉ?":"./audio/vi_264618e162.mp3","en|where is the apricot blossom?":"./audio/en_7af116a282.mp3","vi|hoa cúc":"./audio/vi_1ab79d6490.mp3","en|daisy":"./audio/en_a41d0d75b1.mp3","vi|hoa cúc ở đâu nhỉ?":"./audio/vi_dd7f30b220.mp3","en|where is the daisy?":"./audio/en_aaf99defb1.mp3","vi|hoa tulip":"./audio/vi_2b85bc1033.mp3","en|tulip":"./audio/en_9d8f486ec8.mp3","vi|hoa tulip ở đâu nhỉ?":"./audio/vi_0f0c504ae4.mp3","en|where is the tulip?":"./audio/en_4c60b0cc68.mp3","vi|cái ba lô":"./audio/vi_c3efcae11f.mp3","en|backpack":"./audio/en_74e3246a4a.mp3","vi|cái ba lô ở đâu nhỉ?":"./audio/vi_67193f140f.mp3","en|where is the backpack?":"./audio/en_1f9726a6fd.mp3","vi|cái cốc":"./audio/vi_d35ac5895f.mp3","en|cup":"./audio/en_942152146e.mp3","vi|cái cốc ở đâu nhỉ?":"./audio/vi_1fc96a3f94.mp3","en|where is the cup?":"./audio/en_76b41f0643.mp3","vi|cái mũ":"./audio/vi_b08febbb5f.mp3","en|hat":"./audio/en_af36674316.mp3","vi|cái mũ ở đâu nhỉ?":"./audio/vi_e9aab338a0.mp3","en|where is the hat?":"./audio/en_de64689160.mp3","vi|quả bóng":"./audio/vi_175cdf78be.mp3","en|ball":"./audio/en_282961f0da.mp3","vi|quả bóng ở đâu nhỉ?":"./audio/vi_3802ee1432.mp3","en|where is the ball?":"./audio/en_f89d09c4aa.mp3","vi|quyển sách":"./audio/vi_05be0c5005.mp3","en|book":"./audio/en_a847cc9b46.mp3","vi|quyển sách ở đâu nhỉ?":"./audio/vi_a2c54a8307.mp3","en|where is the book?":"./audio/en_3105c17db7.mp3","vi|đôi giày":"./audio/vi_79f71a16a5.mp3","en|shoes":"./audio/en_a991c33f5f.mp3","vi|đôi giày ở đâu nhỉ?":"./audio/vi_9b2609d3f4.mp3","en|where is the shoes?":"./audio/en_c3922dc2be.mp3","vi|cái ô":"./audio/vi_0e354a117a.mp3","en|umbrella":"./audio/en_d0c1091526.mp3","vi|cái ô ở đâu nhỉ?":"./audio/vi_5dc6710af6.mp3","en|where is the umbrella?":"./audio/en_0c5790b2e3.mp3","vi|đồng hồ":"./audio/vi_b4defad5f1.mp3","en|clock":"./audio/en_434f51b2e0.mp3","vi|đồng hồ ở đâu nhỉ?":"./audio/vi_f92bce7ba8.mp3","en|where is the clock?":"./audio/en_ce0e8fd7ca.mp3","vi|đôi mắt":"./audio/vi_df59033bd7.mp3","en|eyes":"./audio/en_5b5768fb67.mp3","vi|đôi mắt ở đâu nhỉ?":"./audio/vi_a281688f69.mp3","en|where is the eyes?":"./audio/en_2bd9468f4a.mp3","vi|cái mũi":"./audio/vi_4d1ae17dfe.mp3","en|nose":"./audio/en_99931ca91c.mp3","vi|cái mũi ở đâu nhỉ?":"./audio/vi_1dd7d41441.mp3","en|where is the nose?":"./audio/en_2f895f21d9.mp3","vi|cái miệng":"./audio/vi_2bd46c6e1d.mp3","en|mouth":"./audio/en_dc0ba5f0d4.mp3","vi|cái miệng ở đâu nhỉ?":"./audio/vi_0185a19cad.mp3","en|where is the mouth?":"./audio/en_a32abd2469.mp3","vi|đôi tai":"./audio/vi_52f7799265.mp3","en|ears":"./audio/en_c698e86d95.mp3","vi|đôi tai ở đâu nhỉ?":"./audio/vi_6c3e56c45b.mp3","en|where is the ears?":"./audio/en_f23eb0c8d6.mp3","vi|bàn tay":"./audio/vi_b0a2a29c44.mp3","en|hand":"./audio/en_803d33294a.mp3","vi|bàn tay ở đâu nhỉ?":"./audio/vi_39384032ba.mp3","en|where is the hand?":"./audio/en_81e97a8b93.mp3","vi|bàn chân":"./audio/vi_e09344156e.mp3","en|foot":"./audio/en_6d27094b1e.mp3","vi|bàn chân ở đâu nhỉ?":"./audio/vi_5cb2016e86.mp3","en|where is the foot?":"./audio/en_a1f6251888.mp3","vi|ông nội":"./audio/vi_af70dedb86.mp3","en|grandpa":"./audio/en_ab8cabaeae.mp3","vi|ông ở đâu nhỉ?":"./audio/vi_f0ccc53104.mp3","en|where is the grandpa?":"./audio/en_a3e607f7f6.mp3","vi|bà nội":"./audio/vi_e0bfc420e6.mp3","en|grandma":"./audio/en_f610a88426.mp3","vi|bà ở đâu nhỉ?":"./audio/vi_0fbd4e3ac1.mp3","en|where is the grandma?":"./audio/en_2f7492c907.mp3","vi|bố":"./audio/vi_78d6abd961.mp3","en|dad":"./audio/en_38bddff7de.mp3","vi|bố ở đâu nhỉ?":"./audio/vi_d96d54f99b.mp3","en|where is the dad?":"./audio/en_0f6f43f804.mp3","vi|mẹ":"./audio/vi_7148c3b256.mp3","en|mom":"./audio/en_416904793d.mp3","vi|mẹ ở đâu nhỉ?":"./audio/vi_3488033b7c.mp3","en|where is the mom?":"./audio/en_fa6d9cb265.mp3","vi|anh trai":"./audio/vi_c074fa66ef.mp3","en|brother":"./audio/en_c1830a2abf.mp3","vi|anh trai ở đâu nhỉ?":"./audio/vi_e45c5a0952.mp3","en|where is the brother?":"./audio/en_2137364bdc.mp3","vi|em bé":"./audio/vi_4e1ae81f5c.mp3","en|baby":"./audio/en_76ba84fca3.mp3","vi|em bé ở đâu nhỉ?":"./audio/vi_4ca92e03bf.mp3","en|where is the baby?":"./audio/en_06abf18e06.mp3","vi|số không":"./audio/vi_856a9b23d3.mp3","en|zero":"./audio/en_b26701ca31.mp3","vi|số một":"./audio/vi_24f9c679e0.mp3","en|one":"./audio/en_2c61a3ba88.mp3","vi|số hai":"./audio/vi_a6911716c6.mp3","en|two":"./audio/en_fae2c765c3.mp3","vi|số ba":"./audio/vi_5263c64c0e.mp3","en|three":"./audio/en_af56e89de9.mp3","vi|số bốn":"./audio/vi_644a3c754e.mp3","en|four":"./audio/en_c32cac2b76.mp3","vi|số năm":"./audio/vi_99fb57beac.mp3","en|five":"./audio/en_b4608cf38b.mp3","vi|số sáu":"./audio/vi_c886f7ae46.mp3","en|six":"./audio/en_a426614563.mp3","vi|số bảy":"./audio/vi_012b499fe7.mp3","en|seven":"./audio/en_2d47edff38.mp3","vi|số tám":"./audio/vi_1a0770e6ab.mp3","en|eight":"./audio/en_8746921c5f.mp3","vi|số chín":"./audio/vi_42478ef9af.mp3","en|nine":"./audio/en_2c14de06cd.mp3","vi|số mười":"./audio/vi_7f0e56d67e.mp3","en|ten":"./audio/en_543d67143e.mp3","vi|màu đỏ":"./audio/vi_5ce0e0ec49.mp3","en|red":"./audio/en_abec0bd86d.mp3","vi|màu xanh dương":"./audio/vi_ac118a0c54.mp3","en|blue":"./audio/en_0544f340c5.mp3","vi|màu vàng":"./audio/vi_2f6ebf437a.mp3","en|yellow":"./audio/en_26705445f0.mp3","vi|màu xanh lá":"./audio/vi_f4bea69410.mp3","en|green":"./audio/en_c5bc979881.mp3","vi|màu tím":"./audio/vi_3929f8df59.mp3","en|purple":"./audio/en_b9b93cacb6.mp3","vi|màu cam":"./audio/vi_48294b8fff.mp3","vi|màu hồng":"./audio/vi_de9dd73e76.mp3","en|pink":"./audio/en_2f88f0404b.mp3","vi|màu nâu":"./audio/vi_42177bb9d0.mp3","en|brown":"./audio/en_c900340e19.mp3","vi|hình tròn":"./audio/vi_04c9fefed6.mp3","en|circle":"./audio/en_6bcd864982.mp3","vi|hình vuông":"./audio/vi_6ad18edcb5.mp3","en|square":"./audio/en_ef12939ec5.mp3","vi|hình tam giác":"./audio/vi_1a52d99d0e.mp3","en|triangle":"./audio/en_97e3c0d59a.mp3","vi|ngôi sao":"./audio/vi_a74ad7150c.mp3","en|star":"./audio/en_7cc936bfe2.mp3","vi|trái tim":"./audio/vi_3c78648e84.mp3","en|heart":"./audio/en_640716fc7c.mp3","vi|hình thoi":"./audio/vi_7412672d2d.mp3","en|diamond":"./audio/en_a9553f8b91.mp3","vi|chữ a, cái áo":"./audio/vi_2567fae647.mp3","vi|chữ a":"./audio/vi_9dfabf0114.mp3","vi|chữ a đâu nhỉ?":"./audio/vi_130b32bc61.mp3","vi|chữ ắ, mặt trăng":"./audio/vi_e3aa7bd762.mp3","vi|chữ ắ":"./audio/vi_df5b8e8e4d.mp3","vi|chữ ắ đâu nhỉ?":"./audio/vi_282ba592b4.mp3","vi|chữ ấ, con gấu":"./audio/vi_03683990eb.mp3","vi|chữ ấ":"./audio/vi_edbc11dc67.mp3","vi|chữ ấ đâu nhỉ?":"./audio/vi_33a56d8629.mp3","vi|chữ bờ, quả bóng":"./audio/vi_1fe88dee96.mp3","vi|chữ bờ":"./audio/vi_0e5b8b6903.mp3","vi|chữ bờ đâu nhỉ?":"./audio/vi_6ca8c8aaa7.mp3","vi|chữ cờ, con cá":"./audio/vi_2de21b1d3f.mp3","vi|chữ cờ":"./audio/vi_ebd588bd48.mp3","vi|chữ cờ đâu nhỉ?":"./audio/vi_1b34652a10.mp3","vi|chữ dờ, con dê":"./audio/vi_abd8720d6d.mp3","vi|chữ dờ":"./audio/vi_d187305f55.mp3","vi|chữ dờ đâu nhỉ?":"./audio/vi_4c30348c9f.mp3","vi|chữ đờ, đồng hồ":"./audio/vi_40b7e25243.mp3","vi|chữ đờ":"./audio/vi_93b1549d5b.mp3","vi|chữ đờ đâu nhỉ?":"./audio/vi_89f8751b1a.mp3","vi|chữ e, em bé":"./audio/vi_7487e122f2.mp3","vi|chữ e":"./audio/vi_95a64b7077.mp3","vi|chữ e đâu nhỉ?":"./audio/vi_45a41bc5d2.mp3","vi|chữ ê, con ếch":"./audio/vi_d72568e8b3.mp3","vi|chữ ê":"./audio/vi_b5b8d57a68.mp3","vi|chữ ê đâu nhỉ?":"./audio/vi_716c4ee35c.mp3","vi|chữ gờ, con gà":"./audio/vi_ce9cac9084.mp3","vi|chữ gờ":"./audio/vi_490c73aae0.mp3","vi|chữ gờ đâu nhỉ?":"./audio/vi_9ff24afdcf.mp3","vi|chữ hờ, bông hoa":"./audio/vi_074b887918.mp3","vi|chữ hờ":"./audio/vi_5f1ba31f64.mp3","vi|chữ hờ đâu nhỉ?":"./audio/vi_e65eff431b.mp3","vi|chữ i ngắn, con vịt":"./audio/vi_44c123f708.mp3","vi|chữ i ngắn":"./audio/vi_df25f1ccff.mp3","vi|chữ i ngắn đâu nhỉ?":"./audio/vi_97315d53ee.mp3","vi|chữ ca, cái kéo":"./audio/vi_27925913f7.mp3","vi|chữ ca":"./audio/vi_4b489dbbd0.mp3","vi|chữ ca đâu nhỉ?":"./audio/vi_c2fac40646.mp3","vi|chữ lờ, chiếc lá":"./audio/vi_f79b877395.mp3","vi|chữ lờ":"./audio/vi_e99be5e240.mp3","vi|chữ lờ đâu nhỉ?":"./audio/vi_78d911d306.mp3","vi|chữ mờ, con mèo":"./audio/vi_79ffd6d8d2.mp3","vi|chữ mờ":"./audio/vi_af3caf7fc2.mp3","vi|chữ mờ đâu nhỉ?":"./audio/vi_56eb2576e5.mp3","vi|chữ nờ, cái nơ":"./audio/vi_a3be2c0774.mp3","vi|chữ nờ":"./audio/vi_17b718ef72.mp3","vi|chữ nờ đâu nhỉ?":"./audio/vi_73485b1678.mp3","vi|chữ o, con ong":"./audio/vi_832d0a05b3.mp3","vi|chữ o":"./audio/vi_a1debdd5fc.mp3","vi|chữ o đâu nhỉ?":"./audio/vi_2075700a9b.mp3","vi|chữ ô, cái ô":"./audio/vi_8af3450cc0.mp3","vi|chữ ô":"./audio/vi_91ef962c09.mp3","vi|chữ ô đâu nhỉ?":"./audio/vi_663b5508fa.mp3","vi|chữ ơ, quả bơ":"./audio/vi_8fe4abfd19.mp3","vi|chữ ơ":"./audio/vi_a62f16aa07.mp3","vi|chữ ơ đâu nhỉ?":"./audio/vi_11495fb484.mp3","vi|chữ pờ, cục pin":"./audio/vi_d772ee8ec7.mp3","vi|chữ pờ":"./audio/vi_b241c25cec.mp3","vi|chữ pờ đâu nhỉ?":"./audio/vi_d5f9704f20.mp3","vi|chữ quờ, hộp quà":"./audio/vi_0424865689.mp3","vi|chữ quờ":"./audio/vi_95eaedf6fb.mp3","vi|chữ quờ đâu nhỉ?":"./audio/vi_b82c845709.mp3","vi|chữ rờ cong lưỡi, con rùa":"./audio/vi_a6653e8e90.mp3","vi|chữ rờ cong lưỡi":"./audio/vi_a4e302f945.mp3","vi|chữ rờ cong lưỡi đâu nhỉ?":"./audio/vi_c27153065e.mp3","vi|chữ sờ nặng, sư tử":"./audio/vi_789b37dc44.mp3","vi|chữ sờ nặng":"./audio/vi_d8085cff7b.mp3","vi|chữ sờ nặng đâu nhỉ?":"./audio/vi_20709d30ff.mp3","vi|chữ tờ, quả táo":"./audio/vi_64f86e6a36.mp3","vi|chữ tờ":"./audio/vi_61e63f43b9.mp3","vi|chữ tờ đâu nhỉ?":"./audio/vi_ded7955b83.mp3","vi|chữ u, quả đu đủ":"./audio/vi_707991aab5.mp3","vi|chữ u":"./audio/vi_1526767b96.mp3","vi|chữ u đâu nhỉ?":"./audio/vi_ac663e8858.mp3","vi|chữ ư, con cừu":"./audio/vi_81fde5a605.mp3","vi|chữ ư":"./audio/vi_c7b914a97e.mp3","vi|chữ ư đâu nhỉ?":"./audio/vi_ebb0109db9.mp3","vi|chữ vờ, con voi":"./audio/vi_7adf45967a.mp3","vi|chữ vờ":"./audio/vi_c1020419d9.mp3","vi|chữ vờ đâu nhỉ?":"./audio/vi_1166350f2d.mp3","vi|chữ xờ nhẹ, xe đạp":"./audio/vi_7d391c806b.mp3","vi|chữ xờ nhẹ":"./audio/vi_53d5e068f7.mp3","vi|chữ xờ nhẹ đâu nhỉ?":"./audio/vi_69c5468bb6.mp3","vi|chữ i dài, y tá":"./audio/vi_415218aec4.mp3","vi|chữ i dài":"./audio/vi_abdcfb4d3b.mp3","vi|chữ i dài đâu nhỉ?":"./audio/vi_a82357d743.mp3","vi|ghép vần từ con cá nhé":"./audio/vi_68db9547f6.mp3","vi|cờ, a, ca, sắc, cá. con cá":"./audio/vi_7a317cd8ed.mp3","vi|ghép vần từ con mèo nhé":"./audio/vi_b95cd89cab.mp3","vi|mờ, eo, meo, huyền, mèo. con mèo":"./audio/vi_7839f974d9.mp3","vi|ghép vần từ ngôi nhà nhé":"./audio/vi_369adbcf5e.mp3","vi|nhờ, a, nha, huyền, nhà. ngôi nhà":"./audio/vi_acc8c9d047.mp3","vi|ghép vần từ con gà nhé":"./audio/vi_6a535bf123.mp3","vi|gờ, a, ga, huyền, gà. con gà":"./audio/vi_5a88b1ec3b.mp3","vi|ghép vần từ con bò nhé":"./audio/vi_a0933ee3bd.mp3","vi|bờ, o, bo, huyền, bò. con bò":"./audio/vi_23e1d4fa1a.mp3","vi|ghép vần từ quyển vở nhé":"./audio/vi_bd240f4945.mp3","vi|vờ, ơ, vơ, hỏi, vở. quyển vở":"./audio/vi_0e72fba706.mp3","vi|ghép vần từ con hổ nhé":"./audio/vi_2cd4fd9f95.mp3","vi|hờ, ô, hô, hỏi, hổ. con hổ":"./audio/vi_5035d7bd02.mp3","vi|ghép vần từ con chó nhé":"./audio/vi_375bd0b79b.mp3","vi|chờ, o, cho, sắc, chó. con chó":"./audio/vi_4846094890.mp3","vi|ghép vần từ quả táo nhé":"./audio/vi_8e0c852252.mp3","vi|tờ, ao, tao, sắc, táo. quả táo":"./audio/vi_aef9d9a546.mp3","vi|ghép vần từ chiếc xe nhé":"./audio/vi_4d072a393f.mp3","vi|xờ, e, xe. chiếc xe":"./audio/vi_bf04f3fc24.mp3","vi|ghép vần từ con thỏ nhé":"./audio/vi_62ce02163f.mp3","vi|thờ, o, tho, hỏi, thỏ. con thỏ":"./audio/vi_433923ccb1.mp3","vi|ghép vần từ con rùa nhé":"./audio/vi_610030e39b.mp3","vi|rờ, ua, rua, huyền, rùa. con rùa":"./audio/vi_32bb06a963.mp3","vi|ghép vần từ con cua nhé":"./audio/vi_4b9ff0e1a1.mp3","vi|cờ, ua, cua. con cua":"./audio/vi_942dc14551.mp3","vi|ghép vần từ chiếc lá nhé":"./audio/vi_01e9f164c3.mp3","vi|lờ, a, la, sắc, lá. chiếc lá":"./audio/vi_d50763080b.mp3","vi|ghép vần từ con ngựa nhé":"./audio/vi_52a8daa280.mp3","vi|ngờ, ưa, ngưa, nặng, ngựa. con ngựa":"./audio/vi_7fe1ed0909.mp3","vi|ghép vần từ cái nơ nhé":"./audio/vi_c8e75e8d11.mp3","vi|nờ, ơ, nơ. cái nơ":"./audio/vi_413480647a.mp3","vi|từ nào viết đúng: con cá?":"./audio/vi_53823af8f1.mp3","vi|con cá, dấu sắc":"./audio/vi_ba416fc52f.mp3","vi|từ nào viết đúng: con mèo?":"./audio/vi_cfb7f09584.mp3","vi|con mèo, dấu huyền":"./audio/vi_eaf68ace03.mp3","vi|từ nào viết đúng: con thỏ?":"./audio/vi_af49105ffc.mp3","vi|con thỏ, dấu hỏi":"./audio/vi_212404cce2.mp3","vi|từ nào viết đúng: con ngựa?":"./audio/vi_b47e26c066.mp3","vi|con ngựa, dấu nặng":"./audio/vi_9d21ff2633.mp3","vi|từ nào viết đúng: cái mũ?":"./audio/vi_eaf22a5356.mp3","vi|cái mũ, dấu ngã":"./audio/vi_dc642e4b80.mp3","vi|từ nào viết đúng: hộp sữa?":"./audio/vi_cc459bd46f.mp3","vi|hộp sữa, dấu ngã":"./audio/vi_7e62643806.mp3","vi|từ nào viết đúng: con gấu?":"./audio/vi_a8ed576255.mp3","vi|con gấu, dấu sắc":"./audio/vi_d5b934a093.mp3","vi|từ nào viết đúng: quả táo?":"./audio/vi_b005f5b490.mp3","vi|quả táo, dấu sắc":"./audio/vi_f5171e55d4.mp3","vi|từ nào viết đúng: quả dừa?":"./audio/vi_842d89b663.mp3","vi|quả dừa, dấu huyền":"./audio/vi_4511b76829.mp3","vi|từ nào viết đúng: quả dứa?":"./audio/vi_1ad3c5582b.mp3","vi|quả dứa, dấu sắc":"./audio/vi_802d7604db.mp3","vi|từ nào viết đúng: con bò?":"./audio/vi_13636c1927.mp3","vi|con bò, dấu huyền":"./audio/vi_6bff365e85.mp3","vi|từ nào viết đúng: con gà?":"./audio/vi_9f0982f813.mp3","vi|con gà, dấu huyền":"./audio/vi_467df4b69d.mp3","vi|từ nào viết đúng: con chó?":"./audio/vi_8593db9376.mp3","vi|con chó, dấu sắc":"./audio/vi_7623ff7b75.mp3","vi|từ nào viết đúng: chùm nho?":"./audio/vi_83322e2392.mp3","vi|chùm nho, không dấu":"./audio/vi_ec903dc5be.mp3","en|where is the letter":"./audio/en_2302374ea2.mp3","vi|tìm chữ cái tiếng anh này nhé":"./audio/vi_e1e24f2346.mp3","en|a":"./audio/en_c1a26ae596.mp3","en|ah ah apple! yum yum":"./audio/en_8d5e394095.mp3","en|b":"./audio/en_d9579cccb2.mp3","en|buh buh ball! bounce bounce":"./audio/en_865b5541bc.mp3","en|c":"./audio/en_6ced7a202e.mp3","en|kuh kuh cat! meow meow":"./audio/en_b1b0a3032a.mp3","en|cat":"./audio/en_df1d5c972d.mp3","vi|con mèo":"./audio/vi_d93bd9f7d7.mp3","en|d":"./audio/en_db050e19de.mp3","en|duh duh dog! woof woof":"./audio/en_6b90f368cf.mp3","en|dog":"./audio/en_c3dd1cc798.mp3","vi|con chó":"./audio/vi_4d35b0f3c5.mp3","en|e":"./audio/en_572cc3922d.mp3","en|eh eh egg! crack, crack":"./audio/en_9548d30e89.mp3","en|egg":"./audio/en_c21b1707ed.mp3","vi|quả trứng":"./audio/vi_78ca8afe1b.mp3","en|f":"./audio/en_6be1ec41d1.mp3","en|fff fish! blub blub":"./audio/en_e12693f585.mp3","en|fish":"./audio/en_f3c6270268.mp3","vi|con cá":"./audio/vi_323b508488.mp3","en|g":"./audio/en_ec6391e6f8.mp3","en|guh guh grapes! so yummy":"./audio/en_76a24feb83.mp3","en|h":"./audio/en_f7532b2b65.mp3","en|huh huh hat! hat on my head":"./audio/en_23a2605d88.mp3","en|i":"./audio/en_876fdff21f.mp3","en|ih ih ice cream! brrr, so cold":"./audio/en_a7a096e1fa.mp3","en|ice cream":"./audio/en_9cf9f6c138.mp3","vi|cây kem":"./audio/vi_62a785498e.mp3","en|j":"./audio/en_3ccbfcbb8d.mp3","en|juh juh juice! glug glug glug":"./audio/en_af07ea88fc.mp3","en|juice":"./audio/en_2f6c522cdc.mp3","vi|nước ép":"./audio/vi_1c226763ab.mp3","en|k":"./audio/en_43ff3a08f0.mp3","en|kuh kuh kite! fly up high":"./audio/en_9869abd3d7.mp3","en|kite":"./audio/en_93f1476004.mp3","vi|con diều":"./audio/vi_97bc5d8e7b.mp3","en|l":"./audio/en_38be7512c0.mp3","en|lll lion! roar":"./audio/en_01ab66053c.mp3","en|lion":"./audio/en_2a7a4c1454.mp3","vi|sư tử":"./audio/vi_200449db5d.mp3","en|m":"./audio/en_ee93b0dd13.mp3","en|mmm moon! good night, moon":"./audio/en_4d5b8fa887.mp3","en|moon":"./audio/en_dc0f12bf8e.mp3","vi|mặt trăng":"./audio/vi_7e23d19e99.mp3","en|n":"./audio/en_b3798ab7bf.mp3","en|nnn nose! beep beep":"./audio/en_5420ad43ba.mp3","en|o":"./audio/en_27935baf88.mp3","en|oh oh orange! so juicy":"./audio/en_cb1067a8ec.mp3","en|p":"./audio/en_0a2361277c.mp3","en|puh puh pig! oink oink":"./audio/en_3e0d58be5c.mp3","en|pig":"./audio/en_e62564550e.mp3","vi|con heo":"./audio/vi_74dcd17970.mp3","en|q":"./audio/en_01219c7a20.mp3","en|kwuh kwuh queen! hello, your majesty":"./audio/en_81310b69a8.mp3","en|queen":"./audio/en_6bd0efdf69.mp3","vi|nữ hoàng":"./audio/vi_500749b4df.mp3","en|r":"./audio/en_dae48b9810.mp3","en|rrr rabbit! hop hop hop":"./audio/en_8c6886aeec.mp3","en|rabbit":"./audio/en_0c264cb9f8.mp3","vi|con thỏ":"./audio/vi_dc26502e65.mp3","en|s":"./audio/en_51c63e5c97.mp3","en|sss sun! shine, shine, shine":"./audio/en_142c5f0a8b.mp3","en|sun":"./audio/en_e53351e494.mp3","vi|mặt trời":"./audio/vi_01cf24b979.mp3","en|t":"./audio/en_51b62d5b08.mp3","en|tuh tuh tree! rustle rustle":"./audio/en_3ab3971406.mp3","en|tree":"./audio/en_c26fdcf0ce.mp3","vi|cái cây":"./audio/vi_f124b29f59.mp3","en|u":"./audio/en_862e1ced55.mp3","en|uh uh umbrella! splash":"./audio/en_2a43f44829.mp3","en|v":"./audio/en_503e3fd22c.mp3","en|vvv violin! la la la":"./audio/en_7935e574a7.mp3","en|violin":"./audio/en_79507146f3.mp3","vi|đàn vi-ô-lông":"./audio/vi_3cff6759a2.mp3","en|w":"./audio/en_3ec4e81ad7.mp3","en|wuh wuh water! splash splash":"./audio/en_e03c260822.mp3","en|water":"./audio/en_fcb29491f4.mp3","vi|nước":"./audio/vi_d68ac98699.mp3","en|x":"./audio/en_c2c86d4199.mp3","en|ks ks fox! fox ends with x":"./audio/en_dca64128bc.mp3","en|fox":"./audio/en_eeb8cfab05.mp3","vi|con cáo":"./audio/vi_75b9d975b3.mp3","en|y":"./audio/en_cd49d3299e.mp3","en|yuh yuh yo-yo! up and down":"./audio/en_b9140dbd69.mp3","en|yo-yo":"./audio/en_3e7394302d.mp3","vi|con quay yo-yo":"./audio/vi_a4542d0143.mp3","en|z":"./audio/en_0d64d84ab9.mp3","en|zzz zebra! zoom zoom":"./audio/en_e4cc02b69d.mp3","en|zebra":"./audio/en_1a0379e4b7.mp3","vi|ngựa vằn":"./audio/vi_cb15743c70.mp3","vi|quả táo đâu nhỉ?":"./audio/vi_adf8c0ec7b.mp3","vi|quả bóng đâu nhỉ?":"./audio/vi_e32a4d256b.mp3","vi|cái cốc đâu nhỉ?":"./audio/vi_3bae93eff9.mp3","vi|quả chuối đâu nhỉ?":"./audio/vi_6e18bdf88f.mp3","en|where is the bread?":"./audio/en_76dae61f92.mp3","en|bread":"./audio/en_33ad2b356e.mp3","vi|bánh mì đâu nhỉ?":"./audio/vi_4a6c1c3cf0.mp3","vi|bánh mì":"./audio/vi_32add1b73f.mp3","en|where is the cake?":"./audio/en_a79b5eb5c0.mp3","en|cake":"./audio/en_ca629d7863.mp3","vi|bánh ngọt đâu nhỉ?":"./audio/vi_d8e56c5896.mp3","vi|bánh ngọt":"./audio/vi_56638001f8.mp3","en|where is the milk?":"./audio/en_be640394aa.mp3","en|milk":"./audio/en_c216c84a26.mp3","vi|hộp sữa đâu nhỉ?":"./audio/vi_0e430af73a.mp3","vi|hộp sữa":"./audio/vi_212f2a56b8.mp3","vi|quả dâu tây đâu nhỉ?":"./audio/vi_d7f212ac3b.mp3","en|where is the red one?":"./audio/en_42d6b8a543.mp3","vi|màu đỏ đâu nhỉ?":"./audio/vi_d378a6f6d3.mp3","en|where is the blue one?":"./audio/en_96e78b710a.mp3","vi|màu xanh dương đâu nhỉ?":"./audio/vi_b36f6a6709.mp3","en|where is the yellow one?":"./audio/en_8fc07679d0.mp3","vi|màu vàng đâu nhỉ?":"./audio/vi_49375c62db.mp3","en|where is the green one?":"./audio/en_3a2fa5b8a8.mp3","vi|màu xanh lá đâu nhỉ?":"./audio/vi_05c940bb4d.mp3","en|where is the purple one?":"./audio/en_c0c787d2c4.mp3","vi|màu tím đâu nhỉ?":"./audio/vi_85e6c5792e.mp3","en|where is the orange one?":"./audio/en_2dcdf34fbb.mp3","vi|màu cam đâu nhỉ?":"./audio/vi_9e89ea6e06.mp3","en|where is the pink one?":"./audio/en_18e8df16b5.mp3","vi|màu hồng đâu nhỉ?":"./audio/vi_77619bbf57.mp3","en|where is the brown one?":"./audio/en_76988e7586.mp3","vi|màu nâu đâu nhỉ?":"./audio/vi_fb4724a98d.mp3","en|where is the circle?":"./audio/en_6866ad88c3.mp3","vi|hình tròn đâu nhỉ?":"./audio/vi_686562e666.mp3","en|where is the square?":"./audio/en_cdcae3a139.mp3","vi|hình vuông đâu nhỉ?":"./audio/vi_d266fb2a14.mp3","en|where is the triangle?":"./audio/en_fa0a1e5bd6.mp3","vi|hình tam giác đâu nhỉ?":"./audio/vi_5fdd62ea9c.mp3","en|where is the star?":"./audio/en_cfbbc9060f.mp3","vi|ngôi sao đâu nhỉ?":"./audio/vi_3a79c0d41f.mp3","en|where is the heart?":"./audio/en_2616b017b6.mp3","vi|trái tim đâu nhỉ?":"./audio/vi_81e66694d6.mp3","en|where is the diamond?":"./audio/en_10a1f8a19f.mp3","vi|hình thoi đâu nhỉ?":"./audio/vi_922f8a9987.mp3","en|1":"./audio/en_5af247669b.mp3","vi|có 1":"./audio/vi_2773a25d82.mp3","en|2":"./audio/en_acc9c12024.mp3","vi|có 2":"./audio/vi_a445b76ce3.mp3","en|3":"./audio/en_a3c44e6069.mp3","vi|có 3":"./audio/vi_d094a87e8c.mp3","en|4":"./audio/en_73bd2ec2a9.mp3","vi|có 4":"./audio/vi_a327978267.mp3","en|5":"./audio/en_19b9acefd5.mp3","vi|có 5":"./audio/vi_c3df74eecd.mp3","en|6":"./audio/en_8f86a6f0f5.mp3","vi|có 6":"./audio/vi_344fab897f.mp3","en|7":"./audio/en_305c91bee5.mp3","vi|có 7":"./audio/vi_6a6825bf24.mp3","en|8":"./audio/en_c2bcef795c.mp3","vi|có 8":"./audio/vi_7814522b41.mp3","en|9":"./audio/en_ddba3136bf.mp3","vi|có 9":"./audio/vi_70bd6616fd.mp3","en|10":"./audio/en_4b53d22192.mp3","vi|có 10":"./audio/vi_c11873a02c.mp3","en|frog":"./audio/en_0cc123dfc2.mp3","vi|con ếch":"./audio/vi_d0f896251d.mp3","en|duck":"./audio/en_be4ac8d440.mp3","vi|con vịt":"./audio/vi_419e8f35a9.mp3","vi|ô tô":"./audio/vi_428ba0d87b.mp3","en|flower":"./audio/en_4e391809a4.mp3","vi|bông hoa":"./audio/vi_bbdc26e321.mp3","vi|sữa":"./audio/vi_bd223cd984.mp3","en|bird":"./audio/en_043e8d6ff5.mp3","vi|con chim":"./audio/vi_621d186d67.mp3","en|house":"./audio/en_dab15eb18e.mp3","vi|ngôi nhà":"./audio/vi_52e2888d31.mp3","en|bear":"./audio/en_d6502fa1e5.mp3","vi|con gấu":"./audio/vi_7b025016cd.mp3","en|library":"./audio/en_364220e004.mp3","vi|thư viện":"./audio/vi_b95198a50a.mp3","en|elephant":"./audio/en_cfd85e1f64.mp3","vi|con voi":"./audio/vi_f15f154ee3.mp3","en|beautiful":"./audio/en_c5b8a04bd6.mp3","vi|xinh đẹp":"./audio/vi_6019701920.mp3","en|mountain":"./audio/en_1291b47df1.mp3","vi|ngọn núi":"./audio/vi_0723c3abd8.mp3","en|kitchen":"./audio/en_243fb45ce0.mp3","vi|nhà bếp":"./audio/vi_13a2ac106c.mp3","en|hospital":"./audio/en_15ae2e29a2.mp3","vi|bệnh viện":"./audio/vi_907e4a49d9.mp3","en|weather":"./audio/en_9b7db76ef4.mp3","vi|thời tiết":"./audio/vi_15343636f1.mp3","en|breakfast":"./audio/en_56d7ef794a.mp3","vi|bữa sáng":"./audio/vi_6fde7ea652.mp3","en|holiday":"./audio/en_c222f47a0d.mp3","vi|kỳ nghỉ":"./audio/vi_946a92ca0d.mp3","en|neighbor":"./audio/en_677db7ef2a.mp3","vi|hàng xóm":"./audio/vi_12fba11f1b.mp3","en|dangerous":"./audio/en_aa61ff054c.mp3","vi|nguy hiểm":"./audio/vi_e502e5b47d.mp3","en|important":"./audio/en_b59ded2561.mp3","vi|quan trọng":"./audio/vi_ce1fd33d29.mp3","en|adventure":"./audio/en_1eb7ead26e.mp3","vi|cuộc phiêu lưu":"./audio/vi_62fd14579c.mp3","en|knowledge":"./audio/en_8f8a760df5.mp3","vi|kiến thức":"./audio/vi_dc0699b7dd.mp3","en|vegetable":"./audio/en_4fcb0bc17d.mp3","vi|rau củ":"./audio/vi_7dc596283c.mp3","en|strange":"./audio/en_55e498c41b.mp3","vi|kỳ lạ":"./audio/vi_67d637264f.mp3","en|science":"./audio/en_2dad82a55a.mp3","vi|khoa học":"./audio/vi_3a4cab0b9a.mp3","en|planet":"./audio/en_93de2ae043.mp3","vi|hành tinh":"./audio/vi_f438cea007.mp3","en|bridge":"./audio/en_1b72b9f949.mp3","vi|cây cầu":"./audio/vi_de411ada4d.mp3","en|journey":"./audio/en_182ff24d02.mp3","vi|hành trình":"./audio/vi_2764a4f847.mp3","en|recycle":"./audio/en_a7f6996a7a.mp3","vi|tái chế":"./audio/vi_3548f51956.mp3","en|friendly":"./audio/en_4453a0e7dc.mp3","vi|thân thiện":"./audio/vi_86c2308d22.mp3","en|curious":"./audio/en_9b6dd73fd7.mp3","vi|tò mò":"./audio/vi_aa9dbe3075.mp3","en|universe":"./audio/en_b79e064362.mp3","vi|vũ trụ":"./audio/vi_a5d542a283.mp3","en|teddy bear":"./audio/en_f8daedf776.mp3","vi|gấu bông chào bé":"./audio/vi_45573c7578.mp3","en|welcome gift":"./audio/en_ff921f5cdd.mp3","vi|quà tặng làm quen":"./audio/vi_76e25cc414.mp3","en|rising star":"./audio/en_98439de663.mp3","vi|ngôi sao đầu tiên":"./audio/vi_088c71d649.mp3","en|finish your 1st game":"./audio/en_d1f70c6ec0.mp3","vi|hoàn thành 1 trò chơi bất kỳ":"./audio/vi_a0f4a64610.mp3","en|sweet apple":"./audio/en_4133524882.mp3","vi|táo đỏ chăm ngoan":"./audio/vi_b3131f16ae.mp3","en|earn 10 stars":"./audio/en_93e8fb39d6.mp3","vi|đạt 10 ngôi sao":"./audio/vi_a037d4bcbf.mp3","en|butterfly":"./audio/en_bf5fb20b77.mp3","vi|bướm xinh bay cao":"./audio/vi_8cfb5df540.mp3","en|earn 25 stars":"./audio/en_862bb18b5b.mp3","vi|đạt 25 ngôi sao":"./audio/vi_28b5fec785.mp3","en|rainbow":"./audio/en_c2994fafcc.mp3","vi|cầu vồng rực rỡ":"./audio/vi_01ee72f74c.mp3","en|earn 50 stars":"./audio/en_d706e1c49e.mp3","vi|đạt 50 ngôi sao":"./audio/vi_e876f07133.mp3","en|space rocket":"./audio/en_26c9afb1ce.mp3","vi|tên lửa siêu sao":"./audio/vi_1373a544fd.mp3","en|earn 100 stars":"./audio/en_6aba264bba.mp3","vi|đạt 100 ngôi sao":"./audio/vi_1436eaf579.mp3","en|golden crown":"./audio/en_37dfad9bec.mp3","vi|vương miện học giỏi":"./audio/vi_e69a2bcdc3.mp3","en|earn 200 stars":"./audio/en_e6c5205815.mp3","vi|đạt 200 ngôi sao":"./audio/vi_b5972c1bdb.mp3","en|perfect score":"./audio/en_effa9d4473.mp3","vi|điểm tuyệt đối":"./audio/vi_f5ce0dc0a6.mp3","en|get 3 stars in a game":"./audio/en_75f9fef218.mp3","vi|đạt 3 sao hoàn hảo trong 1 ván":"./audio/vi_49b23f077b.mp3","en|champion trophy":"./audio/en_0b032c6b3c.mp3","vi|cúp vô địch":"./audio/vi_9cbc56d2c7.mp3","en|get 3 stars in 5 games":"./audio/en_ba7048bf3b.mp3","vi|đạt 3 sao ở 5 trò chơi khác nhau":"./audio/vi_9090690896.mp3","en|explorer":"./audio/en_9eeff27eae.mp3","vi|nhà thám hiểm nhí":"./audio/vi_4669b5b797.mp3","en|try 3 different games":"./audio/en_0ba952f469.mp3","vi|thử 3 trò chơi khác nhau":"./audio/vi_32fb7b9641.mp3","en|adventurer":"./audio/en_1ce5c03e2b.mp3","vi|chinh phục bản đồ":"./audio/vi_8f0ab37f12.mp3","en|try 8 different games":"./audio/en_c8ca215cf7.mp3","vi|thử 8 trò chơi khác nhau":"./audio/vi_e3b2ec2505.mp3","en|alphabet friend":"./audio/en_6d6fbca76b.mp3","vi|bạn của chữ cái":"./audio/vi_d978ae8501.mp3","en|play learn or find abcs":"./audio/en_efa4771274.mp3","vi|hoàn thành học chữ hoặc tìm chữ cái":"./audio/vi_b1e43185ba.mp3","en|picnic basket":"./audio/en_032818c1df.mp3","vi|chuyên gia picnic":"./audio/vi_1d73628407.mp3","en|finish bear’s picnic":"./audio/en_a8104f97bf.mp3","vi|hoàn thành gấu đi picnic":"./audio/vi_c4fcaa5671.mp3","en|little artist":"./audio/en_a003994290.mp3","vi|họa sĩ nhí":"./audio/vi_35ab42b13c.mp3","en|play colors or shapes":"./audio/en_ebd6c6034a.mp3","vi|hoàn thành màu sắc hoặc hình dạng":"./audio/vi_934a47e5ea.mp3","en|wise owl":"./audio/en_1af4553b69.mp3","vi|cú mèo siêu trí nhớ":"./audio/vi_8d2fe5c4f4.mp3","en|finish memory match":"./audio/en_a6ca482df0.mp3","vi|hoàn thành lật thẻ trí nhớ":"./audio/vi_4b6b767ff0.mp3","en|spelling bee":"./audio/en_d9f1fb037f.mp3","vi|ong chăm đánh vần":"./audio/vi_04a5fd83a7.mp3","en|finish a spelling game":"./audio/en_57b89d3c3b.mp3","vi|hoàn thành ghép chữ":"./audio/vi_5a3f2b56e9.mp3","en|math wizard":"./audio/en_d532f65d17.mp3","vi|phù thủy toán học":"./audio/vi_03df4213d5.mp3","en|finish any math game":"./audio/en_5de5066730.mp3","vi|hoàn thành 1 trò toán học":"./audio/vi_b90d09f4ee.mp3","en|word master":"./audio/en_6226d6e61f.mp3","vi|kho từ vựng":"./audio/vi_14be17266f.mp3","en|finish a vocabulary game":"./audio/en_d1b7b15303.mp3","vi|hoàn thành trò từ vựng":"./audio/vi_7d484bdc58.mp3","en|3-day streak":"./audio/en_39dc98bcb2.mp3","vi|chăm học 3 ngày liền":"./audio/vi_d7fbc62a06.mp3","en|play 3 days in a row":"./audio/en_6314916dcd.mp3","vi|học 3 ngày liên tiếp":"./audio/vi_c4fd4945ff.mp3","en|animal friend":"./audio/en_213c8aa206.mp3","vi|bạn nhỏ của thú cưng":"./audio/vi_c51939c497.mp3","en|meet or find animals (ages 1–2)":"./audio/en_5977e2d71a.mp3","vi|chơi làm quen hoặc tìm con vật (1–2 tuổi)":"./audio/vi_63be53832a.mp3","en|sound detective":"./audio/en_5884d3f0b9.mp3","vi|tai thính nghe tiếng kêu":"./audio/vi_8b227babe9.mp3","en|finish who says that?":"./audio/en_3073a7cd67.mp3","vi|hoàn thành con nào kêu thế nhỉ?":"./audio/vi_815db953e3.mp3","en|lotus learner":"./audio/en_856f7bfff2.mp3","vi|bé yêu tiếng việt":"./audio/vi_6031424f69.mp3","en|play vietnamese letters":"./audio/en_49606a22b6.mp3","vi|chơi 29 chữ cái hoặc tìm chữ việt":"./audio/vi_a754b57dc6.mp3","en|phonics scholar":"./audio/en_9f4808ae7b.mp3","vi|trạng nguyên ghép vần":"./audio/vi_834742f33a.mp3","en|finish syllables or tones":"./audio/en_e30c447d55.mp3","vi|hoàn thành tập ghép vần hoặc luyện dấu thanh":"./audio/vi_8d6d6bec03.mp3","en|magic unicorn":"./audio/en_98f55f478a.mp3","vi|kỳ lân diệu kỳ":"./audio/vi_528edf81e9.mp3","en|complete 15 total games":"./audio/en_8dea33707f.mp3","vi|hoàn thành tổng cộng 15 ván chơi":"./audio/vi_fa7b9a8b22.mp3","vi|không":"./audio/vi_05efafadaf.mp3","vi|một":"./audio/vi_15b188b61b.mp3","vi|hai":"./audio/vi_b396fde269.mp3","vi|ba":"./audio/vi_737e579f1a.mp3","vi|bốn":"./audio/vi_7fec2200b9.mp3","vi|năm":"./audio/vi_e480d7bf78.mp3","vi|sáu":"./audio/vi_f55f1df466.mp3","vi|bảy":"./audio/vi_ca64a4e126.mp3","vi|tám":"./audio/vi_606e445f42.mp3","vi|chín":"./audio/vi_6ef119ef29.mp3","vi|mười":"./audio/vi_3f2646be84.mp3","vi|mười một":"./audio/vi_67458e5fa8.mp3","vi|mười hai":"./audio/vi_fd4bb148f7.mp3","vi|mười ba":"./audio/vi_ccd9085a87.mp3","vi|mười bốn":"./audio/vi_f37008472e.mp3","vi|mười lăm":"./audio/vi_dd523c7872.mp3","vi|mười sáu":"./audio/vi_3e74cae5c5.mp3","vi|mười bảy":"./audio/vi_71a150e988.mp3","vi|mười tám":"./audio/vi_8e2667d5cb.mp3","vi|mười chín":"./audio/vi_51c326a106.mp3","vi|hai mươi":"./audio/vi_ea7c470da3.mp3","vi|ba mươi":"./audio/vi_e803b11ef0.mp3","vi|bốn mươi":"./audio/vi_932a4f9f71.mp3","vi|năm mươi":"./audio/vi_42604e62f9.mp3","vi|sáu mươi":"./audio/vi_9ffb3b4de2.mp3","vi|bảy mươi":"./audio/vi_9fb24d9036.mp3","vi|tám mươi":"./audio/vi_0dc41d767a.mp3","vi|chín mươi":"./audio/vi_27fc2d9211.mp3","vi|một trăm":"./audio/vi_cd807bb252.mp3","vi|trăm":"./audio/vi_5a68a0353e.mp3","vi|lẻ":"./audio/vi_c15f76d592.mp3","vi|mốt":"./audio/vi_afc592736c.mp3","vi|lăm":"./audio/vi_500c22831f.mp3","vi|cộng":"./audio/vi_021e686225.mp3","vi|trừ":"./audio/vi_e03f4f2b6b.mp3","vi|nhân":"./audio/vi_28479640db.mp3","vi|chia":"./audio/vi_82f81ae7b3.mp3","vi|bằng mấy?":"./audio/vi_29badaae3a.mp3","vi|mở ngoặc":"./audio/vi_caa4809863.mp3","vi|đóng ngoặc":"./audio/vi_13b29ef936.mp3","en|eleven":"./audio/en_7706fc5f80.mp3","en|twelve":"./audio/en_650fc08363.mp3","en|thirteen":"./audio/en_54aa83f49e.mp3","en|fourteen":"./audio/en_130c6e5767.mp3","en|fifteen":"./audio/en_b2f200a3ff.mp3","en|sixteen":"./audio/en_8c14170448.mp3","en|seventeen":"./audio/en_3e192296d9.mp3","en|eighteen":"./audio/en_3dc34a1728.mp3","en|nineteen":"./audio/en_2eefcb4e30.mp3","en|twenty":"./audio/en_67b2047665.mp3","en|thirty":"./audio/en_55315c7659.mp3","en|forty":"./audio/en_211ddeb6ae.mp3","en|fifty":"./audio/en_e1d1bb4266.mp3","en|sixty":"./audio/en_8b8ae31100.mp3","en|seventy":"./audio/en_2c2cbfa09e.mp3","en|eighty":"./audio/en_81edb2054a.mp3","en|ninety":"./audio/en_b9282a679a.mp3","en|hundred":"./audio/en_4fede782fc.mp3","en|one hundred":"./audio/en_4f8a81916b.mp3","en|what is":"./audio/en_7786bdd1ac.mp3","en|plus":"./audio/en_df34235c36.mp3","en|minus":"./audio/en_5dbaa5f3aa.mp3","en|times":"./audio/en_c241674d6c.mp3","en|divided by":"./audio/en_434e274952.mp3","en|hooray":"./audio/en_0f07381ed5.mp3","vi|hoan hô":"./audio/vi_1a553fbcd8.mp3","en|yay":"./audio/en_fbfb1ebd81.mp3","vi|hoan hô bé":"./audio/vi_8d9cd66192.mp3","en|wow":"./audio/en_4f15b358f7.mp3","vi|giỏi quá":"./audio/vi_de548dd6bc.mp3","en|super":"./audio/en_59fad05cb3.mp3","vi|tuyệt vời":"./audio/vi_9fe2922180.mp3","en|awesome":"./audio/en_89198630f3.mp3","vi|siêu quá":"./audio/vi_11af7b208e.mp3","en|great job":"./audio/en_0aa9a1c926.mp3","vi|bé giỏi ghê":"./audio/vi_7b8c20d401.mp3","en|you did it":"./audio/en_c1a2cb02a3.mp3","vi|làm được rồi":"./audio/vi_eb6a9fa38f.mp3","vi|bé giỏi quá":"./audio/vi_92ca286a74.mp3","vi|thử lại nhé":"./audio/vi_f39c3b3bdc.mp3","vi|xin chào bé yêu! cùng học chơi nào":"./audio/vi_f216e30645.mp3","vi|chọn trò chơi bé thích nào":"./audio/vi_b6c35bdfba.mp3","vi|có mấy cái nhỉ? bé đếm nào":"./audio/vi_a63c952a30.mp3","vi|lật 2 thẻ giống nhau nhé":"./audio/vi_5dd640cf7c.mp3","vi|ghép chữ thành từ nhé":"./audio/vi_9193865f51.mp3","vi|đây là gì nhỉ?":"./audio/vi_58c4f3734c.mp3","vi|số tiếp theo là số nào?":"./audio/vi_88982c9e11.mp3","en|yay! you did it":"./audio/en_1eb849d29b.mp3","en|try again":"./audio/en_121ec1c004.mp3","en|hello! let’s play together":"./audio/en_cbd50d36a8.mp3","en|pick a fun game":"./audio/en_cc267ff018.mp3","en|how many? let’s count":"./audio/en_aadf314257.mp3","en|match the pairs":"./audio/en_94bc4ae3ca.mp3","en|spell the word":"./audio/en_b143815e3c.mp3","en|what is this?":"./audio/en_8dcfe2de8c.mp3","en|what comes next?":"./audio/en_91a1516626.mp3"},He=De.isNativePlatform(),Nn="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA",Ct={0:{mp3Rate:1,ttsRate:.78,pauseMs:320,nextDelayMs:650,labelVi:"Chậm êm dịu (1–2 tuổi)",labelEn:"Gentle & slow (Ages 1–2)"},1:{mp3Rate:1,ttsRate:.8,pauseMs:300,nextDelayMs:560,labelVi:"Chậm rõ (2–3 tuổi)",labelEn:"Slow & clear (Ages 2–3)"},2:{mp3Rate:1,ttsRate:.84,pauseMs:280,nextDelayMs:460,labelVi:"Vừa chậm (3–4 tuổi)",labelEn:"Easy pace (Ages 3–4)"},3:{mp3Rate:1,ttsRate:.88,pauseMs:240,nextDelayMs:360,labelVi:"Chậm vừa (5–6 tuổi)",labelEn:"Balanced (Ages 5–6)"},4:{mp3Rate:1,ttsRate:.94,pauseMs:200,nextDelayMs:280,labelVi:"Vừa phải (7–8 tuổi)",labelEn:"Moderate (Ages 7–8)"},5:{mp3Rate:1,ttsRate:.98,pauseMs:160,nextDelayMs:210,labelVi:"Tự nhiên (9–11 tuổi)",labelEn:"Natural (Ages 9–11)"}},jn={dog:"./audio/sfx_dog.mp3",cat:"./audio/sfx_cat.mp3",duck:"./audio/sfx_duck.mp3",chicken:"./audio/sfx_chicken.mp3",cow:"./audio/sfx_cow.mp3",pig:"./audio/sfx_pig.mp3",frog:"./audio/sfx_frog.mp3",sheep:"./audio/sfx_sheep.mp3",lion:"./audio/sfx_lion.mp3",elephant:"./audio/sfx_elephant.mp3",monkey:"./audio/sfx_monkey.mp3",fish:"./audio/sfx_fish.mp3"},Un=80,In=60,Se=new Map,wi=new Map,$e=new Map,_i=new Map;let Xi=null,se=null,mi=null,de=null,bi=!1,Je=!1,Ye=!1,Oe=!1,Ae=null,qe=null,ee=0,Ei={},oi=null,ei=!1,Ji=new Set,Be=null,Mi=0;function Pi(){try{typeof navigator<"u"&&navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}}function Le(e){const i=!!e;ei!==i&&(ei=i,Ji.forEach(t=>{try{t(ei)}catch{}}))}function On(e){Ji.add(e);try{e(ei)}catch{}return()=>Ji.delete(e)}function Dn(){return{ctxState:se?se.state:"uninitialized",webaudioPrimed:bi,htmlAudioUnlocked:Je,audioBlocked:ei,cachedBuffers:Se.size,cachedBlobs:$e.size,ttsEnabled:!!v.settings.tts,sfxEnabled:!!v.settings.sfx,hasAudioSession:typeof navigator<"u"&&!!navigator.audioSession}}function Wt(e){Xi=typeof e=="number"?e:null}function et(e){const i=Number(e);return Number.isFinite(i)?Math.round(Math.min(1.35,Math.max(.65,i))*20)/20:1}function Ci(e){const i=Number(e);return Number.isFinite(i)?Math.round(Math.min(3e3,Math.max(500,i))/250)*250:1300}function we(){const e=v.settings.speechSpeedMode||"auto",i=Ci(v.settings.autoPlayDelayMs??1300);if(e==="custom"){const n=et(v.settings.customSpeed??1),s=Math.min(1.45,Math.max(.55,Number((.88*n).toFixed(2)))),c=Math.round(Math.min(620,Math.max(120,260/n))),o=Math.round(Math.min(860,Math.max(180,400/n))),d=`${n.toFixed(2).replace(/\.?0+$/,"")}×`;return{mode:"custom",mp3Rate:n,ttsRate:s,pauseMs:c,nextDelayMs:o,autoPlayDelayMs:i,labelVi:`Tự chỉnh (${d})`,labelEn:`Custom (${d})`}}if(e==="very_slow")return{mode:"very_slow",mp3Rate:.8,ttsRate:.72,pauseMs:460,nextDelayMs:680,autoPlayDelayMs:i,labelVi:"Rất chậm (0.8×)",labelEn:"Very slow (0.8×)"};if(e==="normal")return{mode:"normal",mp3Rate:1.05,ttsRate:.94,pauseMs:180,nextDelayMs:220,autoPlayDelayMs:i,labelVi:"Nhanh nhẹ (1.05×)",labelEn:"Brisk (1.05×)"};const t=Xi!==null?Xi:v.activeProfile?.preferredAge??0;return{mode:"auto",...Ct[t]||Ct[0],autoPlayDelayMs:i}}function Rn(){const i=we().mp3Rate,t=i===1?"1×":`${i.toFixed(2).replace(/0$/,"")}×`;return i<=.9?`🐢 ${t}`:i>=1.1?`🐇 ${t}`:`⚡ ${t}`}function rt(){Pi();try{if(!se||se.state==="closed"){const e=window.AudioContext||window.webkitAudioContext;e&&(se=new e,mi=se.createGain(),mi.gain.value=1,mi.connect(se.destination),bi=!1,se.onstatechange=()=>{se&&se.state==="running"&&Le(!1)})}se&&se.state!=="running"&&se.resume().catch(()=>{})}catch{}return se}function Hn(e){if(e)try{const i=e.createBuffer(1,1,22050),t=e.createBufferSource();t.buffer=i,t.connect(e.destination),t.start(0),bi=!0}catch{}}function Qt(){if(!de&&typeof Audio<"u"){de=new Audio,de.preload="auto",de.playsInline=!0;try{de.setAttribute("playsinline",""),de.setAttribute("webkit-playsinline","")}catch{}}return de}function Fn(){if(Je||Oe||Ye)return;const e=Qt();if(e){Ye=!0;try{e.muted=!1,e.src=Nn;const i=e.play();i&&typeof i.then=="function"?i.then(()=>{Ye=!1,Je=!0;try{Oe||(e.pause(),e.currentTime=0)}catch{}}).catch(()=>{Ye=!1}):(Ye=!1,Je=!0)}catch{Ye=!1}}}function Ni(e=!1){Pi();const i=rt();if(i&&(!bi||i.state!=="running")&&(Hn(i),i.state!=="running"?i.resume().then(()=>{i.state==="running"&&Le(!1)}).catch(()=>{}):Le(!1)),Fn(),!He&&typeof window<"u"&&"speechSynthesis"in window)try{window.speechSynthesis.getVoices()}catch{}if(e&&Be&&Mi===ee){const t=Be;Be=null,Le(!1),te(t)}}function ji(){Pi(),se&&se.state!=="running"&&se.state!=="closed"&&se.resume().then(()=>{se&&se.state==="running"&&Le(!1)}).catch(()=>{})}let Lt=!1;function Gn(){if(Pi(),Lt||typeof window>"u")return;Lt=!0;const e=i=>{if(se&&se.state==="running"&&bi&&Je&&!ei)return;const t=!!(i&&i.target&&i.target.id==="audio-unlock-bar");Ni(t)};window.addEventListener("touchstart",e,{passive:!0,capture:!0}),window.addEventListener("touchend",e,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e,{passive:!0,capture:!0}),window.addEventListener("click",e,{passive:!0,capture:!0}),window.addEventListener("keydown",e,{passive:!0,capture:!0})}function Ve(e,i,t,a="sine",n=.14){if(!v.settings.sfx)return;const s=rt();if(!s)return;const c=()=>{if(!(!v.settings.sfx||s.state!=="running"))try{const o=s.createOscillator(),d=s.createGain(),m=s.currentTime+i;o.type=a,o.frequency.setValueAtTime(e,m),d.gain.setValueAtTime(1e-4,m),d.gain.linearRampToValueAtTime(n,m+.018),d.gain.exponentialRampToValueAtTime(.001,m+t),o.connect(d),d.connect(mi||s.destination),o.start(m),o.stop(m+t+.04)}catch{}};if(s.state==="running")c();else{const o=Date.now();s.resume().then(()=>{Date.now()-o<180&&c()}).catch(()=>{})}}function T(e){v.settings.sfx&&(e==="pop"?(Ve(880,0,.07,"sine",.12),Ve(1320,.045,.08,"sine",.12)):e==="flip"?(Ve(660,0,.06,"triangle",.11),Ve(990,.04,.07,"triangle",.11)):e==="good"?[523,659,784,1047,1319].forEach((i,t)=>Ve(i,t*.07,.19,"triangle",.13)):e==="bad"?(Ve(330,0,.14,"sine",.1),Ve(262,.13,.2,"sine",.1)):e==="sticker"?[587,740,880,1175,1480].forEach((i,t)=>Ve(i,t*.08,.22,"triangle",.13)):e==="win"&&[523,659,784,659,784,1047,988,1047,1319].forEach((i,t)=>Ve(i,t*.095,.24,"triangle",.12)))}const Wn=["số không","số một","số hai","số ba","số bốn","số năm","số sáu","số bảy","số tám","số chín","số mười"];function Qn(e,i){if(!e||!i)return null;const t=i.slice(0,2).toLowerCase(),a=String(e).normalize("NFC").trim().toLowerCase().replace(/[!.,]+$/g,"");if(xi[`${t}|${a}`])return xi[`${t}|${a}`];if(t==="vi"&&/^\d+$/.test(a)){const n=parseInt(a,10);if(n>=0&&n<=10)return xi[`vi|${Wn[n]}`]||null}return t==="en"&&a==="0"?xi["en|zero"]:null}function We(e){if(e){if(Le(!1),Be=null,qe){const i=qe;qe=null,i()}if(de&&Oe)try{de.pause()}catch{}if(He)si.stop().catch(()=>{});else if(typeof window<"u"&&"speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}else{if(de)try{de.muted=!1}catch{}Ni(!1)}}function dt(){if(Ae){const e=Ae;Ae=null,e()}if(de&&Oe){Oe=!1;try{de.pause(),de.onended=null,de.onerror=null,de.onloadedmetadata=null,de.onplay=null}catch{}}else Oe=!1}function it(e,i){return new Promise(t=>{if(e<=0||i!==ee){t();return}setTimeout(t,e)})}async function zt(e){let i=null;for(let t=0;t<2;t++)try{const a=await fetch(e,{cache:t===0?"default":"reload"});if(!a.ok)throw new Error(`HTTP ${a.status}`);if((a.headers.get("content-type")||"").toLowerCase().includes("text/html"))throw new Error("Unexpected HTML response for audio");const s=await a.arrayBuffer();if(!s||s.byteLength<256)throw new Error("Empty audio payload");return s}catch(a){i=a}throw i||new Error("Failed to fetch audio")}function zn(e,i){return new Promise((t,a)=>{try{const n=i.slice(0);let s=!1;const c=m=>{s||(s=!0,t(m))},o=m=>{s||(s=!0,a(m||new Error("decodeAudioData failed")))},d=e.decodeAudioData(n,c,o);d&&typeof d.then=="function"&&d.then(c,o)}catch(n){a(n)}})}function Zn(e,i){if(Se.has(e))Se.delete(e);else if(Se.size>=Un){const t=Se.keys().next().value;t&&Se.delete(t)}Se.set(e,i)}async function Kn(e,i){if(Se.has(e)){const a=Se.get(e);return Se.delete(e),Se.set(e,a),a}if(wi.has(e))return wi.get(e);const t=(async()=>{const a=await zt(e),n=await zn(i,a);return Zn(e,n),n})().finally(()=>{wi.delete(e)});return wi.set(e,t),t}async function Mt(e,i=260){if(!e)return!1;if(e.state==="running")return!0;try{await Promise.race([e.resume().catch(()=>{}),new Promise(t=>setTimeout(t,i))])}catch{}return e.state==="running"}function Yn(e,i,t){return new Promise(a=>{if(i!==ee){a("aborted");return}const n=rt();if(!n||typeof fetch!="function"){a("fallback");return}let s=!1,c=null,o=null,d=null;const m=()=>{if(clearTimeout(d),c){try{c.onended=null,c.stop()}catch{}try{c.disconnect()}catch{}c=null}if(o){try{o.disconnect()}catch{}o=null}Ae===b&&(Ae=null),qe===p&&(qe=null)},_=M=>{s||(s=!0,m(),a(M))},b=()=>_("aborted"),p=()=>_("ok");Ae=b,qe=p,d=setTimeout(()=>_("ok"),14e3),(async()=>{try{const M=await Mt(n,260);if(s||i!==ee){_("aborted");return}if(!M){_("blocked");return}const x=await Kn(e,n);if(s||i!==ee){_("aborted");return}if(n.state!=="running"){const E=await Mt(n,200);if(s||i!==ee){_("aborted");return}if(!E){_("blocked");return}}const q=n.createBufferSource(),D=n.createGain();q.buffer=x,q.playbackRate.value=t,D.gain.value=1,q.connect(D),D.connect(mi||n.destination),c=q,o=D,clearTimeout(d);const k=Math.max(1800,Math.ceil(x.duration/Math.max(.5,t)*1e3)+1200);d=setTimeout(()=>_("ok"),k),q.onended=()=>_("ok"),q.start(0),Le(!1)}catch{_("fallback")}})()})}function Vt(e,i,t){return new Promise(a=>{if(i!==ee){a("aborted");return}const n=Qt();if(!n){a("fallback");return}let s=!1,c=!1;const o=()=>{clearTimeout(b),clearTimeout(p),Oe=!1,n.onended=null,n.onerror=null,n.onloadedmetadata=null,n.onplay=null,Ae===m&&(Ae=null),qe===_&&(qe=null)},d=x=>{s||(s=!0,o(),a(x))},m=()=>{try{n.pause()}catch{}d("aborted")},_=()=>{try{n.pause()}catch{}d("ok")};Ae=m,qe=_,Oe=!0;const b=setTimeout(()=>d("ok"),12e3),p=setTimeout(()=>{if(!c&&!s){try{n.pause()}catch{}d("fallback")}},1300),M=()=>{try{"preservesPitch"in n&&(n.preservesPitch=!0),"mozPreservesPitch"in n&&(n.mozPreservesPitch=!0),"webkitPreservesPitch"in n&&(n.webkitPreservesPitch=!0),n.defaultPlaybackRate=t,n.playbackRate=t}catch{}};try{n.pause(),n.muted=!1,n.volume=1,M(),n.onloadedmetadata=M,n.onplay=()=>{c=!0,Je=!0,clearTimeout(p),M(),Le(!1)},n.onended=()=>d("ok"),n.onerror=()=>d("fallback"),n.src=e,n.load(),M();const x=n.play();x&&typeof x.catch=="function"&&x.catch(q=>{q&&q.name==="NotAllowedError"?d("blocked"):d("fallback")})}catch{d("fallback")}})}function Xn(e,i){if($e.has(e))$e.delete(e);else if($e.size>=In){const t=$e.entries().next().value;if(t){$e.delete(t[0]);try{URL.revokeObjectURL(t[1])}catch{}}}$e.set(e,i)}async function Jn(e){if($e.has(e)){const t=$e.get(e);return $e.delete(e),$e.set(e,t),t}if(_i.has(e))return _i.get(e);const i=(async()=>{const t=await zt(e),a=new Blob([t],{type:"audio/mpeg"}),n=URL.createObjectURL(a);return Xn(e,n),n})().finally(()=>{_i.delete(e)});return _i.set(e,i),i}async function Tt(e,i,t=!1){const a=t?1:we().mp3Rate;if(Math.abs(a-1)>=.02&&typeof URL<"u"&&typeof URL.createObjectURL=="function")try{const o=await Jn(e);if(i!==ee)return"aborted";const d=await Vt(o,i,a);if(d==="ok"||d==="aborted"||i!==ee)return d}catch{}const s=await Yn(e,i,a);if(s==="ok"||s==="aborted"||i!==ee)return s;const c=await Vt(e,i,a);return c==="ok"||c==="aborted"||i!==ee?c:s==="blocked"||c==="blocked"?"blocked":"fallback"}async function ea(e){if(He)try{if(!oi){const t=(await si.getSupportedVoices())?.voices||[];oi={};const a=(n,s)=>{const c=t.map((d,m)=>({v:d,idx:m})).filter(({v:d})=>(d.lang||"").replace("_","-").toLowerCase().startsWith(n));return c.length?(c.find(({v:d})=>s.test(d.name||""))||c[0]).idx:void 0};oi.en=a("en",/samantha|ava|allison|nicky|karen|siri/i),oi.vi=a("vi",/linh|mai|siri/i)}return oi[e.slice(0,2)]}catch{return}}function ia(e){const i=e.slice(0,2);if(Ei[i]!==void 0)return Ei[i];let t=null;try{const a=window.speechSynthesis.getVoices().filter(n=>(n.lang||"").replace("_","-").toLowerCase().startsWith(i));t=a.find(n=>/hoaimy|linh|mai|an|female|samantha|aria|jenny|zira|google/i.test(n.name))||a[0]||null}catch{t=null}return t&&(Ei[i]=t),t}if(!He&&typeof window<"u"&&"speechSynthesis"in window)try{window.speechSynthesis.onvoiceschanged=()=>{Ei={}}}catch{}function oe(){if(ee++,Be=null,dt(),He)si.stop().catch(()=>{});else if(typeof window<"u"&&"speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}function ta(e,i,t){return new Promise(a=>{if(t!==ee){a();return}const{ttsRate:n}=we(),s=Math.min(8500,Math.max(2600,e.length*185));let c=!1;const o=()=>{c||(c=!0,clearTimeout(d),a())},d=setTimeout(o,s);if(He){ea(i).then(_=>{if(t!==ee){o();return}const b={text:e,lang:i,rate:n,pitch:1,volume:1,category:"playback",queueStrategy:Yi.Flush};return _!==void 0&&(b.voice=_),si.speak(b)}).then(o).catch(o);return}if(typeof window>"u"||!("speechSynthesis"in window)){clearTimeout(d),setTimeout(a,350);return}const m=ia(i);if(i.startsWith("vi")&&!m){clearTimeout(d),setTimeout(a,450);return}setTimeout(()=>{if(t!==ee){o();return}try{const _=new SpeechSynthesisUtterance(e);_.lang=i,_.rate=n,_.pitch=1,m&&(_.voice=m),_.onend=o,_.onerror=o,window.speechSynthesis.speak(_)}catch{o()}},55)})}async function tt(e,i,t){if(t!==ee)return"aborted";if(!e)return await it(200,t),"ok";if(i==="sfx"&&String(e).startsWith("__sfx:")){if(!v.settings.sfx)return"ok";const n=String(e).slice(6),s=jn[n];return s?Tt(s,t,!0):"ok"}if(!v.settings.tts)return await it(280,t),"ok";const a=Qn(e,i);if(a){const n=await Tt(a,t,!1);if(n==="ok"||n==="aborted"||n==="blocked"||t!==ee)return n}return await ta(e,i,t),"ok"}function At(e,i="en-US"){const t=++ee;if(dt(),He)si.stop().catch(()=>{}).finally(()=>{t===ee&&tt(e,i,t).then(a=>{a==="blocked"&&t===ee&&(v.settings.tts||v.settings.sfx)&&(Be=[[e,i]],Mi=t,Le(!0))})});else{try{window.speechSynthesis?.cancel()}catch{}tt(e,i,t).then(a=>{a==="blocked"&&t===ee&&(v.settings.tts||v.settings.sfx)&&(Be=[[e,i]],Mi=t,Le(!0))})}}const ci=["không","một","hai","ba","bốn","năm","sáu","bảy","tám","chín"],qt=["mười","mười một","mười hai","mười ba","mười bốn","mười lăm","mười sáu","mười bảy","mười tám","mười chín"],Bt=["","","hai mươi","ba mươi","bốn mươi","năm mươi","sáu mươi","bảy mươi","tám mươi","chín mươi"],li=["zero","one","two","three","four","five","six","seven","eight","nine"],Pt=["ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],Nt=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];function ve(e,i="vi-VN",t=void 0){const a=Math.round(Number(e));if(!Number.isFinite(a)||a<0||a>999)return[[String(e),i,t]];const n=i.startsWith("vi"),s=[];if(n)if(a<10)s.push(ci[a]);else if(a<20)s.push(qt[a-10]);else if(a<100){const c=Math.floor(a/10),o=a%10;s.push(Bt[c]),o===1?s.push("mốt"):o===5?s.push("lăm"):o>0&&s.push(ci[o])}else{const c=Math.floor(a/100),o=a%100;if(c===1?s.push("một trăm"):(s.push(ci[c]),s.push("trăm")),o>0&&o<10)s.push("lẻ"),s.push(ci[o]);else if(o>=10&&o<20)s.push(qt[o-10]);else if(o>=20){const d=Math.floor(o/10),m=o%10;s.push(Bt[d]),m===1?s.push("mốt"):m===5?s.push("lăm"):m>0&&s.push(ci[m])}}else if(a<10)s.push(li[a]);else if(a<20)s.push(Pt[a-10]);else if(a<100){const c=Math.floor(a/10),o=a%10;s.push(Nt[c]),o>0&&s.push(li[o])}else{const c=Math.floor(a/100),o=a%100;if(c===1?s.push("one hundred"):(s.push(li[c]),s.push("hundred")),o>0&&o<10)s.push(li[o]);else if(o>=10&&o<20)s.push(Pt[o-10]);else if(o>=20){const d=Math.floor(o/10),m=o%10;s.push(Nt[d]),m>0&&s.push(li[m])}}return s.map((c,o)=>[c,i,o<s.length-1?30:t])}function te(e,i){const t=++ee;if(Be=null,dt(),He)si.stop().catch(()=>{});else try{window.speechSynthesis?.cancel()}catch{}(async()=>{const{pauseMs:a}=we();for(let n=0;n<e.length;n++){if(t!==ee)return;const[s,c,o]=e[n],d=await tt(s,c,t);if(t!==ee)return;if(d==="blocked"){(v.settings.tts||v.settings.sfx)&&(Be=e,Mi=t,Le(!0));break}n<e.length-1&&await it(typeof o=="number"?o:c==="sfx"?220:a,t)}t===ee&&typeof i=="function"&&i()})()}function jt(e="vi"){Ni(!1),T("good"),te(e==="en"?[["Hello! Let’s play together!","en-US"]]:[["Xin chào bé yêu! Cùng học chơi nào!","vi-VN"]])}typeof window<"u"&&(window.__gauAudioDiag=Dn);var nt;(function(e){e.Heavy="HEAVY",e.Medium="MEDIUM",e.Light="LIGHT"})(nt||(nt={}));var Vi;(function(e){e.Success="SUCCESS",e.Warning="WARNING",e.Error="ERROR"})(Vi||(Vi={}));const ut=Re("Haptics",{web:()=>Bi(()=>import("./web-BBke3Xla.js"),[],import.meta.url).then(e=>new e.HapticsWeb)}),na=De.isNativePlatform();function ht(){return na&&v.settings.haptics}async function A(){if(ht())try{await ut.impact({style:nt.Light})}catch{}}async function Ee(){if(ht())try{await ut.notification({type:Vi.Success})}catch{}}async function Ui(){if(ht())try{await ut.notification({type:Vi.Warning})}catch{}}const Fe=`
  <svg class="scene-hills" viewBox="0 0 1440 360" preserveAspectRatio="none" aria-hidden="true">
    <path class="hill-back" d="M0,170 C240,70 520,220 820,130 C1080,55 1290,140 1440,110 L1440,360 L0,360 Z"/>
    <path class="hill-front" d="M0,220 C310,130 620,270 980,175 C1190,120 1350,185 1440,165 L1440,360 L0,360 Z"/>
  </svg>
`,Ut={home:`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <div class="cloud c3"></div>
    <span class="float-prop p1">✨</span>
    <span class="float-prop p2">🦋</span>
    <span class="float-prop p3">🌸</span>
    <span class="float-prop p4">⭐</span>
    ${Fe}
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
    ${Fe}
  `,"age-1":`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <div class="cloud c3"></div>
    <span class="float-prop p1">🍬</span>
    <span class="float-prop p2">🧸</span>
    <span class="float-prop p3">🌟</span>
    <span class="float-prop p4">🍭</span>
    ${Fe}
  `,"age-2":`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <span class="float-prop p1">🎈</span>
    <span class="float-prop p2">🎨</span>
    <span class="float-prop p3">🫧</span>
    <span class="float-prop p4">🎈</span>
    ${Fe}
  `,"age-3":`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <div class="cloud c3"></div>
    <span class="float-prop p1">✏️</span>
    <span class="float-prop p2">✈️</span>
    <span class="float-prop p3">📚</span>
    <span class="float-prop p4">⭐</span>
    ${Fe}
  `,"age-4":`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <span class="float-prop p1">🎈</span>
    <span class="float-prop p2">🧭</span>
    <span class="float-prop p3">⚡</span>
    <span class="float-prop p4">✨</span>
    ${Fe}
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
    ${Fe}
  `};let Zt="home";function aa(){return Zt}function Kt(e){const i=typeof e=="number"?`age-${e}`:"home";if(Zt=i,typeof document<"u"){document.body.dataset.world=i;const t=document.getElementById("world-scene");t&&t.dataset.rendered!==i&&(t.dataset.rendered=i,t.innerHTML=Ut[i]||Ut.home)}}const at=[{id:"crown",slot:"hat",emoji:"👑",vi:"Vương miện vàng",en:"Golden Crown",cost:4,svg:`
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
    `}];function sa(){const e=v.activeProfile?.equipped||{},i=[e.neck,e.face,e.hat].filter(Boolean);if(!i.length)return{hasCustomHat:!1,hasCustomNeck:!1,svg:""};const t=new Map(at.map(n=>[n.id,n])),a=i.map(n=>t.get(n)?.svg||"").join("");return{hasCustomHat:!!e.hat,hasCustomNeck:!!e.neck,svg:a}}function oa(e){switch(e){case"age-0":return`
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
      `}}function Pe(e="happy",i="md",t=null){const a=t||aa(),n=i==="sm"?"bear sm":i==="lg"?"bear lg":"bear";let s=`
    <circle cx="55" cy="68" r="6.5" fill="#3a2a1e"/>
    <circle cx="95" cy="68" r="6.5" fill="#3a2a1e"/>
    <circle cx="57" cy="66" r="2.2" fill="#fff"/>
    <circle cx="97" cy="66" r="2.2" fill="#fff"/>
  `,c='<path d="M64 98 q11 10 22 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>',o=`
    <ellipse cx="43" cy="84" rx="7.5" ry="4.8" fill="#f58b7c" opacity="0.6"/>
    <ellipse cx="107" cy="84" rx="7.5" ry="4.8" fill="#f58b7c" opacity="0.6"/>
  `,d="";e==="cheer"?(s=`
      <path d="M47 68 q8 -10 16 0" stroke="#3a2a1e" stroke-width="4.2" fill="none" stroke-linecap="round"/>
      <path d="M87 68 q8 -10 16 0" stroke="#3a2a1e" stroke-width="4.2" fill="none" stroke-linecap="round"/>
    `,c='<path d="M62 96 q13 15 26 0 Z" fill="#e8503a" stroke="#3a2a1e" stroke-width="3" stroke-linejoin="round"/>',d=`
      <text x="8" y="34" font-size="18">✨</text>
      <text x="124" y="34" font-size="18">✨</text>
    `):e==="think"?c='<path d="M67 101 q8 -4 16 0" stroke="#3a2a1e" stroke-width="3.6" fill="none" stroke-linecap="round"/>':e==="sleep"&&(s=`
      <path d="M47 70 q8 7 16 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>
      <path d="M87 70 q8 7 16 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>
    `,c='<circle cx="75" cy="100" r="4" fill="#3a2a1e" opacity="0.7"/>',d='<text x="114" y="28" font-size="18" font-weight="800" fill="#ffd24a">Zzz</text>');const m=sa(),_=m.hasCustomHat||m.hasCustomNeck?"":oa(a);return`
    <svg class="${n}" data-bear="1" viewBox="0 0 150 150" role="img" aria-label="Chú gấu thân thiện">
      <circle cx="38" cy="38" r="21" fill="#b9783f"/>
      <circle cx="112" cy="38" r="21" fill="#b9783f"/>
      <circle cx="38" cy="38" r="11" fill="#ecc092"/>
      <circle cx="112" cy="38" r="11" fill="#ecc092"/>
      <circle cx="75" cy="80" r="52" fill="#b9783f"/>
      <ellipse cx="75" cy="96" rx="26" ry="20" fill="#ecc092"/>
      ${o}
      ${s}
      <ellipse cx="75" cy="87" rx="8.5" ry="6.2" fill="#3a2a1e"/>
      <ellipse cx="73" cy="85" rx="2.2" ry="1.4" fill="#fff" opacity="0.65"/>
      ${c}
      ${_}
      ${m.svg}
      ${d}
    </svg>
  `}function Ce(e,i){const t=e.querySelector('[data-bear="1"]');t&&(t.classList.remove("dance","tilt"),t.getBoundingClientRect(),t.classList.add(i))}function ca(e,i){oe(),v.markStickersSeen();const t=v.activeProfile,a=new Set(t.unlockedStickers||["welcome_bear"]),n=Xe.filter(d=>a.has(d.id)).length,s=G(),c=ae(),o=Ie("Sticker Book!",`Sổ Sticker của ${t.name} (${n}/${Xe.length})`);e.innerHTML=`
    <section class="sticker-screen">
      <div class="sticker-hero">
        ${Pe("cheer","sm")}
        <div class="say">
          <div class="en">${ri(s==="en"?c.stickerOf(t.name,n,Xe.length):o.primary)}</div>
          ${o.secondary?`<div class="vi">${ri(o.secondary)}</div>`:""}
        </div>
      </div>

      <div class="summary-strip">
        <div class="stat-chip"><strong>⭐ ${t.stars||0}</strong><span>${c.statStars}</span></div>
        <div class="stat-chip"><strong>🎮 ${t.gamesPlayed||0}</strong><span>${c.statGames}</span></div>
        <div class="stat-chip"><strong>🔥 ${t.streakDays||1}</strong><span>${c.statStreak}</span></div>
      </div>

      <div class="sticker-grid" id="sticker-grid">
        ${Xe.map(d=>{const m=a.has(d.id),_=s==="en"?d.en:d.vi,b=m?s==="both"?d.en:s==="en"?"Unlocked":"Đã mở":s==="en"?d.ruleEn:d.rule;return`
            <button class="sticker-card ${m?"unlocked":"locked"}" data-sid="${d.id}" aria-label="${ri(_)}">
              <div class="sticker-emoji">${m?d.emoji:"🔒"}</div>
              <div class="sticker-name">${m?ri(_):c.lockedLabel}</div>
              <div class="sticker-rule">${ri(b)}</div>
            </button>
          `}).join("")}
      </div>

      <button class="big alt" id="sticker-back">${c.backToPlay}</button>
    </section>
  `,e.querySelectorAll(".sticker-card").forEach(d=>{d.addEventListener("click",()=>{const m=Xe.find(_=>_.id===d.dataset.sid);m&&(A(),a.has(m.id)?(T("sticker"),d.classList.remove("pop-anim"),d.getBoundingClientRect(),d.classList.add("pop-anim"),te(ke([[m.en+"!","en-US"],[m.vi,"vi-VN"]]))):(T("pop"),te(s==="en"?[[m.ruleEn,"en-US"]]:[[m.rule,"vi-VN"]])))})}),e.querySelector("#sticker-back").addEventListener("click",()=>{T("pop"),A(),i()})}function ri(e){return String(e).replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i])}function la(e,{onBack:i,onCelebrate:t,onToast:a}){oe();function n(){const s=G(),c=ae(),o=v.activeProfile,d=v.getAvailableStars(),m=new Set(o.ownedAccessories||[]),_=o.equipped||{},b=s==="en"?"Bear’s Wardrobe":"Tủ đồ của bạn Gấu",p=s==="en"?`Spend earned stars to dress up Bear! (${d} ⭐ available)`:`Bé dùng sao kiếm được để hóa trang cho bạn Gấu nhé! (Còn ${d} ⭐ để đổi)`;e.innerHTML=`
      <section class="wardrobe-screen">
        <div class="topic-hub-head">
          <button type="button" class="topic-circle-back" id="wb-back" aria-label="${c.backToPlay}">⬅</button>
          <div class="topic-banner-pill">
            <span class="banner-star">★</span>
            <span>🐻 ${b.toUpperCase()}</span>
            <span class="banner-star">★</span>
          </div>
        </div>

        <div class="wardrobe-preview">
          ${Pe("cheer","lg","home")}
          <div class="say">
            <div class="en">⭐ ${d} ${s==="en"?"stars to spend":"sao để đổi quà"}</div>
            <div class="vi">${p}</div>
          </div>
        </div>

        <div class="wardrobe-grid">
          ${at.map(M=>{const x=m.has(M.id),q=_[M.slot]===M.id,D=d>=M.cost,k=q?s==="en"?"✓ Wearing":"✓ Đang đội":x?s==="en"?"Put on":"Mặc ngay":`⭐ ${M.cost}`;return`
              <button
                type="button"
                class="wardrobe-card ${q?"equipped":x?"owned":D?"can-buy":"locked"}"
                data-acc="${M.id}"
              >
                <span class="wb-emo">${M.emoji}</span>
                <strong class="wb-name">${s==="en"?M.en:M.vi}</strong>
                <span class="wb-btn">${k}</span>
              </button>
            `}).join("")}
        </div>

        <button class="big alt" id="wb-back-bottom">${c.backToPlay}</button>
      </section>
    `,e.querySelector("#wb-back").addEventListener("click",()=>{A(),T("pop"),i()}),e.querySelector("#wb-back-bottom").addEventListener("click",()=>{A(),T("pop"),i()}),e.querySelectorAll("[data-acc]").forEach(M=>{M.addEventListener("click",()=>{const x=at.find(D=>D.id===M.dataset.acc);if(!x)return;if((v.activeProfile.ownedAccessories||[]).includes(x.id)){v.toggleAccessory(x),A(),T("pop"),n(),Ce(e,"dance");return}if(v.buyAccessory(x))Ee(),T("sticker"),typeof t=="function"&&t(),typeof a=="function"&&a(s==="en"?`🎉 Bear got a new ${x.en}!`:`🎉 Bạn Gấu vừa nhận ${x.emoji} ${x.vi}!`),n(),Ce(e,"dance");else{Ui(),T("bad");const D=x.cost-v.getAvailableStars();typeof a=="function"&&a(s==="en"?`Play more to earn ${D} more ⭐!`:`Bé chơi thêm để kiếm ${D} ⭐ nữa nhé!`)}})})}n()}const ra="20/12/2026",da=`
  <div class="privacy-doc">
    <h4>Tiếng Việt</h4>
    <p><strong>Cập nhật lần cuối:</strong> ${ra}</p>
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
`,Gi={fruits:{vi:"Hoa quả",en:"Fruits"},vehicles:{vi:"Phương tiện",en:"Vehicles"},flowers:{vi:"Loài hoa",en:"Flowers"},items:{vi:"Đồ dùng",en:"Everyday Items"},body:{vi:"Cơ thể bé",en:"Body Parts"},family:{vi:"Gia đình",en:"Family"},numbers:{vi:"Số học",en:"Numbers"},colors:{vi:"Màu sắc",en:"Colors"},shapes:{vi:"Hình học",en:"Shapes"}};function ua(e,i){const t=kn[e];if(t)return i==="en"?t.skillEn:t.skill;if(e.startsWith("trace"))return i==="en"?"Tracing":"Tập tô nét";const a=/^deck_([a-z]+)_/.exec(e);return a&&Gi[a[1]]?i==="en"?Gi[a[1]].en:Gi[a[1]].vi:i==="en"?"Topics":"Chủ đề"}function Wi(e){return String(e).replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i])}function ha(){const e=Math.floor(Math.random()*3);if(e===0){const a=6+Math.floor(Math.random()*4),n=4+Math.floor(Math.random()*5);return{text:`${a} × ${n} = ?`,answer:a*n}}if(e===1){const a=15+Math.floor(Math.random()*14),n=12+Math.floor(Math.random()*13);return{text:`${a} + ${n} = ?`,answer:a+n}}const i=32+Math.floor(Math.random()*18),t=13+Math.floor(Math.random()*12);return{text:`${i} − ${t} = ?`,answer:i-t}}function It(e){const i=ae();if(e===null)return i.unlimited;const t=Math.ceil(e/1e3),a=Math.floor(t/60),n=t%60;return i.fmtRemain(a,n)}function fa({overlayEl:e,onThemeChange:i,onLanguageChange:t,onProfileSwitched:a,onUnlocked:n}){let s="profiles",c=null;function o(){c&&(clearInterval(c),c=null)}function d(){if(o(),v.settings.timerLocked){D();return}e.hidden=!0,e.innerHTML=""}function m(k){oe(),o();const E=ha(),C=ae();let P="";e.hidden=!1,e.innerHTML=`
      <div class="modal-box gate-box">
        <div class="modal-head">
          <h2>${C.gateTitle}</h2>
          ${v.settings.timerLocked?"":`<button class="close-x" id="gate-close" aria-label="${C.closeAria}">✕</button>`}
        </div>
        <p class="muted">${C.gateDesc}</p>
        <div class="gate-question">${E.text}</div>
        <div class="gate-display" id="gate-val" aria-live="polite">_</div>
        <div class="gate-msg" id="gate-err" aria-live="assertive"></div>
        <div class="numpad">
          ${[1,2,3,4,5,6,7,8,9,"C",0,"OK"].map(B=>`<button class="pad-btn ${B==="OK"?"ok":B==="C"?"clear":""}" data-k="${B}">${B}</button>`).join("")}
        </div>
      </div>
    `;const R=e.querySelector("#gate-val"),W=e.querySelector("#gate-err"),U=e.querySelector("#gate-close");U&&U.addEventListener("click",()=>{T("pop"),d()});const S=()=>{parseInt(P,10)===E.answer?(Ee(),T("pop"),k()):(Ui(),T("bad"),P="",R.textContent="_",W.textContent=C.gateWrong)};e.querySelectorAll(".pad-btn").forEach(B=>{B.addEventListener("click",()=>{const g=B.dataset.k;A(),W.textContent="",g==="C"?(P=P.slice(0,-1),R.textContent=P||"_"):g==="OK"?S():P.length<3&&(P+=g,R.textContent=P)})})}function _(k){const E=ae(),C=G(),P=v.settings,R=we(),W=P.speechSpeedMode||"auto",U=R.mp3Rate,S=`${U.toFixed(2).replace(/\.?0+$/,"")}×`,B=Ci(P.autoPlayDelayMs??1300),g=(B/1e3).toFixed(2).replace(/\.?0+$/,""),L=W==="auto"?C==="en"?`Auto (${S})`:`Theo tuổi (${S})`:U<=.8?C==="en"?`${S} · Very slow`:`${S} · Rất chậm`:U<=.95?C==="en"?`${S} · Slow`:`${S} · Chậm rõ`:U<=1.05?C==="en"?`${S} · Natural`:`${S} · Chuẩn tự nhiên`:U<=1.2?C==="en"?`${S} · Fast`:`${S} · Nhanh`:C==="en"?`${S} · Very fast`:`${S} · Rất nhanh`;return`
      <div class="speed-preset-grid">
        ${[{id:"auto",label:E.speedPresetAuto,active:W==="auto"},{id:"0.75",label:"🐢 0.75×",active:W==="custom"&&Math.abs(U-.75)<.01},{id:"0.85",label:"🚶 0.85×",active:W==="custom"&&Math.abs(U-.85)<.01},{id:"1",label:"🙂 1.0×",active:W==="custom"&&Math.abs(U-1)<.01},{id:"1.15",label:"🐇 1.15×",active:W==="custom"&&Math.abs(U-1.15)<.01},{id:"1.3",label:"🚀 1.3×",active:W==="custom"&&Math.abs(U-1.3)<.01}].map($=>`<button type="button" class="speed-preset-btn ${$.active?"active":""}" data-sp-preset="${$.id}">${$.label}</button>`).join("")}
      </div>

      <div class="speed-control-card">
        <div class="speed-card-head">
          <span>${E.speedVoiceLabel}</span>
          <strong class="speed-val-pill" id="${k}-rate-val">${L}</strong>
        </div>
        <div class="speed-slider-row">
          <button type="button" class="step-btn" id="${k}-rate-dec" aria-label="Giảm tốc độ">−</button>
          <input
            type="range"
            class="speed-range"
            id="${k}-rate-range"
            min="0.65"
            max="1.35"
            step="0.05"
            value="${U.toFixed(2)}"
          />
          <button type="button" class="step-btn" id="${k}-rate-inc" aria-label="Tăng tốc độ">+</button>
        </div>
        <div class="speed-ticks"><span>0.65×</span><span>1.0×</span><span>1.35×</span></div>
      </div>

      <div class="speed-control-card">
        <div class="speed-card-head">
          <span>${E.speedAutoDelayLabel}</span>
          <strong class="speed-val-pill" id="${k}-delay-val">${E.speedSeconds(g)}</strong>
        </div>
        <div class="speed-slider-row">
          <button type="button" class="step-btn" id="${k}-delay-dec" aria-label="Nhanh hơn">−</button>
          <input
            type="range"
            class="speed-range"
            id="${k}-delay-range"
            min="500"
            max="3000"
            step="250"
            value="${B}"
          />
          <button type="button" class="step-btn" id="${k}-delay-inc" aria-label="Chậm hơn">+</button>
        </div>
        <div class="speed-ticks"><span>0.5s</span><span>1.5s</span><span>3.0s</span></div>
      </div>
    `}function b(k,E,C){const P=j=>{const Z=et(j);v.updateSettings({speechSpeedMode:"custom",customSpeed:Z}),C()},R=j=>{const Z=Ci(j);v.updateSettings({autoPlayDelayMs:Z}),C()};k.querySelectorAll("[data-sp-preset]").forEach(j=>{j.addEventListener("click",()=>{A(),T("pop");const Z=j.dataset.spPreset;Z==="auto"?(v.updateSettings({speechSpeedMode:"auto"}),C()):P(parseFloat(Z))})});const W=k.querySelector(`#${E}-rate-range`),U=k.querySelector(`#${E}-rate-val`);W&&(W.addEventListener("input",()=>{const Z=`${et(W.value).toFixed(2).replace(/\.?0+$/,"")}×`;U&&(U.textContent=Z)}),W.addEventListener("change",()=>{A(),P(W.value)}));const S=k.querySelector(`#${E}-rate-dec`),B=k.querySelector(`#${E}-rate-inc`);S&&S.addEventListener("click",()=>{A(),T("pop"),P(we().mp3Rate-.05)}),B&&B.addEventListener("click",()=>{A(),T("pop"),P(we().mp3Rate+.05)});const g=k.querySelector(`#${E}-delay-range`),L=k.querySelector(`#${E}-delay-val`);g&&(g.addEventListener("input",()=>{const Z=(Ci(g.value)/1e3).toFixed(2).replace(/\.?0+$/,"");L&&(L.textContent=ae().speedSeconds(Z))}),g.addEventListener("change",()=>{A(),R(g.value)}));const V=k.querySelector(`#${E}-delay-dec`),$=k.querySelector(`#${E}-delay-inc`);V&&V.addEventListener("click",()=>{A(),T("pop"),R((v.settings.autoPlayDelayMs??1300)-250)}),$&&$.addEventListener("click",()=>{A(),T("pop"),R((v.settings.autoPlayDelayMs??1300)+250)})}function p(){oe(),o(),e.hidden=!1;const k=()=>{const E=ae();e.innerHTML=`
        <div class="modal-box speed-modal-box">
          <div class="modal-head">
            <h2>⚡ ${E.speedTitle}</h2>
            <button class="close-x" id="speed-close" aria-label="${E.closeAria}">✕</button>
          </div>
          <div class="dash-body">
            <div class="dash-section">
              ${_("sp")}
              <button class="btn-sm alt-test-btn" id="sp-preview-btn" type="button">${E.speedTestBtn}</button>
            </div>
          </div>
        </div>
      `,e.querySelector("#speed-close").addEventListener("click",()=>{T("pop"),d()}),b(e,"sp",k),e.querySelector("#sp-preview-btn").addEventListener("click",()=>{A(),(!v.settings.tts||!v.settings.sfx)&&v.updateSettings({tts:!0,sfx:!0}),We(!1),jt(G())})};k()}function M(){oe(),o();const k=G(),E=ae();e.hidden=!1,e.innerHTML=`
      <div class="modal-box">
        <div class="modal-head">
          <h2>🌐 ${E.chooseLang}</h2>
          <button class="close-x" id="lang-close" aria-label="${E.closeAria}">✕</button>
        </div>
        <div class="lang-modal-list">
          ${vi.map(C=>{const P=C.id==="vi"?k==="en"?"Vietnamese UI & voice":"Giao diện & giọng đọc Tiếng Việt":C.id==="en"?"Full English UI & voice":k==="en"?"Bilingual English + Vietnamese":"Hiển thị & đọc cả Tiếng Anh + Tiếng Việt";return`
              <button class="lang-modal-opt ${k===C.id?"active":""}" data-pick-lang="${C.id}">
                <span>${C.flag} ${C.label}<small style="display:block;font-size:12.5px;font-weight:600;opacity:.75">${P}</small></span>
                <span>${k===C.id?"✓":""}</span>
              </button>
            `}).join("")}
        </div>
      </div>
    `,e.querySelector("#lang-close").addEventListener("click",()=>{T("pop"),d()}),e.querySelectorAll("[data-pick-lang]").forEach(C=>{C.addEventListener("click",()=>{const P=C.dataset.pickLang;A(),T("pop"),v.updateSettings({language:P}),d(),t&&t(P)})})}function x(){o(),e.hidden=!1,q()}function q(){o();const k=ae(),E=G(),C=v.activeProfile,P=v.settings,R=C.totalQuestions>0?Math.round(C.totalCorrectFirst/C.totalQuestions*100):0,W=Math.max(1,Math.round((C.playSeconds||0)/60)),U={};Object.entries(C.gameStats||{}).forEach(([g,L])=>{const V=ua(g,E);U[V]||(U[V]={c:0,t:0,plays:0}),U[V].c+=L.totalCorrect||0,U[V].t+=L.totalQuestions||0,U[V].plays+=L.plays||0});const S=Object.entries(U).sort((g,L)=>L[1].plays-g[1].plays).slice(0,5);let B="";if(s==="profiles")B=`
        <div class="dash-section">
          <div class="profile-list">
            ${v.profiles.map(g=>{const L=pi.find($=>$.id===g.avatar)||pi[0],V=g.id===C.id;return`
                  <div class="profile-row ${V?"active":""}">
                    <button class="profile-select" data-pid="${g.id}">
                      <span class="av">${L.emoji}</span>
                      <span class="p-info">
                        <strong>${Wi(g.name)}</strong>
                        <small>⭐ ${g.stars||0} · ${g.gamesPlayed||0} ${k.gamesShort}</small>
                      </span>
                      ${V?`<span class="pill-tag">${k.activeTag}</span>`:""}
                    </button>
                    ${v.profiles.length>1?`<button class="mini-del" data-del="${g.id}" aria-label="Delete">🗑️</button>`:""}
                  </div>
                `}).join("")}
          </div>

          ${v.profiles.length<4?`
            <div class="add-profile-box">
              <div class="field-row">
                <input id="new-name" type="text" maxlength="16" placeholder="${k.namePlaceholder}" />
                <button class="btn-sm primary" id="add-profile-btn">${k.addKid}</button>
              </div>
              <div class="avatar-picker" id="av-picker">
                ${pi.map((g,L)=>`<button type="button" class="av-opt ${L===1?"selected":""}" data-av="${g.id}" title="${g.label}">${g.emoji}</button>`).join("")}
              </div>
            </div>
          `:`<p class="muted small">${k.maxProfiles}</p>`}

          <div class="stats-panel">
            <h3>${k.progressOf(Wi(C.name))}</h3>
            <div class="stats-mini-grid">
              <div><strong>${C.gamesPlayed||0}</strong><span>${k.statDone}</span></div>
              <div><strong>${R}%</strong><span>${k.statAcc}</span></div>
              <div><strong>${W}m</strong><span>${k.statTime}</span></div>
            </div>
            ${S.length?`<div class="skill-bars">
                    ${S.map(([g,L])=>{const V=L.t>0?Math.round(L.c/L.t*100):100;return`<div class="skill-row"><span>${g} (${L.plays})</span><div class="bar"><i style="width:${V}%"></i></div><b>${V}%</b></div>`}).join("")}
                  </div>`:`<p class="muted small">${k.noStatsYet}</p>`}
            ${(()=>{const g=v.getWeakSummary(6),L=E==="en"?"📌 Recommended review (auto-repeated in games)":"📌 Bé cần ôn thêm (app tự lặp lại nhẹ nhàng)";return g.length?`
                <div class="weak-box">
                  <div class="weak-title">${L}</div>
                  <div class="weak-chips">
                    ${g.map(V=>`<span class="weak-chip">${Wi(E==="en"?V.labelEn||V.labelVi:V.labelVi||V.labelEn)}</span>`).join("")}
                  </div>
                </div>
              `:`<p class="muted small" style="margin-top:8px">${E==="en"?"🌟 Great job! No tricky items right now.":"🌟 Bé đang nắm rất chắc, chưa có mục nào hay nhầm!"}</p>`})()}
            <button class="btn-sm danger-outline" id="reset-progress-btn">${k.resetBtn}</button>
          </div>
        </div>
      `;else if(s==="timer"){const g=v.getRemainingTimerMs();B=`
        <div class="dash-section">
          <p class="muted">${k.timerDesc}</p>
          <div class="timer-status-card">
            <span>${k.timerRemainLabel}</span>
            <strong id="timer-remaining">${It(g)}</strong>
          </div>
          <div class="timer-grid">
            ${[5,10,15,30,0].map(L=>`<button class="timer-opt ${P.timerLimitMinutes===L&&!P.timerLocked?"active":""}" data-m="${L}">${L===0?k.unlimited:k.minutes(L)}</button>`).join("")}
          </div>
          ${P.timerLocked?`<button class="big" id="unlock-now">${k.unlockNow}</button>`:""}
        </div>
      `}else B=`
        <div class="dash-section">
          <div class="seg-group">
            <span>🌐 ${k.setLanguage}</span>
            <div class="seg-btns">
              ${vi.map(g=>`<button class="seg-btn ${E===g.id?"active":""}" data-lang="${g.id}">${g.flag} ${g.label}</button>`).join("")}
            </div>
          </div>

          <div class="toggle-list">
            <label class="toggle-row">
              <span>${k.setTts}</span>
              <input type="checkbox" id="set-tts" ${P.tts?"checked":""} />
            </label>
            <label class="toggle-row">
              <span>${k.setSfx}</span>
              <input type="checkbox" id="set-sfx" ${P.sfx?"checked":""} />
            </label>
            <label class="toggle-row">
              <span>${k.setHaptics}</span>
              <input type="checkbox" id="set-haptics" ${P.haptics?"checked":""} />
            </label>
          </div>

          <button class="btn-sm alt-test-btn" id="test-sound-btn" type="button">
            ${E==="en"?"🔊 Test Speaker & Voice":"🔊 Kiểm tra loa & giọng đọc"}
          </button>

          <div class="seg-group">
            <span>⚡ ${k.speedTitle}</span>
            ${_("dash")}
          </div>

          <div class="seg-group">
            <span>${k.setTheme}</span>
            <div class="seg-btns">
              <button class="seg-btn ${P.theme==="auto"?"active":""}" data-theme="auto">${k.themeAuto}</button>
              <button class="seg-btn ${P.theme==="light"?"active":""}" data-theme="light">${k.themeLight}</button>
              <button class="seg-btn ${P.theme==="dark"?"active":""}" data-theme="dark">${k.themeDark}</button>
            </div>
          </div>

          <button class="btn-sm primary" id="share-app-btn" style="width:100%;padding:11px 14px">${k.shareBtn}</button>
          <p class="muted small center" id="share-app-msg" style="min-height:16px"></p>

          <details class="privacy-accordion">
            <summary>${k.privacySummary}</summary>
            ${da}
          </details>
          <p class="muted small center">${k.footerMeta}</p>
        </div>
      `;if(e.innerHTML=`
      <div class="modal-box dash-box">
        <div class="modal-head">
          <h2>${k.dashTitle}</h2>
          <button class="close-x" id="dash-close" aria-label="${k.closeAria}">✕</button>
        </div>
        <div class="dash-tabs" role="tablist">
          <button class="tab-btn ${s==="profiles"?"active":""}" data-tab="profiles">${k.tabProfiles}</button>
          <button class="tab-btn ${s==="timer"?"active":""}" data-tab="timer">${k.tabTimer}</button>
          <button class="tab-btn ${s==="settings"?"active":""}" data-tab="settings">${k.tabSettings}</button>
        </div>
        <div class="dash-body">${B}</div>
      </div>
    `,e.querySelector("#dash-close").addEventListener("click",()=>{T("pop"),d()}),e.querySelectorAll(".tab-btn").forEach(g=>{g.addEventListener("click",()=>{A(),s=g.dataset.tab,q()})}),s==="profiles"){let g="rabbit";e.querySelectorAll(".av-opt").forEach($=>{$.addEventListener("click",()=>{g=$.dataset.av,e.querySelectorAll(".av-opt").forEach(j=>j.classList.toggle("selected",j===$))})}),e.querySelectorAll(".profile-select").forEach($=>{$.addEventListener("click",()=>{A(),T("pop"),v.setActiveProfile($.dataset.pid),a(),q()})}),e.querySelectorAll("[data-del]").forEach($=>{$.addEventListener("click",()=>{const j=v.profiles.find(Z=>Z.id===$.dataset.del);j&&($.dataset.confirm==="1"?(v.deleteProfile(j.id),a(),q()):($.dataset.confirm="1",$.textContent=k.delConfirm))})});const L=e.querySelector("#add-profile-btn");L&&L.addEventListener("click",()=>{const j=(e.querySelector("#new-name")?.value||"").trim()||`Kid ${v.profiles.length+1}`;v.addProfile(j,g),Ee(),T("pop"),a(),q()});const V=e.querySelector("#reset-progress-btn");V&&V.addEventListener("click",()=>{V.dataset.confirm==="1"?(v.resetActiveProfileProgress(),Ee(),T("pop"),a(),q()):(V.dataset.confirm="1",V.textContent=k.resetConfirm)})}else if(s==="timer"){e.querySelectorAll(".timer-opt").forEach(L=>{L.addEventListener("click",()=>{const V=parseInt(L.dataset.m,10);v.setTimerLimit(V),Ee(),T("pop"),n(),q()})});const g=e.querySelector("#unlock-now");g&&g.addEventListener("click",()=>{v.setTimerLimit(10),Ee(),T("pop"),n(),d()}),c=setInterval(()=>{const L=e.querySelector("#timer-remaining");L&&(L.textContent=It(v.getRemainingTimerMs()))},1e3)}else{e.querySelectorAll("[data-lang]").forEach($=>{$.addEventListener("click",()=>{const j=$.dataset.lang;A(),T("pop"),v.updateSettings({language:j}),t&&t(j),q()})}),e.querySelector("#set-tts").addEventListener("change",$=>{const j=$.target.checked;v.updateSettings({tts:j}),We(!j)}),e.querySelector("#set-sfx").addEventListener("change",$=>{const j=$.target.checked;v.updateSettings({sfx:j}),j&&(We(!1),T("pop"))});const g=e.querySelector("#test-sound-btn");g&&g.addEventListener("click",()=>{if(A(),!v.settings.tts||!v.settings.sfx){v.updateSettings({tts:!0,sfx:!0});const $=e.querySelector("#set-tts"),j=e.querySelector("#set-sfx");$&&($.checked=!0),j&&(j.checked=!0)}We(!1),jt(G())}),e.querySelector("#set-haptics").addEventListener("change",$=>{v.updateSettings({haptics:$.target.checked}),$.target.checked&&A()}),b(e,"dash",q),e.querySelectorAll("[data-theme]").forEach($=>{$.addEventListener("click",()=>{v.updateSettings({theme:$.dataset.theme}),i(),q()})});const L=e.querySelector("#share-app-btn"),V=e.querySelector("#share-app-msg");L&&L.addEventListener("click",()=>{const $="https://nck197.github.io/be-hoc-choi-cung-gau/app/";A(),T("pop"),navigator.share?navigator.share({title:"Bé học chơi cùng Gấu",text:"Ứng dụng học theo chủ đề song ngữ miễn phí cho bé 1–11 tuổi: Động vật tiếng kêu thật, Hoa quả, Phương tiện, 29 chữ cái Việt, Ghép vần, Toán & Tiếng Anh — không quảng cáo!",url:$}).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText&&navigator.clipboard.writeText($).then(()=>{V&&(V.textContent=k.shareCopied)}).catch(()=>{})})}}function D(){oe(),o();const k=ae();e.hidden=!1,e.innerHTML=`
      <div class="modal-box lock-box">
        ${Pe("sleep","md")}
        <h2>${k.timeUpTitle}</h2>
        <p>${k.timeUpDesc}</p>
        <button class="big alt" id="lock-parent-btn">${k.timeUpUnlock}</button>
      </div>
    `,e.querySelector("#lock-parent-btn").addEventListener("click",()=>{s="timer",m(()=>x())})}return{openFromGear(){m(()=>x())},openLanguagePicker:M,openSpeedPicker:p,showTimeUpLock:D,isOpen(){return!e.hidden}}}const Me=[{c:"A",low:"a",word:"cái áo",e:"👕",label:"Chữ A",call:"Chữ A",read:"Chữ A, cái áo.",conf:["Ă","Â"]},{c:"Ă",low:"ă",word:"mặt trăng",e:"🌙",label:"Chữ Ă",call:"Chữ ắ",read:"Chữ ắ, mặt trăng.",special:!0,conf:["A","Â"]},{c:"Â",low:"â",word:"con gấu",e:"🐻",label:"Chữ Â",call:"Chữ ấ",read:"Chữ ấ, con gấu.",special:!0,conf:["A","Ă"]},{c:"B",low:"b",word:"quả bóng",e:"⚽",label:"Chữ B (bờ)",call:"Chữ bờ",read:"Chữ bờ, quả bóng.",conf:["D","Đ"]},{c:"C",low:"c",word:"con cá",e:"🐟",label:"Chữ C (cờ)",call:"Chữ cờ",read:"Chữ cờ, con cá.",conf:["O","G"]},{c:"D",low:"d",word:"con dê",e:"🐐",label:"Chữ D (dờ)",call:"Chữ dờ",read:"Chữ dờ, con dê.",conf:["Đ","B"]},{c:"Đ",low:"đ",word:"đồng hồ",e:"⏰",label:"Chữ Đ (đờ)",call:"Chữ đờ",read:"Chữ đờ, đồng hồ.",special:!0,conf:["D","B"]},{c:"E",low:"e",word:"em bé",e:"👶",label:"Chữ E",call:"Chữ E",read:"Chữ E, em bé.",conf:["Ê","C"]},{c:"Ê",low:"ê",word:"con ếch",e:"🐸",label:"Chữ Ê",call:"Chữ Ê",read:"Chữ Ê, con ếch.",special:!0,conf:["E","O"]},{c:"G",low:"g",word:"con gà",e:"🐓",label:"Chữ G (gờ)",call:"Chữ gờ",read:"Chữ gờ, con gà.",conf:["C","Q"]},{c:"H",low:"h",word:"bông hoa",e:"🌸",label:"Chữ H (hờ)",call:"Chữ hờ",read:"Chữ hờ, bông hoa.",conf:["N","M"]},{c:"I",low:"i",word:"con vịt",e:"🦆",label:"Chữ I (i ngắn)",call:"Chữ i ngắn",read:"Chữ i ngắn, con vịt.",conf:["Y","L"]},{c:"K",low:"k",word:"cái kéo",e:"✂️",label:"Chữ K (ca)",call:"Chữ ca",read:"Chữ ca, cái kéo.",conf:["H","X"]},{c:"L",low:"l",word:"chiếc lá",e:"🍃",label:"Chữ L (lờ)",call:"Chữ lờ",read:"Chữ lờ, chiếc lá.",conf:["I","T"]},{c:"M",low:"m",word:"con mèo",e:"🐱",label:"Chữ M (mờ)",call:"Chữ mờ",read:"Chữ mờ, con mèo.",conf:["N","H"]},{c:"N",low:"n",word:"cái nơ",e:"🎀",label:"Chữ N (nờ)",call:"Chữ nờ",read:"Chữ nờ, cái nơ.",conf:["M","U"]},{c:"O",low:"o",word:"con ong",e:"🐝",label:"Chữ O",call:"Chữ O",read:"Chữ O, con ong.",conf:["Ô","Ơ"]},{c:"Ô",low:"ô",word:"cái ô",e:"☂️",label:"Chữ Ô",call:"Chữ Ô",read:"Chữ Ô, cái ô.",special:!0,conf:["O","Ơ"]},{c:"Ơ",low:"ơ",word:"quả bơ",e:"🥑",label:"Chữ Ơ",call:"Chữ Ơ",read:"Chữ Ơ, quả bơ.",special:!0,conf:["O","Ô"]},{c:"P",low:"p",word:"cục pin",e:"🔋",label:"Chữ P (pờ)",call:"Chữ pờ",read:"Chữ pờ, cục pin.",conf:["B","Q"]},{c:"Q",low:"q",word:"hộp quà",e:"🎁",label:"Chữ Q (quờ)",call:"Chữ quờ",read:"Chữ quờ, hộp quà.",conf:["O","P"]},{c:"R",low:"r",word:"con rùa",e:"🐢",label:"Chữ R (rờ cong lưỡi)",call:"Chữ rờ cong lưỡi",read:"Chữ rờ cong lưỡi, con rùa.",conf:["K","N"]},{c:"S",low:"s",word:"sư tử",e:"🦁",label:"Chữ S (sờ nặng)",call:"Chữ sờ nặng",read:"Chữ sờ nặng, sư tử.",conf:["X","C"]},{c:"T",low:"t",word:"quả táo",e:"🍎",label:"Chữ T (tờ)",call:"Chữ tờ",read:"Chữ tờ, quả táo.",conf:["L","I"]},{c:"U",low:"u",word:"quả đu đủ",e:"🍈",label:"Chữ U",call:"Chữ U",read:"Chữ U, quả đu đủ.",conf:["Ư","N"]},{c:"Ư",low:"ư",word:"con cừu",e:"🐑",label:"Chữ Ư",call:"Chữ Ư",read:"Chữ Ư, con cừu.",special:!0,conf:["U","O"]},{c:"V",low:"v",word:"con voi",e:"🐘",label:"Chữ V (vờ)",call:"Chữ vờ",read:"Chữ vờ, con voi.",conf:["U","Y"]},{c:"X",low:"x",word:"xe đạp",e:"🚲",label:"Chữ X (xờ nhẹ)",call:"Chữ xờ nhẹ",read:"Chữ xờ nhẹ, xe đạp.",conf:["S","K"]},{c:"Y",low:"y",word:"y tá",e:"🩺",label:"Chữ Y (i dài)",call:"Chữ i dài",read:"Chữ i dài, y tá.",conf:["I","V"]}],pa=[{id:"ca",e:"🐟",onset:"c",rime:"á",word:"cá",full:"con cá",spell:"Cờ, a, ca, sắc, cá. Con cá.",wrongs:["ô","ư"]},{id:"meo",e:"🐱",onset:"m",rime:"èo",word:"mèo",full:"con mèo",spell:"Mờ, eo, meo, huyền, mèo. Con mèo.",wrongs:["ua","ây"]},{id:"nha",e:"🏠",onset:"nh",rime:"à",word:"nhà",full:"ngôi nhà",spell:"Nhờ, a, nha, huyền, nhà. Ngôi nhà.",wrongs:["ô","e"]},{id:"ga",e:"🐓",onset:"g",rime:"à",word:"gà",full:"con gà",spell:"Gờ, a, ga, huyền, gà. Con gà.",wrongs:["ô","ư"]},{id:"bo",e:"🐄",onset:"b",rime:"ò",word:"bò",full:"con bò",spell:"Bờ, o, bo, huyền, bò. Con bò.",wrongs:["ê","a"]},{id:"vo",e:"📓",onset:"v",rime:"ở",word:"vở",full:"quyển vở",spell:"Vờ, ơ, vơ, hỏi, vở. Quyển vở.",wrongs:["á","ô"]},{id:"ho",e:"🐯",onset:"h",rime:"ổ",word:"hổ",full:"con hổ",spell:"Hờ, ô, hô, hỏi, hổ. Con hổ.",wrongs:["ư","é"]},{id:"cho",e:"🐶",onset:"ch",rime:"ó",word:"chó",full:"con chó",spell:"Chờ, o, cho, sắc, chó. Con chó.",wrongs:["à","ê"]},{id:"tao",e:"🍎",onset:"t",rime:"áo",word:"táo",full:"quả táo",spell:"Tờ, ao, tao, sắc, táo. Quả táo.",wrongs:["ôi","ư"]},{id:"xe",e:"🚗",onset:"x",rime:"e",word:"xe",full:"chiếc xe",spell:"Xờ, e, xe. Chiếc xe.",wrongs:["ô","a"]},{id:"tho",e:"🐰",onset:"th",rime:"ỏ",word:"thỏ",full:"con thỏ",spell:"Thờ, o, tho, hỏi, thỏ. Con thỏ.",wrongs:["ư","ê"]},{id:"rua",e:"🐢",onset:"r",rime:"ùa",word:"rùa",full:"con rùa",spell:"Rờ, ua, rua, huyền, rùa. Con rùa.",wrongs:["á","ơi"]},{id:"cua",e:"🦀",onset:"c",rime:"ua",word:"cua",full:"con cua",spell:"Cờ, ua, cua. Con cua.",wrongs:["ó","ê"]},{id:"la",e:"🍃",onset:"l",rime:"á",word:"lá",full:"chiếc lá",spell:"Lờ, a, la, sắc, lá. Chiếc lá.",wrongs:["ô","ư"]},{id:"ngua",e:"🐴",onset:"ng",rime:"ựa",word:"ngựa",full:"con ngựa",spell:"Ngờ, ưa, ngưa, nặng, ngựa. Con ngựa.",wrongs:["ô","á"]},{id:"no",e:"🎀",onset:"n",rime:"ơ",word:"nơ",full:"cái nơ",spell:"Nờ, ơ, nơ. Cái nơ.",wrongs:["á","u"]}],ma=[{id:"t_ca",e:"🐟",base:"ca",word:"cá",toneName:"dấu sắc",full:"con cá",wrongs:["cà","cả"]},{id:"t_meo",e:"🐱",base:"meo",word:"mèo",toneName:"dấu huyền",full:"con mèo",wrongs:["méo","mẻo"]},{id:"t_tho",e:"🐰",base:"tho",word:"thỏ",toneName:"dấu hỏi",full:"con thỏ",wrongs:["thò","thọ"]},{id:"t_ngua",e:"🐴",base:"ngưa",word:"ngựa",toneName:"dấu nặng",full:"con ngựa",wrongs:["ngửa","ngứa"]},{id:"t_mu",e:"🧢",base:"mu",word:"mũ",toneName:"dấu ngã",full:"cái mũ",wrongs:["mù","mú"]},{id:"t_sua",e:"🥛",base:"sưa",word:"sữa",toneName:"dấu ngã",full:"hộp sữa",wrongs:["sửa","sứa"]},{id:"t_gau",e:"🐻",base:"gâu",word:"gấu",toneName:"dấu sắc",full:"con gấu",wrongs:["gầu","gẩu"]},{id:"t_tao",e:"🍎",base:"tao",word:"táo",toneName:"dấu sắc",full:"quả táo",wrongs:["tào","tảo"]},{id:"t_dua",e:"🥥",base:"dưa",word:"dừa",toneName:"dấu huyền",full:"quả dừa",wrongs:["dứa","dưa"]},{id:"t_thom",e:"🍍",base:"dưa",word:"dứa",toneName:"dấu sắc",full:"quả dứa",wrongs:["dừa","dưa"]},{id:"t_bo",e:"🐄",base:"bo",word:"bò",toneName:"dấu huyền",full:"con bò",wrongs:["bó","bỏ"]},{id:"t_ga",e:"🐓",base:"ga",word:"gà",toneName:"dấu huyền",full:"con gà",wrongs:["gá","gả"]},{id:"t_cho",e:"🐶",base:"cho",word:"chó",toneName:"dấu sắc",full:"con chó",wrongs:["chò","chỏ"]},{id:"t_nho",e:"🍇",base:"nho",word:"nho",toneName:"không dấu",full:"chùm nho",wrongs:["nhỏ","nhớ"]}],be=[{id:"dog",e:"🐶",bg:"#fef3c7",vi:"con chó",en:"puppy dog",labelVi:"Chó con",labelEn:"Puppy Dog",exploreVi:"Đây là bạn chó con nè.",exploreEn:"This is a cute puppy dog.",findVi:"Bạn chó con ở đâu nhỉ?",findEn:"Where is the puppy dog?",whoVi:"Đố bé biết bạn nào vừa kêu thế nhỉ?",whoEn:"Listen! Which animal makes this sound?"},{id:"cat",e:"🐱",bg:"#fce7f3",vi:"con mèo",en:"little cat",labelVi:"Mèo con",labelEn:"Little Cat",exploreVi:"Đây là bạn mèo con dễ thương nè.",exploreEn:"This is a sweet little cat.",findVi:"Bạn mèo con ở đâu nhỉ?",findEn:"Where is the little cat?",whoVi:"Bé nghe xem, bạn nào vừa kêu thế nhỉ?",whoEn:"Who makes this sound?"},{id:"duck",e:"🦆",bg:"#dbeafe",vi:"con vịt",en:"yellow duck",labelVi:"Vịt vàng",labelEn:"Yellow Duck",exploreVi:"Đây là bạn vịt vàng đang bơi nè.",exploreEn:"This is a happy yellow duck.",findVi:"Bạn vịt vàng ở đâu nhỉ?",findEn:"Where is the yellow duck?",whoVi:"Bạn nào đang kêu đó bé ơi?",whoEn:"Listen! Which animal makes this sound?"},{id:"chicken",e:"🐓",bg:"#ffedd5",vi:"con gà trống",en:"rooster",labelVi:"Gà trống",labelEn:"Rooster",exploreVi:"Đây là chú gà trống nè.",exploreEn:"This is a morning rooster.",findVi:"Chú gà trống ở đâu nhỉ?",findEn:"Where is the rooster?",whoVi:"Đố bé biết bạn nào vừa kêu thế nhỉ?",whoEn:"Who makes this sound?"},{id:"cow",e:"🐄",bg:"#dcfce7",vi:"con bò sữa",en:"spotted cow",labelVi:"Bò sữa",labelEn:"Cow",exploreVi:"Đây là bạn bò sữa nè.",exploreEn:"This is a friendly cow.",findVi:"Bạn bò sữa ở đâu nhỉ?",findEn:"Where is the cow?",whoVi:"Bé nghe xem, bạn nào vừa kêu thế nhỉ?",whoEn:"Listen! Which animal makes this sound?"},{id:"pig",e:"🐷",bg:"#ffe4e6",vi:"con heo",en:"pink piggy",labelVi:"Heo hồng",labelEn:"Pink Piggy",exploreVi:"Đây là bạn heo hồng nè.",exploreEn:"This is a chubby pink piggy.",findVi:"Bạn heo hồng ở đâu nhỉ?",findEn:"Where is the pink piggy?",whoVi:"Bạn nào đang kêu đó bé ơi?",whoEn:"Who makes this sound?"},{id:"frog",e:"🐸",bg:"#d1fae5",vi:"con ếch",en:"green frog",labelVi:"Ếch xanh",labelEn:"Green Frog",exploreVi:"Đây là bạn ếch xanh nè.",exploreEn:"This is a happy green frog.",findVi:"Bạn ếch xanh ở đâu nhỉ?",findEn:"Where is the green frog?",whoVi:"Đố bé biết bạn nào vừa kêu thế nhỉ?",whoEn:"Listen! Which animal makes this sound?"},{id:"sheep",e:"🐑",bg:"#f1f5f9",vi:"con cừu",en:"white sheep",labelVi:"Cừu trắng",labelEn:"White Sheep",exploreVi:"Đây là bạn cừu trắng lông mềm nè.",exploreEn:"This is a fluffy white sheep.",findVi:"Bạn cừu trắng ở đâu nhỉ?",findEn:"Where is the white sheep?",whoVi:"Bé nghe xem, bạn nào vừa kêu thế nhỉ?",whoEn:"Who makes this sound?"},{id:"lion",e:"🦁",bg:"#fef08a",vi:"sư tử",en:"lion",labelVi:"Sư tử",labelEn:"Lion",exploreVi:"Đây là chú sư tử nè.",exploreEn:"This is a brave golden lion.",findVi:"Chú sư tử ở đâu nhỉ?",findEn:"Where is the lion?",whoVi:"Bạn nào đang kêu đó bé ơi?",whoEn:"Listen! Which animal makes this sound?"},{id:"elephant",e:"🐘",bg:"#e0e7ff",vi:"con voi",en:"elephant",labelVi:"Chú voi",labelEn:"Elephant",exploreVi:"Đây là chú voi có cái vòi dài nè.",exploreEn:"This is a big gentle elephant.",findVi:"Chú voi to ở đâu nhỉ?",findEn:"Where is the elephant?",whoVi:"Đố bé biết bạn nào vừa kêu thế nhỉ?",whoEn:"Who makes this sound?"},{id:"monkey",e:"🐵",bg:"#fde68a",vi:"con khỉ",en:"monkey",labelVi:"Khỉ con",labelEn:"Monkey",exploreVi:"Đây là bạn khỉ con thích ăn chuối nè.",exploreEn:"This is a playful little monkey.",findVi:"Bạn khỉ con ở đâu nhỉ?",findEn:"Where is the monkey?",whoVi:"Bé nghe xem, bạn nào vừa kêu thế nhỉ?",whoEn:"Listen! Which animal makes this sound?"},{id:"fish",e:"🐟",bg:"#cffafe",vi:"con cá",en:"little fish",labelVi:"Cá nhỏ",labelEn:"Little Fish",exploreVi:"Đây là bạn cá nhỏ đang bơi dưới nước nè.",exploreEn:"This is a little swimming fish.",findVi:"Bạn cá nhỏ ở đâu nhỉ?",findEn:"Where is the little fish?",whoVi:"Bạn nào đang bơi tung tăng dưới nước nhỉ?",whoEn:"Who swims in the bubbling water?"}],Si={dog:`<svg class="animal-svg" viewBox="0 0 160 160" role="img" aria-label="Con chó">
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
  </svg>`},K=e=>Math.floor(Math.random()*e),st=e=>e[K(e.length)];function le(e){const i=[...e];for(let t=i.length-1;t>0;t--){const a=K(t+1);[i[t],i[a]]=[i[a],i[t]]}return i}function Te(e,i,t,a){const n=new Set(v.getWeakKeys(t));if(!n.size)return le(e).slice(0,a);const s=le(e.filter(d=>n.has(i(d)))).slice(0,Math.min(2,a)),c=new Set(s.map(i)),o=le(e.filter(d=>!c.has(i(d)))).slice(0,a-s.length);return le([...s,...o])}function Yt(e,i){const t=le([e,...i]);return{opts:t,answerIndex:t.indexOf(e)}}function _e(e,i,t,a=2){const n=t(e),s=le(i.filter(o=>o!==e&&t(o)!==n)),c=[];for(const o of s){const d=t(o);if(c.includes(d)||c.push(d),c.length>=a)break}return Yt(n,c)}function Qi(e,{min:i=0,max:t=1/0}={}){const a=e>=40?[1,-1,2,-2,5,-5,10,-10,12,-12]:[1,-1,2,-2,3,-3,10,-10],n=[];for(const c of le(a)){const o=e+c;if(o>=i&&o<=t&&o!==e&&!n.includes(o)&&(n.push(o),n.length>=2))break}let s=Math.max(i,e+1);for(;n.length<2;)s!==e&&!n.includes(s)&&n.push(s),s++;return Yt(String(e),n.map(String))}function X(e){return e?e.charAt(0).toUpperCase()+e.slice(1):""}function Xt(e,i){return`
    <div class="progress-dots" aria-label="${i+1}/${e}">
      ${Array.from({length:e},(t,a)=>`<span class="${a<i?"dot done":a===i?"dot cur":"dot"}"></span>`).join("")}
    </div>
  `}function ot({viewEl:e,gameKey:i,title:t,subtitle:a,emoji:n="🎉",correctFirst:s,total:c,onAgain:o,onMenu:d,onCelebrate:m}){oe();const _=ae(),b=G(),p=t||_.completeTitle,{earnedStars:M,newlyUnlocked:x,questCompleted:q}=v.recordGameResult(i,{correctFirst:s,total:c}),D=[1,2,3].map(C=>`<span class="res-star ${C<=M?"lit":""}">⭐</span>`).join(""),k=q?`<div class="quest-win-banner">${b==="en"?"🎯 Daily Goal Complete! Bonus +3 ⭐!":"🎯 Hoàn thành Nhiệm vụ hôm nay! Thưởng +3 ⭐!"}</div>`:"",E=x.length?`
      <div class="unlock-banner">
        <div class="unlock-title">${_.newStickerTitle}</div>
        <div class="unlock-items">
          ${x.map(C=>`<div class="unlock-chip"><span>${C.emoji}</span><b>${b==="en"?C.en:C.vi}</b></div>`).join("")}
        </div>
      </div>
    `:"";e.innerHTML=`
    <section class="complete-screen">
      <div class="complete-emo">${n}</div>
      ${Pe("cheer","md")}
      <div class="res-stars" aria-label="${M}/3">${D}</div>
      <div class="say">
        <div class="en">${p}</div>
        <div class="vi">${a}</div>
      </div>
      ${k}
      ${E}
      <div class="complete-actions">
        <button class="big" id="btn-again">${_.playAgain}</button>
        <button class="big alt" id="btn-menu">${_.moreGames}</button>
      </div>
    </section>
  `,e.querySelector("#btn-again").addEventListener("click",()=>{T("pop"),A(),o()}),e.querySelector("#btn-menu").addEventListener("click",()=>{T("pop"),A(),d()}),Ce(e,"dance"),T(x.length?"sticker":"win"),Ee(),typeof m=="function"&&m(),te(ke([["Yay! You did it!","en-US"],["Bé giỏi quá!","vi-VN"]]))}function re({viewEl:e,gameKey:i,rounds:t,buildRound:a,hintOnMiss:n=!0,showScore:s=!1,keepEnglishWord:c=!1,forceVietnamese:o=!1,onAgain:d,onMenu:m,onCelebrate:_,onToast:b}){oe();let p=0,M=0,x=null,q=!1,D=!1,k=null;const E=()=>!!(k&&e.contains(k));function C(){x=a(p),q=!1,D=!1;const R=G(),W=ae(),U=x.say||[[x.en,"en-US"],[x.vi,"vi-VN"]],S=o?U.filter(([,V])=>V==="sfx"||V.startsWith("vi")):ke(U,{keepEnglishWord:c});e.innerHTML=`
      <section class="game-stage">
        ${Xt(t,p)}
        <div class="stage-head">
          ${Pe("happy","sm")}
          <button class="say say-btn" id="say-box" aria-label="Replay">
            <span class="say-replay" aria-hidden="true">🔊</span>
            <div class="en" id="en"></div>
            <div class="vi" id="vi"></div>
          </button>
        </div>
        ${x.vis?`<div class="vis">${x.vis}</div>`:""}
        <div id="choices" class="choices"></div>
      </section>
    `,k=e.querySelector(".game-stage");const B=(V,$)=>{const j=e.querySelector("#en"),Z=e.querySelector("#vi"),h=Ie(V,$);j&&(j.textContent=h.primary),Z&&(Z.textContent=h.secondary,Z.hidden=!h.secondary)};B(x.en,x.vi),e.querySelector("#say-box").addEventListener("click",()=>{D||(A(),T("pop"),te(S))});const g=e.querySelector("#replay-sfx");g&&g.addEventListener("click",()=>{D||(A(),te(S))});const L=e.querySelector("#choices");x.opts.forEach((V,$)=>{const j=document.createElement("button");j.className="pick"+(x.txt?" txt":"")+(x.num?" num":"")+(x.giant?" giant":"")+(x.svgOpt?" svg-opt":""),j.innerHTML=V,j.addEventListener("click",()=>P($,j,B,R,W)),L.appendChild(j)}),te(S)}function P(R,W,U,S,B){if(!D)if(R===x.answerIndex){D=!0,q||(M++,x.itemKey&&v.recordItemOutcome(x.itemKey,{correct:!0,labelVi:x.itemLabelVi,labelEn:x.itemLabelEn,gameKey:i})),W.classList.add("correct"),Ce(e,"dance"),Ee(),T("good");const g=v.addStar(1);if(g.length&&b){const $=g[0];b(B.toastSticker($.emoji,S==="en"?$.en:$.vi))}const L=st(yn);U(`${L[0]} ${x.we}`,`${L[1]} ${x.wv}`);const V=o?[[L[1],"vi-VN"],...x.win.filter(([,$])=>$==="sfx"||$.startsWith("vi"))]:ke([[L[0],"en-US"],[L[1],"vi-VN"],...x.win],{keepEnglishWord:c});te(V,()=>{if(!E())return;const{nextDelayMs:$}=we();setTimeout(()=>{E()&&(p++,p<t?C():ot({viewEl:e,gameKey:i,subtitle:s?B.completeSubOk(M,t):B.completeSubDone,correctFirst:M,total:t,onAgain:d,onMenu:m,onCelebrate:_}))},$)})}else{!q&&x.itemKey&&v.recordItemOutcome(x.itemKey,{correct:!1,labelVi:x.itemLabelVi,labelEn:x.itemLabelEn,gameKey:i}),q=!0,Ui(),T("bad"),Ce(e,"tilt");const g=x.nm&&x.nm[x.opts[R]],L=x.nmVi&&x.nmVi[x.opts[R]];if(U(g||"Try again!",L||"Thử lại nhé!"),n){const $=e.querySelector("#choices")?.children[x.answerIndex];$&&$.classList.add("hint")}else W.disabled=!0;const V=[];o||S==="vi"?(L?V.push([L,"vi-VN"]):g&&c&&V.push([g,"en-US"]),V.push(["Thử lại nhé!","vi-VN"])):S==="en"?(g&&V.push([g,"en-US"]),V.push(["Try again!","en-US"])):(g&&V.push([g,"en-US"]),V.push(["Try again!","en-US"])),te(V)}}C()}function Ot(e,i,t){const a={};return e.forEach(n=>{a[i(n)]=t(n)}),a}function va({viewEl:e,onMenu:i,onCelebrate:t,onToast:a,getAgeId:n}){const s={viewEl:e,onMenu:i,onCelebrate:t,onToast:a};function c(m){return function(){oe();const b=Hi[m]||[],p=new Set;let M=0,x=!1,q=null;const D=G(),k=D==="en"?"⏸️ Pause":"⏸️ Dừng",E=D==="en"?"▶️ Auto":"▶️ Tự chạy";e.innerHTML=`
        <section class="animal-explore">
          <button class="say animal-stage-card" id="dk-stage" aria-label="Chạm để đọc theo"></button>
          <div class="nav">
            <button class="big" id="dk-pv" aria-label="Thẻ trước">◀</button>
            <button class="big" id="dk-sp" aria-label="Đọc lại">🔊</button>
            <button class="big" id="dk-nx" aria-label="Thẻ sau">▶</button>
            <button class="big alt auto-btn" id="dk-auto" aria-label="Tự động đọc">${E}</button>
          </div>
          <div class="animal-grid" id="dk-grid">
            ${b.map((S,B)=>`
              <button class="animal-tile" data-di="${B}" style="background:${S.bg}" aria-label="${S.labelVi}">
                <span class="an-art-sm">${S.art}</span>
                <span class="an-lbl">${G()==="en"?S.labelEn:S.labelVi}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `;const C=e.querySelector("#dk-grid"),P=e.querySelector("#dk-stage"),R=e.querySelector("#dk-auto");function W(){x=!1,clearTimeout(q),R&&(R.textContent=E,R.classList.remove("active"))}function U(S,B=!1){if(!e.contains(P)){W();return}clearTimeout(q),!B&&x&&W(),M=S;const g=b[S],L=G(),V=ae();if(!p.has(S)){if(p.add(S),p.size%4===0){const Z=v.addStar(1);Z.length&&a&&a(V.toastSticker(Z[0].emoji,L==="en"?Z[0].en:Z[0].vi))}p.size===Math.min(4,b.length)&&v.recordGameResult(`deck_${m}_learn`,{correctFirst:4,total:4}).questCompleted&&a&&a(L==="en"?"🎯 Daily Goal Complete! +3 ⭐":"🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐")}const $=L==="en"?g.labelEn:g.labelVi,j=L==="both"?`${g.labelEn} • Chạm để đọc theo`:L==="en"?"🔊 Tap the picture to repeat!":"🔊 Bé chạm vào hình để đọc theo nhé!";P.style.background=g.bg,P.innerHTML=`
          <div class="an-stage-art"><span class="b">${g.art}</span></div>
          <div class="en">${$}</div>
          <div class="vi">${j}</div>
        `,Array.from(C.children).forEach((Z,h)=>{Z.classList.toggle("active",h===S)}),A(),T("pop"),te(ke([[`${g.en}!`,"en-US"],[g.vi,"vi-VN"]]),()=>{x&&e.contains(P)&&(q=setTimeout(()=>{x&&e.contains(P)&&U((M+1)%b.length,!0)},we().autoPlayDelayMs))})}C.querySelectorAll("[data-di]").forEach(S=>{S.addEventListener("click",()=>U(parseInt(S.dataset.di,10)))}),P.addEventListener("click",()=>U(M)),e.querySelector("#dk-pv").addEventListener("click",()=>U((M+b.length-1)%b.length)),e.querySelector("#dk-nx").addEventListener("click",()=>U((M+1)%b.length)),e.querySelector("#dk-sp").addEventListener("click",()=>U(M)),R.addEventListener("click",()=>{A(),x?W():(x=!0,R.textContent=k,R.classList.add("active"),U(M,!0))}),U(0)}}function o(m){return function _(){const b=Hi[m]||[],M=(typeof n=="function"?n():0)===0,x=M?1:2,q=`deck_${m}_quiz`,D=Te(b,E=>`${m}:${E.id}`,q,Math.min(5,b.length)),k=E=>`<span class="giant-animal-wrap" style="background:${E.bg}">${E.art}</span>`;re({...s,gameKey:q,rounds:D.length,hintOnMiss:!0,onAgain:_,buildRound:E=>{const C=D[E],P=_e(C,b,k,x);return{itemKey:`${m}:${C.id}`,itemLabelVi:C.labelVi,itemLabelEn:C.labelEn,en:`Where is the ${C.en}?`,vi:`${C.labelVi} ở đâu nhỉ?`,say:[[`Where is the ${C.en}?`,"en-US"],[`${C.labelVi} ở đâu nhỉ?`,"vi-VN"]],opts:P.opts,answerIndex:P.answerIndex,giant:M,svgOpt:!M,nm:Ot(b,k,R=>`${R.en}!`),nmVi:Ot(b,k,R=>R.vi),win:[[`${C.en}!`,"en-US"],[C.vi,"vi-VN"]],we:`${C.labelEn}!`,wv:`${C.labelVi} nè!`}}})}}const d={};return Object.keys(Hi).forEach(m=>{d[`deck_${m}_learn`]=c(m),d[`deck_${m}_quiz`]=o(m)}),d}const zi=["#ff6b81","#ff9f43","#10ac84","#2e86de","#8854d0","#ec4899"];function ba(e){return e==="traceVi"?Me.map(i=>({glyph:i.c,titleVi:`${i.label} · ${i.word}`,titleEn:`Trace Vietnamese "${i.c}"`,emoji:i.e,special:!!i.special,speech:()=>[[i.read,"vi-VN"]]})):e==="traceNum"?Ft.slice(0,10).map((i,t)=>({glyph:String(t),titleVi:i.labelVi,titleEn:i.labelEn,emoji:"🔢",special:!1,speech:()=>ke([[`${i.en}!`,"en-US"],[i.vi,"vi-VN"]])})):Ue.map(i=>({glyph:i.c,titleVi:`Chữ ${i.c} · ${i.vi}`,titleEn:`${i.c} for ${i.en}`,emoji:i.e,special:!1,speech:()=>{const t=G();return t==="en"?[[`${i.c}!`,"en-US"],[i.fx,"en-US"]]:t==="vi"?[[`${i.c}!`,"en-US"],[i.vi,"vi-VN"]]:[[`${i.c}!`,"en-US"],[i.fx,"en-US"],[i.vi,"vi-VN"]]}}))}function ga({viewEl:e,onCelebrate:i,onToast:t}){function a(n){oe();const s=ba(n),c=new Set;let o=0,d=!1;const _=G()==="en"?"✍️ Drag your finger along the dotted lines!":"✍️ Bé dùng ngón tay tô theo nét đứt nhé!";e.innerHTML=`
      <section class="trace-screen">
        <div class="trace-head">
          <div class="trace-title" id="tr-title"></div>
          <div class="trace-sub">${_}</div>
        </div>

        <div class="trace-body">
          <div class="trace-left">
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
          </div>

          <div class="trace-right">
            <div class="grid trace-grid ${n==="traceVi"?"vi-grid":""}" id="tr-grid"></div>
          </div>
        </div>
      </section>
    `;const b=e.querySelector("#tr-canvas"),p=b.getContext("2d"),M=e.querySelector("#tr-title"),x=e.querySelector("#tr-bar"),q=e.querySelector("#tr-pct"),D=e.querySelector("#tr-badge"),k=e.querySelector("#tr-grid"),E=320,C=Math.min(window.devicePixelRatio||1,2);b.width=E*C,b.height=E*C,p.scale(C,C);const P=document.createElement("canvas");P.width=E,P.height=E;const R=P.getContext("2d",{willReadFrequently:!0});let W=[],U=[],S=null,B=!1,g=zi[0];s.forEach((f,u)=>{const y=document.createElement("button");y.className="lt"+(f.special?" special":""),y.textContent=f.glyph,y.addEventListener("click",()=>Z(u)),k.appendChild(y)});function L(f){R.clearRect(0,0,E,E),R.fillStyle="#000",R.textAlign="center",R.textBaseline="middle",R.font='900 208px ui-rounded, "SF Pro Rounded", "Nunito", "Segoe UI", sans-serif',R.fillText(f,E/2,E/2+12);const u=R.getImageData(0,0,E,E).data,y=[],N=16;for(let I=16;I<E-16;I+=N)for(let H=16;H<E-16;H+=N)u[(I*E+H)*4+3]>120&&y.push({x:H,y:I,hit:!1});return y}function V(){p.clearRect(0,0,E,E),p.save(),p.strokeStyle="rgba(59, 130, 246, 0.16)",p.lineWidth=1.5,p.setLineDash([6,6]),[76,162,248].forEach(u=>{p.beginPath(),p.moveTo(18,u),p.lineTo(E-18,u),p.stroke()}),p.restore();const f=s[o].glyph;if(p.save(),p.textAlign="center",p.textBaseline="middle",p.font='900 208px ui-rounded, "SF Pro Rounded", "Nunito", "Segoe UI", sans-serif',p.fillStyle=B?g:"rgba(148, 163, 184, 0.18)",p.fillText(f,E/2,E/2+12),B||(p.strokeStyle="rgba(100, 116, 139, 0.45)",p.lineWidth=3,p.setLineDash([7,6]),p.strokeText(f,E/2,E/2+12)),p.restore(),!B){p.save(),p.strokeStyle=g,p.lineWidth=24,p.lineCap="round",p.lineJoin="round",U.forEach(y=>{if(y.length<2){y.length===1&&(p.fillStyle=g,p.beginPath(),p.arc(y[0].x,y[0].y,12,0,Math.PI*2),p.fill());return}p.beginPath(),p.moveTo(y[0].x,y[0].y);for(let N=1;N<y.length;N++)p.lineTo(y[N].x,y[N].y);p.stroke()}),p.restore();const u=W.find(y=>!y.hit);u&&(p.save(),p.fillStyle="rgba(250, 204, 21, 0.42)",p.beginPath(),p.arc(u.x,u.y,18,0,Math.PI*2),p.fill(),p.fillStyle="#f59e0b",p.beginPath(),p.arc(u.x,u.y,9,0,Math.PI*2),p.fill(),p.fillStyle="#fff",p.beginPath(),p.arc(u.x,u.y,3.5,0,Math.PI*2),p.fill(),p.restore())}}function $(){const f=W.length||1,u=W.filter(N=>N.hit).length,y=B?100:Math.min(100,Math.round(u/(f*.78)*100));if(x.style.width=`${y}%`,q.textContent=`${y}%`,!B&&u>=f*.78){B=!0,S=null,x.style.width="100%",q.textContent="100%",D.textContent=G()==="en"?"🎉 Awesome!":"🎉 Bé tô đẹp quá!",D.hidden=!1,V(),Ee(),T("good"),typeof i=="function"&&i();const N=s[o];if(!c.has(o)){c.add(o);const I=v.addStar(1);if(I.length&&t){const H=ae(),Q=G();t(H.toastSticker(I[0].emoji,Q==="en"?I[0].en:I[0].vi))}!d&&c.size>=3&&(d=!0,v.recordGameResult(n,{correctFirst:3,total:3}).questCompleted&&t&&t(G()==="en"?"🎯 Daily Goal Complete! +3 ⭐":"🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐"))}j(),te(N.speech())}}function j(){Array.from(k.children).forEach((f,u)=>{f.classList.toggle("on",u===o),f.classList.toggle("seen",c.has(u))})}function Z(f,u=!0){o=f;const y=s[o];g=zi[o%zi.length],B=!1,U=[],S=null,D.hidden=!0,W=L(y.glyph);const N=G();M.textContent=`${y.emoji} ${N==="en"?y.titleEn:y.titleVi}`,x.style.width="0%",q.textContent="0%",j(),V(),u&&(A(),T("pop"),te(y.speech()))}function h(f){const u=b.getBoundingClientRect();return{x:(f.clientX-u.left)/u.width*E,y:(f.clientY-u.top)/u.height*E}}function w(f){return W.some(u=>{const y=u.x-f.x,N=u.y-f.y;return y*y+N*N<=1444})}function r(f,u=null){let y=!1;const N=[f];if(u){const I=Math.hypot(f.x-u.x,f.y-u.y);if(I>10){const H=Math.min(20,Math.ceil(I/10));for(let Q=1;Q<H;Q++){const O=Q/H;N.push({x:u.x+(f.x-u.x)*O,y:u.y+(f.y-u.y)*O})}}}for(const I of N)for(const H of W)if(!H.hit){const Q=H.x-I.x,O=H.y-I.y;Q*Q+O*O<=900&&(H.hit=!0,y=!0)}y&&$()}b.addEventListener("touchstart",f=>f.preventDefault(),{passive:!1}),b.addEventListener("touchmove",f=>f.preventDefault(),{passive:!1}),b.addEventListener("pointerdown",f=>{if(B)return;f.preventDefault();try{b.setPointerCapture(f.pointerId)}catch{}const u=h(f);w(u)&&(S=[u],U.push(S),r(u),V())}),b.addEventListener("pointermove",f=>{if(!S||B)return;f.preventDefault();const u=h(f);if(w(u)){const y=S[S.length-1];S.push(u),r(u,y),V()}else S=null});const l=()=>{S=null};b.addEventListener("pointerup",l),b.addEventListener("pointercancel",l),e.querySelector("#tr-pv").addEventListener("click",()=>Z((o+s.length-1)%s.length)),e.querySelector("#tr-nx").addEventListener("click",()=>Z((o+1)%s.length)),e.querySelector("#tr-sp").addEventListener("click",()=>{A(),te(s[o].speech())}),e.querySelector("#tr-clear").addEventListener("click",()=>{A(),T("pop"),Z(o,!1)}),Z(0,!0)}return{traceVi:()=>a("traceVi"),traceNum:()=>a("traceNum"),traceEn:()=>a("traceEn")}}function pe(e,i,t){const a={};return e.forEach(n=>{a[i(n)]=t(n)}),a}function Zi(e){return`<svg class="shape-svg" viewBox="0 0 100 100" aria-label="${e.vi}"><circle cx="50" cy="50" r="38" fill="${e.hex}" stroke="${e.stroke}" stroke-width="5"/><ellipse cx="38" cy="36" rx="10" ry="6" fill="#fff" opacity="0.35" transform="rotate(-25 38 36)"/></svg>`}function ya({viewEl:e,onMenu:i,onCelebrate:t,onToast:a,getAgeId:n}){const s={viewEl:e,onMenu:i,onCelebrate:t,onToast:a},c=va({viewEl:e,onMenu:i,onCelebrate:t,onToast:a,getAgeId:n}),o=ga({viewEl:e,onCelebrate:t,onToast:a});function d(){oe();const h=new Set;let w=0,r=!1,l=null;const f=G(),u=f==="en"?"⏸️ Pause":"⏸️ Dừng",y=f==="en"?"▶️ Auto":"▶️ Tự chạy";e.innerHTML=`
      <section class="animal-explore">
        <button class="say animal-stage-card" id="an-stage" aria-label="Chạm để nghe lại"></button>
        <div class="nav">
          <button class="big" id="an-pv" aria-label="Con vật trước">◀</button>
          <button class="big" id="an-sp" aria-label="Nghe lại">🔊</button>
          <button class="big" id="an-nx" aria-label="Con vật sau">▶</button>
          <button class="big alt auto-btn" id="an-auto" aria-label="Tự động chạy">${y}</button>
        </div>
        <div class="animal-grid" id="an-grid">
          ${be.map((Y,F)=>`
            <button class="animal-tile" data-ai="${F}" style="background:${Y.bg}" aria-label="${X(Y.vi)}">
              <span class="an-art-sm">${Si[Y.id]}</span>
              <span class="an-lbl">${G()==="en"?Y.labelEn:Y.labelVi}</span>
            </button>
          `).join("")}
        </div>
      </section>
    `;const N=e.querySelector("#an-grid"),I=e.querySelector("#an-stage"),H=e.querySelector("#an-auto");function Q(){r=!1,clearTimeout(l),H&&(H.textContent=y,H.classList.remove("active"))}function O(Y,F=!1){if(!e.contains(I)){Q();return}clearTimeout(l),!F&&r&&Q(),w=Y;const J=be[Y],ue=G(),he=ae();if(!h.has(Y)){if(h.add(Y),h.size%4===0){const ne=v.addStar(1);ne.length&&a&&a(he.toastSticker(ne[0].emoji,ue==="en"?ne[0].en:ne[0].vi))}h.size===4&&v.recordGameResult("animalExplore",{correctFirst:4,total:4}).questCompleted&&a&&a(ue==="en"?"🎯 Daily Goal Complete! +3 ⭐":"🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐")}const fe=ue==="en"?J.labelEn:J.labelVi,Ne=ue==="both"?`${J.labelEn} • Chạm để nghe lại`:ue==="en"?"🔊 Tap to hear the animal again!":"🔊 Bé chạm vào hình để nghe lại nhé!";I.style.background=J.bg,I.innerHTML=`
        <div class="an-stage-art"><span class="b">${Si[J.id]}</span></div>
        <div class="en">${fe}</div>
        <div class="vi">${Ne}</div>
      `,Array.from(N.children).forEach((ne,je)=>{ne.classList.toggle("active",je===Y)}),A(),te(ke([[`__sfx:${J.id}`,"sfx"],[J.exploreEn,"en-US"],[J.exploreVi,"vi-VN"]]),()=>{r&&e.contains(I)&&(l=setTimeout(()=>{r&&e.contains(I)&&O((w+1)%be.length,!0)},we().autoPlayDelayMs))})}N.querySelectorAll("[data-ai]").forEach(Y=>{Y.addEventListener("click",()=>O(parseInt(Y.dataset.ai,10)))}),I.addEventListener("click",()=>O(w)),e.querySelector("#an-pv").addEventListener("click",()=>O((w+be.length-1)%be.length)),e.querySelector("#an-nx").addEventListener("click",()=>O((w+1)%be.length)),e.querySelector("#an-sp").addEventListener("click",()=>O(w)),H.addEventListener("click",()=>{A(),r?Q():(r=!0,H.textContent=u,H.classList.add("active"),O(w,!0))}),O(0)}function m(){const h=Te(be,r=>`animal:${r.id}`,"animalFind",5),w=r=>`<span class="giant-animal-wrap" style="background:${r.bg}">${Si[r.id]}</span>`;re({...s,gameKey:"animalFind",rounds:h.length,hintOnMiss:!0,onAgain:m,buildRound:r=>{const l=h[r],f=_e(l,be,w,1);return{itemKey:`animal:${l.id}`,itemLabelVi:l.labelVi,itemLabelEn:l.labelEn,en:l.findEn,vi:l.findVi,say:[[l.findEn,"en-US"],[l.findVi,"vi-VN"]],opts:f.opts,answerIndex:f.answerIndex,giant:!0,nm:pe(be,w,u=>u.exploreEn),nmVi:pe(be,w,u=>u.exploreVi),win:[[`__sfx:${l.id}`,"sfx"],[l.exploreEn,"en-US"],[l.exploreVi,"vi-VN"]],we:`${l.labelEn}! ${l.e}`,wv:`${l.labelVi} nè! ${l.e}`}}})}function _(){const h=Te(be,r=>`animalSnd:${r.id}`,"animalSound",5),w=r=>`<span class="giant-animal-wrap" style="background:${r.bg}">${Si[r.id]}</span>`;re({...s,gameKey:"animalSound",rounds:h.length,hintOnMiss:!0,onAgain:_,buildRound:r=>{const l=h[r],f=_e(l,be,w,1),u=G()==="en"?"🔊 Tap to hear the sound again!":"🔊 Chạm để nghe lại tiếng kêu!";return{itemKey:`animalSnd:${l.id}`,itemLabelVi:`Tiếng kêu: ${l.labelVi}`,itemLabelEn:`Sound: ${l.labelEn}`,vis:`<button type="button" class="sound-bubble" id="replay-sfx">${u}</button>`,en:l.whoEn,vi:l.whoVi,say:[[`__sfx:${l.id}`,"sfx"],[l.whoEn,"en-US"],[l.whoVi,"vi-VN"]],opts:f.opts,answerIndex:f.answerIndex,giant:!0,nm:pe(be,w,y=>y.exploreEn),nmVi:pe(be,w,y=>y.exploreVi),win:[[`__sfx:${l.id}`,"sfx"],[l.exploreEn,"en-US"],[l.exploreVi,"vi-VN"]],we:`${l.labelEn}! ${l.e}`,wv:`${l.labelVi} nè! ${l.e}`}}})}function b(){oe();let h=0;const w=new Set;let r=!1,l=null;const f=G()==="en"?"⏸️ Pause":"⏸️ Dừng",u=G()==="en"?"▶️ Auto":"▶️ Tự chạy";e.innerHTML=`
      <section class="learn-layout">
        <div class="learn-left">
          <button class="say learn-card" id="card" aria-label="Chạm để nghe lại"></button>
          <div class="nav">
            <button class="big" id="pv" aria-label="Chữ trước">◀</button>
            <button class="big" id="sp" aria-label="Nghe lại">🔊</button>
            <button class="big" id="nx" aria-label="Chữ sau">▶</button>
            <button class="big alt auto-btn" id="vi-auto" aria-label="Tự chạy">${u}</button>
          </div>
        </div>
        <div class="learn-right">
          <div class="grid vi-grid" id="letter-grid"></div>
          <div class="vi-legend"><span class="legend-dot"></span> 7 chữ đặc trưng Tiếng Việt: Ă, Â, Đ, Ê, Ô, Ơ, Ư</div>
        </div>
      </section>
    `;const y=e.querySelector("#letter-grid"),N=e.querySelector("#card"),I=e.querySelector("#vi-auto");Me.forEach((O,Y)=>{const F=document.createElement("button");F.className="lt"+(O.special?" special":""),F.textContent=O.c,F.addEventListener("click",()=>Q(Y)),y.appendChild(F)});function H(){r=!1,clearTimeout(l),I&&(I.textContent=u,I.classList.remove("active"))}function Q(O,Y=!1){if(!e.contains(N)){H();return}clearTimeout(l),!Y&&r&&H(),h=O;const F=Me[O];w.has(O)||(w.add(O),w.size===6&&v.recordGameResult("learnVi",{correctFirst:6,total:6}).questCompleted&&a&&a(G()==="en"?"🎯 Daily Goal Complete! +3 ⭐":"🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐")),N.innerHTML=`
        <div class="L">${F.c} ${F.low}</div>
        <div class="E"><span class="b">${F.e}</span></div>
        <div class="en">${F.label}</div>
        <div class="vi">${X(F.word)}</div>
      `,Array.from(y.children).forEach((J,ue)=>{J.classList.toggle("on",ue===O),J.classList.toggle("seen",w.has(ue))}),A(),T("pop"),te([[F.read,"vi-VN"]],()=>{r&&e.contains(N)&&(l=setTimeout(()=>{r&&e.contains(N)&&Q((h+1)%Me.length,!0)},we().autoPlayDelayMs))})}e.querySelector("#pv").addEventListener("click",()=>Q((h+Me.length-1)%Me.length)),e.querySelector("#nx").addEventListener("click",()=>Q((h+1)%Me.length)),e.querySelector("#sp").addEventListener("click",()=>Q(h)),N.addEventListener("click",()=>Q(h)),I.addEventListener("click",()=>{A(),r?H():(r=!0,I.textContent=f,I.classList.add("active"),Q(h,!0))}),Q(0)}function p(){const h=Te(Me,w=>`viLetter:${w.c}`,"findVi",6);re({...s,gameKey:"findVi",rounds:h.length,hintOnMiss:!0,forceVietnamese:!0,onAgain:p,buildRound:w=>{const r=h[w],l=le([r.c,...r.conf.slice(0,2)]);return{itemKey:`viLetter:${r.c}`,itemLabelVi:r.label,itemLabelEn:`Letter ${r.c}`,en:"Listen & find the Vietnamese letter!",vi:"Bé nghe và chạm vào chữ đúng nhé!",say:[[`${r.call} đâu nhỉ?`,"vi-VN"]],opts:l,answerIndex:l.indexOf(r.c),nm:pe(Me,f=>f.c,f=>f.call),nmVi:pe(Me,f=>f.c,f=>f.call),win:[[r.read,"vi-VN"]],we:`${r.c}  ${r.e}`,wv:`${r.label} · ${X(r.word)} ${r.e}`}}})}function M(){const h=Te(pa,w=>`syl:${w.id}`,"ghepVan",6);re({...s,gameKey:"ghepVan",rounds:h.length,hintOnMiss:!0,forceVietnamese:!0,onAgain:M,buildRound:w=>{const r=h[w],l=le([r.rime,...r.wrongs]);return{itemKey:`syl:${r.id}`,itemLabelVi:`Ghép vần: ${r.word}`,itemLabelEn:`Syllable: ${r.word}`,vis:`
            <div class="spell-emo">${r.e}</div>
            <div class="syl-eq">
              <span class="syl-part">${r.onset}</span>
              <span class="syl-plus">+</span>
              <span class="syl-blank">?</span>
            </div>
          `,en:"Blend the syllable!",vi:"Nghe và ghép vần đúng nhé!",say:[[`Ghép vần từ ${r.full} nhé!`,"vi-VN"]],opts:l,answerIndex:l.indexOf(r.rime),num:!0,win:[[r.spell,"vi-VN"]],we:`${r.onset} + ${r.rime} = ${r.word}!`,wv:`${r.onset} + ${r.rime} = ${r.word} (${r.full})`}}})}function x(){const h=Te(ma,w=>`tone:${w.id}`,"dauThanh",6);re({...s,gameKey:"dauThanh",rounds:h.length,hintOnMiss:!0,forceVietnamese:!0,onAgain:x,buildRound:w=>{const r=h[w],l=le([r.word,...r.wrongs]);return{itemKey:`tone:${r.id}`,itemLabelVi:`${X(r.word)} (${r.toneName})`,itemLabelEn:`Tone: ${r.word}`,vis:`<div class="wordpic-emo">${r.e}</div>`,en:"Listen & choose the right tone!",vi:"Nghe và chọn từ viết đúng dấu nhé!",say:[[`Từ nào viết đúng: ${r.full}?`,"vi-VN"]],opts:l,answerIndex:l.indexOf(r.word),txt:!0,win:[[`${X(r.full)}, ${r.toneName}.`,"vi-VN"]],we:`${r.word} (${r.toneName})`,wv:`${X(r.word)} · ${r.toneName}`}}})}function q(){oe();let h=0;const w=new Set;let r=!1,l=null;const f=G()==="en"?"⏸️ Pause":"⏸️ Dừng",u=G()==="en"?"▶️ Auto":"▶️ Tự chạy";e.innerHTML=`
      <section class="learn-layout">
        <div class="learn-left">
          <button class="say learn-card" id="card" aria-label="Replay"></button>
          <div class="nav">
            <button class="big" id="pv" aria-label="Previous">◀</button>
            <button class="big" id="sp" aria-label="Replay">🔊</button>
            <button class="big" id="nx" aria-label="Next">▶</button>
            <button class="big alt auto-btn" id="en-auto" aria-label="Auto play">${u}</button>
          </div>
        </div>
        <div class="learn-right">
          <div class="grid" id="letter-grid"></div>
        </div>
      </section>
    `;const y=e.querySelector("#letter-grid"),N=e.querySelector("#card"),I=e.querySelector("#en-auto");Ue.forEach((O,Y)=>{const F=document.createElement("button");F.className="lt",F.textContent=O.c,F.addEventListener("click",()=>Q(Y)),y.appendChild(F)});function H(){r=!1,clearTimeout(l),I&&(I.textContent=u,I.classList.remove("active"))}function Q(O,Y=!1){if(!e.contains(N)){H();return}clearTimeout(l),!Y&&r&&H(),h=O;const F=Ue[O],J=G();w.has(O)||(w.add(O),w.size===5&&v.recordGameResult("learn",{correctFirst:5,total:5}).questCompleted&&a&&a(J==="en"?"🎯 Daily Goal Complete! +3 ⭐":"🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐")),N.innerHTML=`
        <div class="L">${F.c} ${F.c.toLowerCase()}</div>
        <div class="E"><span class="b">${F.e}</span></div>
        <div class="en">${J==="vi"?X(F.vi):F.ph}</div>
        ${J==="en"?"":`<div class="vi">${J==="vi"?F.ph:F.vi}</div>`}
      `,Array.from(y.children).forEach((he,fe)=>{he.classList.toggle("on",fe===O),he.classList.toggle("seen",w.has(fe))}),A(),T("pop");const ue=J==="en"?[[`${F.c}!`,"en-US"],[F.fx,"en-US"]]:J==="vi"?[[`${F.c}!`,"en-US"],[F.vi,"vi-VN"]]:[[`${F.c}!`,"en-US"],[F.fx,"en-US"],[F.vi,"vi-VN"]];te(ue,()=>{r&&e.contains(N)&&(l=setTimeout(()=>{r&&e.contains(N)&&Q((h+1)%26,!0)},we().autoPlayDelayMs))})}e.querySelector("#pv").addEventListener("click",()=>Q((h+25)%26)),e.querySelector("#nx").addEventListener("click",()=>Q((h+1)%26)),e.querySelector("#sp").addEventListener("click",()=>Q(h)),N.addEventListener("click",()=>Q(h)),I.addEventListener("click",()=>{A(),r?H():(r=!0,I.textContent=f,I.classList.add("active"),Q(h,!0))}),Q(0)}function D(){const h=Te(Ue,r=>`abc:${r.c}`,"find",5),w=G();re({...s,gameKey:"find",rounds:5,hintOnMiss:!0,keepEnglishWord:!0,onAgain:D,buildRound:r=>{const l=h[r],f=_e(l,Ue,u=>u.c);return{itemKey:`abc:${l.c}`,itemLabelVi:`ABC: ${l.c}`,itemLabelEn:`ABC: ${l.c}`,en:`Where is the letter ${l.c}?`,vi:`Tìm chữ cái tiếng Anh "${l.c}" nhé!`,say:w==="vi"?[["Tìm chữ cái tiếng Anh này nhé!","vi-VN"],[`${l.c}!`,"en-US"]]:[["Where is the letter","en-US"],[`${l.c}!`,"en-US"]],opts:f.opts,answerIndex:f.answerIndex,nm:pe(Ue,u=>u.c,u=>`${u.c}!`),nmVi:pe(Ue,u=>u.c,u=>""),win:[[l.fx,"en-US"],[l.vi,"vi-VN"]],we:`${l.c}  ${l.e}`,wv:`${l.c} · ${l.vi}`}}})}function k(){const h=le(Ri).slice(0,5),w=ae();re({...s,gameKey:"picnic",rounds:5,hintOnMiss:!0,onAgain:k,buildRound:r=>{const l=h[r],f=_e(l,h,u=>u.e);return{vis:`<div id="basket"><small>${w.picnicBasket}</small>${h.slice(0,r).map(u=>u.e).join(" ")||"🧺"}</div>`,en:`Where is the ${l.en}?`,vi:`${X(l.vi)} đâu nhỉ?`,say:[[`Where is the ${l.en}?`,"en-US"],[`${l.vi} đâu nhỉ?`,"vi-VN"]],opts:f.opts,answerIndex:f.answerIndex,nm:pe(Ri,u=>u.e,u=>u.en),nmVi:pe(Ri,u=>u.e,u=>u.vi),win:[[`${l.en}!`,"en-US"],[l.vi,"vi-VN"]],we:`${l.en}!  ${l.e}`,wv:`${X(l.vi)} ${l.e}`}}})}function E(){re({...s,gameKey:"count",rounds:6,hintOnMiss:!0,onAgain:E,buildRound:()=>{const h=1+K(10),w=st(["🍎","⭐","🐟","🚗","🌸","🐶","🦋"]),r=Qi(h,{min:1,max:12});return{vis:`<div class="count-items">${(w+" ").repeat(h).trim()}</div>`,en:"How many?",vi:"Có mấy cái nhỉ?",say:[["How many? Let’s count!","en-US"],["Có mấy cái nhỉ? Bé đếm nào!","vi-VN"]],opts:r.opts,answerIndex:r.answerIndex,num:!0,win:[[`${h}!`,"en-US"],[`có ${h}`,"vi-VN"]],we:`${h}!`,wv:`Có ${h}`}}})}function C(){const h=typeof n=="function"&&n()===0,w=Te(ui,r=>`color:${r.en}`,"color",h?5:6);re({...s,gameKey:"color",rounds:w.length,hintOnMiss:!0,onAgain:C,buildRound:r=>{const l=w[r],f=_e(l,ui,u=>Zi(u),h?1:2);return{itemKey:`color:${l.en}`,itemLabelVi:`Màu ${l.vi}`,itemLabelEn:X(l.en),en:`Where is the ${l.en} one?`,vi:`Màu ${l.vi} đâu nhỉ?`,say:[[`Where is the ${l.en} one?`,"en-US"],[`Màu ${l.vi} đâu nhỉ?`,"vi-VN"]],opts:f.opts,answerIndex:f.answerIndex,giant:h,svgOpt:!h,nm:pe(ui,u=>Zi(u),u=>u.en),nmVi:pe(ui,u=>Zi(u),u=>`Màu ${u.vi}`),win:[[`${l.en}!`,"en-US"],[`màu ${l.vi}`,"vi-VN"]],we:`${X(l.en)}!`,wv:`Màu ${l.vi}`}}})}function P(){const h=Te(hi,w=>`shape:${w.en}`,"shape",6);re({...s,gameKey:"shape",rounds:6,hintOnMiss:!0,onAgain:P,buildRound:w=>{const r=h[w],l=_e(r,hi,f=>f.svg);return{itemKey:`shape:${r.en}`,itemLabelVi:X(r.vi),itemLabelEn:X(r.en),en:`Where is the ${r.en}?`,vi:`${X(r.vi)} đâu nhỉ?`,say:[[`Where is the ${r.en}?`,"en-US"],[`${r.vi} đâu nhỉ?`,"vi-VN"]],opts:l.opts,answerIndex:l.answerIndex,svgOpt:!0,nm:pe(hi,f=>f.svg,f=>f.en),nmVi:pe(hi,f=>f.svg,f=>f.vi),win:[[`${r.en}!`,"en-US"],[r.vi,"vi-VN"]],we:`${X(r.en)}!`,wv:X(r.vi)}}})}function R(h,w){oe();const r=ae(),l=G(),f=le(gn).slice(0,h),u=le(f.flatMap((he,fe)=>[{uid:fe*2,...he},{uid:fe*2+1,...he}]));let y=[],N=new Set,I=0,H=!1;const Q=Ie("Match the pairs!",r.memoryHint(0,h));e.innerHTML=`
      <section class="game-stage">
        <div class="stage-head">
          ${Pe("happy","sm")}
          <div class="say">
            <div class="en" id="mem-en">${Q.primary}</div>
            <div class="vi" id="mem-vi" ${Q.secondary?"":"hidden"}>${Q.secondary}</div>
          </div>
        </div>
        <div class="mem-grid" id="mem-grid">
          ${u.map((he,fe)=>`
              <button class="mem-card" data-idx="${fe}" aria-label="${fe+1}">
                <span class="mem-front">❓</span>
                <span class="mem-back">${he.e}</span>
              </button>
            `).join("")}
        </div>
      </section>
    `,te(ke([["Match the pairs!","en-US"],["Lật 2 thẻ giống nhau nhé!","vi-VN"]]));const O=e.querySelector("#mem-grid"),Y=Array.from(e.querySelectorAll(".mem-card")),F=e.querySelector("#mem-en"),J=e.querySelector("#mem-vi"),ue=()=>!!(O&&e.contains(O));Y.forEach((he,fe)=>{he.addEventListener("click",()=>{if(H)return;const Ne=u[fe];if(!(N.has(Ne.id)||y.some(ne=>ne.idx===fe))&&(A(),T("flip"),he.classList.add("open"),y.push({idx:fe,btn:he,card:Ne}),y.length===2)){I++,H=!0;const[ne,je]=y;if(ne.card.id===je.card.id){N.add(ne.card.id),ne.btn.classList.add("matched"),je.btn.classList.add("matched"),Ce(e,"dance"),Ee(),T("good");const yi=v.addStar(1);if(yi.length&&a){const ye=yi[0];a(r.toastSticker(ye.emoji,l==="en"?ye.en:ye.vi))}const me=Ie(`${X(ne.card.en)}! ${ne.card.e} (${N.size}/${h})`,`${X(ne.card.vi)} ${ne.card.e} (${N.size}/${h})`);F.textContent=me.primary,J.textContent=me.secondary,J.hidden=!me.secondary,y=[],te(ke([[`${ne.card.en}!`,"en-US"],[ne.card.vi,"vi-VN"]]),()=>{if(ue()&&(H=!1,N.size===h)){const ye=I<=h+2?h:Math.max(1,h-1);ot({viewEl:e,gameKey:w,emoji:"🧠",subtitle:r.memoryWin(h,I),correctFirst:ye,total:h,onAgain:()=>R(h,w),onMenu:i,onCelebrate:t})}})}else T("bad"),Ce(e,"tilt"),setTimeout(()=>{ue()&&(ne.btn.classList.remove("open"),je.btn.classList.remove("open"),y=[],H=!1)},720)}})})}function W({minLen:h,maxLen:w,count:r,gameKey:l}){oe();const f=ae(),u=G(),y=Ke.filter(O=>new RegExp(`^[a-z]{${h},${w}}$`).test(O.en)),N=le(y).slice(0,r);let I=0,H=0;function Q(){const O=N[I],Y=O.en.toUpperCase();let F=0,J=!1;const ue=Y.split("").map(()=>"_"),he=le("AEIOUSTMNPRBCDLKH".split("").filter(me=>!Y.includes(me))).slice(0,2),fe=le([...Y.split(""),...he]),Ne=Ie("Spell the word!",`Ghép chữ tiếng Anh: ${O.vi}`);e.innerHTML=`
        <section class="game-stage">
          ${Xt(N.length,I)}
          <div class="stage-head">
            ${Pe("happy","sm")}
            <button class="say say-btn" id="sp-replay" aria-label="Replay">
              <span class="say-replay" aria-hidden="true">🔊</span>
              <div class="en" id="en">${Ne.primary}</div>
              <div class="vi" id="vi" ${Ne.secondary?"":"hidden"}>${Ne.secondary}</div>
            </button>
          </div>
          <div class="vis">
            <div class="spell-emo">${O.e}</div>
            <div class="bigt spell-slots" id="sl"></div>
          </div>
          <div id="choices" class="choices"></div>
        </section>
      `;const ne=e.querySelector(".game-stage"),je=()=>{const me=e.querySelector("#sl");me&&(me.textContent=ue.join(" "))};je(),e.querySelector("#sp-replay").addEventListener("click",()=>{A(),te(ke([[O.en,"en-US"],[O.vi,"vi-VN"]],{keepEnglishWord:!0}))});const yi=e.querySelector("#choices");fe.forEach(me=>{const ye=document.createElement("button");ye.className="pick sp",ye.textContent=me,ye.addEventListener("click",()=>{if(!ye.disabled)if(me===Y[F])if(ue[F]=me,F++,je(),ye.disabled=!0,ye.classList.add("correct"),A(),T("pop"),F===Y.length){J||H++,Ce(e,"dance"),Ee(),T("good");const ze=v.addStar(1);if(ze.length&&a){const Oi=ze[0];a(f.toastSticker(Oi.emoji,u==="en"?Oi.en:Oi.vi))}const Ze=Ie(`${X(O.en)}!`,`${X(O.en)} · ${X(O.vi)}`);e.querySelector("#en").textContent=Ze.primary;const gt=e.querySelector("#vi");gt.textContent=Ze.secondary,gt.hidden=!Ze.secondary,te(ke([[`${O.en}!`,"en-US"],[O.vi,"vi-VN"]],{keepEnglishWord:!0}),()=>{!ne||!e.contains(ne)||(I++,I<N.length?Q():ot({viewEl:e,gameKey:l,emoji:"🔠",subtitle:f.spellWin(N.length),correctFirst:H,total:N.length,onAgain:()=>W({minLen:h,maxLen:w,count:r,gameKey:l}),onMenu:i,onCelebrate:t}))})}else At(me,"en-US");else{J=!0,Ui(),T("bad"),Ce(e,"tilt");const ze=Ie("Try again!",f.tryAgainSpell);e.querySelector("#en").textContent=ze.primary;const Ze=e.querySelector("#vi");Ze.textContent=ze.secondary,Ze.hidden=!ze.secondary,At(me,"en-US")}}),yi.appendChild(ye)}),te(u==="en"?[["Spell the word!","en-US"],[O.en,"en-US"]]:u==="vi"?[["Ghép chữ thành từ nhé!","vi-VN"],[O.vi,"vi-VN"]]:[["Spell the word!","en-US"],[O.vi,"vi-VN"]])}Q()}function U(){const h=G(),w=le(Ke).slice(0,6);re({...s,gameKey:"wordpic",rounds:6,hintOnMiss:!0,keepEnglishWord:h!=="vi",onAgain:U,buildRound:r=>{const l=w[r],f=_e(l,Ke,u=>h==="vi"?X(u.vi):u.en);return{vis:`<div class="wordpic-emo">${l.e}</div>`,en:"What is this?",vi:"Đây là gì nhỉ?",say:[["What is this?","en-US"],["Đây là gì nhỉ?","vi-VN"]],opts:f.opts,answerIndex:f.answerIndex,txt:!0,nm:pe(Ke,u=>h==="vi"?X(u.vi):u.en,u=>`${u.en}!`),nmVi:pe(Ke,u=>h==="vi"?X(u.vi):u.en,u=>u.vi),win:[[`${l.en}!`,"en-US"],[l.vi,"vi-VN"]],we:`${X(l.en)}!`,wv:X(l.vi)}}})}function S(h,w,r,l){return[["What is","en-US",45],...ve(h,"en-US",45),[r,"en-US",45],...ve(l,"en-US"),...ve(h,"vi-VN",45),[w,"vi-VN",45],...ve(l,"vi-VN",45),["bằng mấy?","vi-VN"]]}function B(h,w,r){return[["What is","en-US",45],...ve(h,"en-US",40),["plus","en-US",40],...ve(w,"en-US",160),["times","en-US",45],...ve(r,"en-US"),["mở ngoặc","vi-VN",45],...ve(h,"vi-VN",40),["cộng","vi-VN",40],...ve(w,"vi-VN",45),["đóng ngoặc","vi-VN",90],["nhân","vi-VN",45],...ve(r,"vi-VN",45),["bằng mấy?","vi-VN"]]}function g(h,w,r,l){const f=Qi(l,{min:0});return{vis:`${h?`<div class="math-vis">${h}</div>`:""}<div class="bigt">${w} = ?</div>`,en:"Calculate!",vi:"Bằng mấy nhỉ?",say:r,opts:f.opts,answerIndex:f.answerIndex,num:!0,win:[...ve(l,"en-US"),...ve(l,"vi-VN")],we:`${w} = ${l}`,wv:`${w} = ${l}`}}function L(){re({...s,gameKey:"add10",rounds:6,hintOnMiss:!0,onAgain:L,buildRound:()=>{const h=st(["🍎","🐟","🌸","⭐"]);if(K(2)){const u=1+K(5),y=1+K(5);return g(`${h.repeat(u)} <span class="op">+</span> ${h.repeat(y)}`,`${u} + ${y}`,S(u,"cộng","plus",y),u+y)}const w=2+K(8),r=1+K(w-1),l=h.repeat(w-r),f=Array.from({length:r},()=>`<span class="crossed">${h}</span>`).join("");return g(`${l}${f}`,`${w} − ${r}`,S(w,"trừ","minus",r),w-r)}})}function V(){re({...s,gameKey:"math2",rounds:8,hintOnMiss:!1,showScore:!0,onAgain:V,buildRound:()=>{const h=K(3);if(h===0){const l=10+K(41),f=10+K(90-l);return g("",`${l} + ${f}`,S(l,"cộng","plus",f),l+f)}if(h===1){const l=30+K(70),f=10+K(l-19);return g("",`${l} − ${f}`,S(l,"trừ","minus",f),l-f)}const w=2+K(9),r=2+K(9);return g("",`${w} × ${r}`,S(w,"nhân","times",r),w*r)}})}function $(){re({...s,gameKey:"math3",rounds:8,hintOnMiss:!1,showScore:!0,onAgain:$,buildRound:()=>{const h=K(3);if(h===0){const f=6+K(7),u=6+K(7);return g("",`${f} × ${u}`,S(f,"nhân","times",u),f*u)}if(h===1){const f=2+K(11),u=2+K(11),y=f*u;return g("",`${y} ÷ ${f}`,S(y,"chia","divided by",f),u)}const w=1+K(9),r=1+K(9),l=2+K(8);return g("",`(${w} + ${r}) × ${l}`,B(w,r,l),(w+r)*l)}})}function j(h,w){re({...s,gameKey:w,rounds:8,hintOnMiss:!1,showScore:!0,onAgain:()=>j(h,w),buildRound:()=>{const r=h?K(4):0;let l;if(r===0){const u=h?5+K(20):1+K(10),y=h?4+K(9):2+K(4);l=[0,1,2,3,4].map(N=>u+y*N)}else if(r===1){const u=1+K(3),y=2+K(2);l=[0,1,2,3,4].map(N=>u*Math.pow(y,N))}else if(r===2){const u=2+K(5);l=[0,1,2,3,4].map(y=>(u+y)*(u+y))}else for(l=[1+K(3),2+K(3)];l.length<5;)l.push(l[l.length-1]+l[l.length-2]);const f=Qi(l[4],{min:1});return{vis:`<div class="bigt pattern-seq">${l.slice(0,4).join(", ")}, ?</div>`,en:"What comes next?",vi:"Số tiếp theo là số nào?",say:[["What comes next?","en-US"],["Số tiếp theo là số nào?","vi-VN"]],opts:f.opts,answerIndex:f.answerIndex,num:!0,win:[...ve(l[4],"en-US"),...ve(l[4],"vi-VN")],we:`Next is ${l[4]}!`,wv:`Số tiếp theo là ${l[4]}`}}})}function Z(h,w,r=!1){const l=G(),f=le(h).slice(0,8);re({...s,gameKey:w,rounds:8,hintOnMiss:!1,showScore:!0,keepEnglishWord:!0,onAgain:()=>Z(h,w,r),buildRound:u=>{const y=f[u];if(l==="en"){if(r){const H=_e(y,h,Q=>Q.clueEn);return{vis:`<div class="bigt">${y.en}</div>`,en:"What does this word mean?",vi:"Từ này nghĩa là gì?",say:[[y.en,"en-US"]],opts:H.opts,answerIndex:H.answerIndex,txt:!0,win:[[`${y.en}!`,"en-US"]],we:`${X(y.en)}!`,wv:y.vi}}const I=_e(y,h,H=>H.e);return{vis:`<div class="bigt">${y.en}</div>`,en:"Match the picture!",vi:"Chọn hình đúng nhé!",say:[[y.en,"en-US"]],opts:I.opts,answerIndex:I.answerIndex,win:[[`${y.en}!`,"en-US"]],we:`${X(y.en)} ${y.e}`,wv:y.vi}}const N=_e(y,h,I=>I.vi);return{vis:`<div class="bigt">${y.en}</div>`,en:"What does it mean?",vi:"Từ này nghĩa là gì?",say:[[y.en,"en-US"]],opts:N.opts,answerIndex:N.answerIndex,txt:!0,win:[[`${y.en}!`,"en-US"],[y.vi,"vi-VN"]],we:X(y.en),wv:X(y.vi)}}})}return{animalExplore:d,animalFind:m,animalSound:_,learnVi:b,findVi:p,ghepVan:M,dauThanh:x,learn:q,find:D,picnic:k,count:E,color:C,shape:P,memory1:()=>R(4,"memory1"),spell:()=>W({minLen:3,maxLen:4,count:4,gameKey:"spell"}),wordpic:U,add10:L,memory2:()=>R(6,"memory2"),math2:V,pat1:()=>j(!1,"pat1"),spell2:()=>W({minLen:5,maxLen:6,count:4,gameKey:"spell2"}),mean1:()=>Z(Ke,"mean1",!1),math3:$,pat2:()=>j(!0,"pat2"),mean2:()=>Z(bn,"mean2",!0),...c,...o}}const ie=e=>document.getElementById(e),ce=ie("view"),ka=ie("ov"),$i=ie("toast"),di=ie("audio-unlock-bar");let ti=null,Ti=null,ni=null,xe="ages",Ai=!0,Dt=null;const qi=document.createElement("div");qi.className="topic-stage";function Jt(){if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=ie("confetti");if(!e)return;const i=e.getContext("2d");if(!i)return;e.width=window.innerWidth,e.height=window.innerHeight;const t=["#ff6b6b","#ffd93d","#6bcb77","#4d96ff","#c77dff","#ff9f43"],a=Array.from({length:55},()=>({x:Math.random()*e.width,y:-20-Math.random()*140,w:8+Math.random()*6,h:5+Math.random()*5,vx:(Math.random()-.5)*4,vy:2.5+Math.random()*4,rot:Math.random()*Math.PI*2,vrot:(Math.random()-.5)*.25,color:t[Math.floor(Math.random()*t.length)]}));let n=0;function s(){n++,i.clearRect(0,0,e.width,e.height),a.forEach(c=>{c.x+=c.vx,c.y+=c.vy,c.vy+=.06,c.rot+=c.vrot,i.save(),i.translate(c.x,c.y),i.rotate(c.rot),i.fillStyle=c.color,i.fillRect(-c.w/2,-c.h/2,c.w,c.h),i.restore()}),n<95?requestAnimationFrame(s):i.clearRect(0,0,e.width,e.height)}requestAnimationFrame(s)}function ai(e){$i&&(clearTimeout(Dt),$i.textContent=e,$i.hidden=!1,Dt=setTimeout(()=>{$i.hidden=!0},3e3))}function ft(){const e=v.settings.theme||"auto";e==="auto"?document.documentElement.removeAttribute("data-theme"):document.documentElement.setAttribute("data-theme",e);const i=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches,t=e==="dark"||e==="auto"&&i;De.isNativePlatform()&&mn.setStyle({style:t?Li.Dark:Li.Light}).catch(()=>{})}function Ii(){const e=v.activeProfile,i=pi.find(d=>d.id===e.avatar)||pi[0],t=G(),a=ae(),n=vi.find(d=>d.id===t)||vi[2];document.documentElement.lang=t==="en"?"en":"vi",ie("profile-avatar").textContent=i.emoji,ie("profile-name").textContent=e.name,ie("stars").textContent=`⭐ ${e.stars||0}`,ie("sticker-dot").hidden=!e.hasUnseenSticker;const s=ie("lang-btn");s&&(s.textContent=`${n.flag} ${n.short}`,s.setAttribute("aria-label",a.chooseLang));const c=ie("speed-btn");c&&(c.textContent=Rn(),c.setAttribute("aria-label",a.speedAria),c.classList.toggle("customized",v.settings.speechSpeedMode==="custom")),ie("home").setAttribute("aria-label",a.homeAria),ie("profile-pill").setAttribute("aria-label",a.profileAria),ie("stickers-btn").setAttribute("aria-label",a.stickersAria),ie("gear").setAttribute("aria-label",a.parentAria);const o=!v.settings.tts&&!v.settings.sfx;ie("mute-btn").textContent=o?"🔇":"🔊",ie("mute-btn").setAttribute("aria-label",a.muteAria)}function Rt(e){return String(e).replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i])}function ct(){Ii(),xe==="ages"?Qe():xe==="games"?pt(ti??0):xe==="stickers"?vt():xe==="wardrobe"?bt():xe==="play"&&Ti&&ni&&mt(Ti,ni)}function xa(e){v.updateSettings({language:e}),ai(e==="vi"?"🌐 Đã chuyển sang Tiếng Việt":e==="en"?"🌐 Switched to English":"🌐 Chế độ Song ngữ (Việt + Anh)"),ct()}function Qe(){oe(),Wt(null),Kt(null),xe="ages",ti=null,ni=null;const e=v.activeProfile,i=G(),t=ae(),a=Ie(`Hello, ${e.name}!`,`Xin chào, ${e.name}!`),n=t.agePromptSub,s=v.getDailyQuest(),c=Math.min(s.gamesToday,s.target),o=Math.round(c/s.target*100),d=v.getAvailableStars(),m=s.claimed?i==="en"?"🎯 Daily Quest Done! (+3 ⭐ earned)":"🎯 Đã hoàn thành nhiệm vụ hôm nay! (+3 ⭐)":i==="en"?`🎯 Today’s Quest: Play ${c}/${s.target} games → +3 ⭐`:`🎯 Nhiệm vụ hôm nay: Chơi ${c}/${s.target} ván → Thưởng +3 ⭐`,_=i==="en"?`🐻 Dress Bear (${d}⭐)`:`🐻 Tủ đồ Gấu (${d}⭐)`;ce.innerHTML=`
    <section class="menu-screen">
      <div class="lang-bar" role="group" aria-label="${t.chooseLang}">
        ${vi.map(b=>`<button type="button" class="lang-chip ${i===b.id?"active":""}" data-set-lang="${b.id}">${b.label}</button>`).join("")}
      </div>

      <div class="hero-row">
        <button class="bear-tap" id="bear-greet" aria-label="Bear">
          ${Pe("happy","md")}
        </button>
        <div class="say">
          <div class="en">${Rt(a.primary)}</div>
          <div class="vi">${Rt(n)}</div>
        </div>
      </div>

      <div class="quest-strip ${s.claimed?"done":""}">
        <div class="quest-info">
          <div class="quest-title">${m}</div>
          <div class="quest-bar"><i style="width:${o}%"></i></div>
        </div>
        <button type="button" class="wardrobe-pill-btn" id="open-wardrobe-home">${_}</button>
      </div>

      <div class="age-grid">
        ${Ki.map(b=>{const p=i==="en"?b.titleEn:b.title,M=i==="en"?b.subtitleEn:b.subtitle;return`
            <button class="tile age-tile" data-age="${b.id}" style="--accent:${b.color}">
              <span class="tile-emo">${b.emoji}</span>
              <span class="tile-text">
                <strong>${p}</strong>
                <small>${M}</small>
              </span>
            </button>
          `}).join("")}
      </div>

      <div class="hint-p">${t.parentHint}</div>
    </section>
  `,ce.querySelectorAll("[data-set-lang]").forEach(b=>{b.addEventListener("click",()=>{A(),T("pop"),xa(b.dataset.setLang)})}),ce.querySelector("#bear-greet").addEventListener("click",()=>{A(),T("pop"),Ce(ce,"dance"),te(ke([["Hello! Let’s play together!","en-US"],["Xin chào bé yêu! Cùng học chơi nào!","vi-VN"]]))}),ce.querySelector("#open-wardrobe-home").addEventListener("click",()=>{A(),T("pop"),bt()}),ce.querySelectorAll("[data-age]").forEach(b=>{b.addEventListener("click",()=>{A(),T("pop");const p=parseInt(b.dataset.age,10);v.updateProfile(v.activeProfile.id,{preferredAge:p}),pt(p)})})}function pt(e){oe(),Wt(e),Kt(e),xe="games",ti=e,Ti=null,ni=null;const i=Ki[e]||Ki[0],t=$t[e]||$t[0],a=v.activeProfile.gameStats||{},n=G(),s=ae(),c=(n==="en"?i.titleEn:i.title).toUpperCase(),o=n==="en"?`TOPICS · <span class="nowrap">${c}</span>`:`CHỦ ĐỀ · <span class="nowrap">${c}</span>`;ce.innerHTML=`
    <section class="menu-screen topic-hub-screen">
      <div class="topic-hub-head">
        <button type="button" class="topic-circle-back" id="hub-back-age" aria-label="${s.changeAge}">⬅</button>
        <div class="topic-banner-pill" id="bear-encourage" role="button" tabindex="0">
          <span class="banner-star">★</span>
          <span class="banner-text">${o}</span>
          <span class="banner-star">★</span>
        </div>
        <button type="button" class="bear-tap topic-mini-bear" id="bear-hub-tap" aria-label="Bear">
          ${Pe("happy","sm")}
        </button>
      </div>

      <div class="topic-card-grid">
        ${t.map(m=>{const _=Math.max(0,...m.activities.map(M=>a[M.key]?.bestStars||0)),b=_>0?`<div class="topic-card-stars" aria-label="${_}/3">${[1,2,3].map(M=>`<span class="mini-st ${M<=_?"on":""}">★</span>`).join("")}</div>`:"",p=m.activities.length>1?`<span class="topic-mode-badge">${n==="en"?`${m.activities.length} modes`:`${m.activities.length} chế độ`}</span>`:"";return`
              <button
                type="button"
                class="topic-card"
                data-topic="${m.id}"
                style="--t-bg:${m.bg};--t-border:${m.border};--t-pill:${m.pill}"
              >
                ${b}
                ${p}
                <span class="topic-circle">${xn[m.icon]||""}</span>
                <span class="topic-pill-label">${n==="en"?m.titleEn:m.titleVi}</span>
              </button>
            `}).join("")}
      </div>

      <div class="menu-footer-actions">
        <button class="big alt" id="change-age-btn">${s.changeAge}</button>
        <button class="big alt" id="open-wardrobe-btn">${n==="en"?"🐻 Dress Bear":"🐻 Tủ đồ Gấu"}</button>
        <button class="big alt" id="open-stickers-btn">${s.stickerBookBtn}</button>
      </div>
    </section>
  `;const d=()=>{A(),T("pop"),Ce(ce,"dance"),te(ke([["Pick a fun game!","en-US"],["Chọn trò chơi bé thích nào!","vi-VN"]]))};ce.querySelector("#bear-encourage").addEventListener("click",d),ce.querySelector("#bear-hub-tap").addEventListener("click",d),ce.querySelector("#hub-back-age").addEventListener("click",()=>{A(),T("pop"),Qe()}),ce.querySelectorAll("[data-topic]").forEach(m=>{m.addEventListener("click",()=>{A(),T("pop");const _=t.find(b=>b.id===m.dataset.topic);_&&_.activities.length&&mt(_,_.activities[0].key)})}),ce.querySelector("#change-age-btn").addEventListener("click",()=>{A(),T("pop"),Qe()}),ce.querySelector("#open-wardrobe-btn").addEventListener("click",()=>{A(),T("pop"),bt()}),ce.querySelector("#open-stickers-btn").addEventListener("click",()=>{A(),T("pop"),vt()})}function mt(e,i){oe(),xe="play",Ti=e,ni=i;const t=G();ce.innerHTML="";const a=document.createElement("section");a.className="topic-workspace";const n=document.createElement("div");n.className="topic-bar",n.style.setProperty("--t-pill",e.pill),n.innerHTML=`
    <button type="button" class="topic-circle-back sm" id="topic-back-btn" aria-label="${ae().backTopicsAria}">⬅</button>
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
  `,a.appendChild(n),qi.innerHTML="",a.appendChild(qi),ce.appendChild(a),n.querySelector("#topic-back-btn").addEventListener("click",()=>{A(),T("pop"),gi()}),n.querySelectorAll("[data-act]").forEach(s=>{s.addEventListener("click",()=>{s.dataset.act!==ni&&(A(),T("pop"),mt(e,s.dataset.act))})}),Ht[i]&&Ht[i]()}function gi(){ti===null?Qe():pt(ti)}function vt(){xe="stickers",ca(ce,gi)}function bt(){xe="wardrobe",la(ce,{onBack:gi,onCelebrate:Jt,onToast:ai})}const Ht=ya({viewEl:qi,onMenu:gi,onCelebrate:Jt,onToast:ai,getAgeId:()=>ti??0}),ge=fa({overlayEl:ka,onThemeChange:ft,onLanguageChange:e=>{ai(e==="vi"?"🌐 Đã chuyển sang Tiếng Việt":e==="en"?"🌐 Switched to English":"🌐 Chế độ Song ngữ (Việt + Anh)"),ct()},onProfileSwitched:ct,onUnlocked:Ii});ie("home").addEventListener("click",()=>{v.settings.timerLocked||ge.isOpen()||(A(),T("pop"),xe==="play"||xe==="stickers"||xe==="wardrobe"?gi():Qe())});ie("profile-pill").addEventListener("click",()=>{v.settings.timerLocked||ge.isOpen()||(A(),T("pop"),ge.openFromGear())});ie("stickers-btn").addEventListener("click",()=>{v.settings.timerLocked||ge.isOpen()||(A(),T("pop"),vt())});ie("lang-btn").addEventListener("click",()=>{v.settings.timerLocked||ge.isOpen()||(A(),T("pop"),ge.openLanguagePicker())});ie("speed-btn").addEventListener("click",()=>{v.settings.timerLocked||ge.isOpen()||(A(),T("pop"),ge.openSpeedPicker())});ie("mute-btn").addEventListener("click",()=>{if(ge.isOpen())return;A();const e=ae();!v.settings.tts&&!v.settings.sfx?(v.updateSettings({tts:!0,sfx:!0}),We(!1),T("pop"),ai(e.muteOn)):(v.updateSettings({tts:!1,sfx:!1}),We(!0),ai(e.muteOff))});ie("gear").addEventListener("click",()=>{ge.isOpen()||(A(),T("pop"),ge.openFromGear())});document.addEventListener("visibilitychange",()=>{Ai=document.visibilityState==="visible",Ai?ji():oe()});window.addEventListener("pageshow",()=>{ji()});window.addEventListener("focus",()=>{ji()});di&&(On(e=>{const i=v.settings.tts||v.settings.sfx;e&&i?(di.textContent=G()==="en"?"🔊 Tap here to turn on sound":"🔊 Chạm vào đây để bật âm thanh",di.hidden=!1):di.hidden=!0}),di.addEventListener("click",()=>{A(),Ni(!0),T("pop")}));De.isNativePlatform()&&fn.addListener("appStateChange",({isActive:e})=>{Ai=e,e?ji():oe()}).catch(()=>{});setInterval(()=>{if(!Ai||ge.isOpen()||v.settings.timerLocked)return;v.addActivePlayTime(1e3)&&ge.showTimeUpLock()},1e3);v.subscribe(Ii);Gn();ft();Ii();if(window.matchMedia)try{window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ft)}catch{}v.settings.timerLocked?(Qe(),ge.showTimeUpLock()):Qe();De.isNativePlatform()&&pn.hide({fadeOutDuration:280}).catch(()=>{});export{nt as I,Vi as N,lt as W};
