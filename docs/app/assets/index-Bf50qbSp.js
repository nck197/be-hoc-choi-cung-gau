(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function t(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(n){if(n.ep)return;n.ep=!0;const s=t(n);fetch(n.href,s)}})();var Qe;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(Qe||(Qe={}));class Ai extends Error{constructor(i,t,a){super(i),this.message=i,this.code=t,this.data=a}}const jt=e=>{var i,t;return e?.androidBridge?"android":!((t=(i=e?.webkit)===null||i===void 0?void 0:i.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},It=e=>{const i=e.CapacitorCustomPlatform||null,t=e.Capacitor||{},a=t.Plugins=t.Plugins||{},n=()=>i!==null?i.name:jt(e),s=()=>n()!=="web",r=p=>{const h=b.get(p);return!!(h?.platforms.has(n())||l(p))},l=p=>{var h;return(h=t.PluginHeaders)===null||h===void 0?void 0:h.find(C=>C.name===p)},u=p=>e.console.error(p),b=new Map,x=(p,h={})=>{const C=b.get(p);if(C)return console.warn(`Capacitor plugin "${p}" already registered. Cannot register plugins twice.`),C.proxy;const d=n(),A=l(p);let L;const B=async()=>(!L&&d in h?L=typeof h[d]=="function"?L=await h[d]():L=h[d]:i!==null&&!L&&"web"in h&&(L=typeof h.web=="function"?L=await h.web():L=h.web),L),P=(y,V)=>{var S,q;if(A){const H=A?.methods.find(F=>V===F.name);if(H)return H.rtype==="promise"?F=>t.nativePromise(p,V.toString(),F):(F,f)=>t.nativeCallback(p,V.toString(),F,f);if(y)return(S=y[V])===null||S===void 0?void 0:S.bind(y)}else{if(y)return(q=y[V])===null||q===void 0?void 0:q.bind(y);throw new Ai(`"${p}" plugin is not implemented on ${d}`,Qe.Unimplemented)}},U=y=>{let V;const S=(...q)=>{const H=B().then(F=>{const f=P(F,y);if(f){const m=f(...q);return V=m?.remove,m}else throw new Ai(`"${p}.${y}()" is not implemented on ${d}`,Qe.Unimplemented)});return y==="addListener"&&(H.remove=async()=>V()),H};return S.toString=()=>`${y.toString()}() { [capacitor code] }`,Object.defineProperty(S,"name",{value:y,writable:!1,configurable:!1}),S},Z=U("addListener"),Q=U("removeListener"),W=(y,V)=>{const S=Z({eventName:y},V).then(F=>F),q=async()=>{const F=await S;await Q({eventName:y,callbackId:F})},H=new Promise(F=>S.then(()=>F({remove:q})));return H.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await q()},H},E=new Proxy({},{get(y,V){switch(V){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return A?W:Z;case"removeListener":return Q;default:return U(V)}}});return a[p]=E,b.set(p,{name:p,proxy:E,platforms:new Set([...Object.keys(h),...A?[d]:[]])}),E};return t.convertFileSrc||(t.convertFileSrc=p=>p),t.getPlatform=n,t.handleError=u,t.isNativePlatform=s,t.isPluginAvailable=r,t.registerPlugin=x,t.Exception=Ai,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},Ot=e=>e.Capacitor=It(e),Pe=Ot(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Ne=Pe.registerPlugin;class Xi{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(i,t){let a=!1;this.listeners[i]||(this.listeners[i]=[],a=!0),this.listeners[i].push(t);const s=this.windowListeners[i];s&&!s.registered&&this.addWindowListener(s),a&&this.sendRetainedArgumentsForEvent(i);const r=async()=>this.removeListener(i,t);return Promise.resolve({remove:r})}async removeAllListeners(){this.listeners={};for(const i in this.windowListeners)this.removeWindowListener(this.windowListeners[i]);this.windowListeners={}}notifyListeners(i,t,a){const n=this.listeners[i];if(!n){if(a){let s=this.retainedEventArguments[i];s||(s=[]),s.push(t),this.retainedEventArguments[i]=s}return}n.forEach(s=>s(t))}hasListeners(i){var t;return!!(!((t=this.listeners[i])===null||t===void 0)&&t.length)}registerWindowListener(i,t){this.windowListeners[t]={registered:!1,windowEventName:i,pluginEventName:t,handler:a=>{this.notifyListeners(t,a)}}}unimplemented(i="not implemented"){return new Pe.Exception(i,Qe.Unimplemented)}unavailable(i="not available"){return new Pe.Exception(i,Qe.Unavailable)}async removeListener(i,t){const a=this.listeners[i];if(!a)return;const n=a.indexOf(t);n!==-1&&this.listeners[i].splice(n,1),this.listeners[i].length||this.removeWindowListener(this.windowListeners[i])}addWindowListener(i){window.addEventListener(i.windowEventName,i.handler),i.registered=!0}removeWindowListener(i){i&&(window.removeEventListener(i.windowEventName,i.handler),i.registered=!1)}sendRetainedArgumentsForEvent(i){const t=this.retainedEventArguments[i];t&&(delete this.retainedEventArguments[i],t.forEach(a=>{this.notifyListeners(i,a)}))}}const rt=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),dt=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Ut extends Xi{async getCookies(){const i=document.cookie,t={};return i.split(";").forEach(a=>{if(a.length<=0)return;let[n,s]=a.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");n=dt(n).trim(),s=dt(s).trim(),t[n]=s}),t}async setCookie(i){try{const t=rt(i.key),a=rt(i.value),n=i.expires?`; expires=${i.expires.replace("expires=","")}`:"",s=(i.path||"/").replace("path=",""),r=i.url!=null&&i.url.length>0?`domain=${i.url}`:"";document.cookie=`${t}=${a||""}${n}; path=${s}; ${r};`}catch(t){return Promise.reject(t)}}async deleteCookie(i){try{document.cookie=`${i.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const i=document.cookie.split(";")||[];for(const t of i)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(i){return Promise.reject(i)}}async clearAllCookies(){try{await this.clearCookies()}catch(i){return Promise.reject(i)}}}Ne("CapacitorCookies",{web:()=>new Ut});const Dt=async e=>new Promise((i,t)=>{const a=new FileReader;a.onload=()=>{const n=a.result;i(n.indexOf(",")>=0?n.split(",")[1]:n)},a.onerror=n=>t(n),a.readAsDataURL(e)}),Rt=(e={})=>{const i=Object.keys(e);return Object.keys(e).map(n=>n.toLocaleLowerCase()).reduce((n,s,r)=>(n[s]=e[i[r]],n),{})},Ht=(e,i=!0)=>e?Object.entries(e).reduce((a,n)=>{const[s,r]=n;let l,u;return Array.isArray(r)?(u="",r.forEach(b=>{l=i?encodeURIComponent(b):b,u+=`${s}=${l}&`}),u.slice(0,-1)):(l=i?encodeURIComponent(r):r,u=`${s}=${l}`),`${a}&${u}`},"").substr(1):null,Gt=(e,i={})=>{const t=Object.assign({method:e.method||"GET",headers:e.headers},i),n=Rt(e.headers)["content-type"]||"";if(typeof e.data=="string")t.body=e.data;else if(n.includes("application/x-www-form-urlencoded")){const s=new URLSearchParams;for(const[r,l]of Object.entries(e.data||{}))s.set(r,l);t.body=s.toString()}else if(n.includes("multipart/form-data")||e.data instanceof FormData){const s=new FormData;if(e.data instanceof FormData)e.data.forEach((l,u)=>{s.append(u,l)});else for(const l of Object.keys(e.data))s.append(l,e.data[l]);t.body=s;const r=new Headers(t.headers);r.delete("content-type"),t.headers=r}else(n.includes("application/json")||typeof e.data=="object")&&(t.body=JSON.stringify(e.data));return t};class Ft extends Xi{async request(i){const t=Gt(i,i.webFetchExtra),a=Ht(i.params,i.shouldEncodeUrlParams),n=a?`${i.url}?${a}`:i.url,s=await fetch(n,t),r=s.headers.get("content-type")||"";let{responseType:l="text"}=s.ok?i:{};r.includes("application/json")&&(l="json");let u,b;switch(l){case"arraybuffer":case"blob":b=await s.blob(),u=await Dt(b);break;case"json":u=await s.json();break;default:u=await s.text()}const x={};return s.headers.forEach((p,h)=>{x[h]=p}),{data:u,headers:x,status:s.status,url:s.url}}async get(i){return this.request(Object.assign(Object.assign({},i),{method:"GET"}))}async post(i){return this.request(Object.assign(Object.assign({},i),{method:"POST"}))}async put(i){return this.request(Object.assign(Object.assign({},i),{method:"PUT"}))}async patch(i){return this.request(Object.assign(Object.assign({},i),{method:"PATCH"}))}async delete(i){return this.request(Object.assign(Object.assign({},i),{method:"DELETE"}))}}Ne("CapacitorHttp",{web:()=>new Ft});var ht;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(ht||(ht={}));var ft;(function(e){e.StatusBar="StatusBar",e.NavigationBar="NavigationBar"})(ft||(ft={}));class Qt extends Xi{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Ne("SystemBars",{web:()=>new Qt});const Wt="modulepreload",zt=function(e,i){return new URL(e,i).href},ut={},Si=function(i,t,a){let n=Promise.resolve();if(t&&t.length>0){let b=function(x){return Promise.all(x.map(p=>Promise.resolve(p).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const r=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");n=b(t.map(x=>{if(x=zt(x,a),x in ut)return;ut[x]=!0;const p=x.endsWith(".css"),h=p?'[rel="stylesheet"]':"";if(a)for(let d=r.length-1;d>=0;d--){const A=r[d];if(A.href===x&&(!p||A.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${x}"]${h}`))return;const C=document.createElement("link");if(C.rel=p?"stylesheet":Wt,p||(C.as="script"),C.crossOrigin="",C.href=x,u&&C.setAttribute("nonce",u),document.head.appendChild(C),p)return new Promise((d,A)=>{C.addEventListener("load",d),C.addEventListener("error",()=>A(new Error(`Unable to preload CSS for ${x}`)))})}))}function s(r){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=r,window.dispatchEvent(l),!l.defaultPrevented)throw r}return n.then(r=>{for(const l of r||[])l.status==="rejected"&&s(l.reason);return i().catch(s)})},Zt=Ne("App",{web:()=>Si(()=>import("./web-SHEluSJ8.js"),[],import.meta.url).then(e=>new e.AppWeb)}),Kt=Ne("SplashScreen",{web:()=>Si(()=>import("./web-CfRocTYi.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var gi;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(gi||(gi={}));var pt;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(pt||(pt={}));const Yt=Ne("StatusBar"),qe=[{c:"A",en:"apple",vi:"quả táo",e:"🍎",ph:"A for apple",fx:"Ah ah apple! Yum yum!"},{c:"B",en:"ball",vi:"quả bóng",e:"⚽",ph:"B for ball",fx:"Buh buh ball! Bounce bounce!"},{c:"C",en:"cat",vi:"con mèo",e:"🐱",ph:"C for cat",fx:"Kuh kuh cat! Meow meow!"},{c:"D",en:"dog",vi:"con chó",e:"🐶",ph:"D for dog",fx:"Duh duh dog! Woof woof!"},{c:"E",en:"egg",vi:"quả trứng",e:"🥚",ph:"E for egg",fx:"Eh eh egg! Crack, crack!"},{c:"F",en:"fish",vi:"con cá",e:"🐟",ph:"F for fish",fx:"Fff fish! Blub blub!"},{c:"G",en:"grapes",vi:"chùm nho",e:"🍇",ph:"G for grapes",fx:"Guh guh grapes! So yummy!"},{c:"H",en:"hat",vi:"cái mũ",e:"👒",ph:"H for hat",fx:"Huh huh hat! Hat on my head!"},{c:"I",en:"ice cream",vi:"cây kem",e:"🍦",ph:"I for ice cream",fx:"Ih ih ice cream! Brrr, so cold!"},{c:"J",en:"juice",vi:"nước ép",e:"🧃",ph:"J for juice",fx:"Juh juh juice! Glug glug glug!"},{c:"K",en:"kite",vi:"con diều",e:"🪁",ph:"K for kite",fx:"Kuh kuh kite! Fly up high!"},{c:"L",en:"lion",vi:"sư tử",e:"🦁",ph:"L for lion",fx:"Lll lion! Roar!"},{c:"M",en:"moon",vi:"mặt trăng",e:"🌙",ph:"M for moon",fx:"Mmm moon! Good night, moon!"},{c:"N",en:"nose",vi:"cái mũi",e:"👃",ph:"N for nose",fx:"Nnn nose! Beep beep!"},{c:"O",en:"orange",vi:"quả cam",e:"🍊",ph:"O for orange",fx:"Oh oh orange! So juicy!"},{c:"P",en:"pig",vi:"con heo",e:"🐷",ph:"P for pig",fx:"Puh puh pig! Oink oink!"},{c:"Q",en:"queen",vi:"nữ hoàng",e:"👸",ph:"Q for queen",fx:"Kwuh kwuh queen! Hello, your majesty!"},{c:"R",en:"rabbit",vi:"con thỏ",e:"🐰",ph:"R for rabbit",fx:"Rrr rabbit! Hop hop hop!"},{c:"S",en:"sun",vi:"mặt trời",e:"☀️",ph:"S for sun",fx:"Sss sun! Shine, shine, shine!"},{c:"T",en:"tree",vi:"cái cây",e:"🌳",ph:"T for tree",fx:"Tuh tuh tree! Rustle rustle!"},{c:"U",en:"umbrella",vi:"cái ô",e:"☂️",ph:"U for umbrella",fx:"Uh uh umbrella! Splash!"},{c:"V",en:"violin",vi:"đàn vi-ô-lông",e:"🎻",ph:"V for violin",fx:"Vvv violin! La la la!"},{c:"W",en:"water",vi:"nước",e:"💧",ph:"W for water",fx:"Wuh wuh water! Splash splash!"},{c:"X",en:"fox",vi:"con cáo",e:"🦊",ph:"X, like in fox",fx:"Ks ks fox! Fox ends with x!"},{c:"Y",en:"yo-yo",vi:"con quay yo-yo",e:"🪀",ph:"Y for yo-yo",fx:"Yuh yuh yo-yo! Up and down!"},{c:"Z",en:"zebra",vi:"ngựa vằn",e:"🦓",ph:"Z for zebra",fx:"Zzz zebra! Zoom zoom!"}],qi=[{en:"apple",vi:"quả táo",e:"🍎"},{en:"ball",vi:"quả bóng",e:"⚽"},{en:"cup",vi:"cái cốc",e:"☕"},{en:"banana",vi:"quả chuối",e:"🍌"},{en:"bread",vi:"bánh mì",e:"🍞"},{en:"cake",vi:"bánh ngọt",e:"🍰"},{en:"milk",vi:"hộp sữa",e:"🥛"},{en:"strawberry",vi:"quả dâu tây",e:"🍓"}],Xt=[{en:"cup",vi:"cái cốc",e:"☕"},{en:"banana",vi:"quả chuối",e:"🍌"},{en:"bread",vi:"bánh mì",e:"🍞"},{en:"cake",vi:"bánh ngọt",e:"🍰"},{en:"milk",vi:"sữa",e:"🥛"},{en:"bird",vi:"con chim",e:"🐦"},{en:"duck",vi:"con vịt",e:"🦆"},{en:"car",vi:"ô tô",e:"🚗"},{en:"book",vi:"quyển sách",e:"📘"},{en:"house",vi:"ngôi nhà",e:"🏠"},{en:"flower",vi:"bông hoa",e:"🌸"},{en:"star",vi:"ngôi sao",e:"⭐"},{en:"frog",vi:"con ếch",e:"🐸"},{en:"bear",vi:"con gấu",e:"🐻"}],hi=(()=>{const e=new Set,i=[];for(const t of[...qe,...Xt]){const a=t.en.toLowerCase();e.has(a)||(e.add(a),i.push({en:t.en,vi:t.vi,e:t.e}))}return i})(),Jt=[{en:"library",vi:"thư viện",clueEn:"A quiet place full of books"},{en:"elephant",vi:"con voi",clueEn:"Huge gray animal with a trunk"},{en:"beautiful",vi:"xinh đẹp",clueEn:"Very lovely to look at"},{en:"mountain",vi:"ngọn núi",clueEn:"Very tall rocky land"},{en:"kitchen",vi:"nhà bếp",clueEn:"Room where we cook food"},{en:"hospital",vi:"bệnh viện",clueEn:"Place where doctors help you"},{en:"weather",vi:"thời tiết",clueEn:"Sunny, rainy, or windy outside"},{en:"breakfast",vi:"bữa sáng",clueEn:"First meal of the morning"},{en:"holiday",vi:"kỳ nghỉ",clueEn:"Special days off for fun"},{en:"neighbor",vi:"hàng xóm",clueEn:"Person living next door"},{en:"dangerous",vi:"nguy hiểm",clueEn:"Not safe; could hurt you"},{en:"important",vi:"quan trọng",clueEn:"Matters a lot"},{en:"adventure",vi:"cuộc phiêu lưu",clueEn:"An exciting journey"},{en:"knowledge",vi:"kiến thức",clueEn:"What you learn and know"},{en:"vegetable",vi:"rau củ",clueEn:"Healthy plant food like carrots"},{en:"strange",vi:"kỳ lạ",clueEn:"Unusual or surprising"},{en:"science",vi:"khoa học",clueEn:"Study of how nature works"},{en:"planet",vi:"hành tinh",clueEn:"Large world orbiting a star"},{en:"bridge",vi:"cây cầu",clueEn:"Path built across a river"},{en:"journey",vi:"hành trình",clueEn:"A long trip to a new place"},{en:"recycle",vi:"tái chế",clueEn:"Turn old items into new ones"},{en:"friendly",vi:"thân thiện",clueEn:"Kind and nice to others"},{en:"curious",vi:"tò mò",clueEn:"Eager to learn new things"},{en:"universe",vi:"vũ trụ",clueEn:"All of space, stars & planets"}],ei=[{en:"red",vi:"đỏ",hex:"#ef4444",stroke:"#b91c1c"},{en:"blue",vi:"xanh dương",hex:"#3b82f6",stroke:"#1d4ed8"},{en:"yellow",vi:"vàng",hex:"#facc15",stroke:"#ca8a04"},{en:"green",vi:"xanh lá",hex:"#22c55e",stroke:"#15803d"},{en:"purple",vi:"tím",hex:"#a855f7",stroke:"#7e22ce"},{en:"orange",vi:"cam",hex:"#f97316",stroke:"#c2410c"},{en:"pink",vi:"hồng",hex:"#f472b6",stroke:"#be185d"},{en:"brown",vi:"nâu",hex:"#925c36",stroke:"#5c381f"}],ii=[{en:"circle",vi:"hình tròn",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="#ef4444" stroke="#b91c1c" stroke-width="5"/></svg>'},{en:"square",vi:"hình vuông",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><rect x="16" y="16" width="68" height="68" rx="10" fill="#3b82f6" stroke="#1d4ed8" stroke-width="5"/></svg>'},{en:"triangle",vi:"hình tam giác",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,14 88,84 12,84" stroke-linejoin="round" fill="#22c55e" stroke="#15803d" stroke-width="5"/></svg>'},{en:"star",vi:"ngôi sao",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,10 61,36 90,38 68,57 75,86 50,70 25,86 32,57 10,38 39,36" stroke-linejoin="round" fill="#facc15" stroke="#ca8a04" stroke-width="5"/></svg>'},{en:"heart",vi:"trái tim",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 85 C20 65 10 46 10 31 C10 18 20 10 32 10 C40 10 46 15 50 22 C54 15 60 10 68 10 C80 10 90 18 90 31 C90 46 80 65 50 85 Z" fill="#f472b6" stroke="#be185d" stroke-width="5"/></svg>'},{en:"diamond",vi:"hình thoi",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,10 86,50 50,90 14,50" stroke-linejoin="round" fill="#a855f7" stroke="#7e22ce" stroke-width="5"/></svg>'}],en=[{id:"cat",e:"🐱",en:"cat",vi:"con mèo"},{id:"dog",e:"🐶",en:"dog",vi:"con chó"},{id:"rabbit",e:"🐰",en:"rabbit",vi:"con thỏ"},{id:"lion",e:"🦁",en:"lion",vi:"sư tử"},{id:"frog",e:"🐸",en:"frog",vi:"con ếch"},{id:"duck",e:"🦆",en:"duck",vi:"con vịt"},{id:"apple",e:"🍎",en:"apple",vi:"quả táo"},{id:"banana",e:"🍌",en:"banana",vi:"quả chuối"},{id:"sun",e:"☀️",en:"sun",vi:"mặt trời"},{id:"moon",e:"🌙",en:"moon",vi:"mặt trăng"},{id:"car",e:"🚗",en:"car",vi:"ô tô"},{id:"flower",e:"🌸",en:"flower",vi:"bông hoa"}],tn=[["Hooray!","Hoan hô!"],["Yay!","Hoan hô bé!"],["Wow!","Giỏi quá!"],["Super!","Tuyệt vời!"],["Awesome!","Siêu quá!"],["Great job!","Bé giỏi ghê!"],["You did it!","Làm được rồi!"]],ni=[{id:"bear",emoji:"🐻",label:"Gấu con"},{id:"rabbit",emoji:"🐰",label:"Thỏ trắng"},{id:"cat",emoji:"🐱",label:"Mèo con"},{id:"dog",emoji:"🐶",label:"Cún con"},{id:"fox",emoji:"🦊",label:"Cáo nhỏ"},{id:"panda",emoji:"🐼",label:"Gấu trúc"}],Di=[{id:0,emoji:"🍼",title:"1–2 tuổi",titleEn:"Ages 1–2",subtitle:"8 chủ đề: Động vật, Hoa quả, Xe cộ, Màu sắc, Loài hoa, Đồ dùng, Cơ thể, Gia đình",subtitleEn:"8 topics: Animals, Fruits, Vehicles, Colors, Flowers, Items, Body & Family",color:"#ff6b81",games:["animalExplore","animalFind","animalSound"]},{id:1,emoji:"🧸",title:"2–3 tuổi",titleEn:"Ages 2–3",subtitle:"8 chủ đề: Chữ Việt (+ Tập tô), Chữ số, Động vật, Hoa quả, ABC, Đồ dùng, Cơ thể, Gia đình",subtitleEn:"8 topics: VI ABC (+ Tracing), Numbers, Animals, Fruits, ABC, Items, Body & Family",color:"#ff9f43",games:["learnVi","learn","find","picnic"]},{id:2,emoji:"🎈",title:"3–4 tuổi",titleEn:"Ages 3–4",subtitle:"6 chủ đề: Hình học, Màu sắc, Đếm & Tô số, Tô chữ Việt, Loài hoa, Trí nhớ",subtitleEn:"6 topics: Shapes, Colors, Counting & Tracing, Vietnamese, Flowers & Memory",color:"#ee5253",games:["findVi","count","color","shape","memory1"]},{id:3,emoji:"🎒",title:"5–6 tuổi",titleEn:"Ages 5–6",subtitle:"7 chủ đề: Ghép vần, 6 Dấu thanh, Toán +/- 10, Ghép chữ Anh, Tập tô chữ & số, Trí nhớ",subtitleEn:"7 topics: Phonics, Tones, Math 10, Spelling, Tracing, Words & Memory",color:"#10ac84",games:["ghepVan","dauThanh","spell","wordpic","add10","memory2"]},{id:4,emoji:"🚀",title:"7–8 tuổi",titleEn:"Ages 7–8",subtitle:"Toán vui, dãy số, ghép từ, nghĩa từ",subtitleEn:"Fun math, patterns, spelling & vocab",color:"#2e86de",games:["math2","pat1","spell2","mean1"]},{id:5,emoji:"🔭",title:"9–11 tuổi",titleEn:"Ages 9–11",subtitle:"Toán nhanh, quy luật khó, từ nâng cao",subtitleEn:"Fast math, hard patterns & vocabulary",color:"#8854d0",games:["math3","pat2","mean2"]}],nn={animalExplore:{emoji:"🐾",title:"Làm quen 12 con vật",titleEn:"Meet 12 Animals",skill:"Con vật",skillEn:"Animals"},animalFind:{emoji:"🐶",title:"Tìm con vật",titleEn:"Find the Animal",skill:"Con vật",skillEn:"Animals"},animalSound:{emoji:"🔊",title:"Con nào kêu thế nhỉ?",titleEn:"Who Says That?",skill:"Âm thanh",skillEn:"Animal Sounds"},learnVi:{emoji:"🇻🇳",title:"29 Chữ cái Tiếng Việt",titleEn:"29 Vietnamese Letters",skill:"Tiếng Việt",skillEn:"Vietnamese"},findVi:{emoji:"🔎",title:"Tìm chữ Ă, Â, Đ, Ê...",titleEn:"Find Vietnamese Letters",skill:"Tiếng Việt",skillEn:"Vietnamese"},ghepVan:{emoji:"🧩",title:"Tập ghép vần & Đánh vần",titleEn:"Vietnamese Syllables",skill:"Tiền tiểu học",skillEn:"Phonics"},dauThanh:{emoji:"🎵",title:"Luyện 6 dấu thanh",titleEn:"Vietnamese Tones",skill:"Tiền tiểu học",skillEn:"Tones"},learn:{emoji:"🔤",title:"Học chữ cái A–Z",titleEn:"Learn ABCs",skill:"Chữ cái Anh",skillEn:"Alphabet"},find:{emoji:"🔍",title:"Tìm chữ cái A–Z",titleEn:"Find the Letter",skill:"Chữ cái Anh",skillEn:"Alphabet"},picnic:{emoji:"🧺",title:"Gấu đi picnic",titleEn:"Bear’s Picnic",skill:"Từ đầu tiên",skillEn:"First Words"},count:{emoji:"🔢",title:"Đếm số",titleEn:"Counting 1–10",skill:"Số học",skillEn:"Numbers"},color:{emoji:"🎨",title:"Màu sắc",titleEn:"Colors",skill:"Nhận biết",skillEn:"Recognition"},shape:{emoji:"🔷",title:"Hình dạng",titleEn:"Shapes",skill:"Nhận biết",skillEn:"Recognition"},memory1:{emoji:"🃏",title:"Lật thẻ trí nhớ",titleEn:"Memory Match",skill:"Trí nhớ",skillEn:"Memory"},spell:{emoji:"🔠",title:"Ghép chữ tiếng Anh",titleEn:"Easy Spelling",skill:"Đánh vần Anh",skillEn:"Spelling"},wordpic:{emoji:"🖼️",title:"Đây là gì?",titleEn:"What Is This?",skill:"Từ vựng",skillEn:"Vocabulary"},add10:{emoji:"➕",title:"Cộng trừ trong 10",titleEn:"Add & Subtract 10",skill:"Toán học",skillEn:"Math"},memory2:{emoji:"🧠",title:"Siêu trí nhớ",titleEn:"Super Memory",skill:"Trí nhớ",skillEn:"Memory"},math2:{emoji:"🧮",title:"Toán vui",titleEn:"Fun Math",skill:"Toán học",skillEn:"Math"},pat1:{emoji:"🔮",title:"Dãy số bí ẩn",titleEn:"Number Patterns",skill:"Tư duy",skillEn:"Logic"},spell2:{emoji:"✍️",title:"Ghép từ nâng cao",titleEn:"Word Spelling+",skill:"Đánh vần Anh",skillEn:"Spelling"},mean1:{emoji:"📖",title:"Nghĩa của từ",titleEn:"Word Match",skill:"Từ vựng",skillEn:"Vocabulary"},math3:{emoji:"⚡",title:"Toán nhanh",titleEn:"Speed Math",skill:"Toán học",skillEn:"Math"},pat2:{emoji:"🧩",title:"Quy luật khó",titleEn:"Logic Sequences",skill:"Tư duy",skillEn:"Logic"},mean2:{emoji:"📚",title:"Từ vựng nâng cao",titleEn:"Advanced Vocab",skill:"Từ vựng",skillEn:"Vocabulary"}},an={alphabetVi:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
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
  </svg>`},R={apple:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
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
  </svg>`};function sn(e){const i=["#f59e0b","#ef4444","#3b82f6","#22c55e","#a855f7","#ec4899","#06b6d4","#f97316","#10b981","#6366f1","#e11d48"],t=i[e%i.length],a=[];if(e>0){const n=e<=5?e:Math.ceil(e/2),s=e<=5?1:2,r=24,l=s===1?132:120;for(let u=0;u<e;u++){const b=Math.floor(u/n),x=b===s-1?e-b*n:n,p=u%n,h=80-(x-1)*r/2+p*r,C=l+b*22;a.push(`<circle cx="${h}" cy="${C}" r="7.5" fill="${t}" stroke="#fff" stroke-width="2"/>`)}}return`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <text x="80" y="96" text-anchor="middle" font-family="Nunito,Quicksand,sans-serif" font-weight="900" font-size="84" fill="${t}" stroke="#ffffff" stroke-width="6" paint-order="stroke">${e}</text>
    ${a.join("")}
  </svg>`}const cn=[{id:"apple",bg:"#fee2e2",vi:"quả táo",en:"apple",labelVi:"Quả táo",labelEn:"Apple",art:R.apple},{id:"banana",bg:"#fef9c3",vi:"quả chuối",en:"banana",labelVi:"Quả chuối",labelEn:"Banana",art:R.banana},{id:"orange",bg:"#ffedd5",vi:"quả cam",en:"orange",labelVi:"Quả cam",labelEn:"Orange",art:R.orange},{id:"grapes",bg:"#f3e8ff",vi:"chùm nho",en:"grapes",labelVi:"Chùm nho",labelEn:"Grapes",art:R.grapes},{id:"strawberry",bg:"#ffe4e6",vi:"quả dâu tây",en:"strawberry",labelVi:"Quả dâu tây",labelEn:"Strawberry",art:R.strawberry},{id:"watermelon",bg:"#dcfce7",vi:"quả dưa hấu",en:"watermelon",labelVi:"Quả dưa hấu",labelEn:"Watermelon",art:R.watermelon},{id:"pineapple",bg:"#fef3c7",vi:"quả dứa",en:"pineapple",labelVi:"Quả dứa",labelEn:"Pineapple",art:R.pineapple},{id:"mango",bg:"#fef08a",vi:"quả xoài",en:"mango",labelVi:"Quả xoài",labelEn:"Mango",art:R.mango}],on=[{id:"car",bg:"#fee2e2",vi:"xe ô tô",en:"car",labelVi:"Xe ô tô",labelEn:"Car",art:R.car},{id:"bus",bg:"#fef9c3",vi:"xe buýt",en:"bus",labelVi:"Xe buýt",labelEn:"Bus",art:R.bus},{id:"train",bg:"#dbeafe",vi:"tàu hỏa",en:"train",labelVi:"Tàu hỏa",labelEn:"Train",art:R.train},{id:"plane",bg:"#e0f2fe",vi:"máy bay",en:"airplane",labelVi:"Máy bay",labelEn:"Airplane",art:R.plane},{id:"boat",bg:"#cffafe",vi:"tàu thủy",en:"boat",labelVi:"Tàu thủy",labelEn:"Boat",art:R.boat},{id:"bike",bg:"#d1fae5",vi:"xe đạp",en:"bicycle",labelVi:"Xe đạp",labelEn:"Bicycle",art:R.bike}],ln=[{id:"rose",bg:"#ffe4e6",vi:"hoa hồng",en:"rose",labelVi:"Hoa hồng",labelEn:"Rose",art:R.rose},{id:"sunflower",bg:"#fef9c3",vi:"hoa hướng dương",en:"sunflower",labelVi:"Hoa hướng dương",labelEn:"Sunflower",art:R.sunflower},{id:"lotus",bg:"#fce7f3",vi:"hoa sen",en:"lotus",labelVi:"Hoa sen",labelEn:"Lotus",art:R.lotus},{id:"apricot",bg:"#fef3c7",vi:"hoa mai",en:"apricot blossom",labelVi:"Hoa mai",labelEn:"Apricot Flower",art:R.apricot},{id:"daisy",bg:"#f1f5f9",vi:"hoa cúc",en:"daisy",labelVi:"Hoa cúc",labelEn:"Daisy",art:R.daisy},{id:"tulip",bg:"#f3e8ff",vi:"hoa tulip",en:"tulip",labelVi:"Hoa tulip",labelEn:"Tulip",art:R.tulip}],rn=[{id:"backpack",bg:"#ede9fe",vi:"cái ba lô",en:"backpack",labelVi:"Cái ba lô",labelEn:"Backpack",art:R.backpack},{id:"cup",bg:"#e0f2fe",vi:"cái cốc",en:"cup",labelVi:"Cái cốc",labelEn:"Cup",art:R.cup},{id:"hat",bg:"#ffe4e6",vi:"cái mũ",en:"hat",labelVi:"Cái mũ",labelEn:"Hat",art:R.hat},{id:"ball",bg:"#f1f5f9",vi:"quả bóng",en:"ball",labelVi:"Quả bóng",labelEn:"Ball",art:R.ball},{id:"book",bg:"#dbeafe",vi:"quyển sách",en:"book",labelVi:"Quyển sách",labelEn:"Book",art:R.book},{id:"shoes",bg:"#ffedd5",vi:"đôi giày",en:"shoes",labelVi:"Đôi giày",labelEn:"Shoes",art:R.shoes},{id:"umbrella",bg:"#fce7f3",vi:"cái ô",en:"umbrella",labelVi:"Cái ô",labelEn:"Umbrella",art:R.umbrella},{id:"clock",bg:"#fef3c7",vi:"đồng hồ",en:"clock",labelVi:"Đồng hồ",labelEn:"Clock",art:R.clock}],dn=["số không","số một","số hai","số ba","số bốn","số năm","số sáu","số bảy","số tám","số chín","số mười"],hn=["zero","one","two","three","four","five","six","seven","eight","nine","ten"],fn=["#fef9c3","#fee2e2","#dbeafe","#dcfce7","#f3e8ff","#fce7f3","#cffafe","#ffedd5","#d1fae5","#e0e7ff","#ffe4e6"],Lt=dn.map((e,i)=>({id:`num_${i}`,bg:fn[i],vi:e,en:hn[i],labelVi:`Số ${i}`,labelEn:`Number ${i}`,art:sn(i)})),un=ei.map(e=>({id:`col_${e.en}`,bg:`${e.hex}22`,vi:`màu ${e.vi}`,en:e.en,labelVi:`Màu ${e.vi}`,labelEn:e.en.charAt(0).toUpperCase()+e.en.slice(1),art:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="54" fill="${e.hex}" stroke="${e.stroke}" stroke-width="6"/><ellipse cx="62" cy="60" rx="14" ry="8" fill="#fff" opacity="0.35" transform="rotate(-25 62 60)"/></svg>`})),pn=ii.map(e=>({id:`shp_${e.en}`,bg:"#eff6ff",vi:e.vi,en:e.en,labelVi:e.vi.charAt(0).toUpperCase()+e.vi.slice(1),labelEn:e.en.charAt(0).toUpperCase()+e.en.slice(1),art:e.svg.replace('class="shape-svg"','class="animal-svg"')})),mn=[{id:"eye",bg:"#e0f2fe",vi:"đôi mắt",en:"eyes",labelVi:"Đôi mắt",labelEn:"Eyes",art:R.eye},{id:"nose",bg:"#ffedd5",vi:"cái mũi",en:"nose",labelVi:"Cái mũi",labelEn:"Nose",art:R.nose},{id:"mouth",bg:"#ffe4e6",vi:"cái miệng",en:"mouth",labelVi:"Cái miệng",labelEn:"Mouth",art:R.mouth},{id:"ear",bg:"#fef3c7",vi:"đôi tai",en:"ears",labelVi:"Đôi tai",labelEn:"Ears",art:R.ear},{id:"hand",bg:"#fef9c3",vi:"bàn tay",en:"hand",labelVi:"Bàn tay",labelEn:"Hand",art:R.hand},{id:"foot",bg:"#dcfce7",vi:"bàn chân",en:"foot",labelVi:"Bàn chân",labelEn:"Foot",art:R.foot}],bn=[{id:"grandpa",bg:"#f1f5f9",vi:"ông nội",en:"grandpa",labelVi:"Ông",labelEn:"Grandpa",art:R.grandpa},{id:"grandma",bg:"#f3e8ff",vi:"bà nội",en:"grandma",labelVi:"Bà",labelEn:"Grandma",art:R.grandma},{id:"dad",bg:"#dbeafe",vi:"bố",en:"dad",labelVi:"Bố",labelEn:"Dad",art:R.dad},{id:"mom",bg:"#fce7f3",vi:"mẹ",en:"mom",labelVi:"Mẹ",labelEn:"Mom",art:R.mom},{id:"brother",bg:"#d1fae5",vi:"anh trai",en:"brother",labelVi:"Anh trai",labelEn:"Brother",art:R.brother},{id:"baby",bg:"#e0f2fe",vi:"em bé",en:"baby",labelVi:"Em bé",labelEn:"Baby",art:R.baby}],Bi={fruits:cn,vehicles:on,flowers:ln,items:rn,body:mn,family:bn,numbers:Lt,colors:un,shapes:pn},mt={0:[{id:"t0_animals",titleVi:"Động vật",titleEn:"Animals",icon:"animals",bg:"#ecfdf5",border:"#22c55e",pill:"#22c55e",activities:[{key:"animalExplore",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"animalFind",labelVi:"🔎 Tìm con vật",labelEn:"🔎 Find"},{key:"animalSound",labelVi:"🎵 Tiếng kêu",labelEn:"🎵 Sounds"}]},{id:"t0_fruits",titleVi:"Hoa quả",titleEn:"Fruits",icon:"fruits",bg:"#fff7ed",border:"#f97316",pill:"#f97316",activities:[{key:"deck_fruits_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_fruits_quiz",labelVi:"🎮 Tìm quả",labelEn:"🎮 Find Fruit"}]},{id:"t0_vehicles",titleVi:"Phương tiện",titleEn:"Vehicles",icon:"vehicles",bg:"#f0f9ff",border:"#0ea5e9",pill:"#0ea5e9",activities:[{key:"deck_vehicles_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_vehicles_quiz",labelVi:"🎮 Tìm xe",labelEn:"🎮 Find Vehicle"}]},{id:"t0_colors",titleVi:"Màu sắc",titleEn:"Colors",icon:"colors",bg:"#faf5ff",border:"#a855f7",pill:"#a855f7",activities:[{key:"deck_colors_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"color",labelVi:"🎮 Tìm màu",labelEn:"🎮 Find Color"}]},{id:"t0_flowers",titleVi:"Loài hoa",titleEn:"Flowers",icon:"flowers",bg:"#fdf2f8",border:"#ec4899",pill:"#ec4899",activities:[{key:"deck_flowers_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_flowers_quiz",labelVi:"🎮 Tìm hoa",labelEn:"🎮 Find Flower"}]},{id:"t0_items",titleVi:"Đồ dùng",titleEn:"Everyday Items",icon:"items",bg:"#f5f3ff",border:"#7c3aed",pill:"#7c3aed",activities:[{key:"deck_items_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_items_quiz",labelVi:"🎮 Tìm đồ vật",labelEn:"🎮 Find Item"}]},{id:"t0_body",titleVi:"Cơ thể bé",titleEn:"My Body",icon:"body",bg:"#fefce8",border:"#eab308",pill:"#eab308",activities:[{key:"deck_body_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_body_quiz",labelVi:"🎮 Tìm bộ phận",labelEn:"🎮 Find Part"}]},{id:"t0_family",titleVi:"Gia đình",titleEn:"My Family",icon:"family",bg:"#fff1f2",border:"#f43f5e",pill:"#f43f5e",activities:[{key:"deck_family_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_family_quiz",labelVi:"🎮 Tìm người thân",labelEn:"🎮 Find Family"}]}],1:[{id:"t1_alphabetVi",titleVi:"Bảng chữ cái",titleEn:"Vietnamese ABC",icon:"alphabetVi",bg:"#fff1f2",border:"#f43f5e",pill:"#f43f5e",activities:[{key:"learnVi",labelVi:"🔊 Đọc 29 chữ",labelEn:"🔊 29 Letters"},{key:"traceVi",labelVi:"✍️ Tập tô chữ",labelEn:"✍️ Trace"},{key:"findVi",labelVi:"🔎 Tìm chữ Việt",labelEn:"🔎 Find Letter"}]},{id:"t1_numbers",titleVi:"Chữ số",titleEn:"Numbers 0–10",icon:"numbers",bg:"#fefce8",border:"#f59e0b",pill:"#f59e0b",activities:[{key:"deck_numbers_learn",labelVi:"🔊 Đọc số 0–10",labelEn:"🔊 Learn 0–10"},{key:"traceNum",labelVi:"✍️ Tập tô số",labelEn:"✍️ Trace 0–9"},{key:"count",labelVi:"🔢 Đếm số",labelEn:"🔢 Count"}]},{id:"t1_animals",titleVi:"Động vật",titleEn:"Animals",icon:"animals",bg:"#ecfdf5",border:"#22c55e",pill:"#22c55e",activities:[{key:"animalExplore",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"animalFind",labelVi:"🔎 Tìm con vật",labelEn:"🔎 Find"},{key:"animalSound",labelVi:"🎵 Tiếng kêu",labelEn:"🎵 Sounds"}]},{id:"t1_fruits",titleVi:"Hoa quả",titleEn:"Fruits & Picnic",icon:"fruits",bg:"#fff7ed",border:"#f97316",pill:"#f97316",activities:[{key:"deck_fruits_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"picnic",labelVi:"🧺 Gấu đi picnic",labelEn:"🧺 Picnic"}]},{id:"t1_alphabetEn",titleVi:"Chữ cái ABC",titleEn:"English ABC",icon:"alphabetEn",bg:"#eef2ff",border:"#6366f1",pill:"#6366f1",activities:[{key:"learn",labelVi:"🔊 Đọc A–Z",labelEn:"🔊 Learn A–Z"},{key:"traceEn",labelVi:"✍️ Tập tô ABC",labelEn:"✍️ Trace ABC"},{key:"find",labelVi:"🔍 Tìm chữ ABC",labelEn:"🔍 Find ABC"}]},{id:"t1_items",titleVi:"Đồ dùng",titleEn:"Everyday Items",icon:"items",bg:"#f5f3ff",border:"#7c3aed",pill:"#7c3aed",activities:[{key:"deck_items_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_items_quiz",labelVi:"🎮 Tìm đồ vật",labelEn:"🎮 Find Item"}]},{id:"t1_body",titleVi:"Cơ thể bé",titleEn:"My Body",icon:"body",bg:"#f0f9ff",border:"#0ea5e9",pill:"#0ea5e9",activities:[{key:"deck_body_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_body_quiz",labelVi:"🎮 Tìm bộ phận",labelEn:"🎮 Find Part"}]},{id:"t1_family",titleVi:"Gia đình",titleEn:"My Family",icon:"family",bg:"#fdf2f8",border:"#ec4899",pill:"#ec4899",activities:[{key:"deck_family_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_family_quiz",labelVi:"🎮 Tìm người thân",labelEn:"🎮 Find Family"}]}],2:[{id:"t2_shapes",titleVi:"Hình học",titleEn:"Shapes",icon:"shapes",bg:"#eff6ff",border:"#3b82f6",pill:"#3b82f6",activities:[{key:"deck_shapes_learn",labelVi:"🔊 Đọc hình",labelEn:"🔊 Learn Shapes"},{key:"shape",labelVi:"🎮 Tìm hình",labelEn:"🎮 Find Shape"}]},{id:"t2_colors",titleVi:"Màu sắc",titleEn:"Colors",icon:"colors",bg:"#faf5ff",border:"#a855f7",pill:"#a855f7",activities:[{key:"deck_colors_learn",labelVi:"🔊 Đọc màu",labelEn:"🔊 Learn Colors"},{key:"color",labelVi:"🎮 Tìm màu",labelEn:"🎮 Find Color"}]},{id:"t2_numbers",titleVi:"Chữ số",titleEn:"Numbers",icon:"numbers",bg:"#fefce8",border:"#f59e0b",pill:"#f59e0b",activities:[{key:"count",labelVi:"🔢 Đếm số",labelEn:"🔢 Count 1–10"},{key:"traceNum",labelVi:"✍️ Tập tô số",labelEn:"✍️ Trace 0–9"},{key:"deck_numbers_learn",labelVi:"🔊 Đọc số 0–10",labelEn:"🔊 Learn 0–10"}]},{id:"t2_alphabetVi",titleVi:"Chữ cái Việt",titleEn:"Vietnamese Letters",icon:"alphabetVi",bg:"#fff1f2",border:"#f43f5e",pill:"#f43f5e",activities:[{key:"traceVi",labelVi:"✍️ Tập tô chữ",labelEn:"✍️ Trace"},{key:"findVi",labelVi:"🔎 Tìm chữ khó",labelEn:"🔎 Find Letters"},{key:"learnVi",labelVi:"🔊 Ôn 29 chữ",labelEn:"🔊 Review ABC"}]},{id:"t2_flowers",titleVi:"Loài hoa",titleEn:"Flowers",icon:"flowers",bg:"#fdf2f8",border:"#ec4899",pill:"#ec4899",activities:[{key:"deck_flowers_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_flowers_quiz",labelVi:"🎮 Tìm hoa",labelEn:"🎮 Find Flower"}]},{id:"t2_memory",titleVi:"Trí nhớ",titleEn:"Memory",icon:"memory",bg:"#f0fdfa",border:"#14b8a6",pill:"#14b8a6",activities:[{key:"memory1",labelVi:"🃏 Lật thẻ",labelEn:"🃏 Match Pairs"}]}],3:[{id:"t3_syllables",titleVi:"Ghép vần",titleEn:"Phonics",icon:"syllables",bg:"#ecfdf5",border:"#10b981",pill:"#10b981",activities:[{key:"ghepVan",labelVi:"🧩 Ghép vần",labelEn:"🧩 Syllables"}]},{id:"t3_tones",titleVi:"6 Dấu thanh",titleEn:"6 Tones",icon:"tones",bg:"#fdf2f8",border:"#ec4899",pill:"#ec4899",activities:[{key:"dauThanh",labelVi:"🎵 Luyện dấu",labelEn:"🎵 Tones"}]},{id:"t3_math",titleVi:"Toán cộng trừ",titleEn:"Math +/- 10",icon:"math",bg:"#fefce8",border:"#f59e0b",pill:"#f59e0b",activities:[{key:"add10",labelVi:"➕ Cộng trừ 10",labelEn:"➕ Add & Sub"}]},{id:"t3_spelling",titleVi:"Ghép chữ Anh",titleEn:"Spelling",icon:"spelling",bg:"#eff6ff",border:"#3b82f6",pill:"#3b82f6",activities:[{key:"spell",labelVi:"🔠 Ghép chữ",labelEn:"🔠 Spell"}]},{id:"t3_vocab",titleVi:"Từ vựng tranh",titleEn:"Picture Words",icon:"vocab",bg:"#fff7ed",border:"#f97316",pill:"#f97316",activities:[{key:"wordpic",labelVi:"🖼️ Đây là gì?",labelEn:"🖼️ What Is This?"}]},{id:"t3_memory",titleVi:"Siêu trí nhớ",titleEn:"Super Memory",icon:"memory",bg:"#f5f3ff",border:"#8b5cf6",pill:"#8b5cf6",activities:[{key:"memory2",labelVi:"🧠 Lật thẻ",labelEn:"🧠 Super Match"}]},{id:"t3_trace",titleVi:"Tập tô chữ & số",titleEn:"Trace Letters & 0–9",icon:"trace",bg:"#f0fdfa",border:"#14b8a6",pill:"#14b8a6",activities:[{key:"traceVi",labelVi:"✍️ Tập tô 29 chữ",labelEn:"✍️ Trace VI"},{key:"traceNum",labelVi:"✍️ Tập tô 0–9",labelEn:"✍️ Trace 0–9"},{key:"traceEn",labelVi:"✍️ Tập tô ABC",labelEn:"✍️ Trace ABC"}]}],4:[{id:"t4_math",titleVi:"Toán vui",titleEn:"Fun Math",icon:"math",bg:"#eff6ff",border:"#2563eb",pill:"#2563eb",activities:[{key:"math2",labelVi:"🧮 Tính nhanh",labelEn:"🧮 Fun Math"}]},{id:"t4_logic",titleVi:"Quy luật số",titleEn:"Number Logic",icon:"logic",bg:"#faf5ff",border:"#9333ea",pill:"#9333ea",activities:[{key:"pat1",labelVi:"🔮 Dãy số bí ẩn",labelEn:"🔮 Patterns"}]},{id:"t4_spelling",titleVi:"Chính tả Anh",titleEn:"Spelling+",icon:"spelling",bg:"#ecfdf5",border:"#059669",pill:"#059669",activities:[{key:"spell2",labelVi:"✍️ Ghép từ",labelEn:"✍️ Spell+"}]},{id:"t4_vocab",titleVi:"Nghĩa của từ",titleEn:"Word Match",icon:"vocab",bg:"#fff7ed",border:"#ea580c",pill:"#ea580c",activities:[{key:"mean1",labelVi:"📖 Đoán nghĩa",labelEn:"📖 Vocab"}]}],5:[{id:"t5_math",titleVi:"Toán nhanh",titleEn:"Speed Math",icon:"math",bg:"#eef2ff",border:"#4f46e5",pill:"#4f46e5",activities:[{key:"math3",labelVi:"⚡ Tính nhẩm",labelEn:"⚡ Speed Math"}]},{id:"t5_logic",titleVi:"Quy luật khó",titleEn:"Hard Logic",icon:"logic",bg:"#f5f3ff",border:"#7c3aed",pill:"#7c3aed",activities:[{key:"pat2",labelVi:"🧩 Chuỗi số",labelEn:"🧩 Sequences"}]},{id:"t5_vocab",titleVi:"Từ nâng cao",titleEn:"Advanced Vocab",icon:"vocab",bg:"#fff1f2",border:"#e11d48",pill:"#e11d48",activities:[{key:"mean2",labelVi:"📚 Từ học thuật",labelEn:"📚 Advanced"}]}]},He=[{id:"welcome_bear",emoji:"🧸",en:"Teddy Bear",vi:"Gấu bông chào bé",rule:"Quà tặng làm quen",ruleEn:"Welcome gift",check:()=>!0},{id:"first_game",emoji:"🌟",en:"Rising Star",vi:"Ngôi sao đầu tiên",rule:"Hoàn thành 1 trò chơi bất kỳ",ruleEn:"Finish your 1st game",check:e=>e.gamesPlayed>=1},{id:"stars_10",emoji:"🍎",en:"Sweet Apple",vi:"Táo đỏ chăm ngoan",rule:"Đạt 10 ngôi sao",ruleEn:"Earn 10 stars",check:e=>e.stars>=10},{id:"stars_25",emoji:"🦋",en:"Butterfly",vi:"Bướm xinh bay cao",rule:"Đạt 25 ngôi sao",ruleEn:"Earn 25 stars",check:e=>e.stars>=25},{id:"stars_50",emoji:"🌈",en:"Rainbow",vi:"Cầu vồng rực rỡ",rule:"Đạt 50 ngôi sao",ruleEn:"Earn 50 stars",check:e=>e.stars>=50},{id:"stars_100",emoji:"🚀",en:"Space Rocket",vi:"Tên lửa siêu sao",rule:"Đạt 100 ngôi sao",ruleEn:"Earn 100 stars",check:e=>e.stars>=100},{id:"stars_200",emoji:"👑",en:"Golden Crown",vi:"Vương miện học giỏi",rule:"Đạt 200 ngôi sao",ruleEn:"Earn 200 stars",check:e=>e.stars>=200},{id:"perfect_1",emoji:"💯",en:"Perfect Score",vi:"Điểm tuyệt đối",rule:"Đạt 3 sao hoàn hảo trong 1 ván",ruleEn:"Get 3 stars in a game",check:e=>Object.values(e.gameStats||{}).some(i=>i.bestStars>=3)},{id:"perfect_5",emoji:"🏆",en:"Champion Trophy",vi:"Cúp vô địch",rule:"Đạt 3 sao ở 5 trò chơi khác nhau",ruleEn:"Get 3 stars in 5 games",check:e=>Object.values(e.gameStats||{}).filter(i=>i.bestStars>=3).length>=5},{id:"explorer_3",emoji:"🧭",en:"Explorer",vi:"Nhà thám hiểm nhí",rule:"Thử 3 trò chơi khác nhau",ruleEn:"Try 3 different games",check:e=>Object.keys(e.gameStats||{}).length>=3},{id:"explorer_8",emoji:"🗺️",en:"Adventurer",vi:"Chinh phục bản đồ",rule:"Thử 8 trò chơi khác nhau",ruleEn:"Try 8 different games",check:e=>Object.keys(e.gameStats||{}).length>=8},{id:"abc_fan",emoji:"🔤",en:"Alphabet Friend",vi:"Bạn của chữ cái",rule:"Hoàn thành Học chữ hoặc Tìm chữ cái",ruleEn:"Play Learn or Find ABCs",check:e=>!!(e.gameStats?.learn?.plays||e.gameStats?.find?.plays)},{id:"picnic_chef",emoji:"🧺",en:"Picnic Basket",vi:"Chuyên gia picnic",rule:"Hoàn thành Gấu đi picnic",ruleEn:"Finish Bear’s Picnic",check:e=>!!e.gameStats?.picnic?.plays},{id:"color_artist",emoji:"🎨",en:"Little Artist",vi:"Họa sĩ nhí",rule:"Hoàn thành Màu sắc hoặc Hình dạng",ruleEn:"Play Colors or Shapes",check:e=>!!(e.gameStats?.color?.plays||e.gameStats?.shape?.plays)},{id:"memory_owl",emoji:"🦉",en:"Wise Owl",vi:"Cú mèo siêu trí nhớ",rule:"Hoàn thành Lật thẻ trí nhớ",ruleEn:"Finish Memory Match",check:e=>!!(e.gameStats?.memory1?.plays||e.gameStats?.memory2?.plays)},{id:"spell_bee",emoji:"🐝",en:"Spelling Bee",vi:"Ong chăm đánh vần",rule:"Hoàn thành Ghép chữ",ruleEn:"Finish a Spelling game",check:e=>!!(e.gameStats?.spell?.plays||e.gameStats?.spell2?.plays)},{id:"math_wizard",emoji:"🧙",en:"Math Wizard",vi:"Phù thủy toán học",rule:"Hoàn thành 1 trò Toán học",ruleEn:"Finish any Math game",check:e=>!!(e.gameStats?.add10?.plays||e.gameStats?.math2?.plays||e.gameStats?.math3?.plays)},{id:"vocab_book",emoji:"📚",en:"Word Master",vi:"Kho từ vựng",rule:"Hoàn thành trò Từ vựng",ruleEn:"Finish a Vocabulary game",check:e=>!!(e.gameStats?.wordpic?.plays||e.gameStats?.mean1?.plays||e.gameStats?.mean2?.plays)},{id:"streak_3",emoji:"🔥",en:"3-Day Streak",vi:"Chăm học 3 ngày liền",rule:"Học 3 ngày liên tiếp",ruleEn:"Play 3 days in a row",check:e=>(e.streakDays||1)>=3},{id:"animal_friend",emoji:"🐾",en:"Animal Friend",vi:"Bạn nhỏ của thú cưng",rule:"Chơi Làm quen hoặc Tìm con vật (1–2 tuổi)",ruleEn:"Meet or Find Animals (Ages 1–2)",check:e=>!!(e.gameStats?.animalExplore?.plays||e.gameStats?.animalFind?.plays)},{id:"animal_ear",emoji:"🦁",en:"Sound Detective",vi:"Tai thính nghe tiếng kêu",rule:"Hoàn thành Con nào kêu thế nhỉ?",ruleEn:"Finish Who Says That?",check:e=>!!e.gameStats?.animalSound?.plays},{id:"vi_abc",emoji:"🪷",en:"Lotus Learner",vi:"Bé yêu Tiếng Việt",rule:"Chơi 29 Chữ cái hoặc Tìm chữ Việt",ruleEn:"Play Vietnamese Letters",check:e=>!!(e.gameStats?.learnVi?.plays||e.gameStats?.findVi?.plays)},{id:"vi_van",emoji:"🎓",en:"Phonics Scholar",vi:"Trạng nguyên ghép vần",rule:"Hoàn thành Tập ghép vần hoặc Luyện dấu thanh",ruleEn:"Finish Syllables or Tones",check:e=>!!(e.gameStats?.ghepVan?.plays||e.gameStats?.dauThanh?.plays)},{id:"games_15",emoji:"🦄",en:"Magic Unicorn",vi:"Kỳ lân diệu kỳ",rule:"Hoàn thành tổng cộng 15 ván chơi",ruleEn:"Complete 15 total games",check:e=>(e.gamesPlayed||0)>=15}];function ti(e){const i=new Set(e.unlockedStickers||["welcome_bear"]),t=[];for(const a of He)!i.has(a.id)&&a.check(e)&&(i.add(a.id),t.push(a));return e.unlockedStickers=Array.from(i),t}const Pi="behocchoi_v2";function Oe(){const e=new Date,i=e.getFullYear(),t=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0");return`${i}-${t}-${a}`}function vn(e,i){if(!e||!i)return 0;const t=new Date(`${e}T00:00:00`),a=new Date(`${i}T00:00:00`);return Math.round((a-t)/864e5)}function Vt(e,i,t="bear",a=0){return{id:e,name:(i||"Bé Gấu").trim().slice(0,18),avatar:t,preferredAge:null,stars:a,spentStars:0,gamesPlayed:0,totalCorrectFirst:0,totalQuestions:0,gameStats:{},weakItems:{},dailyQuest:{date:Oe(),gamesToday:0,target:2,claimed:!1},ownedAccessories:[],equipped:{hat:null,face:null,neck:null},unlockedStickers:["welcome_bear"],hasUnseenSticker:!1,streakDays:1,lastPlayDate:Oe(),playSeconds:0}}function fi(){let e=0;try{e=Math.max(0,parseInt(localStorage.getItem("stars")||"0",10)||0)}catch{e=0}const i=Vt("p1","Bé Gấu","bear",e);return ti(i),{version:2,activeProfileId:"p1",profiles:[i],settings:{language:"both",sfx:!0,tts:!0,speechSpeedMode:"auto",speechRate:.82,haptics:!0,theme:"auto",timerLimitMinutes:0,timerElapsedMs:0,timerLocked:!1}}}class gn{constructor(){this.state=this.load(),this.listeners=new Set,this._playTicks=0,this.touchStreak()}load(){try{const i=localStorage.getItem(Pi);if(!i)return fi();const t=JSON.parse(i);if(!t||!Array.isArray(t.profiles)||t.profiles.length===0)return fi();const a=fi();return t.settings={...a.settings,...t.settings||{}},t.profiles=t.profiles.map(n=>({spentStars:0,weakItems:{},dailyQuest:{date:Oe(),gamesToday:0,target:2,claimed:!1},ownedAccessories:[],equipped:{hat:null,face:null,neck:null},...n})),t.profiles.some(n=>n.id===t.activeProfileId)||(t.activeProfileId=t.profiles[0].id),t}catch{return fi()}}save(){try{localStorage.setItem(Pi,JSON.stringify(this.state))}catch{}this.listeners.forEach(i=>i(this.state))}subscribe(i){return this.listeners.add(i),()=>this.listeners.delete(i)}get settings(){return this.state.settings}get profiles(){return this.state.profiles}get activeProfile(){return this.state.profiles.find(i=>i.id===this.state.activeProfileId)||this.state.profiles[0]}touchStreak(){const i=this.activeProfile,t=Oe();if(!i.lastPlayDate){i.lastPlayDate=t,i.streakDays=1,this.save();return}const a=vn(i.lastPlayDate,t);a===1?(i.streakDays=(i.streakDays||1)+1,i.lastPlayDate=t,ti(i).length&&(i.hasUnseenSticker=!0),this.save()):a>1&&(i.streakDays=1,i.lastPlayDate=t,this.save())}setActiveProfile(i){this.state.profiles.some(t=>t.id===i)&&(this.state.activeProfileId=i,this.touchStreak(),this.save())}addProfile(i,t="rabbit"){if(this.state.profiles.length>=4)return null;const a="p_"+Date.now().toString(36),n=Vt(a,i||`Bé ${this.state.profiles.length+1}`,t,0);return this.state.profiles.push(n),this.state.activeProfileId=a,this.save(),n}updateProfile(i,t){const a=this.state.profiles.find(n=>n.id===i);a&&(typeof t.name=="string"&&t.name.trim()&&(a.name=t.name.trim().slice(0,18)),typeof t.avatar=="string"&&(a.avatar=t.avatar),t.preferredAge!==void 0&&(a.preferredAge=t.preferredAge),this.save())}deleteProfile(i){return this.state.profiles.length<=1?!1:(this.state.profiles=this.state.profiles.filter(t=>t.id!==i),this.state.activeProfileId===i&&(this.state.activeProfileId=this.state.profiles[0].id),this.save(),!0)}addStar(i=1){const t=this.activeProfile;t.stars=(t.stars||0)+i;const a=ti(t);return a.length&&(t.hasUnseenSticker=!0),this.save(),a}recordGameResult(i,{correctFirst:t,total:a}){const n=this.activeProfile;n.gamesPlayed=(n.gamesPlayed||0)+1,n.totalCorrectFirst=(n.totalCorrectFirst||0)+t,n.totalQuestions=(n.totalQuestions||0)+a;const s=a>0?t/a:1,r=s>=.99?3:s>=.7?2:1;n.gameStats||(n.gameStats={});const l=n.gameStats[i]||{plays:0,bestStars:0,totalCorrect:0,totalQuestions:0};l.plays+=1,l.bestStars=Math.max(l.bestStars,r),l.totalCorrect+=t,l.totalQuestions+=a,n.gameStats[i]=l;const u=ti(n);u.length&&(n.hasUnseenSticker=!0);const b=Oe();(!n.dailyQuest||n.dailyQuest.date!==b)&&(n.dailyQuest={date:b,gamesToday:0,target:2,claimed:!1}),n.dailyQuest.gamesToday+=1;let x=!1;if(n.dailyQuest.gamesToday>=n.dailyQuest.target&&!n.dailyQuest.claimed){n.dailyQuest.claimed=!0,n.stars=(n.stars||0)+3,x=!0;const p=ti(n);p.length&&(n.hasUnseenSticker=!0,u.push(...p))}return this.save(),{earnedStars:r,newlyUnlocked:u,questCompleted:x}}getDailyQuest(){const i=this.activeProfile,t=Oe();return(!i.dailyQuest||i.dailyQuest.date!==t)&&(i.dailyQuest={date:t,gamesToday:0,target:2,claimed:!1}),i.dailyQuest}recordItemOutcome(i,{correct:t,labelVi:a,labelEn:n,gameKey:s}){if(!i)return;const r=this.activeProfile;if(r.weakItems||(r.weakItems={}),t)r.weakItems[i]&&(r.weakItems[i].misses-=1,r.weakItems[i].misses<=0&&delete r.weakItems[i],this.save());else{const l=r.weakItems[i]||{labelVi:a,labelEn:n,gameKey:s,misses:0,lastSeen:0};l.misses=Math.min(5,(l.misses||0)+1),l.labelVi=a||l.labelVi,l.labelEn=n||l.labelEn,l.gameKey=s||l.gameKey,l.lastSeen=Date.now(),r.weakItems[i]=l,this.save()}}getWeakKeys(i){const a=this.activeProfile.weakItems||{};return Object.entries(a).filter(([,n])=>!i||n.gameKey===i).sort((n,s)=>(s[1].misses||0)-(n[1].misses||0)).map(([n])=>n)}getWeakSummary(i=6){const t=this.activeProfile;return Object.entries(t.weakItems||{}).sort((a,n)=>(n[1].misses||0)-(a[1].misses||0)).slice(0,i).map(([a,n])=>({key:a,...n}))}getAvailableStars(){const i=this.activeProfile;return Math.max(0,(i.stars||0)-(i.spentStars||0))}buyAccessory(i){const t=this.activeProfile;return t.ownedAccessories||(t.ownedAccessories=[]),t.ownedAccessories.includes(i.id)?!0:this.getAvailableStars()<i.cost?!1:(t.spentStars=(t.spentStars||0)+i.cost,t.ownedAccessories.push(i.id),t.equipped||(t.equipped={hat:null,face:null,neck:null}),t.equipped[i.slot]=i.id,this.save(),!0)}toggleAccessory(i){const t=this.activeProfile;return t.ownedAccessories?.includes(i.id)?(t.equipped||(t.equipped={hat:null,face:null,neck:null}),t.equipped[i.slot]=t.equipped[i.slot]===i.id?null:i.id,this.save(),!0):!1}markStickersSeen(){const i=this.activeProfile;i.hasUnseenSticker&&(i.hasUnseenSticker=!1,this.save())}resetActiveProfileProgress(){const i=this.activeProfile;i.stars=0,i.spentStars=0,i.gamesPlayed=0,i.totalCorrectFirst=0,i.totalQuestions=0,i.gameStats={},i.weakItems={},i.dailyQuest={date:Oe(),gamesToday:0,target:2,claimed:!1},i.ownedAccessories=[],i.equipped={hat:null,face:null,neck:null},i.unlockedStickers=["welcome_bear"],i.hasUnseenSticker=!1,i.playSeconds=0,this.save()}updateSettings(i){this.state.settings={...this.state.settings,...i},this.save()}setTimerLimit(i){this.state.settings.timerLimitMinutes=i,this.state.settings.timerElapsedMs=0,this.state.settings.timerLocked=!1,this.save()}addActivePlayTime(i){if(i<=0)return!1;const t=this.activeProfile;t.playSeconds=(t.playSeconds||0)+i/1e3;const a=this.state.settings.timerLimitMinutes||0;if(a>0&&!this.state.settings.timerLocked&&(this.state.settings.timerElapsedMs=(this.state.settings.timerElapsedMs||0)+i,this.state.settings.timerElapsedMs>=a*6e4))return this.state.settings.timerLocked=!0,this.save(),!0;if(this._playTicks=(this._playTicks||0)+1,this._playTicks>=10){this._playTicks=0;try{localStorage.setItem(Pi,JSON.stringify(this.state))}catch{}}return!1}getRemainingTimerMs(){const i=this.state.settings.timerLimitMinutes||0;return i<=0?null:Math.max(0,i*6e4-(this.state.settings.timerElapsedMs||0))}}const g=new gn;function G(){return g.settings.language||"both"}function Be(e,i){const t=G();return t==="en"?{primary:e||i,secondary:""}:t==="vi"?{primary:i||e,secondary:""}:{primary:e||i,secondary:i&&i!==e?i:""}}function me(e,{keepEnglishWord:i=!1}={}){const t=G();if(t==="both")return e;if(t==="en"){const n=e.filter(([,s])=>s==="sfx"||s.startsWith("en"));return n.some(([,s])=>s.startsWith("en"))?n:e}if(i)return e;const a=e.filter(([,n])=>n==="sfx"||n.startsWith("vi"));return a.some(([,n])=>n.startsWith("vi"))?a:e}const ci=[{id:"vi",flag:"🌐",short:"VI",label:"Tiếng Việt"},{id:"en",flag:"🌐",short:"EN",label:"English"},{id:"both",flag:"🌐",short:"VI+EN",label:"Song ngữ"}],bt={vi:{chooseLang:"Chọn ngôn ngữ",langChanged:"🇻🇳 Đã chuyển sang Tiếng Việt",homeAria:"Về trang chủ",profileAria:"Hồ sơ bé",stickersAria:"Sổ Sticker và Số sao",parentAria:"Góc phụ huynh",muteAria:"Bật hoặc tắt âm thanh",closeAria:"Đóng",backTopicsAria:"Quay lại chủ đề",muteOn:"🔊 Đã bật lại âm thanh & giọng đọc",muteOff:"🔇 Đã tạm tắt âm thanh",agePromptEn:"Xin chào",agePromptSub:"Bé chọn nhóm tuổi để bắt đầu nhé",parentHint:"Ba mẹ chạm biểu tượng ⚙️ góc trên để quản lý hồ sơ, hẹn giờ chơi & cài đặt",pickGameSub:"Chọn trò chơi bé thích nào!",changeAge:"🔄 Đổi nhóm tuổi",stickerBookBtn:"🏅 Sổ Sticker",backToPlay:"🏠 Quay lại chơi",stickerTitle:"Sổ Sticker",stickerOf:(e,i,t)=>`Sổ Sticker của ${e} (${i}/${t})`,statStars:"Ngôi sao",statGames:"Ván đã chơi",statStreak:"Ngày liên tiếp",lockedLabel:"Chưa mở",playAgain:"🔄 Chơi lại",moreGames:"🏠 Chọn trò khác",completeTitle:"Giỏi quá!",completeSubOk:(e,i)=>`Bé trả lời đúng ngay lần đầu ${e}/${i} câu!`,completeSubDone:"Bé hoàn thành xuất sắc rồi!",newStickerTitle:"🎁 Bé vừa mở khóa Sticker mới!",toastSticker:(e,i)=>`🎁 Mở khóa Sticker: ${e} ${i}`,tryAgainPrimary:"Thử lại nhé!",tryAgainSpell:"Thử chữ khác nhé!",gateTitle:"🔒 Cổng phụ huynh",gateDesc:"Vui lòng trả lời phép tính dành cho người lớn để tiếp tục:",gateWrong:"Chưa đúng, ba mẹ thử lại nhé!",dashTitle:"👨‍👩‍👧 Góc phụ huynh",tabProfiles:"👶 Hồ sơ",tabTimer:"⏱️ Hẹn giờ",tabSettings:"⚙️ Cài đặt",activeTag:"Đang chọn",gamesShort:"ván",namePlaceholder:"Tên bé (vd: Bông)...",addKid:"+ Thêm bé",maxProfiles:"Đã đạt tối đa 4 hồ sơ bé.",progressOf:e=>`📊 Tiến độ của ${e}`,statDone:"Ván hoàn thành",statAcc:"Đúng lần đầu",statTime:"Thời gian học",noStatsYet:"Bé chơi xong ván đầu tiên sẽ hiện thống kê kỹ năng tại đây.",resetBtn:"Đặt lại sao & tiến trình của bé này",resetConfirm:"Nhấn lần nữa để xác nhận xóa tiến trình",delConfirm:"Xóa?",timerDesc:"Bộ đếm chỉ tính <strong>thời gian bé đang mở ứng dụng</strong> (tự tạm dừng khi tắt màn hình). Thay đổi hẹn giờ không làm mất ván bé đang chơi.",timerRemainLabel:"Thời gian chơi còn lại",unlimited:"Không giới hạn",minutes:e=>`${e} phút`,fmtRemain:(e,i)=>`${e} phút ${String(i).padStart(2,"0")} giây`,unlockNow:"Mở khóa tiếp tục chơi (+10 phút)",setLanguage:"Ngôn ngữ hiển thị & giọng đọc",setTts:"🗣️ Giọng đọc",setSfx:"🎵 Âm thanh hiệu ứng",setHaptics:"📳 Rung phản hồi (iPhone)",setRate:"Tốc độ giọng đọc (tự chậm hơn với bé nhỏ)",rateAuto:"Theo tuổi",rateSlow:"Rất chậm",rateNormal:"Vừa",setTheme:"Giao diện Sáng / Tối",themeAuto:"Tự động",themeLight:"Sáng",themeDark:"Tối",shareBtn:"📤 Chia sẻ link cho phụ huynh khác",shareCopied:"✅ Đã sao chép link để dán vào Zalo / Messenger!",privacySummary:"🛡️ Chính sách quyền riêng tư (Việt / English)",footerMeta:"Phiên bản 2.0.0 · 100% Ngoại tuyến · Không quảng cáo",timeUpTitle:"🌙 Hết giờ chơi rồi!",timeUpDesc:"Bé nghỉ mắt và uống nước nhé. Hẹn gặp lại bé sau!",timeUpUnlock:"🔒 Phụ huynh mở khóa",picnicBasket:"Giỏ picnic",memoryHint:(e,i)=>`Lật 2 thẻ giống nhau nhé! (${e}/${i})`,memoryWin:(e,i)=>`Bé tìm đủ ${e} cặp chỉ trong ${i} lượt lật!`,spellWin:e=>`Bé đã ghép đúng ${e} từ tiếng Anh!`},en:{chooseLang:"Choose Language",langChanged:"🇺🇸 Switched to English",homeAria:"Home",profileAria:"Child profile",stickersAria:"Sticker Book and Stars",parentAria:"Parent Dashboard",muteAria:"Toggle sound",closeAria:"Close",backTopicsAria:"Back to topics",muteOn:"🔊 Sound & voice turned on",muteOff:"🔇 Sound muted",agePromptEn:"Hello",agePromptSub:"Pick an age group to start playing!",parentHint:"Parents: tap the ⚙️ icon above for profiles, play timer & settings",pickGameSub:"Choose a fun game to play!",changeAge:"🔄 Change Age",stickerBookBtn:"🏅 Sticker Book",backToPlay:"🏠 Back to Games",stickerTitle:"Sticker Book!",stickerOf:(e,i,t)=>`${e}’s Stickers (${i}/${t})`,statStars:"Stars",statGames:"Games Played",statStreak:"Day Streak",lockedLabel:"Locked",playAgain:"🔄 Play Again",moreGames:"🏠 More Games",completeTitle:"Awesome Job!",completeSubOk:(e,i)=>`You got ${e}/${i} right on the first try!`,completeSubDone:"You completed every round!",newStickerTitle:"🎁 New Sticker Unlocked!",toastSticker:(e,i)=>`🎁 Unlocked Sticker: ${e} ${i}`,tryAgainPrimary:"Try again!",tryAgainSpell:"Try another letter!",gateTitle:"🔒 Parent Gate",gateDesc:"Please solve this adult math question to continue:",gateWrong:"Not quite right, please try again!",dashTitle:"👨‍👩‍👧 Parent Dashboard",tabProfiles:"👶 Profiles",tabTimer:"⏱️ Timer",tabSettings:"⚙️ Settings",activeTag:"Active",gamesShort:"games",namePlaceholder:"New child name (e.g. Lily)...",addKid:"+ Add",maxProfiles:"Maximum 4 child profiles reached.",progressOf:e=>`📊 ${e}’s Progress`,statDone:"Completed",statAcc:"1st-Try Acc.",statTime:"Play Time",noStatsYet:"Complete a game to see skill progress here.",resetBtn:"Reset stars & progress for this child",resetConfirm:"Tap again to confirm reset",delConfirm:"Delete?",timerDesc:"Counts <strong>active screen time only</strong> (pauses when screen locks). Changing the timer won’t interrupt the current game.",timerRemainLabel:"Play time remaining",unlimited:"Unlimited",minutes:e=>`${e} min`,fmtRemain:(e,i)=>`${e}m ${String(i).padStart(2,"0")}s`,unlockNow:"Unlock & continue (+10 min)",setLanguage:"App Language & Voice",setTts:"🗣️ Voice Reading (TTS)",setSfx:"🎵 Sound Effects",setHaptics:"📳 Haptic Feedback (iPhone)",setRate:"Voice Speed (auto-slower for toddlers)",rateAuto:"By Age",rateSlow:"Very Slow",rateNormal:"Normal",setTheme:"Appearance (Light / Dark)",themeAuto:"Auto",themeLight:"Light",themeDark:"Dark",shareBtn:"📤 Share app link with parents",shareCopied:"✅ Link copied! Paste it to share with friends.",privacySummary:"🛡️ Privacy Policy (Vietnamese / English)",footerMeta:"Version 2.0.0 · 100% Offline · Ad-Free",timeUpTitle:"🌙 Time’s Up!",timeUpDesc:"Time to rest your eyes! See you next time!",timeUpUnlock:"🔒 Parent Unlock",picnicBasket:"Picnic Basket",memoryHint:(e,i)=>`Flip 2 matching cards! (${e}/${i})`,memoryWin:(e,i)=>`You matched all ${e} pairs in ${i} flips!`,spellWin:e=>`You spelled all ${e} words right!`}};function ne(){return G()==="en"?bt.en:bt.vi}var Ri;(function(e){e[e.Flush=0]="Flush",e[e.Add=1]="Add"})(Ri||(Ri={}));const Ke=Ne("TextToSpeech",{web:()=>Si(()=>import("./web-CXp80FFN.js"),[],import.meta.url).then(e=>new e.TextToSpeechWeb)}),ui={"vi|đây là bạn chó con nè":"./audio/vi_358499625e.mp3","vi|bạn chó con ở đâu nhỉ?":"./audio/vi_4740630159.mp3","vi|đố bé biết bạn nào vừa kêu thế nhỉ?":"./audio/vi_92f3d93abe.mp3","en|this is a cute puppy dog":"./audio/en_edac531fd2.mp3","en|where is the puppy dog?":"./audio/en_2e8db9fc3b.mp3","en|listen! which animal makes this sound?":"./audio/en_e0147e60d1.mp3","vi|đây là bạn mèo con dễ thương nè":"./audio/vi_cb47178ed4.mp3","vi|bạn mèo con ở đâu nhỉ?":"./audio/vi_1055a3d947.mp3","vi|bé nghe xem, bạn nào vừa kêu thế nhỉ?":"./audio/vi_8c7db524d3.mp3","en|this is a sweet little cat":"./audio/en_6409dfcbb4.mp3","en|where is the little cat?":"./audio/en_476a9ca0e7.mp3","en|who makes this sound?":"./audio/en_2b24525188.mp3","vi|đây là bạn vịt vàng đang bơi nè":"./audio/vi_c04de27a79.mp3","vi|bạn vịt vàng ở đâu nhỉ?":"./audio/vi_ec0cadc091.mp3","vi|bạn nào đang kêu đó bé ơi?":"./audio/vi_3527b75734.mp3","en|this is a happy yellow duck":"./audio/en_9f2858f91b.mp3","en|where is the yellow duck?":"./audio/en_b6ee5ab6df.mp3","vi|đây là chú gà trống nè":"./audio/vi_ab3d9c876a.mp3","vi|chú gà trống ở đâu nhỉ?":"./audio/vi_50d97d3df8.mp3","en|this is a morning rooster":"./audio/en_6143afd705.mp3","en|where is the rooster?":"./audio/en_cb9d882dc5.mp3","vi|đây là bạn bò sữa nè":"./audio/vi_1209b318ad.mp3","vi|bạn bò sữa ở đâu nhỉ?":"./audio/vi_8125d7d646.mp3","en|this is a friendly cow":"./audio/en_ddb0b12594.mp3","en|where is the cow?":"./audio/en_060ebeb328.mp3","vi|đây là bạn heo hồng nè":"./audio/vi_2a6ed78a79.mp3","vi|bạn heo hồng ở đâu nhỉ?":"./audio/vi_909ad71473.mp3","en|this is a chubby pink piggy":"./audio/en_a4536dd4d5.mp3","en|where is the pink piggy?":"./audio/en_881aaa7f86.mp3","vi|đây là bạn ếch xanh nè":"./audio/vi_43759dbe6e.mp3","vi|bạn ếch xanh ở đâu nhỉ?":"./audio/vi_0222103a99.mp3","en|this is a happy green frog":"./audio/en_409b18c60d.mp3","en|where is the green frog?":"./audio/en_653b0d6a12.mp3","vi|đây là bạn cừu trắng lông mềm nè":"./audio/vi_f94f661f3d.mp3","vi|bạn cừu trắng ở đâu nhỉ?":"./audio/vi_f553c71630.mp3","en|this is a fluffy white sheep":"./audio/en_cd4167495d.mp3","en|where is the white sheep?":"./audio/en_f1952837ff.mp3","vi|đây là chú sư tử nè":"./audio/vi_9dca22f095.mp3","vi|chú sư tử ở đâu nhỉ?":"./audio/vi_7f519981ca.mp3","en|this is a brave golden lion":"./audio/en_1b222bbd3c.mp3","en|where is the lion?":"./audio/en_68da8663a2.mp3","vi|đây là chú voi có cái vòi dài nè":"./audio/vi_b8e87e1b89.mp3","vi|chú voi to ở đâu nhỉ?":"./audio/vi_0fc9ea65c5.mp3","en|this is a big gentle elephant":"./audio/en_977a1d182a.mp3","en|where is the elephant?":"./audio/en_59d33f10f5.mp3","vi|đây là bạn khỉ con thích ăn chuối nè":"./audio/vi_446084bb5b.mp3","vi|bạn khỉ con ở đâu nhỉ?":"./audio/vi_9b8dda7d21.mp3","en|this is a playful little monkey":"./audio/en_6e4b349246.mp3","en|where is the monkey?":"./audio/en_b71c1997b5.mp3","vi|đây là bạn cá nhỏ đang bơi dưới nước nè":"./audio/vi_871aa898c8.mp3","vi|bạn cá nhỏ ở đâu nhỉ?":"./audio/vi_a00a510fda.mp3","vi|bạn nào đang bơi tung tăng dưới nước nhỉ?":"./audio/vi_66fb57b7a2.mp3","en|this is a little swimming fish":"./audio/en_f9b0e02f12.mp3","en|where is the little fish?":"./audio/en_9a5da0929f.mp3","en|who swims in the bubbling water?":"./audio/en_6e67beef50.mp3","vi|quả táo":"./audio/vi_40f7f99cbf.mp3","en|apple":"./audio/en_a07ab6975c.mp3","vi|quả táo ở đâu nhỉ?":"./audio/vi_c21ec7b2ec.mp3","en|where is the apple?":"./audio/en_9d248bf44b.mp3","vi|quả chuối":"./audio/vi_624e9f80ae.mp3","en|banana":"./audio/en_9d9310ff5e.mp3","vi|quả chuối ở đâu nhỉ?":"./audio/vi_aebefa6721.mp3","en|where is the banana?":"./audio/en_25aae9bac1.mp3","vi|quả cam":"./audio/vi_4bb7845961.mp3","en|orange":"./audio/en_a5b7ca953a.mp3","vi|quả cam ở đâu nhỉ?":"./audio/vi_af139b60d1.mp3","en|where is the orange?":"./audio/en_f489226b87.mp3","vi|chùm nho":"./audio/vi_83e419329e.mp3","en|grapes":"./audio/en_d1499b8975.mp3","vi|chùm nho ở đâu nhỉ?":"./audio/vi_10f6339b5e.mp3","en|where is the grapes?":"./audio/en_e5485606f6.mp3","vi|quả dâu tây":"./audio/vi_54434fed00.mp3","en|strawberry":"./audio/en_c6f5a0cdb1.mp3","vi|quả dâu tây ở đâu nhỉ?":"./audio/vi_faf4ea6345.mp3","en|where is the strawberry?":"./audio/en_69fc12b81f.mp3","vi|quả dưa hấu":"./audio/vi_d85c34141c.mp3","en|watermelon":"./audio/en_20093742eb.mp3","vi|quả dưa hấu ở đâu nhỉ?":"./audio/vi_d4175628e8.mp3","en|where is the watermelon?":"./audio/en_0b99372837.mp3","vi|quả dứa":"./audio/vi_a4a913e378.mp3","en|pineapple":"./audio/en_92a79723d7.mp3","vi|quả dứa ở đâu nhỉ?":"./audio/vi_5683ee59c7.mp3","en|where is the pineapple?":"./audio/en_32be0636eb.mp3","vi|quả xoài":"./audio/vi_39aa536246.mp3","en|mango":"./audio/en_036a6b88b6.mp3","vi|quả xoài ở đâu nhỉ?":"./audio/vi_77a80e430e.mp3","en|where is the mango?":"./audio/en_2a1c662990.mp3","vi|xe ô tô":"./audio/vi_9bf193b01e.mp3","en|car":"./audio/en_7888d2d9cc.mp3","vi|xe ô tô ở đâu nhỉ?":"./audio/vi_dae2cb77c8.mp3","en|where is the car?":"./audio/en_2a3c29b593.mp3","vi|xe buýt":"./audio/vi_41c3355ee2.mp3","en|bus":"./audio/en_f7deead4b7.mp3","vi|xe buýt ở đâu nhỉ?":"./audio/vi_7e2fbb42b8.mp3","en|where is the bus?":"./audio/en_60c56693f1.mp3","vi|tàu hỏa":"./audio/vi_efe20ce0d8.mp3","en|train":"./audio/en_13fe4c5ba7.mp3","vi|tàu hỏa ở đâu nhỉ?":"./audio/vi_342edce55f.mp3","en|where is the train?":"./audio/en_f44ded3ac6.mp3","vi|máy bay":"./audio/vi_0575db821b.mp3","en|airplane":"./audio/en_2592c510b4.mp3","vi|máy bay ở đâu nhỉ?":"./audio/vi_c01c5682cf.mp3","en|where is the airplane?":"./audio/en_dadaa7ed41.mp3","vi|tàu thủy":"./audio/vi_b79b9d9f57.mp3","en|boat":"./audio/en_d2c44ae66a.mp3","vi|tàu thủy ở đâu nhỉ?":"./audio/vi_9eb7483edf.mp3","en|where is the boat?":"./audio/en_b9ef79537b.mp3","vi|xe đạp":"./audio/vi_b3662ef522.mp3","en|bicycle":"./audio/en_2656746569.mp3","vi|xe đạp ở đâu nhỉ?":"./audio/vi_226bd4fb7f.mp3","en|where is the bicycle?":"./audio/en_f4193b83d0.mp3","vi|hoa hồng":"./audio/vi_c7f9793222.mp3","en|rose":"./audio/en_d5f305e0ce.mp3","vi|hoa hồng ở đâu nhỉ?":"./audio/vi_f09a4f3fa0.mp3","en|where is the rose?":"./audio/en_3f52402e6f.mp3","vi|hoa hướng dương":"./audio/vi_0bb4e89bbe.mp3","en|sunflower":"./audio/en_6e3bea3cd1.mp3","vi|hoa hướng dương ở đâu nhỉ?":"./audio/vi_b5cf0651d1.mp3","en|where is the sunflower?":"./audio/en_1efc5a5814.mp3","vi|hoa sen":"./audio/vi_83e4231eaf.mp3","en|lotus":"./audio/en_116f9b4c0b.mp3","vi|hoa sen ở đâu nhỉ?":"./audio/vi_39ba4729d0.mp3","en|where is the lotus?":"./audio/en_b550ab0176.mp3","vi|hoa mai":"./audio/vi_8c772f9b98.mp3","en|apricot blossom":"./audio/en_394fc0a426.mp3","vi|hoa mai ở đâu nhỉ?":"./audio/vi_264618e162.mp3","en|where is the apricot blossom?":"./audio/en_7af116a282.mp3","vi|hoa cúc":"./audio/vi_1ab79d6490.mp3","en|daisy":"./audio/en_a41d0d75b1.mp3","vi|hoa cúc ở đâu nhỉ?":"./audio/vi_dd7f30b220.mp3","en|where is the daisy?":"./audio/en_aaf99defb1.mp3","vi|hoa tulip":"./audio/vi_2b85bc1033.mp3","en|tulip":"./audio/en_9d8f486ec8.mp3","vi|hoa tulip ở đâu nhỉ?":"./audio/vi_0f0c504ae4.mp3","en|where is the tulip?":"./audio/en_4c60b0cc68.mp3","vi|cái ba lô":"./audio/vi_c3efcae11f.mp3","en|backpack":"./audio/en_74e3246a4a.mp3","vi|cái ba lô ở đâu nhỉ?":"./audio/vi_67193f140f.mp3","en|where is the backpack?":"./audio/en_1f9726a6fd.mp3","vi|cái cốc":"./audio/vi_d35ac5895f.mp3","en|cup":"./audio/en_942152146e.mp3","vi|cái cốc ở đâu nhỉ?":"./audio/vi_1fc96a3f94.mp3","en|where is the cup?":"./audio/en_76b41f0643.mp3","vi|cái mũ":"./audio/vi_b08febbb5f.mp3","en|hat":"./audio/en_af36674316.mp3","vi|cái mũ ở đâu nhỉ?":"./audio/vi_e9aab338a0.mp3","en|where is the hat?":"./audio/en_de64689160.mp3","vi|quả bóng":"./audio/vi_175cdf78be.mp3","en|ball":"./audio/en_282961f0da.mp3","vi|quả bóng ở đâu nhỉ?":"./audio/vi_3802ee1432.mp3","en|where is the ball?":"./audio/en_f89d09c4aa.mp3","vi|quyển sách":"./audio/vi_05be0c5005.mp3","en|book":"./audio/en_a847cc9b46.mp3","vi|quyển sách ở đâu nhỉ?":"./audio/vi_a2c54a8307.mp3","en|where is the book?":"./audio/en_3105c17db7.mp3","vi|đôi giày":"./audio/vi_79f71a16a5.mp3","en|shoes":"./audio/en_a991c33f5f.mp3","vi|đôi giày ở đâu nhỉ?":"./audio/vi_9b2609d3f4.mp3","en|where is the shoes?":"./audio/en_c3922dc2be.mp3","vi|cái ô":"./audio/vi_0e354a117a.mp3","en|umbrella":"./audio/en_d0c1091526.mp3","vi|cái ô ở đâu nhỉ?":"./audio/vi_5dc6710af6.mp3","en|where is the umbrella?":"./audio/en_0c5790b2e3.mp3","vi|đồng hồ":"./audio/vi_b4defad5f1.mp3","en|clock":"./audio/en_434f51b2e0.mp3","vi|đồng hồ ở đâu nhỉ?":"./audio/vi_f92bce7ba8.mp3","en|where is the clock?":"./audio/en_ce0e8fd7ca.mp3","vi|đôi mắt":"./audio/vi_df59033bd7.mp3","en|eyes":"./audio/en_5b5768fb67.mp3","vi|đôi mắt ở đâu nhỉ?":"./audio/vi_a281688f69.mp3","en|where is the eyes?":"./audio/en_2bd9468f4a.mp3","vi|cái mũi":"./audio/vi_4d1ae17dfe.mp3","en|nose":"./audio/en_99931ca91c.mp3","vi|cái mũi ở đâu nhỉ?":"./audio/vi_1dd7d41441.mp3","en|where is the nose?":"./audio/en_2f895f21d9.mp3","vi|cái miệng":"./audio/vi_2bd46c6e1d.mp3","en|mouth":"./audio/en_dc0ba5f0d4.mp3","vi|cái miệng ở đâu nhỉ?":"./audio/vi_0185a19cad.mp3","en|where is the mouth?":"./audio/en_a32abd2469.mp3","vi|đôi tai":"./audio/vi_52f7799265.mp3","en|ears":"./audio/en_c698e86d95.mp3","vi|đôi tai ở đâu nhỉ?":"./audio/vi_6c3e56c45b.mp3","en|where is the ears?":"./audio/en_f23eb0c8d6.mp3","vi|bàn tay":"./audio/vi_b0a2a29c44.mp3","en|hand":"./audio/en_803d33294a.mp3","vi|bàn tay ở đâu nhỉ?":"./audio/vi_39384032ba.mp3","en|where is the hand?":"./audio/en_81e97a8b93.mp3","vi|bàn chân":"./audio/vi_e09344156e.mp3","en|foot":"./audio/en_6d27094b1e.mp3","vi|bàn chân ở đâu nhỉ?":"./audio/vi_5cb2016e86.mp3","en|where is the foot?":"./audio/en_a1f6251888.mp3","vi|ông nội":"./audio/vi_af70dedb86.mp3","en|grandpa":"./audio/en_ab8cabaeae.mp3","vi|ông ở đâu nhỉ?":"./audio/vi_f0ccc53104.mp3","en|where is the grandpa?":"./audio/en_a3e607f7f6.mp3","vi|bà nội":"./audio/vi_e0bfc420e6.mp3","en|grandma":"./audio/en_f610a88426.mp3","vi|bà ở đâu nhỉ?":"./audio/vi_0fbd4e3ac1.mp3","en|where is the grandma?":"./audio/en_2f7492c907.mp3","vi|bố":"./audio/vi_78d6abd961.mp3","en|dad":"./audio/en_38bddff7de.mp3","vi|bố ở đâu nhỉ?":"./audio/vi_d96d54f99b.mp3","en|where is the dad?":"./audio/en_0f6f43f804.mp3","vi|mẹ":"./audio/vi_7148c3b256.mp3","en|mom":"./audio/en_416904793d.mp3","vi|mẹ ở đâu nhỉ?":"./audio/vi_3488033b7c.mp3","en|where is the mom?":"./audio/en_fa6d9cb265.mp3","vi|anh trai":"./audio/vi_c074fa66ef.mp3","en|brother":"./audio/en_c1830a2abf.mp3","vi|anh trai ở đâu nhỉ?":"./audio/vi_e45c5a0952.mp3","en|where is the brother?":"./audio/en_2137364bdc.mp3","vi|em bé":"./audio/vi_4e1ae81f5c.mp3","en|baby":"./audio/en_76ba84fca3.mp3","vi|em bé ở đâu nhỉ?":"./audio/vi_4ca92e03bf.mp3","en|where is the baby?":"./audio/en_06abf18e06.mp3","vi|số không":"./audio/vi_856a9b23d3.mp3","en|zero":"./audio/en_b26701ca31.mp3","vi|số một":"./audio/vi_24f9c679e0.mp3","en|one":"./audio/en_2c61a3ba88.mp3","vi|số hai":"./audio/vi_a6911716c6.mp3","en|two":"./audio/en_fae2c765c3.mp3","vi|số ba":"./audio/vi_5263c64c0e.mp3","en|three":"./audio/en_af56e89de9.mp3","vi|số bốn":"./audio/vi_644a3c754e.mp3","en|four":"./audio/en_c32cac2b76.mp3","vi|số năm":"./audio/vi_99fb57beac.mp3","en|five":"./audio/en_b4608cf38b.mp3","vi|số sáu":"./audio/vi_c886f7ae46.mp3","en|six":"./audio/en_a426614563.mp3","vi|số bảy":"./audio/vi_012b499fe7.mp3","en|seven":"./audio/en_2d47edff38.mp3","vi|số tám":"./audio/vi_1a0770e6ab.mp3","en|eight":"./audio/en_8746921c5f.mp3","vi|số chín":"./audio/vi_42478ef9af.mp3","en|nine":"./audio/en_2c14de06cd.mp3","vi|số mười":"./audio/vi_7f0e56d67e.mp3","en|ten":"./audio/en_543d67143e.mp3","vi|màu đỏ":"./audio/vi_5ce0e0ec49.mp3","en|red":"./audio/en_abec0bd86d.mp3","vi|màu xanh dương":"./audio/vi_ac118a0c54.mp3","en|blue":"./audio/en_0544f340c5.mp3","vi|màu vàng":"./audio/vi_2f6ebf437a.mp3","en|yellow":"./audio/en_26705445f0.mp3","vi|màu xanh lá":"./audio/vi_f4bea69410.mp3","en|green":"./audio/en_c5bc979881.mp3","vi|màu tím":"./audio/vi_3929f8df59.mp3","en|purple":"./audio/en_b9b93cacb6.mp3","vi|màu cam":"./audio/vi_48294b8fff.mp3","vi|màu hồng":"./audio/vi_de9dd73e76.mp3","en|pink":"./audio/en_2f88f0404b.mp3","vi|màu nâu":"./audio/vi_42177bb9d0.mp3","en|brown":"./audio/en_c900340e19.mp3","vi|hình tròn":"./audio/vi_04c9fefed6.mp3","en|circle":"./audio/en_6bcd864982.mp3","vi|hình vuông":"./audio/vi_6ad18edcb5.mp3","en|square":"./audio/en_ef12939ec5.mp3","vi|hình tam giác":"./audio/vi_1a52d99d0e.mp3","en|triangle":"./audio/en_97e3c0d59a.mp3","vi|ngôi sao":"./audio/vi_a74ad7150c.mp3","en|star":"./audio/en_7cc936bfe2.mp3","vi|trái tim":"./audio/vi_3c78648e84.mp3","en|heart":"./audio/en_640716fc7c.mp3","vi|hình thoi":"./audio/vi_7412672d2d.mp3","en|diamond":"./audio/en_a9553f8b91.mp3","vi|chữ a, cái áo":"./audio/vi_2567fae647.mp3","vi|chữ a":"./audio/vi_9dfabf0114.mp3","vi|chữ a đâu nhỉ?":"./audio/vi_130b32bc61.mp3","vi|chữ ắ, mặt trăng":"./audio/vi_e3aa7bd762.mp3","vi|chữ ắ":"./audio/vi_df5b8e8e4d.mp3","vi|chữ ắ đâu nhỉ?":"./audio/vi_282ba592b4.mp3","vi|chữ ấ, con gấu":"./audio/vi_03683990eb.mp3","vi|chữ ấ":"./audio/vi_edbc11dc67.mp3","vi|chữ ấ đâu nhỉ?":"./audio/vi_33a56d8629.mp3","vi|chữ bờ, quả bóng":"./audio/vi_1fe88dee96.mp3","vi|chữ bờ":"./audio/vi_0e5b8b6903.mp3","vi|chữ bờ đâu nhỉ?":"./audio/vi_6ca8c8aaa7.mp3","vi|chữ cờ, con cá":"./audio/vi_2de21b1d3f.mp3","vi|chữ cờ":"./audio/vi_ebd588bd48.mp3","vi|chữ cờ đâu nhỉ?":"./audio/vi_1b34652a10.mp3","vi|chữ dờ, con dê":"./audio/vi_abd8720d6d.mp3","vi|chữ dờ":"./audio/vi_d187305f55.mp3","vi|chữ dờ đâu nhỉ?":"./audio/vi_4c30348c9f.mp3","vi|chữ đờ, đồng hồ":"./audio/vi_40b7e25243.mp3","vi|chữ đờ":"./audio/vi_93b1549d5b.mp3","vi|chữ đờ đâu nhỉ?":"./audio/vi_89f8751b1a.mp3","vi|chữ e, em bé":"./audio/vi_7487e122f2.mp3","vi|chữ e":"./audio/vi_95a64b7077.mp3","vi|chữ e đâu nhỉ?":"./audio/vi_45a41bc5d2.mp3","vi|chữ ê, con ếch":"./audio/vi_d72568e8b3.mp3","vi|chữ ê":"./audio/vi_b5b8d57a68.mp3","vi|chữ ê đâu nhỉ?":"./audio/vi_716c4ee35c.mp3","vi|chữ gờ, con gà":"./audio/vi_ce9cac9084.mp3","vi|chữ gờ":"./audio/vi_490c73aae0.mp3","vi|chữ gờ đâu nhỉ?":"./audio/vi_9ff24afdcf.mp3","vi|chữ hờ, bông hoa":"./audio/vi_074b887918.mp3","vi|chữ hờ":"./audio/vi_5f1ba31f64.mp3","vi|chữ hờ đâu nhỉ?":"./audio/vi_e65eff431b.mp3","vi|chữ i ngắn, con vịt":"./audio/vi_44c123f708.mp3","vi|chữ i ngắn":"./audio/vi_df25f1ccff.mp3","vi|chữ i ngắn đâu nhỉ?":"./audio/vi_97315d53ee.mp3","vi|chữ ca, cái kéo":"./audio/vi_27925913f7.mp3","vi|chữ ca":"./audio/vi_4b489dbbd0.mp3","vi|chữ ca đâu nhỉ?":"./audio/vi_c2fac40646.mp3","vi|chữ lờ, chiếc lá":"./audio/vi_f79b877395.mp3","vi|chữ lờ":"./audio/vi_e99be5e240.mp3","vi|chữ lờ đâu nhỉ?":"./audio/vi_78d911d306.mp3","vi|chữ mờ, con mèo":"./audio/vi_79ffd6d8d2.mp3","vi|chữ mờ":"./audio/vi_af3caf7fc2.mp3","vi|chữ mờ đâu nhỉ?":"./audio/vi_56eb2576e5.mp3","vi|chữ nờ, cái nơ":"./audio/vi_a3be2c0774.mp3","vi|chữ nờ":"./audio/vi_17b718ef72.mp3","vi|chữ nờ đâu nhỉ?":"./audio/vi_73485b1678.mp3","vi|chữ o, con ong":"./audio/vi_832d0a05b3.mp3","vi|chữ o":"./audio/vi_a1debdd5fc.mp3","vi|chữ o đâu nhỉ?":"./audio/vi_2075700a9b.mp3","vi|chữ ô, cái ô":"./audio/vi_8af3450cc0.mp3","vi|chữ ô":"./audio/vi_91ef962c09.mp3","vi|chữ ô đâu nhỉ?":"./audio/vi_663b5508fa.mp3","vi|chữ ơ, quả bơ":"./audio/vi_8fe4abfd19.mp3","vi|chữ ơ":"./audio/vi_a62f16aa07.mp3","vi|chữ ơ đâu nhỉ?":"./audio/vi_11495fb484.mp3","vi|chữ pờ, cục pin":"./audio/vi_d772ee8ec7.mp3","vi|chữ pờ":"./audio/vi_b241c25cec.mp3","vi|chữ pờ đâu nhỉ?":"./audio/vi_d5f9704f20.mp3","vi|chữ quờ, hộp quà":"./audio/vi_0424865689.mp3","vi|chữ quờ":"./audio/vi_95eaedf6fb.mp3","vi|chữ quờ đâu nhỉ?":"./audio/vi_b82c845709.mp3","vi|chữ rờ cong lưỡi, con rùa":"./audio/vi_a6653e8e90.mp3","vi|chữ rờ cong lưỡi":"./audio/vi_a4e302f945.mp3","vi|chữ rờ cong lưỡi đâu nhỉ?":"./audio/vi_c27153065e.mp3","vi|chữ sờ nặng, sư tử":"./audio/vi_789b37dc44.mp3","vi|chữ sờ nặng":"./audio/vi_d8085cff7b.mp3","vi|chữ sờ nặng đâu nhỉ?":"./audio/vi_20709d30ff.mp3","vi|chữ tờ, quả táo":"./audio/vi_64f86e6a36.mp3","vi|chữ tờ":"./audio/vi_61e63f43b9.mp3","vi|chữ tờ đâu nhỉ?":"./audio/vi_ded7955b83.mp3","vi|chữ u, quả đu đủ":"./audio/vi_707991aab5.mp3","vi|chữ u":"./audio/vi_1526767b96.mp3","vi|chữ u đâu nhỉ?":"./audio/vi_ac663e8858.mp3","vi|chữ ư, con cừu":"./audio/vi_81fde5a605.mp3","vi|chữ ư":"./audio/vi_c7b914a97e.mp3","vi|chữ ư đâu nhỉ?":"./audio/vi_ebb0109db9.mp3","vi|chữ vờ, con voi":"./audio/vi_7adf45967a.mp3","vi|chữ vờ":"./audio/vi_c1020419d9.mp3","vi|chữ vờ đâu nhỉ?":"./audio/vi_1166350f2d.mp3","vi|chữ xờ nhẹ, xe đạp":"./audio/vi_7d391c806b.mp3","vi|chữ xờ nhẹ":"./audio/vi_53d5e068f7.mp3","vi|chữ xờ nhẹ đâu nhỉ?":"./audio/vi_69c5468bb6.mp3","vi|chữ i dài, y tá":"./audio/vi_415218aec4.mp3","vi|chữ i dài":"./audio/vi_abdcfb4d3b.mp3","vi|chữ i dài đâu nhỉ?":"./audio/vi_a82357d743.mp3","vi|ghép vần từ con cá nhé":"./audio/vi_68db9547f6.mp3","vi|cờ, a, ca, sắc, cá. con cá":"./audio/vi_7a317cd8ed.mp3","vi|ghép vần từ con mèo nhé":"./audio/vi_b95cd89cab.mp3","vi|mờ, eo, meo, huyền, mèo. con mèo":"./audio/vi_7839f974d9.mp3","vi|ghép vần từ ngôi nhà nhé":"./audio/vi_369adbcf5e.mp3","vi|nhờ, a, nha, huyền, nhà. ngôi nhà":"./audio/vi_acc8c9d047.mp3","vi|ghép vần từ con gà nhé":"./audio/vi_6a535bf123.mp3","vi|gờ, a, ga, huyền, gà. con gà":"./audio/vi_5a88b1ec3b.mp3","vi|ghép vần từ con bò nhé":"./audio/vi_a0933ee3bd.mp3","vi|bờ, o, bo, huyền, bò. con bò":"./audio/vi_23e1d4fa1a.mp3","vi|ghép vần từ quyển vở nhé":"./audio/vi_bd240f4945.mp3","vi|vờ, ơ, vơ, hỏi, vở. quyển vở":"./audio/vi_0e72fba706.mp3","vi|ghép vần từ con hổ nhé":"./audio/vi_2cd4fd9f95.mp3","vi|hờ, ô, hô, hỏi, hổ. con hổ":"./audio/vi_5035d7bd02.mp3","vi|ghép vần từ con chó nhé":"./audio/vi_375bd0b79b.mp3","vi|chờ, o, cho, sắc, chó. con chó":"./audio/vi_4846094890.mp3","vi|ghép vần từ quả táo nhé":"./audio/vi_8e0c852252.mp3","vi|tờ, ao, tao, sắc, táo. quả táo":"./audio/vi_aef9d9a546.mp3","vi|ghép vần từ chiếc xe nhé":"./audio/vi_4d072a393f.mp3","vi|xờ, e, xe. chiếc xe":"./audio/vi_bf04f3fc24.mp3","vi|ghép vần từ con thỏ nhé":"./audio/vi_62ce02163f.mp3","vi|thờ, o, tho, hỏi, thỏ. con thỏ":"./audio/vi_433923ccb1.mp3","vi|ghép vần từ con rùa nhé":"./audio/vi_610030e39b.mp3","vi|rờ, ua, rua, huyền, rùa. con rùa":"./audio/vi_32bb06a963.mp3","vi|ghép vần từ con cua nhé":"./audio/vi_4b9ff0e1a1.mp3","vi|cờ, ua, cua. con cua":"./audio/vi_942dc14551.mp3","vi|ghép vần từ chiếc lá nhé":"./audio/vi_01e9f164c3.mp3","vi|lờ, a, la, sắc, lá. chiếc lá":"./audio/vi_d50763080b.mp3","vi|ghép vần từ con ngựa nhé":"./audio/vi_52a8daa280.mp3","vi|ngờ, ưa, ngưa, nặng, ngựa. con ngựa":"./audio/vi_7fe1ed0909.mp3","vi|ghép vần từ cái nơ nhé":"./audio/vi_c8e75e8d11.mp3","vi|nờ, ơ, nơ. cái nơ":"./audio/vi_413480647a.mp3","vi|từ nào viết đúng: con cá?":"./audio/vi_53823af8f1.mp3","vi|con cá, dấu sắc":"./audio/vi_ba416fc52f.mp3","vi|từ nào viết đúng: con mèo?":"./audio/vi_cfb7f09584.mp3","vi|con mèo, dấu huyền":"./audio/vi_eaf68ace03.mp3","vi|từ nào viết đúng: con thỏ?":"./audio/vi_af49105ffc.mp3","vi|con thỏ, dấu hỏi":"./audio/vi_212404cce2.mp3","vi|từ nào viết đúng: con ngựa?":"./audio/vi_b47e26c066.mp3","vi|con ngựa, dấu nặng":"./audio/vi_9d21ff2633.mp3","vi|từ nào viết đúng: cái mũ?":"./audio/vi_eaf22a5356.mp3","vi|cái mũ, dấu ngã":"./audio/vi_dc642e4b80.mp3","vi|từ nào viết đúng: hộp sữa?":"./audio/vi_cc459bd46f.mp3","vi|hộp sữa, dấu ngã":"./audio/vi_7e62643806.mp3","vi|từ nào viết đúng: con gấu?":"./audio/vi_a8ed576255.mp3","vi|con gấu, dấu sắc":"./audio/vi_d5b934a093.mp3","vi|từ nào viết đúng: quả táo?":"./audio/vi_b005f5b490.mp3","vi|quả táo, dấu sắc":"./audio/vi_f5171e55d4.mp3","vi|từ nào viết đúng: quả dừa?":"./audio/vi_842d89b663.mp3","vi|quả dừa, dấu huyền":"./audio/vi_4511b76829.mp3","vi|từ nào viết đúng: quả dứa?":"./audio/vi_1ad3c5582b.mp3","vi|quả dứa, dấu sắc":"./audio/vi_802d7604db.mp3","vi|từ nào viết đúng: con bò?":"./audio/vi_13636c1927.mp3","vi|con bò, dấu huyền":"./audio/vi_6bff365e85.mp3","vi|từ nào viết đúng: con gà?":"./audio/vi_9f0982f813.mp3","vi|con gà, dấu huyền":"./audio/vi_467df4b69d.mp3","vi|từ nào viết đúng: con chó?":"./audio/vi_8593db9376.mp3","vi|con chó, dấu sắc":"./audio/vi_7623ff7b75.mp3","vi|từ nào viết đúng: chùm nho?":"./audio/vi_83322e2392.mp3","vi|chùm nho, không dấu":"./audio/vi_ec903dc5be.mp3","en|where is the letter":"./audio/en_2302374ea2.mp3","vi|tìm chữ cái tiếng anh này nhé":"./audio/vi_e1e24f2346.mp3","en|a":"./audio/en_c1a26ae596.mp3","en|ah ah apple! yum yum":"./audio/en_8d5e394095.mp3","en|b":"./audio/en_d9579cccb2.mp3","en|buh buh ball! bounce bounce":"./audio/en_865b5541bc.mp3","en|c":"./audio/en_6ced7a202e.mp3","en|kuh kuh cat! meow meow":"./audio/en_b1b0a3032a.mp3","en|cat":"./audio/en_df1d5c972d.mp3","vi|con mèo":"./audio/vi_d93bd9f7d7.mp3","en|d":"./audio/en_db050e19de.mp3","en|duh duh dog! woof woof":"./audio/en_6b90f368cf.mp3","en|dog":"./audio/en_c3dd1cc798.mp3","vi|con chó":"./audio/vi_4d35b0f3c5.mp3","en|e":"./audio/en_572cc3922d.mp3","en|eh eh egg! crack, crack":"./audio/en_9548d30e89.mp3","en|egg":"./audio/en_c21b1707ed.mp3","vi|quả trứng":"./audio/vi_78ca8afe1b.mp3","en|f":"./audio/en_6be1ec41d1.mp3","en|fff fish! blub blub":"./audio/en_e12693f585.mp3","en|fish":"./audio/en_f3c6270268.mp3","vi|con cá":"./audio/vi_323b508488.mp3","en|g":"./audio/en_ec6391e6f8.mp3","en|guh guh grapes! so yummy":"./audio/en_76a24feb83.mp3","en|h":"./audio/en_f7532b2b65.mp3","en|huh huh hat! hat on my head":"./audio/en_23a2605d88.mp3","en|i":"./audio/en_876fdff21f.mp3","en|ih ih ice cream! brrr, so cold":"./audio/en_a7a096e1fa.mp3","en|ice cream":"./audio/en_9cf9f6c138.mp3","vi|cây kem":"./audio/vi_62a785498e.mp3","en|j":"./audio/en_3ccbfcbb8d.mp3","en|juh juh juice! glug glug glug":"./audio/en_af07ea88fc.mp3","en|juice":"./audio/en_2f6c522cdc.mp3","vi|nước ép":"./audio/vi_1c226763ab.mp3","en|k":"./audio/en_43ff3a08f0.mp3","en|kuh kuh kite! fly up high":"./audio/en_9869abd3d7.mp3","en|kite":"./audio/en_93f1476004.mp3","vi|con diều":"./audio/vi_97bc5d8e7b.mp3","en|l":"./audio/en_38be7512c0.mp3","en|lll lion! roar":"./audio/en_01ab66053c.mp3","en|lion":"./audio/en_2a7a4c1454.mp3","vi|sư tử":"./audio/vi_200449db5d.mp3","en|m":"./audio/en_ee93b0dd13.mp3","en|mmm moon! good night, moon":"./audio/en_4d5b8fa887.mp3","en|moon":"./audio/en_dc0f12bf8e.mp3","vi|mặt trăng":"./audio/vi_7e23d19e99.mp3","en|n":"./audio/en_b3798ab7bf.mp3","en|nnn nose! beep beep":"./audio/en_5420ad43ba.mp3","en|o":"./audio/en_27935baf88.mp3","en|oh oh orange! so juicy":"./audio/en_cb1067a8ec.mp3","en|p":"./audio/en_0a2361277c.mp3","en|puh puh pig! oink oink":"./audio/en_3e0d58be5c.mp3","en|pig":"./audio/en_e62564550e.mp3","vi|con heo":"./audio/vi_74dcd17970.mp3","en|q":"./audio/en_01219c7a20.mp3","en|kwuh kwuh queen! hello, your majesty":"./audio/en_81310b69a8.mp3","en|queen":"./audio/en_6bd0efdf69.mp3","vi|nữ hoàng":"./audio/vi_500749b4df.mp3","en|r":"./audio/en_dae48b9810.mp3","en|rrr rabbit! hop hop hop":"./audio/en_8c6886aeec.mp3","en|rabbit":"./audio/en_0c264cb9f8.mp3","vi|con thỏ":"./audio/vi_dc26502e65.mp3","en|s":"./audio/en_51c63e5c97.mp3","en|sss sun! shine, shine, shine":"./audio/en_142c5f0a8b.mp3","en|sun":"./audio/en_e53351e494.mp3","vi|mặt trời":"./audio/vi_01cf24b979.mp3","en|t":"./audio/en_51b62d5b08.mp3","en|tuh tuh tree! rustle rustle":"./audio/en_3ab3971406.mp3","en|tree":"./audio/en_c26fdcf0ce.mp3","vi|cái cây":"./audio/vi_f124b29f59.mp3","en|u":"./audio/en_862e1ced55.mp3","en|uh uh umbrella! splash":"./audio/en_2a43f44829.mp3","en|v":"./audio/en_503e3fd22c.mp3","en|vvv violin! la la la":"./audio/en_7935e574a7.mp3","en|violin":"./audio/en_79507146f3.mp3","vi|đàn vi-ô-lông":"./audio/vi_3cff6759a2.mp3","en|w":"./audio/en_3ec4e81ad7.mp3","en|wuh wuh water! splash splash":"./audio/en_e03c260822.mp3","en|water":"./audio/en_fcb29491f4.mp3","vi|nước":"./audio/vi_d68ac98699.mp3","en|x":"./audio/en_c2c86d4199.mp3","en|ks ks fox! fox ends with x":"./audio/en_dca64128bc.mp3","en|fox":"./audio/en_eeb8cfab05.mp3","vi|con cáo":"./audio/vi_75b9d975b3.mp3","en|y":"./audio/en_cd49d3299e.mp3","en|yuh yuh yo-yo! up and down":"./audio/en_b9140dbd69.mp3","en|yo-yo":"./audio/en_3e7394302d.mp3","vi|con quay yo-yo":"./audio/vi_a4542d0143.mp3","en|z":"./audio/en_0d64d84ab9.mp3","en|zzz zebra! zoom zoom":"./audio/en_e4cc02b69d.mp3","en|zebra":"./audio/en_1a0379e4b7.mp3","vi|ngựa vằn":"./audio/vi_cb15743c70.mp3","vi|quả táo đâu nhỉ?":"./audio/vi_adf8c0ec7b.mp3","vi|quả bóng đâu nhỉ?":"./audio/vi_e32a4d256b.mp3","vi|cái cốc đâu nhỉ?":"./audio/vi_3bae93eff9.mp3","vi|quả chuối đâu nhỉ?":"./audio/vi_6e18bdf88f.mp3","en|where is the bread?":"./audio/en_76dae61f92.mp3","en|bread":"./audio/en_33ad2b356e.mp3","vi|bánh mì đâu nhỉ?":"./audio/vi_4a6c1c3cf0.mp3","vi|bánh mì":"./audio/vi_32add1b73f.mp3","en|where is the cake?":"./audio/en_a79b5eb5c0.mp3","en|cake":"./audio/en_ca629d7863.mp3","vi|bánh ngọt đâu nhỉ?":"./audio/vi_d8e56c5896.mp3","vi|bánh ngọt":"./audio/vi_56638001f8.mp3","en|where is the milk?":"./audio/en_be640394aa.mp3","en|milk":"./audio/en_c216c84a26.mp3","vi|hộp sữa đâu nhỉ?":"./audio/vi_0e430af73a.mp3","vi|hộp sữa":"./audio/vi_212f2a56b8.mp3","vi|quả dâu tây đâu nhỉ?":"./audio/vi_d7f212ac3b.mp3","en|where is the red one?":"./audio/en_42d6b8a543.mp3","vi|màu đỏ đâu nhỉ?":"./audio/vi_d378a6f6d3.mp3","en|where is the blue one?":"./audio/en_96e78b710a.mp3","vi|màu xanh dương đâu nhỉ?":"./audio/vi_b36f6a6709.mp3","en|where is the yellow one?":"./audio/en_8fc07679d0.mp3","vi|màu vàng đâu nhỉ?":"./audio/vi_49375c62db.mp3","en|where is the green one?":"./audio/en_3a2fa5b8a8.mp3","vi|màu xanh lá đâu nhỉ?":"./audio/vi_05c940bb4d.mp3","en|where is the purple one?":"./audio/en_c0c787d2c4.mp3","vi|màu tím đâu nhỉ?":"./audio/vi_85e6c5792e.mp3","en|where is the orange one?":"./audio/en_2dcdf34fbb.mp3","vi|màu cam đâu nhỉ?":"./audio/vi_9e89ea6e06.mp3","en|where is the pink one?":"./audio/en_18e8df16b5.mp3","vi|màu hồng đâu nhỉ?":"./audio/vi_77619bbf57.mp3","en|where is the brown one?":"./audio/en_76988e7586.mp3","vi|màu nâu đâu nhỉ?":"./audio/vi_fb4724a98d.mp3","en|where is the circle?":"./audio/en_6866ad88c3.mp3","vi|hình tròn đâu nhỉ?":"./audio/vi_686562e666.mp3","en|where is the square?":"./audio/en_cdcae3a139.mp3","vi|hình vuông đâu nhỉ?":"./audio/vi_d266fb2a14.mp3","en|where is the triangle?":"./audio/en_fa0a1e5bd6.mp3","vi|hình tam giác đâu nhỉ?":"./audio/vi_5fdd62ea9c.mp3","en|where is the star?":"./audio/en_cfbbc9060f.mp3","vi|ngôi sao đâu nhỉ?":"./audio/vi_3a79c0d41f.mp3","en|where is the heart?":"./audio/en_2616b017b6.mp3","vi|trái tim đâu nhỉ?":"./audio/vi_81e66694d6.mp3","en|where is the diamond?":"./audio/en_10a1f8a19f.mp3","vi|hình thoi đâu nhỉ?":"./audio/vi_922f8a9987.mp3","en|1":"./audio/en_5af247669b.mp3","vi|có 1":"./audio/vi_2773a25d82.mp3","en|2":"./audio/en_acc9c12024.mp3","vi|có 2":"./audio/vi_a445b76ce3.mp3","en|3":"./audio/en_a3c44e6069.mp3","vi|có 3":"./audio/vi_d094a87e8c.mp3","en|4":"./audio/en_73bd2ec2a9.mp3","vi|có 4":"./audio/vi_a327978267.mp3","en|5":"./audio/en_19b9acefd5.mp3","vi|có 5":"./audio/vi_c3df74eecd.mp3","en|6":"./audio/en_8f86a6f0f5.mp3","vi|có 6":"./audio/vi_344fab897f.mp3","en|7":"./audio/en_305c91bee5.mp3","vi|có 7":"./audio/vi_6a6825bf24.mp3","en|8":"./audio/en_c2bcef795c.mp3","vi|có 8":"./audio/vi_7814522b41.mp3","en|9":"./audio/en_ddba3136bf.mp3","vi|có 9":"./audio/vi_70bd6616fd.mp3","en|10":"./audio/en_4b53d22192.mp3","vi|có 10":"./audio/vi_c11873a02c.mp3","en|frog":"./audio/en_0cc123dfc2.mp3","vi|con ếch":"./audio/vi_d0f896251d.mp3","en|duck":"./audio/en_be4ac8d440.mp3","vi|con vịt":"./audio/vi_419e8f35a9.mp3","vi|ô tô":"./audio/vi_428ba0d87b.mp3","en|flower":"./audio/en_4e391809a4.mp3","vi|bông hoa":"./audio/vi_bbdc26e321.mp3","vi|sữa":"./audio/vi_bd223cd984.mp3","en|bird":"./audio/en_043e8d6ff5.mp3","vi|con chim":"./audio/vi_621d186d67.mp3","en|house":"./audio/en_dab15eb18e.mp3","vi|ngôi nhà":"./audio/vi_52e2888d31.mp3","en|bear":"./audio/en_d6502fa1e5.mp3","vi|con gấu":"./audio/vi_7b025016cd.mp3","en|hooray":"./audio/en_0f07381ed5.mp3","vi|hoan hô":"./audio/vi_1a553fbcd8.mp3","en|yay":"./audio/en_fbfb1ebd81.mp3","vi|hoan hô bé":"./audio/vi_8d9cd66192.mp3","en|wow":"./audio/en_4f15b358f7.mp3","vi|giỏi quá":"./audio/vi_de548dd6bc.mp3","en|super":"./audio/en_59fad05cb3.mp3","vi|tuyệt vời":"./audio/vi_9fe2922180.mp3","en|awesome":"./audio/en_89198630f3.mp3","vi|siêu quá":"./audio/vi_11af7b208e.mp3","en|great job":"./audio/en_0aa9a1c926.mp3","vi|bé giỏi ghê":"./audio/vi_7b8c20d401.mp3","en|you did it":"./audio/en_c1a2cb02a3.mp3","vi|làm được rồi":"./audio/vi_eb6a9fa38f.mp3","vi|bé giỏi quá":"./audio/vi_92ca286a74.mp3","vi|thử lại nhé":"./audio/vi_f39c3b3bdc.mp3","vi|xin chào bé yêu! cùng học chơi nào":"./audio/vi_f216e30645.mp3","vi|chọn trò chơi bé thích nào":"./audio/vi_b6c35bdfba.mp3","vi|có mấy cái nhỉ? bé đếm nào":"./audio/vi_a63c952a30.mp3","vi|lật 2 thẻ giống nhau nhé":"./audio/vi_5dd640cf7c.mp3","vi|ghép chữ thành từ nhé":"./audio/vi_9193865f51.mp3","vi|đây là gì nhỉ?":"./audio/vi_58c4f3734c.mp3","vi|số tiếp theo là số nào?":"./audio/vi_88982c9e11.mp3","en|yay! you did it":"./audio/en_1eb849d29b.mp3","en|try again":"./audio/en_121ec1c004.mp3","en|hello! let’s play together":"./audio/en_cbd50d36a8.mp3","en|pick a fun game":"./audio/en_cc267ff018.mp3","en|how many? let’s count":"./audio/en_aadf314257.mp3","en|match the pairs":"./audio/en_94bc4ae3ca.mp3","en|spell the word":"./audio/en_b143815e3c.mp3","en|what is this?":"./audio/en_8dcfe2de8c.mp3","en|what comes next?":"./audio/en_91a1516626.mp3"},je=Pe.isNativePlatform(),yn="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA",vt={0:{mp3Rate:1,ttsRate:.78,pauseMs:420,nextDelayMs:740,labelVi:"Chậm êm dịu (1–2 tuổi)",labelEn:"Gentle & slow (Ages 1–2)"},1:{mp3Rate:1,ttsRate:.8,pauseMs:380,nextDelayMs:600,labelVi:"Chậm rõ (2–3 tuổi)",labelEn:"Slow & clear (Ages 2–3)"},2:{mp3Rate:1,ttsRate:.84,pauseMs:340,nextDelayMs:480,labelVi:"Vừa chậm (3–4 tuổi)",labelEn:"Easy pace (Ages 3–4)"},3:{mp3Rate:1,ttsRate:.88,pauseMs:280,nextDelayMs:380,labelVi:"Chậm vừa (5–6 tuổi)",labelEn:"Balanced (Ages 5–6)"},4:{mp3Rate:1,ttsRate:.94,pauseMs:220,nextDelayMs:290,labelVi:"Vừa phải (7–8 tuổi)",labelEn:"Moderate (Ages 7–8)"},5:{mp3Rate:1,ttsRate:.98,pauseMs:170,nextDelayMs:210,labelVi:"Tự nhiên (9–11 tuổi)",labelEn:"Natural (Ages 9–11)"}},kn={dog:"./audio/sfx_dog.mp3",cat:"./audio/sfx_cat.mp3",duck:"./audio/sfx_duck.mp3",chicken:"./audio/sfx_chicken.mp3",cow:"./audio/sfx_cow.mp3",pig:"./audio/sfx_pig.mp3",frog:"./audio/sfx_frog.mp3",sheep:"./audio/sfx_sheep.mp3",lion:"./audio/sfx_lion.mp3",elephant:"./audio/sfx_elephant.mp3",monkey:"./audio/sfx_monkey.mp3",fish:"./audio/sfx_fish.mp3"},xn=80,ke=new Map,pi=new Map;let Hi=null,ie=null,ai=null,le=null,li=!1,si=!1,oi=!1,Ce=null,Le=null,ee=0,vi={},Ye=null,Fe=!1,Gi=new Set,Ve=null,yi=0;function $i(){try{typeof navigator<"u"&&navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}}function _e(e){const i=!!e;Fe!==i&&(Fe=i,Gi.forEach(t=>{try{t(Fe)}catch{}}))}function wn(e){Gi.add(e);try{e(Fe)}catch{}return()=>Gi.delete(e)}function _n(){return{ctxState:ie?ie.state:"uninitialized",webaudioPrimed:li,htmlAudioUnlocked:si,audioBlocked:Fe,cachedBuffers:ke.size,ttsEnabled:!!g.settings.tts,sfxEnabled:!!g.settings.sfx,hasAudioSession:typeof navigator<"u"&&!!navigator.audioSession}}function Mt(e){Hi=typeof e=="number"?e:null}function Ei(){const e=g.settings.speechSpeedMode||"auto";if(e==="very_slow")return{mp3Rate:.95,ttsRate:.72,pauseMs:540,nextDelayMs:740,labelVi:"Rất chậm",labelEn:"Very slow"};if(e==="normal")return{mp3Rate:1.02,ttsRate:.94,pauseMs:190,nextDelayMs:230,labelVi:"Vừa",labelEn:"Normal"};const i=Hi!==null?Hi:g.activeProfile?.preferredAge??0;return vt[i]||vt[0]}function Ji(){$i();try{if(!ie||ie.state==="closed"){const e=window.AudioContext||window.webkitAudioContext;e&&(ie=new e,ai=ie.createGain(),ai.gain.value=1,ai.connect(ie.destination),li=!1,ie.onstatechange=()=>{ie&&ie.state==="running"&&_e(!1)})}ie&&ie.state!=="running"&&ie.resume().catch(()=>{})}catch{}return ie}function Sn(e){if(e)try{const i=e.createBuffer(1,1,22050),t=e.createBufferSource();t.buffer=i,t.connect(e.destination),t.start(0),li=!0}catch{}}function Tt(){if(!le&&typeof Audio<"u"){le=new Audio,le.preload="auto",le.playsInline=!0;try{le.setAttribute("playsinline",""),le.setAttribute("webkit-playsinline","")}catch{}}return le}function $n(){if(si||oi)return;const e=Tt();if(e)try{e.muted=!1,e.src=yn;const i=e.play();i&&typeof i.then=="function"?i.then(()=>{try{oi||(e.pause(),e.currentTime=0)}catch{}si=!0}).catch(()=>{}):si=!0}catch{}}function Ci(e=!1){$i();const i=Ji();if(i&&(!li||i.state!=="running")&&(Sn(i),i.state!=="running"?i.resume().then(()=>{i.state==="running"&&_e(!1)}).catch(()=>{}):_e(!1)),$n(),!je&&typeof window<"u"&&"speechSynthesis"in window)try{window.speechSynthesis.getVoices()}catch{}if(e&&Ve&&yi===ee){const t=Ve;Ve=null,_e(!1),X(t)}}function Li(){$i(),ie&&ie.state!=="running"&&ie.state!=="closed"&&ie.resume().then(()=>{ie&&ie.state==="running"&&_e(!1)}).catch(()=>{})}let gt=!1;function En(){if($i(),gt||typeof window>"u")return;gt=!0;const e=i=>{if(ie&&ie.state==="running"&&li&&si&&!Fe)return;const t=!!(i&&i.target&&i.target.id==="audio-unlock-bar");Ci(t)};window.addEventListener("touchstart",e,{passive:!0,capture:!0}),window.addEventListener("touchend",e,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e,{passive:!0,capture:!0}),window.addEventListener("click",e,{passive:!0,capture:!0}),window.addEventListener("keydown",e,{passive:!0,capture:!0})}function $e(e,i,t,a="sine",n=.14){if(!g.settings.sfx)return;const s=Ji();if(!s)return;const r=()=>{if(!(!g.settings.sfx||s.state!=="running"))try{const l=s.createOscillator(),u=s.createGain(),b=s.currentTime+i;l.type=a,l.frequency.setValueAtTime(e,b),u.gain.setValueAtTime(1e-4,b),u.gain.linearRampToValueAtTime(n,b+.018),u.gain.exponentialRampToValueAtTime(.001,b+t),l.connect(u),u.connect(ai||s.destination),l.start(b),l.stop(b+t+.04)}catch{}};if(s.state==="running")r();else{const l=Date.now();s.resume().then(()=>{Date.now()-l<180&&r()}).catch(()=>{})}}function T(e){g.settings.sfx&&(e==="pop"?($e(880,0,.07,"sine",.12),$e(1320,.045,.08,"sine",.12)):e==="flip"?($e(660,0,.06,"triangle",.11),$e(990,.04,.07,"triangle",.11)):e==="good"?[523,659,784,1047,1319].forEach((i,t)=>$e(i,t*.07,.19,"triangle",.13)):e==="bad"?($e(330,0,.14,"sine",.1),$e(262,.13,.2,"sine",.1)):e==="sticker"?[587,740,880,1175,1480].forEach((i,t)=>$e(i,t*.08,.22,"triangle",.13)):e==="win"&&[523,659,784,659,784,1047,988,1047,1319].forEach((i,t)=>$e(i,t*.095,.24,"triangle",.12)))}const Cn=["số không","số một","số hai","số ba","số bốn","số năm","số sáu","số bảy","số tám","số chín","số mười"];function Ln(e,i){if(!e||!i)return null;const t=i.slice(0,2).toLowerCase(),a=String(e).trim().toLowerCase().replace(/[!.,]+$/g,"");if(ui[`${t}|${a}`])return ui[`${t}|${a}`];if(t==="vi"&&/^\d+$/.test(a)){const n=parseInt(a,10);if(n>=0&&n<=10)return ui[`vi|${Cn[n]}`]||null}return t==="en"&&a==="0"?ui["en|zero"]:null}function Ge(e){if(e){if(_e(!1),Ve=null,Le){const i=Le;Le=null,i()}if(le)try{le.pause()}catch{}if(je)Ke.stop().catch(()=>{});else if(typeof window<"u"&&"speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}else{if(le)try{le.muted=!1}catch{}Ci(!1)}}function et(){if(Ce){const e=Ce;Ce=null,e()}if(oi=!1,le)try{le.pause(),le.onended=null,le.onerror=null,le.onloadedmetadata=null,le.onplay=null}catch{}}function Fi(e,i){return new Promise(t=>{if(e<=0||i!==ee){t();return}setTimeout(t,e)})}function Vn(e,i){return new Promise((t,a)=>{try{const n=i.slice(0);let s=!1;const r=b=>{s||(s=!0,t(b))},l=b=>{s||(s=!0,a(b||new Error("decodeAudioData failed")))},u=e.decodeAudioData(n,r,l);u&&typeof u.then=="function"&&u.then(r,l)}catch(n){a(n)}})}function Mn(e,i){if(ke.has(e))ke.delete(e);else if(ke.size>=xn){const t=ke.keys().next().value;t&&ke.delete(t)}ke.set(e,i)}async function Tn(e,i){if(ke.has(e)){const a=ke.get(e);return ke.delete(e),ke.set(e,a),a}if(pi.has(e))return pi.get(e);const t=(async()=>{const a=await fetch(e,{cache:"default"});if(!a.ok)throw new Error(`HTTP ${a.status}`);if((a.headers.get("content-type")||"").toLowerCase().includes("text/html"))throw new Error("Unexpected HTML response for audio");const s=await a.arrayBuffer();if(!s||s.byteLength<256)throw new Error("Empty audio payload");const r=await Vn(i,s);return Mn(e,r),r})().finally(()=>{pi.delete(e)});return pi.set(e,t),t}async function yt(e,i=260){if(!e)return!1;if(e.state==="running")return!0;try{await Promise.race([e.resume().catch(()=>{}),new Promise(t=>setTimeout(t,i))])}catch{}return e.state==="running"}function An(e,i,t){return new Promise(a=>{if(i!==ee){a("aborted");return}const n=Ji();if(!n||typeof fetch!="function"){a("fallback");return}let s=!1,r=null,l=null,u=null;const b=()=>{if(clearTimeout(u),r){try{r.onended=null,r.stop()}catch{}try{r.disconnect()}catch{}r=null}if(l){try{l.disconnect()}catch{}l=null}Ce===p&&(Ce=null),Le===h&&(Le=null)},x=C=>{s||(s=!0,b(),a(C))},p=()=>x("aborted"),h=()=>x("ok");Ce=p,Le=h,u=setTimeout(()=>x("ok"),14e3),(async()=>{try{const C=await yt(n,260);if(s||i!==ee){x("aborted");return}if(!C){x("blocked");return}const d=await Tn(e,n);if(s||i!==ee){x("aborted");return}if(n.state!=="running"){const P=await yt(n,200);if(s||i!==ee){x("aborted");return}if(!P){x("blocked");return}}const A=n.createBufferSource(),L=n.createGain();A.buffer=d,A.playbackRate.value=t,L.gain.value=1,A.connect(L),L.connect(ai||n.destination),r=A,l=L,clearTimeout(u);const B=Math.max(2500,Math.ceil(d.duration/Math.max(.5,t)*1e3)+1500);u=setTimeout(()=>x("ok"),B),A.onended=()=>x("ok"),A.start(0),_e(!1)}catch{x("fallback")}})()})}function qn(e,i,t){return new Promise(a=>{if(i!==ee){a("aborted");return}const n=Tt();if(!n){a("fallback");return}let s=!1;const r=()=>{clearTimeout(x),oi=!1,n.onended=null,n.onerror=null,n.onloadedmetadata=null,n.onplay=null,Ce===u&&(Ce=null),Le===b&&(Le=null)},l=h=>{s||(s=!0,r(),a(h))},u=()=>{try{n.pause()}catch{}l("aborted")},b=()=>{try{n.pause()}catch{}l("ok")};Ce=u,Le=b,oi=!0;const x=setTimeout(()=>l("ok"),12e3),p=()=>{try{"preservesPitch"in n&&(n.preservesPitch=!0),"mozPreservesPitch"in n&&(n.mozPreservesPitch=!0),"webkitPreservesPitch"in n&&(n.webkitPreservesPitch=!0),n.defaultPlaybackRate=t,n.playbackRate=t}catch{}};try{n.pause(),n.muted=!1,n.volume=1,p(),n.onloadedmetadata=p,n.onplay=()=>{p(),_e(!1)},n.onended=()=>l("ok"),n.onerror=()=>l("fallback"),n.src=e,n.load(),p();const h=n.play();h&&typeof h.catch=="function"&&h.catch(C=>{C&&C.name==="NotAllowedError"?l("blocked"):l("fallback")})}catch{l("fallback")}})}async function kt(e,i,t=!1){const a=t?1:Ei().mp3Rate,n=await An(e,i,a);if(n==="ok"||n==="aborted"||i!==ee)return n;const s=await qn(e,i,a);return s==="ok"||s==="aborted"||i!==ee?s:n==="blocked"||s==="blocked"?"blocked":"fallback"}async function Bn(e){if(je)try{if(!Ye){const t=(await Ke.getSupportedVoices())?.voices||[];Ye={};const a=(n,s)=>{const r=t.map((u,b)=>({v:u,idx:b})).filter(({v:u})=>(u.lang||"").replace("_","-").toLowerCase().startsWith(n));return r.length?(r.find(({v:u})=>s.test(u.name||""))||r[0]).idx:void 0};Ye.en=a("en",/samantha|ava|allison|nicky|karen|siri/i),Ye.vi=a("vi",/linh|mai|siri/i)}return Ye[e.slice(0,2)]}catch{return}}function Pn(e){const i=e.slice(0,2);if(vi[i]!==void 0)return vi[i];let t=null;try{const a=window.speechSynthesis.getVoices().filter(n=>(n.lang||"").replace("_","-").toLowerCase().startsWith(i));t=a.find(n=>/hoaimy|linh|mai|an|female|samantha|aria|jenny|zira|google/i.test(n.name))||a[0]||null}catch{t=null}return t&&(vi[i]=t),t}if(!je&&typeof window<"u"&&"speechSynthesis"in window)try{window.speechSynthesis.onvoiceschanged=()=>{vi={}}}catch{}function se(){if(ee++,Ve=null,et(),je)Ke.stop().catch(()=>{});else if(typeof window<"u"&&"speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}function Nn(e,i,t){return new Promise(a=>{if(t!==ee){a();return}const{ttsRate:n}=Ei(),s=Math.min(8500,Math.max(2600,e.length*185));let r=!1;const l=()=>{r||(r=!0,clearTimeout(u),a())},u=setTimeout(l,s);if(je){Bn(i).then(x=>{if(t!==ee){l();return}const p={text:e,lang:i,rate:n,pitch:1,volume:1,category:"playback",queueStrategy:Ri.Flush};return x!==void 0&&(p.voice=x),Ke.speak(p)}).then(l).catch(l);return}if(typeof window>"u"||!("speechSynthesis"in window)){clearTimeout(u),setTimeout(a,350);return}const b=Pn(i);if(i.startsWith("vi")&&!b){clearTimeout(u),setTimeout(a,450);return}setTimeout(()=>{if(t!==ee){l();return}try{const x=new SpeechSynthesisUtterance(e);x.lang=i,x.rate=n,x.pitch=1,b&&(x.voice=b),x.onend=l,x.onerror=l,window.speechSynthesis.speak(x)}catch{l()}},55)})}async function Qi(e,i,t){if(t!==ee)return"aborted";if(!e)return await Fi(200,t),"ok";if(i==="sfx"&&String(e).startsWith("__sfx:")){if(!g.settings.sfx)return"ok";const n=String(e).slice(6),s=kn[n];return s?kt(s,t,!0):"ok"}if(!g.settings.tts)return await Fi(280,t),"ok";const a=Ln(e,i);if(a){const n=await kt(a,t,!1);if(n==="ok"||n==="aborted"||n==="blocked"||t!==ee)return n}return await Nn(e,i,t),"ok"}function xt(e,i="en-US"){const t=++ee;if(et(),je)Ke.stop().catch(()=>{}).finally(()=>{t===ee&&Qi(e,i,t).then(a=>{a==="blocked"&&t===ee&&(g.settings.tts||g.settings.sfx)&&(Ve=[[e,i]],yi=t,_e(!0))})});else{try{window.speechSynthesis?.cancel()}catch{}Qi(e,i,t).then(a=>{a==="blocked"&&t===ee&&(g.settings.tts||g.settings.sfx)&&(Ve=[[e,i]],yi=t,_e(!0))})}}function X(e,i){const t=++ee;if(Ve=null,et(),je)Ke.stop().catch(()=>{});else try{window.speechSynthesis?.cancel()}catch{}(async()=>{const{pauseMs:a}=Ei();for(let n=0;n<e.length;n++){if(t!==ee)return;const[s,r]=e[n],l=await Qi(s,r,t);if(t!==ee)return;if(l==="blocked"){(g.settings.tts||g.settings.sfx)&&(Ve=e,yi=t,_e(!0));break}n<e.length-1&&await Fi(r==="sfx"?220:a,t)}t===ee&&typeof i=="function"&&i()})()}function jn(e="vi"){Ci(!1),T("good"),X(e==="en"?[["Hello! Let’s play together!","en-US"]]:[["Xin chào bé yêu! Cùng học chơi nào!","vi-VN"]])}typeof window<"u"&&(window.__gauAudioDiag=_n);var Wi;(function(e){e.Heavy="HEAVY",e.Medium="MEDIUM",e.Light="LIGHT"})(Wi||(Wi={}));var ki;(function(e){e.Success="SUCCESS",e.Warning="WARNING",e.Error="ERROR"})(ki||(ki={}));const it=Ne("Haptics",{web:()=>Si(()=>import("./web-0z6fBHD5.js"),[],import.meta.url).then(e=>new e.HapticsWeb)}),In=Pe.isNativePlatform();function tt(){return In&&g.settings.haptics}async function N(){if(tt())try{await it.impact({style:Wi.Light})}catch{}}async function xe(){if(tt())try{await it.notification({type:ki.Success})}catch{}}async function Vi(){if(tt())try{await it.notification({type:ki.Warning})}catch{}}const Ie=`
  <svg class="scene-hills" viewBox="0 0 1440 360" preserveAspectRatio="none" aria-hidden="true">
    <path class="hill-back" d="M0,170 C240,70 520,220 820,130 C1080,55 1290,140 1440,110 L1440,360 L0,360 Z"/>
    <path class="hill-front" d="M0,220 C310,130 620,270 980,175 C1190,120 1350,185 1440,165 L1440,360 L0,360 Z"/>
  </svg>
`,wt={home:`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <div class="cloud c3"></div>
    <span class="float-prop p1">✨</span>
    <span class="float-prop p2">🦋</span>
    <span class="float-prop p3">🌸</span>
    <span class="float-prop p4">⭐</span>
    ${Ie}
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
    ${Ie}
  `,"age-1":`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <div class="cloud c3"></div>
    <span class="float-prop p1">🍬</span>
    <span class="float-prop p2">🧸</span>
    <span class="float-prop p3">🌟</span>
    <span class="float-prop p4">🍭</span>
    ${Ie}
  `,"age-2":`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <span class="float-prop p1">🎈</span>
    <span class="float-prop p2">🎨</span>
    <span class="float-prop p3">🫧</span>
    <span class="float-prop p4">🎈</span>
    ${Ie}
  `,"age-3":`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <div class="cloud c3"></div>
    <span class="float-prop p1">✏️</span>
    <span class="float-prop p2">✈️</span>
    <span class="float-prop p3">📚</span>
    <span class="float-prop p4">⭐</span>
    ${Ie}
  `,"age-4":`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <span class="float-prop p1">🎈</span>
    <span class="float-prop p2">🧭</span>
    <span class="float-prop p3">⚡</span>
    <span class="float-prop p4">✨</span>
    ${Ie}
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
    ${Ie}
  `};let At="home";function On(){return At}function qt(e){const i=typeof e=="number"?`age-${e}`:"home";if(At=i,typeof document<"u"){document.body.dataset.world=i;const t=document.getElementById("world-scene");t&&t.dataset.rendered!==i&&(t.dataset.rendered=i,t.innerHTML=wt[i]||wt.home)}}const zi=[{id:"crown",slot:"hat",emoji:"👑",vi:"Vương miện vàng",en:"Golden Crown",cost:4,svg:`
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
    `}];function Un(){const e=g.activeProfile?.equipped||{},i=[e.neck,e.face,e.hat].filter(Boolean);if(!i.length)return{hasCustomHat:!1,hasCustomNeck:!1,svg:""};const t=new Map(zi.map(n=>[n.id,n])),a=i.map(n=>t.get(n)?.svg||"").join("");return{hasCustomHat:!!e.hat,hasCustomNeck:!!e.neck,svg:a}}function Dn(e){switch(e){case"age-0":return`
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
      `}}function Me(e="happy",i="md",t=null){const a=t||On(),n=i==="sm"?"bear sm":i==="lg"?"bear lg":"bear";let s=`
    <circle cx="55" cy="68" r="6.5" fill="#3a2a1e"/>
    <circle cx="95" cy="68" r="6.5" fill="#3a2a1e"/>
    <circle cx="57" cy="66" r="2.2" fill="#fff"/>
    <circle cx="97" cy="66" r="2.2" fill="#fff"/>
  `,r='<path d="M64 98 q11 10 22 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>',l=`
    <ellipse cx="43" cy="84" rx="7.5" ry="4.8" fill="#f58b7c" opacity="0.6"/>
    <ellipse cx="107" cy="84" rx="7.5" ry="4.8" fill="#f58b7c" opacity="0.6"/>
  `,u="";e==="cheer"?(s=`
      <path d="M47 68 q8 -10 16 0" stroke="#3a2a1e" stroke-width="4.2" fill="none" stroke-linecap="round"/>
      <path d="M87 68 q8 -10 16 0" stroke="#3a2a1e" stroke-width="4.2" fill="none" stroke-linecap="round"/>
    `,r='<path d="M62 96 q13 15 26 0 Z" fill="#e8503a" stroke="#3a2a1e" stroke-width="3" stroke-linejoin="round"/>',u=`
      <text x="8" y="34" font-size="18">✨</text>
      <text x="124" y="34" font-size="18">✨</text>
    `):e==="think"?r='<path d="M67 101 q8 -4 16 0" stroke="#3a2a1e" stroke-width="3.6" fill="none" stroke-linecap="round"/>':e==="sleep"&&(s=`
      <path d="M47 70 q8 7 16 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>
      <path d="M87 70 q8 7 16 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>
    `,r='<circle cx="75" cy="100" r="4" fill="#3a2a1e" opacity="0.7"/>',u='<text x="114" y="28" font-size="18" font-weight="800" fill="#ffd24a">Zzz</text>');const b=Un(),x=b.hasCustomHat||b.hasCustomNeck?"":Dn(a);return`
    <svg class="${n}" data-bear="1" viewBox="0 0 150 150" role="img" aria-label="Chú gấu thân thiện">
      <circle cx="38" cy="38" r="21" fill="#b9783f"/>
      <circle cx="112" cy="38" r="21" fill="#b9783f"/>
      <circle cx="38" cy="38" r="11" fill="#ecc092"/>
      <circle cx="112" cy="38" r="11" fill="#ecc092"/>
      <circle cx="75" cy="80" r="52" fill="#b9783f"/>
      <ellipse cx="75" cy="96" rx="26" ry="20" fill="#ecc092"/>
      ${l}
      ${s}
      <ellipse cx="75" cy="87" rx="8.5" ry="6.2" fill="#3a2a1e"/>
      <ellipse cx="73" cy="85" rx="2.2" ry="1.4" fill="#fff" opacity="0.65"/>
      ${r}
      ${x}
      ${b.svg}
      ${u}
    </svg>
  `}function we(e,i){const t=e.querySelector('[data-bear="1"]');t&&(t.classList.remove("dance","tilt"),t.getBoundingClientRect(),t.classList.add(i))}function Rn(e,i){se(),g.markStickersSeen();const t=g.activeProfile,a=new Set(t.unlockedStickers||["welcome_bear"]),n=He.filter(u=>a.has(u.id)).length,s=G(),r=ne(),l=Be("Sticker Book!",`Sổ Sticker của ${t.name} (${n}/${He.length})`);e.innerHTML=`
    <section class="sticker-screen">
      <div class="sticker-hero">
        ${Me("cheer","sm")}
        <div class="say">
          <div class="en">${Xe(s==="en"?r.stickerOf(t.name,n,He.length):l.primary)}</div>
          ${l.secondary?`<div class="vi">${Xe(l.secondary)}</div>`:""}
        </div>
      </div>

      <div class="summary-strip">
        <div class="stat-chip"><strong>⭐ ${t.stars||0}</strong><span>${r.statStars}</span></div>
        <div class="stat-chip"><strong>🎮 ${t.gamesPlayed||0}</strong><span>${r.statGames}</span></div>
        <div class="stat-chip"><strong>🔥 ${t.streakDays||1}</strong><span>${r.statStreak}</span></div>
      </div>

      <div class="sticker-grid" id="sticker-grid">
        ${He.map(u=>{const b=a.has(u.id),x=s==="en"?u.en:u.vi,p=b?s==="both"?u.en:s==="en"?"Unlocked":"Đã mở":s==="en"?u.ruleEn:u.rule;return`
            <button class="sticker-card ${b?"unlocked":"locked"}" data-sid="${u.id}" aria-label="${Xe(x)}">
              <div class="sticker-emoji">${b?u.emoji:"🔒"}</div>
              <div class="sticker-name">${b?Xe(x):r.lockedLabel}</div>
              <div class="sticker-rule">${Xe(p)}</div>
            </button>
          `}).join("")}
      </div>

      <button class="big alt" id="sticker-back">${r.backToPlay}</button>
    </section>
  `,e.querySelectorAll(".sticker-card").forEach(u=>{u.addEventListener("click",()=>{const b=He.find(x=>x.id===u.dataset.sid);b&&(N(),a.has(b.id)?(T("sticker"),u.classList.remove("pop-anim"),u.getBoundingClientRect(),u.classList.add("pop-anim"),X(me([[b.en+"!","en-US"],[b.vi,"vi-VN"]]))):(T("pop"),X(s==="en"?[[b.ruleEn,"en-US"]]:[[b.rule,"vi-VN"]])))})}),e.querySelector("#sticker-back").addEventListener("click",()=>{T("pop"),N(),i()})}function Xe(e){return String(e).replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i])}function Hn(e,{onBack:i,onCelebrate:t,onToast:a}){se();function n(){const s=G(),r=ne(),l=g.activeProfile,u=g.getAvailableStars(),b=new Set(l.ownedAccessories||[]),x=l.equipped||{},p=s==="en"?"Bear’s Wardrobe":"Tủ đồ của bạn Gấu",h=s==="en"?`Spend earned stars to dress up Bear! (${u} ⭐ available)`:`Bé dùng sao kiếm được để hóa trang cho bạn Gấu nhé! (Còn ${u} ⭐ để đổi)`;e.innerHTML=`
      <section class="wardrobe-screen">
        <div class="topic-hub-head">
          <button type="button" class="topic-circle-back" id="wb-back" aria-label="${r.backToPlay}">⬅</button>
          <div class="topic-banner-pill">
            <span class="banner-star">★</span>
            <span>🐻 ${p.toUpperCase()}</span>
            <span class="banner-star">★</span>
          </div>
        </div>

        <div class="wardrobe-preview">
          ${Me("cheer","lg","home")}
          <div class="say">
            <div class="en">⭐ ${u} ${s==="en"?"stars to spend":"sao để đổi quà"}</div>
            <div class="vi">${h}</div>
          </div>
        </div>

        <div class="wardrobe-grid">
          ${zi.map(C=>{const d=b.has(C.id),A=x[C.slot]===C.id,L=u>=C.cost,B=A?s==="en"?"✓ Wearing":"✓ Đang đội":d?s==="en"?"Put on":"Mặc ngay":`⭐ ${C.cost}`;return`
              <button
                type="button"
                class="wardrobe-card ${A?"equipped":d?"owned":L?"can-buy":"locked"}"
                data-acc="${C.id}"
              >
                <span class="wb-emo">${C.emoji}</span>
                <strong class="wb-name">${s==="en"?C.en:C.vi}</strong>
                <span class="wb-btn">${B}</span>
              </button>
            `}).join("")}
        </div>

        <button class="big alt" id="wb-back-bottom">${r.backToPlay}</button>
      </section>
    `,e.querySelector("#wb-back").addEventListener("click",()=>{N(),T("pop"),i()}),e.querySelector("#wb-back-bottom").addEventListener("click",()=>{N(),T("pop"),i()}),e.querySelectorAll("[data-acc]").forEach(C=>{C.addEventListener("click",()=>{const d=zi.find(L=>L.id===C.dataset.acc);if(!d)return;if((g.activeProfile.ownedAccessories||[]).includes(d.id)){g.toggleAccessory(d),N(),T("pop"),n(),we(e,"dance");return}if(g.buyAccessory(d))xe(),T("sticker"),typeof t=="function"&&t(),typeof a=="function"&&a(s==="en"?`🎉 Bear got a new ${d.en}!`:`🎉 Bạn Gấu vừa nhận ${d.emoji} ${d.vi}!`),n(),we(e,"dance");else{Vi(),T("bad");const L=d.cost-g.getAvailableStars();typeof a=="function"&&a(s==="en"?`Play more to earn ${L} more ⭐!`:`Bé chơi thêm để kiếm ${L} ⭐ nữa nhé!`)}})})}n()}const Gn="20/12/2026",Fn=`
  <div class="privacy-doc">
    <h4>Tiếng Việt</h4>
    <p><strong>Cập nhật lần cuối:</strong> ${Gn}</p>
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
`,Ni={fruits:{vi:"Hoa quả",en:"Fruits"},vehicles:{vi:"Phương tiện",en:"Vehicles"},flowers:{vi:"Loài hoa",en:"Flowers"},items:{vi:"Đồ dùng",en:"Everyday Items"},body:{vi:"Cơ thể bé",en:"Body Parts"},family:{vi:"Gia đình",en:"Family"},numbers:{vi:"Số học",en:"Numbers"},colors:{vi:"Màu sắc",en:"Colors"},shapes:{vi:"Hình học",en:"Shapes"}};function Qn(e,i){const t=nn[e];if(t)return i==="en"?t.skillEn:t.skill;if(e.startsWith("trace"))return i==="en"?"Tracing":"Tập tô nét";const a=/^deck_([a-z]+)_/.exec(e);return a&&Ni[a[1]]?i==="en"?Ni[a[1]].en:Ni[a[1]].vi:i==="en"?"Topics":"Chủ đề"}function ji(e){return String(e).replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i])}function Wn(){const e=Math.floor(Math.random()*3);if(e===0){const a=6+Math.floor(Math.random()*4),n=4+Math.floor(Math.random()*5);return{text:`${a} × ${n} = ?`,answer:a*n}}if(e===1){const a=15+Math.floor(Math.random()*14),n=12+Math.floor(Math.random()*13);return{text:`${a} + ${n} = ?`,answer:a+n}}const i=32+Math.floor(Math.random()*18),t=13+Math.floor(Math.random()*12);return{text:`${i} − ${t} = ?`,answer:i-t}}function _t(e){const i=ne();if(e===null)return i.unlimited;const t=Math.ceil(e/1e3),a=Math.floor(t/60),n=t%60;return i.fmtRemain(a,n)}function zn({overlayEl:e,onThemeChange:i,onLanguageChange:t,onProfileSwitched:a,onUnlocked:n}){let s="profiles",r=null;function l(){r&&(clearInterval(r),r=null)}function u(){if(l(),g.settings.timerLocked){C();return}e.hidden=!0,e.innerHTML=""}function b(d){se(),l();const A=Wn(),L=ne();let B="";e.hidden=!1,e.innerHTML=`
      <div class="modal-box gate-box">
        <div class="modal-head">
          <h2>${L.gateTitle}</h2>
          ${g.settings.timerLocked?"":`<button class="close-x" id="gate-close" aria-label="${L.closeAria}">✕</button>`}
        </div>
        <p class="muted">${L.gateDesc}</p>
        <div class="gate-question">${A.text}</div>
        <div class="gate-display" id="gate-val" aria-live="polite">_</div>
        <div class="gate-msg" id="gate-err" aria-live="assertive"></div>
        <div class="numpad">
          ${[1,2,3,4,5,6,7,8,9,"C",0,"OK"].map(W=>`<button class="pad-btn ${W==="OK"?"ok":W==="C"?"clear":""}" data-k="${W}">${W}</button>`).join("")}
        </div>
      </div>
    `;const P=e.querySelector("#gate-val"),U=e.querySelector("#gate-err"),Z=e.querySelector("#gate-close");Z&&Z.addEventListener("click",()=>{T("pop"),u()});const Q=()=>{parseInt(B,10)===A.answer?(xe(),T("pop"),d()):(Vi(),T("bad"),B="",P.textContent="_",U.textContent=L.gateWrong)};e.querySelectorAll(".pad-btn").forEach(W=>{W.addEventListener("click",()=>{const E=W.dataset.k;N(),U.textContent="",E==="C"?(B=B.slice(0,-1),P.textContent=B||"_"):E==="OK"?Q():B.length<3&&(B+=E,P.textContent=B)})})}function x(){se(),l();const d=G(),A=ne();e.hidden=!1,e.innerHTML=`
      <div class="modal-box">
        <div class="modal-head">
          <h2>🌐 ${A.chooseLang}</h2>
          <button class="close-x" id="lang-close" aria-label="${A.closeAria}">✕</button>
        </div>
        <div class="lang-modal-list">
          ${ci.map(L=>{const B=L.id==="vi"?d==="en"?"Vietnamese UI & voice":"Giao diện & giọng đọc Tiếng Việt":L.id==="en"?"Full English UI & voice":d==="en"?"Bilingual English + Vietnamese":"Hiển thị & đọc cả Tiếng Anh + Tiếng Việt";return`
              <button class="lang-modal-opt ${d===L.id?"active":""}" data-pick-lang="${L.id}">
                <span>${L.flag} ${L.label}<small style="display:block;font-size:12.5px;font-weight:600;opacity:.75">${B}</small></span>
                <span>${d===L.id?"✓":""}</span>
              </button>
            `}).join("")}
        </div>
      </div>
    `,e.querySelector("#lang-close").addEventListener("click",()=>{T("pop"),u()}),e.querySelectorAll("[data-pick-lang]").forEach(L=>{L.addEventListener("click",()=>{const B=L.dataset.pickLang;N(),T("pop"),g.updateSettings({language:B}),u(),t&&t(B)})})}function p(){l(),e.hidden=!1,h()}function h(){l();const d=ne(),A=G(),L=g.activeProfile,B=g.settings,P=L.totalQuestions>0?Math.round(L.totalCorrectFirst/L.totalQuestions*100):0,U=Math.max(1,Math.round((L.playSeconds||0)/60)),Z={};Object.entries(L.gameStats||{}).forEach(([E,y])=>{const V=Qn(E,A);Z[V]||(Z[V]={c:0,t:0,plays:0}),Z[V].c+=y.totalCorrect||0,Z[V].t+=y.totalQuestions||0,Z[V].plays+=y.plays||0});const Q=Object.entries(Z).sort((E,y)=>y[1].plays-E[1].plays).slice(0,5);let W="";if(s==="profiles")W=`
        <div class="dash-section">
          <div class="profile-list">
            ${g.profiles.map(E=>{const y=ni.find(S=>S.id===E.avatar)||ni[0],V=E.id===L.id;return`
                  <div class="profile-row ${V?"active":""}">
                    <button class="profile-select" data-pid="${E.id}">
                      <span class="av">${y.emoji}</span>
                      <span class="p-info">
                        <strong>${ji(E.name)}</strong>
                        <small>⭐ ${E.stars||0} · ${E.gamesPlayed||0} ${d.gamesShort}</small>
                      </span>
                      ${V?`<span class="pill-tag">${d.activeTag}</span>`:""}
                    </button>
                    ${g.profiles.length>1?`<button class="mini-del" data-del="${E.id}" aria-label="Delete">🗑️</button>`:""}
                  </div>
                `}).join("")}
          </div>

          ${g.profiles.length<4?`
            <div class="add-profile-box">
              <div class="field-row">
                <input id="new-name" type="text" maxlength="16" placeholder="${d.namePlaceholder}" />
                <button class="btn-sm primary" id="add-profile-btn">${d.addKid}</button>
              </div>
              <div class="avatar-picker" id="av-picker">
                ${ni.map((E,y)=>`<button type="button" class="av-opt ${y===1?"selected":""}" data-av="${E.id}" title="${E.label}">${E.emoji}</button>`).join("")}
              </div>
            </div>
          `:`<p class="muted small">${d.maxProfiles}</p>`}

          <div class="stats-panel">
            <h3>${d.progressOf(ji(L.name))}</h3>
            <div class="stats-mini-grid">
              <div><strong>${L.gamesPlayed||0}</strong><span>${d.statDone}</span></div>
              <div><strong>${P}%</strong><span>${d.statAcc}</span></div>
              <div><strong>${U}m</strong><span>${d.statTime}</span></div>
            </div>
            ${Q.length?`<div class="skill-bars">
                    ${Q.map(([E,y])=>{const V=y.t>0?Math.round(y.c/y.t*100):100;return`<div class="skill-row"><span>${E} (${y.plays})</span><div class="bar"><i style="width:${V}%"></i></div><b>${V}%</b></div>`}).join("")}
                  </div>`:`<p class="muted small">${d.noStatsYet}</p>`}
            ${(()=>{const E=g.getWeakSummary(6),y=A==="en"?"📌 Recommended review (auto-repeated in games)":"📌 Bé cần ôn thêm (app tự lặp lại nhẹ nhàng)";return E.length?`
                <div class="weak-box">
                  <div class="weak-title">${y}</div>
                  <div class="weak-chips">
                    ${E.map(V=>`<span class="weak-chip">${ji(A==="en"?V.labelEn||V.labelVi:V.labelVi||V.labelEn)}</span>`).join("")}
                  </div>
                </div>
              `:`<p class="muted small" style="margin-top:8px">${A==="en"?"🌟 Great job! No tricky items right now.":"🌟 Bé đang nắm rất chắc, chưa có mục nào hay nhầm!"}</p>`})()}
            <button class="btn-sm danger-outline" id="reset-progress-btn">${d.resetBtn}</button>
          </div>
        </div>
      `;else if(s==="timer"){const E=g.getRemainingTimerMs();W=`
        <div class="dash-section">
          <p class="muted">${d.timerDesc}</p>
          <div class="timer-status-card">
            <span>${d.timerRemainLabel}</span>
            <strong id="timer-remaining">${_t(E)}</strong>
          </div>
          <div class="timer-grid">
            ${[5,10,15,30,0].map(y=>`<button class="timer-opt ${B.timerLimitMinutes===y&&!B.timerLocked?"active":""}" data-m="${y}">${y===0?d.unlimited:d.minutes(y)}</button>`).join("")}
          </div>
          ${B.timerLocked?`<button class="big" id="unlock-now">${d.unlockNow}</button>`:""}
        </div>
      `}else W=`
        <div class="dash-section">
          <div class="seg-group">
            <span>🌐 ${d.setLanguage}</span>
            <div class="seg-btns">
              ${ci.map(E=>`<button class="seg-btn ${A===E.id?"active":""}" data-lang="${E.id}">${E.flag} ${E.label}</button>`).join("")}
            </div>
          </div>

          <div class="toggle-list">
            <label class="toggle-row">
              <span>${d.setTts}</span>
              <input type="checkbox" id="set-tts" ${B.tts?"checked":""} />
            </label>
            <label class="toggle-row">
              <span>${d.setSfx}</span>
              <input type="checkbox" id="set-sfx" ${B.sfx?"checked":""} />
            </label>
            <label class="toggle-row">
              <span>${d.setHaptics}</span>
              <input type="checkbox" id="set-haptics" ${B.haptics?"checked":""} />
            </label>
          </div>

          <button class="btn-sm alt-test-btn" id="test-sound-btn" type="button">
            ${A==="en"?"🔊 Test Speaker & Voice":"🔊 Kiểm tra loa & giọng đọc"}
          </button>

          <div class="seg-group">
            <span>${d.setRate}</span>
            <div class="seg-btns">
              <button class="seg-btn ${(B.speechSpeedMode||"auto")==="auto"?"active":""}" data-speed="auto">${d.rateAuto}</button>
              <button class="seg-btn ${B.speechSpeedMode==="very_slow"?"active":""}" data-speed="very_slow">${d.rateSlow}</button>
              <button class="seg-btn ${B.speechSpeedMode==="normal"?"active":""}" data-speed="normal">${d.rateNormal}</button>
            </div>
          </div>

          <div class="seg-group">
            <span>${d.setTheme}</span>
            <div class="seg-btns">
              <button class="seg-btn ${B.theme==="auto"?"active":""}" data-theme="auto">${d.themeAuto}</button>
              <button class="seg-btn ${B.theme==="light"?"active":""}" data-theme="light">${d.themeLight}</button>
              <button class="seg-btn ${B.theme==="dark"?"active":""}" data-theme="dark">${d.themeDark}</button>
            </div>
          </div>

          <button class="btn-sm primary" id="share-app-btn" style="width:100%;padding:11px 14px">${d.shareBtn}</button>
          <p class="muted small center" id="share-app-msg" style="min-height:16px"></p>

          <details class="privacy-accordion">
            <summary>${d.privacySummary}</summary>
            ${Fn}
          </details>
          <p class="muted small center">${d.footerMeta}</p>
        </div>
      `;if(e.innerHTML=`
      <div class="modal-box dash-box">
        <div class="modal-head">
          <h2>${d.dashTitle}</h2>
          <button class="close-x" id="dash-close" aria-label="${d.closeAria}">✕</button>
        </div>
        <div class="dash-tabs" role="tablist">
          <button class="tab-btn ${s==="profiles"?"active":""}" data-tab="profiles">${d.tabProfiles}</button>
          <button class="tab-btn ${s==="timer"?"active":""}" data-tab="timer">${d.tabTimer}</button>
          <button class="tab-btn ${s==="settings"?"active":""}" data-tab="settings">${d.tabSettings}</button>
        </div>
        <div class="dash-body">${W}</div>
      </div>
    `,e.querySelector("#dash-close").addEventListener("click",()=>{T("pop"),u()}),e.querySelectorAll(".tab-btn").forEach(E=>{E.addEventListener("click",()=>{N(),s=E.dataset.tab,h()})}),s==="profiles"){let E="rabbit";e.querySelectorAll(".av-opt").forEach(S=>{S.addEventListener("click",()=>{E=S.dataset.av,e.querySelectorAll(".av-opt").forEach(q=>q.classList.toggle("selected",q===S))})}),e.querySelectorAll(".profile-select").forEach(S=>{S.addEventListener("click",()=>{N(),T("pop"),g.setActiveProfile(S.dataset.pid),a(),h()})}),e.querySelectorAll("[data-del]").forEach(S=>{S.addEventListener("click",()=>{const q=g.profiles.find(H=>H.id===S.dataset.del);q&&(S.dataset.confirm==="1"?(g.deleteProfile(q.id),a(),h()):(S.dataset.confirm="1",S.textContent=d.delConfirm))})});const y=e.querySelector("#add-profile-btn");y&&y.addEventListener("click",()=>{const q=(e.querySelector("#new-name")?.value||"").trim()||`Kid ${g.profiles.length+1}`;g.addProfile(q,E),xe(),T("pop"),a(),h()});const V=e.querySelector("#reset-progress-btn");V&&V.addEventListener("click",()=>{V.dataset.confirm==="1"?(g.resetActiveProfileProgress(),xe(),T("pop"),a(),h()):(V.dataset.confirm="1",V.textContent=d.resetConfirm)})}else if(s==="timer"){e.querySelectorAll(".timer-opt").forEach(y=>{y.addEventListener("click",()=>{const V=parseInt(y.dataset.m,10);g.setTimerLimit(V),xe(),T("pop"),n(),h()})});const E=e.querySelector("#unlock-now");E&&E.addEventListener("click",()=>{g.setTimerLimit(10),xe(),T("pop"),n(),u()}),r=setInterval(()=>{const y=e.querySelector("#timer-remaining");y&&(y.textContent=_t(g.getRemainingTimerMs()))},1e3)}else{e.querySelectorAll("[data-lang]").forEach(S=>{S.addEventListener("click",()=>{const q=S.dataset.lang;N(),T("pop"),g.updateSettings({language:q}),t&&t(q),h()})}),e.querySelector("#set-tts").addEventListener("change",S=>{const q=S.target.checked;g.updateSettings({tts:q}),Ge(!q)}),e.querySelector("#set-sfx").addEventListener("change",S=>{const q=S.target.checked;g.updateSettings({sfx:q}),q&&(Ge(!1),T("pop"))});const E=e.querySelector("#test-sound-btn");E&&E.addEventListener("click",()=>{if(N(),!g.settings.tts||!g.settings.sfx){g.updateSettings({tts:!0,sfx:!0});const S=e.querySelector("#set-tts"),q=e.querySelector("#set-sfx");S&&(S.checked=!0),q&&(q.checked=!0)}Ge(!1),jn(G())}),e.querySelector("#set-haptics").addEventListener("change",S=>{g.updateSettings({haptics:S.target.checked}),S.target.checked&&N()}),e.querySelectorAll("[data-speed]").forEach(S=>{S.addEventListener("click",()=>{g.updateSettings({speechSpeedMode:S.dataset.speed}),h()})}),e.querySelectorAll("[data-theme]").forEach(S=>{S.addEventListener("click",()=>{g.updateSettings({theme:S.dataset.theme}),i(),h()})});const y=e.querySelector("#share-app-btn"),V=e.querySelector("#share-app-msg");y&&y.addEventListener("click",()=>{const S="https://nck197.github.io/be-hoc-choi-cung-gau/app/";N(),T("pop"),navigator.share?navigator.share({title:"Bé học chơi cùng Gấu",text:"Ứng dụng học theo chủ đề song ngữ miễn phí cho bé 1–11 tuổi: Động vật tiếng kêu thật, Hoa quả, Phương tiện, 29 chữ cái Việt, Ghép vần, Toán & Tiếng Anh — không quảng cáo!",url:S}).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText&&navigator.clipboard.writeText(S).then(()=>{V&&(V.textContent=d.shareCopied)}).catch(()=>{})})}}function C(){se(),l();const d=ne();e.hidden=!1,e.innerHTML=`
      <div class="modal-box lock-box">
        ${Me("sleep","md")}
        <h2>${d.timeUpTitle}</h2>
        <p>${d.timeUpDesc}</p>
        <button class="big alt" id="lock-parent-btn">${d.timeUpUnlock}</button>
      </div>
    `,e.querySelector("#lock-parent-btn").addEventListener("click",()=>{s="timer",b(()=>p())})}return{openFromGear(){b(()=>p())},openLanguagePicker:x,showTimeUpLock:C,isOpen(){return!e.hidden}}}const Se=[{c:"A",low:"a",word:"cái áo",e:"👕",label:"Chữ A",call:"Chữ A",read:"Chữ A, cái áo.",conf:["Ă","Â"]},{c:"Ă",low:"ă",word:"mặt trăng",e:"🌙",label:"Chữ Ă",call:"Chữ ắ",read:"Chữ ắ, mặt trăng.",special:!0,conf:["A","Â"]},{c:"Â",low:"â",word:"con gấu",e:"🐻",label:"Chữ Â",call:"Chữ ấ",read:"Chữ ấ, con gấu.",special:!0,conf:["A","Ă"]},{c:"B",low:"b",word:"quả bóng",e:"⚽",label:"Chữ B (bờ)",call:"Chữ bờ",read:"Chữ bờ, quả bóng.",conf:["D","Đ"]},{c:"C",low:"c",word:"con cá",e:"🐟",label:"Chữ C (cờ)",call:"Chữ cờ",read:"Chữ cờ, con cá.",conf:["O","G"]},{c:"D",low:"d",word:"con dê",e:"🐐",label:"Chữ D (dờ)",call:"Chữ dờ",read:"Chữ dờ, con dê.",conf:["Đ","B"]},{c:"Đ",low:"đ",word:"đồng hồ",e:"⏰",label:"Chữ Đ (đờ)",call:"Chữ đờ",read:"Chữ đờ, đồng hồ.",special:!0,conf:["D","B"]},{c:"E",low:"e",word:"em bé",e:"👶",label:"Chữ E",call:"Chữ E",read:"Chữ E, em bé.",conf:["Ê","C"]},{c:"Ê",low:"ê",word:"con ếch",e:"🐸",label:"Chữ Ê",call:"Chữ Ê",read:"Chữ Ê, con ếch.",special:!0,conf:["E","O"]},{c:"G",low:"g",word:"con gà",e:"🐓",label:"Chữ G (gờ)",call:"Chữ gờ",read:"Chữ gờ, con gà.",conf:["C","Q"]},{c:"H",low:"h",word:"bông hoa",e:"🌸",label:"Chữ H (hờ)",call:"Chữ hờ",read:"Chữ hờ, bông hoa.",conf:["N","M"]},{c:"I",low:"i",word:"con vịt",e:"🦆",label:"Chữ I (i ngắn)",call:"Chữ i ngắn",read:"Chữ i ngắn, con vịt.",conf:["Y","L"]},{c:"K",low:"k",word:"cái kéo",e:"✂️",label:"Chữ K (ca)",call:"Chữ ca",read:"Chữ ca, cái kéo.",conf:["H","X"]},{c:"L",low:"l",word:"chiếc lá",e:"🍃",label:"Chữ L (lờ)",call:"Chữ lờ",read:"Chữ lờ, chiếc lá.",conf:["I","T"]},{c:"M",low:"m",word:"con mèo",e:"🐱",label:"Chữ M (mờ)",call:"Chữ mờ",read:"Chữ mờ, con mèo.",conf:["N","H"]},{c:"N",low:"n",word:"cái nơ",e:"🎀",label:"Chữ N (nờ)",call:"Chữ nờ",read:"Chữ nờ, cái nơ.",conf:["M","U"]},{c:"O",low:"o",word:"con ong",e:"🐝",label:"Chữ O",call:"Chữ O",read:"Chữ O, con ong.",conf:["Ô","Ơ"]},{c:"Ô",low:"ô",word:"cái ô",e:"☂️",label:"Chữ Ô",call:"Chữ Ô",read:"Chữ Ô, cái ô.",special:!0,conf:["O","Ơ"]},{c:"Ơ",low:"ơ",word:"quả bơ",e:"🥑",label:"Chữ Ơ",call:"Chữ Ơ",read:"Chữ Ơ, quả bơ.",special:!0,conf:["O","Ô"]},{c:"P",low:"p",word:"cục pin",e:"🔋",label:"Chữ P (pờ)",call:"Chữ pờ",read:"Chữ pờ, cục pin.",conf:["B","Q"]},{c:"Q",low:"q",word:"hộp quà",e:"🎁",label:"Chữ Q (quờ)",call:"Chữ quờ",read:"Chữ quờ, hộp quà.",conf:["O","P"]},{c:"R",low:"r",word:"con rùa",e:"🐢",label:"Chữ R (rờ cong lưỡi)",call:"Chữ rờ cong lưỡi",read:"Chữ rờ cong lưỡi, con rùa.",conf:["K","N"]},{c:"S",low:"s",word:"sư tử",e:"🦁",label:"Chữ S (sờ nặng)",call:"Chữ sờ nặng",read:"Chữ sờ nặng, sư tử.",conf:["X","C"]},{c:"T",low:"t",word:"quả táo",e:"🍎",label:"Chữ T (tờ)",call:"Chữ tờ",read:"Chữ tờ, quả táo.",conf:["L","I"]},{c:"U",low:"u",word:"quả đu đủ",e:"🍈",label:"Chữ U",call:"Chữ U",read:"Chữ U, quả đu đủ.",conf:["Ư","N"]},{c:"Ư",low:"ư",word:"con cừu",e:"🐑",label:"Chữ Ư",call:"Chữ Ư",read:"Chữ Ư, con cừu.",special:!0,conf:["U","O"]},{c:"V",low:"v",word:"con voi",e:"🐘",label:"Chữ V (vờ)",call:"Chữ vờ",read:"Chữ vờ, con voi.",conf:["U","Y"]},{c:"X",low:"x",word:"xe đạp",e:"🚲",label:"Chữ X (xờ nhẹ)",call:"Chữ xờ nhẹ",read:"Chữ xờ nhẹ, xe đạp.",conf:["S","K"]},{c:"Y",low:"y",word:"y tá",e:"🩺",label:"Chữ Y (i dài)",call:"Chữ i dài",read:"Chữ i dài, y tá.",conf:["I","V"]}],Zn=[{id:"ca",e:"🐟",onset:"c",rime:"á",word:"cá",full:"con cá",spell:"Cờ, a, ca, sắc, cá. Con cá.",wrongs:["ô","ư"]},{id:"meo",e:"🐱",onset:"m",rime:"èo",word:"mèo",full:"con mèo",spell:"Mờ, eo, meo, huyền, mèo. Con mèo.",wrongs:["ua","ây"]},{id:"nha",e:"🏠",onset:"nh",rime:"à",word:"nhà",full:"ngôi nhà",spell:"Nhờ, a, nha, huyền, nhà. Ngôi nhà.",wrongs:["ô","e"]},{id:"ga",e:"🐓",onset:"g",rime:"à",word:"gà",full:"con gà",spell:"Gờ, a, ga, huyền, gà. Con gà.",wrongs:["ô","ư"]},{id:"bo",e:"🐄",onset:"b",rime:"ò",word:"bò",full:"con bò",spell:"Bờ, o, bo, huyền, bò. Con bò.",wrongs:["ê","a"]},{id:"vo",e:"📓",onset:"v",rime:"ở",word:"vở",full:"quyển vở",spell:"Vờ, ơ, vơ, hỏi, vở. Quyển vở.",wrongs:["á","ô"]},{id:"ho",e:"🐯",onset:"h",rime:"ổ",word:"hổ",full:"con hổ",spell:"Hờ, ô, hô, hỏi, hổ. Con hổ.",wrongs:["ư","é"]},{id:"cho",e:"🐶",onset:"ch",rime:"ó",word:"chó",full:"con chó",spell:"Chờ, o, cho, sắc, chó. Con chó.",wrongs:["à","ê"]},{id:"tao",e:"🍎",onset:"t",rime:"áo",word:"táo",full:"quả táo",spell:"Tờ, ao, tao, sắc, táo. Quả táo.",wrongs:["ôi","ư"]},{id:"xe",e:"🚗",onset:"x",rime:"e",word:"xe",full:"chiếc xe",spell:"Xờ, e, xe. Chiếc xe.",wrongs:["ô","a"]},{id:"tho",e:"🐰",onset:"th",rime:"ỏ",word:"thỏ",full:"con thỏ",spell:"Thờ, o, tho, hỏi, thỏ. Con thỏ.",wrongs:["ư","ê"]},{id:"rua",e:"🐢",onset:"r",rime:"ùa",word:"rùa",full:"con rùa",spell:"Rờ, ua, rua, huyền, rùa. Con rùa.",wrongs:["á","ơi"]},{id:"cua",e:"🦀",onset:"c",rime:"ua",word:"cua",full:"con cua",spell:"Cờ, ua, cua. Con cua.",wrongs:["ó","ê"]},{id:"la",e:"🍃",onset:"l",rime:"á",word:"lá",full:"chiếc lá",spell:"Lờ, a, la, sắc, lá. Chiếc lá.",wrongs:["ô","ư"]},{id:"ngua",e:"🐴",onset:"ng",rime:"ựa",word:"ngựa",full:"con ngựa",spell:"Ngờ, ưa, ngưa, nặng, ngựa. Con ngựa.",wrongs:["ô","á"]},{id:"no",e:"🎀",onset:"n",rime:"ơ",word:"nơ",full:"cái nơ",spell:"Nờ, ơ, nơ. Cái nơ.",wrongs:["á","u"]}],Kn=[{id:"t_ca",e:"🐟",base:"ca",word:"cá",toneName:"dấu sắc",full:"con cá",wrongs:["cà","cả"]},{id:"t_meo",e:"🐱",base:"meo",word:"mèo",toneName:"dấu huyền",full:"con mèo",wrongs:["méo","mẻo"]},{id:"t_tho",e:"🐰",base:"tho",word:"thỏ",toneName:"dấu hỏi",full:"con thỏ",wrongs:["thò","thọ"]},{id:"t_ngua",e:"🐴",base:"ngưa",word:"ngựa",toneName:"dấu nặng",full:"con ngựa",wrongs:["ngửa","ngứa"]},{id:"t_mu",e:"🧢",base:"mu",word:"mũ",toneName:"dấu ngã",full:"cái mũ",wrongs:["mù","mú"]},{id:"t_sua",e:"🥛",base:"sưa",word:"sữa",toneName:"dấu ngã",full:"hộp sữa",wrongs:["sửa","sứa"]},{id:"t_gau",e:"🐻",base:"gâu",word:"gấu",toneName:"dấu sắc",full:"con gấu",wrongs:["gầu","gẩu"]},{id:"t_tao",e:"🍎",base:"tao",word:"táo",toneName:"dấu sắc",full:"quả táo",wrongs:["tào","tảo"]},{id:"t_dua",e:"🥥",base:"dưa",word:"dừa",toneName:"dấu huyền",full:"quả dừa",wrongs:["dứa","dưa"]},{id:"t_thom",e:"🍍",base:"dưa",word:"dứa",toneName:"dấu sắc",full:"quả dứa",wrongs:["dừa","dưa"]},{id:"t_bo",e:"🐄",base:"bo",word:"bò",toneName:"dấu huyền",full:"con bò",wrongs:["bó","bỏ"]},{id:"t_ga",e:"🐓",base:"ga",word:"gà",toneName:"dấu huyền",full:"con gà",wrongs:["gá","gả"]},{id:"t_cho",e:"🐶",base:"cho",word:"chó",toneName:"dấu sắc",full:"con chó",wrongs:["chò","chỏ"]},{id:"t_nho",e:"🍇",base:"nho",word:"nho",toneName:"không dấu",full:"chùm nho",wrongs:["nhỏ","nhớ"]}],ue=[{id:"dog",e:"🐶",bg:"#fef3c7",vi:"con chó",en:"puppy dog",labelVi:"Chó con",labelEn:"Puppy Dog",exploreVi:"Đây là bạn chó con nè.",exploreEn:"This is a cute puppy dog.",findVi:"Bạn chó con ở đâu nhỉ?",findEn:"Where is the puppy dog?",whoVi:"Đố bé biết bạn nào vừa kêu thế nhỉ?",whoEn:"Listen! Which animal makes this sound?"},{id:"cat",e:"🐱",bg:"#fce7f3",vi:"con mèo",en:"little cat",labelVi:"Mèo con",labelEn:"Little Cat",exploreVi:"Đây là bạn mèo con dễ thương nè.",exploreEn:"This is a sweet little cat.",findVi:"Bạn mèo con ở đâu nhỉ?",findEn:"Where is the little cat?",whoVi:"Bé nghe xem, bạn nào vừa kêu thế nhỉ?",whoEn:"Who makes this sound?"},{id:"duck",e:"🦆",bg:"#dbeafe",vi:"con vịt",en:"yellow duck",labelVi:"Vịt vàng",labelEn:"Yellow Duck",exploreVi:"Đây là bạn vịt vàng đang bơi nè.",exploreEn:"This is a happy yellow duck.",findVi:"Bạn vịt vàng ở đâu nhỉ?",findEn:"Where is the yellow duck?",whoVi:"Bạn nào đang kêu đó bé ơi?",whoEn:"Listen! Which animal makes this sound?"},{id:"chicken",e:"🐓",bg:"#ffedd5",vi:"con gà trống",en:"rooster",labelVi:"Gà trống",labelEn:"Rooster",exploreVi:"Đây là chú gà trống nè.",exploreEn:"This is a morning rooster.",findVi:"Chú gà trống ở đâu nhỉ?",findEn:"Where is the rooster?",whoVi:"Đố bé biết bạn nào vừa kêu thế nhỉ?",whoEn:"Who makes this sound?"},{id:"cow",e:"🐄",bg:"#dcfce7",vi:"con bò sữa",en:"spotted cow",labelVi:"Bò sữa",labelEn:"Cow",exploreVi:"Đây là bạn bò sữa nè.",exploreEn:"This is a friendly cow.",findVi:"Bạn bò sữa ở đâu nhỉ?",findEn:"Where is the cow?",whoVi:"Bé nghe xem, bạn nào vừa kêu thế nhỉ?",whoEn:"Listen! Which animal makes this sound?"},{id:"pig",e:"🐷",bg:"#ffe4e6",vi:"con heo",en:"pink piggy",labelVi:"Heo hồng",labelEn:"Pink Piggy",exploreVi:"Đây là bạn heo hồng nè.",exploreEn:"This is a chubby pink piggy.",findVi:"Bạn heo hồng ở đâu nhỉ?",findEn:"Where is the pink piggy?",whoVi:"Bạn nào đang kêu đó bé ơi?",whoEn:"Who makes this sound?"},{id:"frog",e:"🐸",bg:"#d1fae5",vi:"con ếch",en:"green frog",labelVi:"Ếch xanh",labelEn:"Green Frog",exploreVi:"Đây là bạn ếch xanh nè.",exploreEn:"This is a happy green frog.",findVi:"Bạn ếch xanh ở đâu nhỉ?",findEn:"Where is the green frog?",whoVi:"Đố bé biết bạn nào vừa kêu thế nhỉ?",whoEn:"Listen! Which animal makes this sound?"},{id:"sheep",e:"🐑",bg:"#f1f5f9",vi:"con cừu",en:"white sheep",labelVi:"Cừu trắng",labelEn:"White Sheep",exploreVi:"Đây là bạn cừu trắng lông mềm nè.",exploreEn:"This is a fluffy white sheep.",findVi:"Bạn cừu trắng ở đâu nhỉ?",findEn:"Where is the white sheep?",whoVi:"Bé nghe xem, bạn nào vừa kêu thế nhỉ?",whoEn:"Who makes this sound?"},{id:"lion",e:"🦁",bg:"#fef08a",vi:"sư tử",en:"lion",labelVi:"Sư tử",labelEn:"Lion",exploreVi:"Đây là chú sư tử nè.",exploreEn:"This is a brave golden lion.",findVi:"Chú sư tử ở đâu nhỉ?",findEn:"Where is the lion?",whoVi:"Bạn nào đang kêu đó bé ơi?",whoEn:"Listen! Which animal makes this sound?"},{id:"elephant",e:"🐘",bg:"#e0e7ff",vi:"con voi",en:"elephant",labelVi:"Chú voi",labelEn:"Elephant",exploreVi:"Đây là chú voi có cái vòi dài nè.",exploreEn:"This is a big gentle elephant.",findVi:"Chú voi to ở đâu nhỉ?",findEn:"Where is the elephant?",whoVi:"Đố bé biết bạn nào vừa kêu thế nhỉ?",whoEn:"Who makes this sound?"},{id:"monkey",e:"🐵",bg:"#fde68a",vi:"con khỉ",en:"monkey",labelVi:"Khỉ con",labelEn:"Monkey",exploreVi:"Đây là bạn khỉ con thích ăn chuối nè.",exploreEn:"This is a playful little monkey.",findVi:"Bạn khỉ con ở đâu nhỉ?",findEn:"Where is the monkey?",whoVi:"Bé nghe xem, bạn nào vừa kêu thế nhỉ?",whoEn:"Listen! Which animal makes this sound?"},{id:"fish",e:"🐟",bg:"#cffafe",vi:"con cá",en:"little fish",labelVi:"Cá nhỏ",labelEn:"Little Fish",exploreVi:"Đây là bạn cá nhỏ đang bơi dưới nước nè.",exploreEn:"This is a little swimming fish.",findVi:"Bạn cá nhỏ ở đâu nhỉ?",findEn:"Where is the little fish?",whoVi:"Bạn nào đang bơi tung tăng dưới nước nhỉ?",whoEn:"Who swims in the bubbling water?"}],mi={dog:`<svg class="animal-svg" viewBox="0 0 160 160" role="img" aria-label="Con chó">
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
  </svg>`},z=e=>Math.floor(Math.random()*e),Zi=e=>e[z(e.length)];function ce(e){const i=[...e];for(let t=i.length-1;t>0;t--){const a=z(t+1);[i[t],i[a]]=[i[a],i[t]]}return i}function Ee(e,i,t,a){const n=new Set(g.getWeakKeys(t));if(!n.size)return ce(e).slice(0,a);const s=ce(e.filter(u=>n.has(i(u)))).slice(0,Math.min(2,a)),r=new Set(s.map(i)),l=ce(e.filter(u=>!r.has(i(u)))).slice(0,a-s.length);return ce([...s,...l])}function Bt(e,i){const t=ce([e,...i]);return{opts:t,answerIndex:t.indexOf(e)}}function ye(e,i,t,a=2){const n=t(e),s=ce(i.filter(l=>l!==e&&t(l)!==n)),r=[];for(const l of s){const u=t(l);if(r.includes(u)||r.push(u),r.length>=a)break}return Bt(n,r)}function Ii(e,{min:i=0,max:t=1/0}={}){const a=e>=40?[1,-1,2,-2,5,-5,10,-10,12,-12]:[1,-1,2,-2,3,-3,10,-10],n=[];for(const r of ce(a)){const l=e+r;if(l>=i&&l<=t&&l!==e&&!n.includes(l)&&(n.push(l),n.length>=2))break}let s=Math.max(i,e+1);for(;n.length<2;)s!==e&&!n.includes(s)&&n.push(s),s++;return Bt(String(e),n.map(String))}function K(e){return e?e.charAt(0).toUpperCase()+e.slice(1):""}function Pt(e,i){return`
    <div class="progress-dots" aria-label="${i+1}/${e}">
      ${Array.from({length:e},(t,a)=>`<span class="${a<i?"dot done":a===i?"dot cur":"dot"}"></span>`).join("")}
    </div>
  `}function Ki({viewEl:e,gameKey:i,title:t,subtitle:a,emoji:n="🎉",correctFirst:s,total:r,onAgain:l,onMenu:u,onCelebrate:b}){se();const x=ne(),p=G(),h=t||x.completeTitle,{earnedStars:C,newlyUnlocked:d,questCompleted:A}=g.recordGameResult(i,{correctFirst:s,total:r}),L=[1,2,3].map(U=>`<span class="res-star ${U<=C?"lit":""}">⭐</span>`).join(""),B=A?`<div class="quest-win-banner">${p==="en"?"🎯 Daily Goal Complete! Bonus +3 ⭐!":"🎯 Hoàn thành Nhiệm vụ hôm nay! Thưởng +3 ⭐!"}</div>`:"",P=d.length?`
      <div class="unlock-banner">
        <div class="unlock-title">${x.newStickerTitle}</div>
        <div class="unlock-items">
          ${d.map(U=>`<div class="unlock-chip"><span>${U.emoji}</span><b>${p==="en"?U.en:U.vi}</b></div>`).join("")}
        </div>
      </div>
    `:"";e.innerHTML=`
    <section class="complete-screen">
      <div class="complete-emo">${n}</div>
      ${Me("cheer","md")}
      <div class="res-stars" aria-label="${C}/3">${L}</div>
      <div class="say">
        <div class="en">${h}</div>
        <div class="vi">${a}</div>
      </div>
      ${B}
      ${P}
      <div class="complete-actions">
        <button class="big" id="btn-again">${x.playAgain}</button>
        <button class="big alt" id="btn-menu">${x.moreGames}</button>
      </div>
    </section>
  `,e.querySelector("#btn-again").addEventListener("click",()=>{T("pop"),N(),l()}),e.querySelector("#btn-menu").addEventListener("click",()=>{T("pop"),N(),u()}),we(e,"dance"),T(d.length?"sticker":"win"),xe(),typeof b=="function"&&b(),X(me([["Yay! You did it!","en-US"],["Bé giỏi quá!","vi-VN"]]))}function oe({viewEl:e,gameKey:i,rounds:t,buildRound:a,hintOnMiss:n=!0,showScore:s=!1,keepEnglishWord:r=!1,forceVietnamese:l=!1,onAgain:u,onMenu:b,onCelebrate:x,onToast:p}){se();let h=0,C=0,d=null,A=!1,L=!1,B=null;const P=()=>!!(B&&e.contains(B));function U(){d=a(h),A=!1,L=!1;const Q=G(),W=ne(),E=d.say||[[d.en,"en-US"],[d.vi,"vi-VN"]],y=l?E.filter(([,H])=>H==="sfx"||H.startsWith("vi")):me(E,{keepEnglishWord:r});e.innerHTML=`
      <section class="game-stage">
        ${Pt(t,h)}
        <div class="stage-head">
          ${Me("happy","sm")}
          <button class="say say-btn" id="say-box" aria-label="Replay">
            <span class="say-replay" aria-hidden="true">🔊</span>
            <div class="en" id="en"></div>
            <div class="vi" id="vi"></div>
          </button>
        </div>
        ${d.vis?`<div class="vis">${d.vis}</div>`:""}
        <div id="choices" class="choices"></div>
      </section>
    `,B=e.querySelector(".game-stage");const V=(H,F)=>{const f=e.querySelector("#en"),m=e.querySelector("#vi"),c=Be(H,F);f&&(f.textContent=c.primary),m&&(m.textContent=c.secondary,m.hidden=!c.secondary)};V(d.en,d.vi),e.querySelector("#say-box").addEventListener("click",()=>{L||(N(),T("pop"),X(y))});const S=e.querySelector("#replay-sfx");S&&S.addEventListener("click",()=>{L||(N(),X(y))});const q=e.querySelector("#choices");d.opts.forEach((H,F)=>{const f=document.createElement("button");f.className="pick"+(d.txt?" txt":"")+(d.num?" num":"")+(d.giant?" giant":"")+(d.svgOpt?" svg-opt":""),f.innerHTML=H,f.addEventListener("click",()=>Z(F,f,V,Q,W)),q.appendChild(f)}),X(y)}function Z(Q,W,E,y,V){if(!L)if(Q===d.answerIndex){L=!0,A||(C++,d.itemKey&&g.recordItemOutcome(d.itemKey,{correct:!0,labelVi:d.itemLabelVi,labelEn:d.itemLabelEn,gameKey:i})),W.classList.add("correct"),we(e,"dance"),xe(),T("good");const S=g.addStar(1);if(S.length&&p){const F=S[0];p(V.toastSticker(F.emoji,y==="en"?F.en:F.vi))}const q=Zi(tn);E(`${q[0]} ${d.we}`,`${q[1]} ${d.wv}`);const H=l?[[q[1],"vi-VN"],...d.win.filter(([,F])=>F==="sfx"||F.startsWith("vi"))]:me([[q[0],"en-US"],[q[1],"vi-VN"],...d.win],{keepEnglishWord:r});X(H,()=>{if(!P())return;const{nextDelayMs:F}=Ei();setTimeout(()=>{P()&&(h++,h<t?U():Ki({viewEl:e,gameKey:i,subtitle:s?V.completeSubOk(C,t):V.completeSubDone,correctFirst:C,total:t,onAgain:u,onMenu:b,onCelebrate:x}))},F)})}else{!A&&d.itemKey&&g.recordItemOutcome(d.itemKey,{correct:!1,labelVi:d.itemLabelVi,labelEn:d.itemLabelEn,gameKey:i}),A=!0,Vi(),T("bad"),we(e,"tilt");const S=d.nm&&d.nm[d.opts[Q]],q=d.nmVi&&d.nmVi[d.opts[Q]];if(E(S||"Try again!",q||"Thử lại nhé!"),n){const F=e.querySelector("#choices")?.children[d.answerIndex];F&&F.classList.add("hint")}else W.disabled=!0;const H=[];l||y==="vi"?(q?H.push([q,"vi-VN"]):S&&r&&H.push([S,"en-US"]),H.push(["Thử lại nhé!","vi-VN"])):y==="en"?(S&&H.push([S,"en-US"]),H.push(["Try again!","en-US"])):(S&&H.push([S,"en-US"]),H.push(["Try again!","en-US"])),X(H)}}U()}function St(e,i,t){const a={};return e.forEach(n=>{a[i(n)]=t(n)}),a}function Yn({viewEl:e,onMenu:i,onCelebrate:t,onToast:a,getAgeId:n}){const s={viewEl:e,onMenu:i,onCelebrate:t,onToast:a};function r(b){return function(){se();const p=Bi[b]||[],h=new Set;let C=0,d=!1,A=null;const L=G(),B=L==="en"?"⏸️ Pause":"⏸️ Dừng",P=L==="en"?"▶️ Auto":"▶️ Tự chạy";e.innerHTML=`
        <section class="animal-explore">
          <button class="say animal-stage-card" id="dk-stage" aria-label="Chạm để đọc theo"></button>
          <div class="nav">
            <button class="big" id="dk-pv" aria-label="Thẻ trước">◀</button>
            <button class="big" id="dk-sp" aria-label="Đọc lại">🔊</button>
            <button class="big" id="dk-nx" aria-label="Thẻ sau">▶</button>
            <button class="big alt auto-btn" id="dk-auto" aria-label="Tự động đọc">${P}</button>
          </div>
          <div class="animal-grid" id="dk-grid">
            ${p.map((y,V)=>`
              <button class="animal-tile" data-di="${V}" style="background:${y.bg}" aria-label="${y.labelVi}">
                <span class="an-art-sm">${y.art}</span>
                <span class="an-lbl">${G()==="en"?y.labelEn:y.labelVi}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `;const U=e.querySelector("#dk-grid"),Z=e.querySelector("#dk-stage"),Q=e.querySelector("#dk-auto");function W(){d=!1,clearTimeout(A),Q&&(Q.textContent=P,Q.classList.remove("active"))}function E(y,V=!1){if(!e.contains(Z)){W();return}clearTimeout(A),!V&&d&&W(),C=y;const S=p[y],q=G(),H=ne();if(!h.has(y)){if(h.add(y),h.size%4===0){const m=g.addStar(1);m.length&&a&&a(H.toastSticker(m[0].emoji,q==="en"?m[0].en:m[0].vi))}h.size===Math.min(4,p.length)&&g.recordGameResult(`deck_${b}_learn`,{correctFirst:4,total:4}).questCompleted&&a&&a(q==="en"?"🎯 Daily Goal Complete! +3 ⭐":"🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐")}const F=q==="en"?S.labelEn:S.labelVi,f=q==="both"?`${S.labelEn} • Chạm để đọc theo`:q==="en"?"🔊 Tap the picture to repeat!":"🔊 Bé chạm vào hình để đọc theo nhé!";Z.style.background=S.bg,Z.innerHTML=`
          <div class="an-stage-art"><span class="b">${S.art}</span></div>
          <div class="en">${F}</div>
          <div class="vi">${f}</div>
        `,Array.from(U.children).forEach((m,c)=>{m.classList.toggle("active",c===y)}),N(),T("pop"),X(me([[`${S.en}!`,"en-US"],[S.vi,"vi-VN"]]),()=>{d&&e.contains(Z)&&(A=setTimeout(()=>{d&&e.contains(Z)&&E((C+1)%p.length,!0)},1300))})}U.querySelectorAll("[data-di]").forEach(y=>{y.addEventListener("click",()=>E(parseInt(y.dataset.di,10)))}),Z.addEventListener("click",()=>E(C)),e.querySelector("#dk-pv").addEventListener("click",()=>E((C+p.length-1)%p.length)),e.querySelector("#dk-nx").addEventListener("click",()=>E((C+1)%p.length)),e.querySelector("#dk-sp").addEventListener("click",()=>E(C)),Q.addEventListener("click",()=>{N(),d?W():(d=!0,Q.textContent=B,Q.classList.add("active"),E(C,!0))}),E(0)}}function l(b){return function x(){const p=Bi[b]||[],C=(typeof n=="function"?n():0)===0,d=C?1:2,A=`deck_${b}_quiz`,L=Ee(p,P=>`${b}:${P.id}`,A,Math.min(5,p.length)),B=P=>`<span class="giant-animal-wrap" style="background:${P.bg}">${P.art}</span>`;oe({...s,gameKey:A,rounds:L.length,hintOnMiss:!0,onAgain:x,buildRound:P=>{const U=L[P],Z=ye(U,p,B,d);return{itemKey:`${b}:${U.id}`,itemLabelVi:U.labelVi,itemLabelEn:U.labelEn,en:`Where is the ${U.en}?`,vi:`${U.labelVi} ở đâu nhỉ?`,say:[[`Where is the ${U.en}?`,"en-US"],[`${U.labelVi} ở đâu nhỉ?`,"vi-VN"]],opts:Z.opts,answerIndex:Z.answerIndex,giant:C,svgOpt:!C,nm:St(p,B,Q=>`${Q.en}!`),nmVi:St(p,B,Q=>Q.vi),win:[[`${U.en}!`,"en-US"],[U.vi,"vi-VN"]],we:`${U.labelEn}!`,wv:`${U.labelVi} nè!`}}})}}const u={};return Object.keys(Bi).forEach(b=>{u[`deck_${b}_learn`]=r(b),u[`deck_${b}_quiz`]=l(b)}),u}const Oi=["#ff6b81","#ff9f43","#10ac84","#2e86de","#8854d0","#ec4899"];function Xn(e){return e==="traceVi"?Se.map(i=>({glyph:i.c,titleVi:`${i.label} · ${i.word}`,titleEn:`Trace Vietnamese "${i.c}"`,emoji:i.e,special:!!i.special,speech:()=>[[i.read,"vi-VN"]]})):e==="traceNum"?Lt.slice(0,10).map((i,t)=>({glyph:String(t),titleVi:i.labelVi,titleEn:i.labelEn,emoji:"🔢",special:!1,speech:()=>me([[`${i.en}!`,"en-US"],[i.vi,"vi-VN"]])})):qe.map(i=>({glyph:i.c,titleVi:`Chữ ${i.c} · ${i.vi}`,titleEn:`${i.c} for ${i.en}`,emoji:i.e,special:!1,speech:()=>me([[`${i.c}!`,"en-US"],[i.fx,"en-US"],[i.vi,"vi-VN"]])}))}function Jn({viewEl:e,onCelebrate:i,onToast:t}){function a(n){se();const s=Xn(n),r=new Set;let l=0,u=!1;const x=G()==="en"?"✍️ Drag your finger along the dotted lines!":"✍️ Bé dùng ngón tay tô theo nét đứt nhé!";e.innerHTML=`
      <section class="trace-screen">
        <div class="trace-head">
          <div class="trace-title" id="tr-title"></div>
          <div class="trace-sub">${x}</div>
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
    `;const p=e.querySelector("#tr-canvas"),h=p.getContext("2d"),C=e.querySelector("#tr-title"),d=e.querySelector("#tr-bar"),A=e.querySelector("#tr-pct"),L=e.querySelector("#tr-badge"),B=e.querySelector("#tr-grid"),P=320,U=Math.min(window.devicePixelRatio||1,2);p.width=P*U,p.height=P*U,h.scale(U,U);const Z=document.createElement("canvas");Z.width=P,Z.height=P;const Q=Z.getContext("2d",{willReadFrequently:!0});let W=[],E=[],y=null,V=!1,S=Oi[0];s.forEach((v,_)=>{const $=document.createElement("button");$.className="lt"+(v.special?" special":""),$.textContent=v.glyph,$.addEventListener("click",()=>m(_)),B.appendChild($)});function q(v){Q.clearRect(0,0,P,P),Q.fillStyle="#000",Q.textAlign="center",Q.textBaseline="middle",Q.font='900 208px ui-rounded, "SF Pro Rounded", "Nunito", "Segoe UI", sans-serif',Q.fillText(v,P/2,P/2+12);const _=Q.getImageData(0,0,P,P).data,$=[],I=16;for(let O=16;O<P-16;O+=I)for(let M=16;M<P-16;M+=I)_[(O*P+M)*4+3]>120&&$.push({x:M,y:O,hit:!1});return $}function H(){h.clearRect(0,0,P,P),h.save(),h.strokeStyle="rgba(59, 130, 246, 0.16)",h.lineWidth=1.5,h.setLineDash([6,6]),[76,162,248].forEach(_=>{h.beginPath(),h.moveTo(18,_),h.lineTo(P-18,_),h.stroke()}),h.restore();const v=s[l].glyph;if(h.save(),h.textAlign="center",h.textBaseline="middle",h.font='900 208px ui-rounded, "SF Pro Rounded", "Nunito", "Segoe UI", sans-serif',h.fillStyle=V?S:"rgba(148, 163, 184, 0.18)",h.fillText(v,P/2,P/2+12),V||(h.strokeStyle="rgba(100, 116, 139, 0.45)",h.lineWidth=3,h.setLineDash([7,6]),h.strokeText(v,P/2,P/2+12)),h.restore(),!V){h.save(),h.strokeStyle=S,h.lineWidth=24,h.lineCap="round",h.lineJoin="round",E.forEach($=>{if($.length<2){$.length===1&&(h.fillStyle=S,h.beginPath(),h.arc($[0].x,$[0].y,12,0,Math.PI*2),h.fill());return}h.beginPath(),h.moveTo($[0].x,$[0].y);for(let I=1;I<$.length;I++)h.lineTo($[I].x,$[I].y);h.stroke()}),h.restore();const _=W.find($=>!$.hit);_&&(h.save(),h.fillStyle="rgba(250, 204, 21, 0.42)",h.beginPath(),h.arc(_.x,_.y,18,0,Math.PI*2),h.fill(),h.fillStyle="#f59e0b",h.beginPath(),h.arc(_.x,_.y,9,0,Math.PI*2),h.fill(),h.fillStyle="#fff",h.beginPath(),h.arc(_.x,_.y,3.5,0,Math.PI*2),h.fill(),h.restore())}}function F(){const v=W.length||1,_=W.filter(I=>I.hit).length,$=V?100:Math.min(100,Math.round(_/(v*.78)*100));if(d.style.width=`${$}%`,A.textContent=`${$}%`,!V&&_>=v*.78){V=!0,y=null,d.style.width="100%",A.textContent="100%",L.textContent=G()==="en"?"🎉 Awesome!":"🎉 Bé tô đẹp quá!",L.hidden=!1,H(),xe(),T("good"),typeof i=="function"&&i();const I=s[l];if(!r.has(l)){r.add(l);const O=g.addStar(1);if(O.length&&t){const M=ne(),D=G();t(M.toastSticker(O[0].emoji,D==="en"?O[0].en:O[0].vi))}!u&&r.size>=3&&(u=!0,g.recordGameResult(n,{correctFirst:3,total:3}).questCompleted&&t&&t(G()==="en"?"🎯 Daily Goal Complete! +3 ⭐":"🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐"))}f(),X(I.speech())}}function f(){Array.from(B.children).forEach((v,_)=>{v.classList.toggle("on",_===l),v.classList.toggle("seen",r.has(_))})}function m(v,_=!0){l=v;const $=s[l];S=Oi[l%Oi.length],V=!1,E=[],y=null,L.hidden=!0,W=q($.glyph);const I=G();C.textContent=`${$.emoji} ${I==="en"?$.titleEn:$.titleVi}`,d.style.width="0%",A.textContent="0%",f(),H(),_&&(N(),T("pop"),X($.speech()))}function c(v){const _=p.getBoundingClientRect();return{x:(v.clientX-_.left)/_.width*P,y:(v.clientY-_.top)/_.height*P}}function o(v){return W.some(_=>{const $=_.x-v.x,I=_.y-v.y;return $*$+I*I<=1444})}function k(v,_=null){let $=!1;const I=[v];if(_){const O=Math.hypot(v.x-_.x,v.y-_.y);if(O>10){const M=Math.min(20,Math.ceil(O/10));for(let D=1;D<M;D++){const j=D/M;I.push({x:_.x+(v.x-_.x)*j,y:_.y+(v.y-_.y)*j})}}}for(const O of I)for(const M of W)if(!M.hit){const D=M.x-O.x,j=M.y-O.y;D*D+j*j<=900&&(M.hit=!0,$=!0)}$&&F()}p.addEventListener("touchstart",v=>v.preventDefault(),{passive:!1}),p.addEventListener("touchmove",v=>v.preventDefault(),{passive:!1}),p.addEventListener("pointerdown",v=>{if(V)return;v.preventDefault();try{p.setPointerCapture(v.pointerId)}catch{}const _=c(v);o(_)&&(y=[_],E.push(y),k(_),H())}),p.addEventListener("pointermove",v=>{if(!y||V)return;v.preventDefault();const _=c(v);if(o(_)){const $=y[y.length-1];y.push(_),k(_,$),H()}else y=null});const w=()=>{y=null};p.addEventListener("pointerup",w),p.addEventListener("pointercancel",w),e.querySelector("#tr-pv").addEventListener("click",()=>m((l+s.length-1)%s.length)),e.querySelector("#tr-nx").addEventListener("click",()=>m((l+1)%s.length)),e.querySelector("#tr-sp").addEventListener("click",()=>{N(),X(s[l].speech())}),e.querySelector("#tr-clear").addEventListener("click",()=>{N(),T("pop"),m(l,!1)}),m(0,!0)}return{traceVi:()=>a("traceVi"),traceNum:()=>a("traceNum"),traceEn:()=>a("traceEn")}}function pe(e,i,t){const a={};return e.forEach(n=>{a[i(n)]=t(n)}),a}function Ui(e){return`<svg class="shape-svg" viewBox="0 0 100 100" aria-label="${e.vi}"><circle cx="50" cy="50" r="38" fill="${e.hex}" stroke="${e.stroke}" stroke-width="5"/><ellipse cx="38" cy="36" rx="10" ry="6" fill="#fff" opacity="0.35" transform="rotate(-25 38 36)"/></svg>`}function ea({viewEl:e,onMenu:i,onCelebrate:t,onToast:a,getAgeId:n}){const s={viewEl:e,onMenu:i,onCelebrate:t,onToast:a},r=Yn({viewEl:e,onMenu:i,onCelebrate:t,onToast:a,getAgeId:n}),l=Jn({viewEl:e,onCelebrate:t,onToast:a});function u(){se();const f=new Set;let m=0,c=!1,o=null;const k=G(),w=k==="en"?"⏸️ Pause":"⏸️ Dừng",v=k==="en"?"▶️ Auto":"▶️ Tự chạy";e.innerHTML=`
      <section class="animal-explore">
        <button class="say animal-stage-card" id="an-stage" aria-label="Chạm để nghe lại"></button>
        <div class="nav">
          <button class="big" id="an-pv" aria-label="Con vật trước">◀</button>
          <button class="big" id="an-sp" aria-label="Nghe lại">🔊</button>
          <button class="big" id="an-nx" aria-label="Con vật sau">▶</button>
          <button class="big alt auto-btn" id="an-auto" aria-label="Tự động chạy">${v}</button>
        </div>
        <div class="animal-grid" id="an-grid">
          ${ue.map((D,j)=>`
            <button class="animal-tile" data-ai="${j}" style="background:${D.bg}" aria-label="${K(D.vi)}">
              <span class="an-art-sm">${mi[D.id]}</span>
              <span class="an-lbl">${G()==="en"?D.labelEn:D.labelVi}</span>
            </button>
          `).join("")}
        </div>
      </section>
    `;const _=e.querySelector("#an-grid"),$=e.querySelector("#an-stage"),I=e.querySelector("#an-auto");function O(){c=!1,clearTimeout(o),I&&(I.textContent=v,I.classList.remove("active"))}function M(D,j=!1){if(!e.contains($)){O();return}clearTimeout(o),!j&&c&&O(),m=D;const Y=ue[D],re=G(),de=ne();if(!f.has(D)){if(f.add(D),f.size%4===0){const J=g.addStar(1);J.length&&a&&a(de.toastSticker(J[0].emoji,re==="en"?J[0].en:J[0].vi))}f.size===4&&g.recordGameResult("animalExplore",{correctFirst:4,total:4}).questCompleted&&a&&a(re==="en"?"🎯 Daily Goal Complete! +3 ⭐":"🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐")}const he=re==="en"?Y.labelEn:Y.labelVi,Te=re==="both"?`${Y.labelEn} • Chạm để nghe lại`:re==="en"?"🔊 Tap to hear the animal again!":"🔊 Bé chạm vào hình để nghe lại nhé!";$.style.background=Y.bg,$.innerHTML=`
        <div class="an-stage-art"><span class="b">${mi[Y.id]}</span></div>
        <div class="en">${he}</div>
        <div class="vi">${Te}</div>
      `,Array.from(_.children).forEach((J,Ae)=>{J.classList.toggle("active",Ae===D)}),N(),X(me([[`__sfx:${Y.id}`,"sfx"],[Y.exploreEn,"en-US"],[Y.exploreVi,"vi-VN"]]),()=>{c&&e.contains($)&&(o=setTimeout(()=>{c&&e.contains($)&&M((m+1)%ue.length,!0)},1400))})}_.querySelectorAll("[data-ai]").forEach(D=>{D.addEventListener("click",()=>M(parseInt(D.dataset.ai,10)))}),$.addEventListener("click",()=>M(m)),e.querySelector("#an-pv").addEventListener("click",()=>M((m+ue.length-1)%ue.length)),e.querySelector("#an-nx").addEventListener("click",()=>M((m+1)%ue.length)),e.querySelector("#an-sp").addEventListener("click",()=>M(m)),I.addEventListener("click",()=>{N(),c?O():(c=!0,I.textContent=w,I.classList.add("active"),M(m,!0))}),M(0)}function b(){const f=Ee(ue,c=>`animal:${c.id}`,"animalFind",5),m=c=>`<span class="giant-animal-wrap" style="background:${c.bg}">${mi[c.id]}</span>`;oe({...s,gameKey:"animalFind",rounds:f.length,hintOnMiss:!0,onAgain:b,buildRound:c=>{const o=f[c],k=ye(o,ue,m,1);return{itemKey:`animal:${o.id}`,itemLabelVi:o.labelVi,itemLabelEn:o.labelEn,en:o.findEn,vi:o.findVi,say:[[o.findEn,"en-US"],[o.findVi,"vi-VN"]],opts:k.opts,answerIndex:k.answerIndex,giant:!0,nm:pe(ue,m,w=>w.exploreEn),nmVi:pe(ue,m,w=>w.exploreVi),win:[[`__sfx:${o.id}`,"sfx"],[o.exploreEn,"en-US"],[o.exploreVi,"vi-VN"]],we:`${o.labelEn}! ${o.e}`,wv:`${o.labelVi} nè! ${o.e}`}}})}function x(){const f=Ee(ue,c=>`animalSnd:${c.id}`,"animalSound",5),m=c=>`<span class="giant-animal-wrap" style="background:${c.bg}">${mi[c.id]}</span>`;oe({...s,gameKey:"animalSound",rounds:f.length,hintOnMiss:!0,onAgain:x,buildRound:c=>{const o=f[c],k=ye(o,ue,m,1),w=G()==="en"?"🔊 Tap to hear the sound again!":"🔊 Chạm để nghe lại tiếng kêu!";return{itemKey:`animalSnd:${o.id}`,itemLabelVi:`Tiếng kêu: ${o.labelVi}`,itemLabelEn:`Sound: ${o.labelEn}`,vis:`<button type="button" class="sound-bubble" id="replay-sfx">${w}</button>`,en:o.whoEn,vi:o.whoVi,say:[[`__sfx:${o.id}`,"sfx"],[o.whoEn,"en-US"],[o.whoVi,"vi-VN"]],opts:k.opts,answerIndex:k.answerIndex,giant:!0,nm:pe(ue,m,v=>v.exploreEn),nmVi:pe(ue,m,v=>v.exploreVi),win:[[`__sfx:${o.id}`,"sfx"],[o.exploreEn,"en-US"],[o.exploreVi,"vi-VN"]],we:`${o.labelEn}! ${o.e}`,wv:`${o.labelVi} nè! ${o.e}`}}})}function p(){se();let f=0;const m=new Set;let c=!1,o=null;const k=G()==="en"?"⏸️ Pause":"⏸️ Dừng",w=G()==="en"?"▶️ Auto":"▶️ Tự chạy";e.innerHTML=`
      <section class="learn-layout">
        <div class="learn-left">
          <button class="say learn-card" id="card" aria-label="Chạm để nghe lại"></button>
          <div class="nav">
            <button class="big" id="pv" aria-label="Chữ trước">◀</button>
            <button class="big" id="sp" aria-label="Nghe lại">🔊</button>
            <button class="big" id="nx" aria-label="Chữ sau">▶</button>
            <button class="big alt auto-btn" id="vi-auto" aria-label="Tự chạy">${w}</button>
          </div>
        </div>
        <div class="learn-right">
          <div class="grid vi-grid" id="letter-grid"></div>
          <div class="vi-legend"><span class="legend-dot"></span> 7 chữ đặc trưng Tiếng Việt: Ă, Â, Đ, Ê, Ô, Ơ, Ư</div>
        </div>
      </section>
    `;const v=e.querySelector("#letter-grid"),_=e.querySelector("#card"),$=e.querySelector("#vi-auto");Se.forEach((M,D)=>{const j=document.createElement("button");j.className="lt"+(M.special?" special":""),j.textContent=M.c,j.addEventListener("click",()=>O(D)),v.appendChild(j)});function I(){c=!1,clearTimeout(o),$&&($.textContent=w,$.classList.remove("active"))}function O(M,D=!1){if(!e.contains(_)){I();return}clearTimeout(o),!D&&c&&I(),f=M;const j=Se[M];m.has(M)||(m.add(M),m.size===6&&g.recordGameResult("learnVi",{correctFirst:6,total:6}).questCompleted&&a&&a(G()==="en"?"🎯 Daily Goal Complete! +3 ⭐":"🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐")),_.innerHTML=`
        <div class="L">${j.c} ${j.low}</div>
        <div class="E"><span class="b">${j.e}</span></div>
        <div class="en">${j.label}</div>
        <div class="vi">${K(j.word)}</div>
      `,Array.from(v.children).forEach((Y,re)=>{Y.classList.toggle("on",re===M),Y.classList.toggle("seen",m.has(re))}),N(),T("pop"),X([[j.read,"vi-VN"]],()=>{c&&e.contains(_)&&(o=setTimeout(()=>{c&&e.contains(_)&&O((f+1)%Se.length,!0)},1250))})}e.querySelector("#pv").addEventListener("click",()=>O((f+Se.length-1)%Se.length)),e.querySelector("#nx").addEventListener("click",()=>O((f+1)%Se.length)),e.querySelector("#sp").addEventListener("click",()=>O(f)),_.addEventListener("click",()=>O(f)),$.addEventListener("click",()=>{N(),c?I():(c=!0,$.textContent=k,$.classList.add("active"),O(f,!0))}),O(0)}function h(){const f=Ee(Se,m=>`viLetter:${m.c}`,"findVi",6);oe({...s,gameKey:"findVi",rounds:f.length,hintOnMiss:!0,forceVietnamese:!0,onAgain:h,buildRound:m=>{const c=f[m],o=ce([c.c,...c.conf.slice(0,2)]);return{itemKey:`viLetter:${c.c}`,itemLabelVi:c.label,itemLabelEn:`Letter ${c.c}`,en:"Listen & find the Vietnamese letter!",vi:"Bé nghe và chạm vào chữ đúng nhé!",say:[[`${c.call} đâu nhỉ?`,"vi-VN"]],opts:o,answerIndex:o.indexOf(c.c),nm:pe(Se,k=>k.c,k=>k.call),nmVi:pe(Se,k=>k.c,k=>k.call),win:[[c.read,"vi-VN"]],we:`${c.c}  ${c.e}`,wv:`${c.label} · ${K(c.word)} ${c.e}`}}})}function C(){const f=Ee(Zn,m=>`syl:${m.id}`,"ghepVan",6);oe({...s,gameKey:"ghepVan",rounds:f.length,hintOnMiss:!0,forceVietnamese:!0,onAgain:C,buildRound:m=>{const c=f[m],o=ce([c.rime,...c.wrongs]);return{itemKey:`syl:${c.id}`,itemLabelVi:`Ghép vần: ${c.word}`,itemLabelEn:`Syllable: ${c.word}`,vis:`
            <div class="spell-emo">${c.e}</div>
            <div class="syl-eq">
              <span class="syl-part">${c.onset}</span>
              <span class="syl-plus">+</span>
              <span class="syl-blank">?</span>
            </div>
          `,en:"Blend the syllable!",vi:"Nghe và ghép vần đúng nhé!",say:[[`Ghép vần từ ${c.full} nhé!`,"vi-VN"]],opts:o,answerIndex:o.indexOf(c.rime),num:!0,win:[[c.spell,"vi-VN"]],we:`${c.onset} + ${c.rime} = ${c.word}!`,wv:`${c.onset} + ${c.rime} = ${c.word} (${c.full})`}}})}function d(){const f=Ee(Kn,m=>`tone:${m.id}`,"dauThanh",6);oe({...s,gameKey:"dauThanh",rounds:f.length,hintOnMiss:!0,forceVietnamese:!0,onAgain:d,buildRound:m=>{const c=f[m],o=ce([c.word,...c.wrongs]);return{itemKey:`tone:${c.id}`,itemLabelVi:`${K(c.word)} (${c.toneName})`,itemLabelEn:`Tone: ${c.word}`,vis:`<div class="wordpic-emo">${c.e}</div>`,en:"Listen & choose the right tone!",vi:"Nghe và chọn từ viết đúng dấu nhé!",say:[[`Từ nào viết đúng: ${c.full}?`,"vi-VN"]],opts:o,answerIndex:o.indexOf(c.word),txt:!0,win:[[`${K(c.full)}, ${c.toneName}.`,"vi-VN"]],we:`${c.word} (${c.toneName})`,wv:`${K(c.word)} · ${c.toneName}`}}})}function A(){se();let f=0;const m=new Set;let c=!1,o=null;const k=G()==="en"?"⏸️ Pause":"⏸️ Dừng",w=G()==="en"?"▶️ Auto":"▶️ Tự chạy";e.innerHTML=`
      <section class="learn-layout">
        <div class="learn-left">
          <button class="say learn-card" id="card" aria-label="Replay"></button>
          <div class="nav">
            <button class="big" id="pv" aria-label="Previous">◀</button>
            <button class="big" id="sp" aria-label="Replay">🔊</button>
            <button class="big" id="nx" aria-label="Next">▶</button>
            <button class="big alt auto-btn" id="en-auto" aria-label="Auto play">${w}</button>
          </div>
        </div>
        <div class="learn-right">
          <div class="grid" id="letter-grid"></div>
        </div>
      </section>
    `;const v=e.querySelector("#letter-grid"),_=e.querySelector("#card"),$=e.querySelector("#en-auto");qe.forEach((M,D)=>{const j=document.createElement("button");j.className="lt",j.textContent=M.c,j.addEventListener("click",()=>O(D)),v.appendChild(j)});function I(){c=!1,clearTimeout(o),$&&($.textContent=w,$.classList.remove("active"))}function O(M,D=!1){if(!e.contains(_)){I();return}clearTimeout(o),!D&&c&&I(),f=M;const j=qe[M],Y=G();m.has(M)||(m.add(M),m.size===5&&g.recordGameResult("learn",{correctFirst:5,total:5}).questCompleted&&a&&a(Y==="en"?"🎯 Daily Goal Complete! +3 ⭐":"🎯 Hoàn thành Nhiệm vụ hôm nay! +3 ⭐")),_.innerHTML=`
        <div class="L">${j.c} ${j.c.toLowerCase()}</div>
        <div class="E"><span class="b">${j.e}</span></div>
        <div class="en">${Y==="vi"?K(j.vi):j.ph}</div>
        ${Y==="en"?"":`<div class="vi">${Y==="vi"?j.ph:j.vi}</div>`}
      `,Array.from(v.children).forEach((de,he)=>{de.classList.toggle("on",he===M),de.classList.toggle("seen",m.has(he))}),N(),T("pop");const re=Y==="en"?[[`${j.c}!`,"en-US"],[j.fx,"en-US"]]:Y==="vi"?[[`${j.c}!`,"en-US"],[j.vi,"vi-VN"]]:[[`${j.c}!`,"en-US"],[j.fx,"en-US"],[j.vi,"vi-VN"]];X(re,()=>{c&&e.contains(_)&&(o=setTimeout(()=>{c&&e.contains(_)&&O((f+1)%26,!0)},1250))})}e.querySelector("#pv").addEventListener("click",()=>O((f+25)%26)),e.querySelector("#nx").addEventListener("click",()=>O((f+1)%26)),e.querySelector("#sp").addEventListener("click",()=>O(f)),_.addEventListener("click",()=>O(f)),$.addEventListener("click",()=>{N(),c?I():(c=!0,$.textContent=k,$.classList.add("active"),O(f,!0))}),O(0)}function L(){const f=Ee(qe,c=>`abc:${c.c}`,"find",5),m=G();oe({...s,gameKey:"find",rounds:5,hintOnMiss:!0,keepEnglishWord:!0,onAgain:L,buildRound:c=>{const o=f[c],k=ye(o,qe,w=>w.c);return{itemKey:`abc:${o.c}`,itemLabelVi:`ABC: ${o.c}`,itemLabelEn:`ABC: ${o.c}`,en:`Where is the letter ${o.c}?`,vi:`Tìm chữ cái tiếng Anh "${o.c}" nhé!`,say:m==="vi"?[["Tìm chữ cái tiếng Anh này nhé!","vi-VN"],[`${o.c}!`,"en-US"]]:[["Where is the letter","en-US"],[`${o.c}!`,"en-US"]],opts:k.opts,answerIndex:k.answerIndex,nm:pe(qe,w=>w.c,w=>`${w.c}!`),nmVi:pe(qe,w=>w.c,w=>""),win:[[o.fx,"en-US"],[o.vi,"vi-VN"]],we:`${o.c}  ${o.e}`,wv:`${o.c} · ${o.vi}`}}})}function B(){const f=ce(qi).slice(0,5),m=ne();oe({...s,gameKey:"picnic",rounds:5,hintOnMiss:!0,onAgain:B,buildRound:c=>{const o=f[c],k=ye(o,f,w=>w.e);return{vis:`<div id="basket"><small>${m.picnicBasket}</small>${f.slice(0,c).map(w=>w.e).join(" ")||"🧺"}</div>`,en:`Where is the ${o.en}?`,vi:`${K(o.vi)} đâu nhỉ?`,say:[[`Where is the ${o.en}?`,"en-US"],[`${o.vi} đâu nhỉ?`,"vi-VN"]],opts:k.opts,answerIndex:k.answerIndex,nm:pe(qi,w=>w.e,w=>w.en),nmVi:pe(qi,w=>w.e,w=>w.vi),win:[[`${o.en}!`,"en-US"],[o.vi,"vi-VN"]],we:`${o.en}!  ${o.e}`,wv:`${K(o.vi)} ${o.e}`}}})}function P(){oe({...s,gameKey:"count",rounds:6,hintOnMiss:!0,onAgain:P,buildRound:()=>{const f=1+z(10),m=Zi(["🍎","⭐","🐟","🚗","🌸","🐶","🦋"]),c=Ii(f,{min:1,max:12});return{vis:`<div class="count-items">${(m+" ").repeat(f).trim()}</div>`,en:"How many?",vi:"Có mấy cái nhỉ?",say:[["How many? Let’s count!","en-US"],["Có mấy cái nhỉ? Bé đếm nào!","vi-VN"]],opts:c.opts,answerIndex:c.answerIndex,num:!0,win:[[`${f}!`,"en-US"],[`có ${f}`,"vi-VN"]],we:`${f}!`,wv:`Có ${f}`}}})}function U(){const f=typeof n=="function"&&n()===0,m=Ee(ei,c=>`color:${c.en}`,"color",f?5:6);oe({...s,gameKey:"color",rounds:m.length,hintOnMiss:!0,onAgain:U,buildRound:c=>{const o=m[c],k=ye(o,ei,w=>Ui(w),f?1:2);return{itemKey:`color:${o.en}`,itemLabelVi:`Màu ${o.vi}`,itemLabelEn:K(o.en),en:`Where is the ${o.en} one?`,vi:`Màu ${o.vi} đâu nhỉ?`,say:[[`Where is the ${o.en} one?`,"en-US"],[`Màu ${o.vi} đâu nhỉ?`,"vi-VN"]],opts:k.opts,answerIndex:k.answerIndex,giant:f,svgOpt:!f,nm:pe(ei,w=>Ui(w),w=>w.en),nmVi:pe(ei,w=>Ui(w),w=>`Màu ${w.vi}`),win:[[`${o.en}!`,"en-US"],[`màu ${o.vi}`,"vi-VN"]],we:`${K(o.en)}!`,wv:`Màu ${o.vi}`}}})}function Z(){const f=Ee(ii,m=>`shape:${m.en}`,"shape",6);oe({...s,gameKey:"shape",rounds:6,hintOnMiss:!0,onAgain:Z,buildRound:m=>{const c=f[m],o=ye(c,ii,k=>k.svg);return{itemKey:`shape:${c.en}`,itemLabelVi:K(c.vi),itemLabelEn:K(c.en),en:`Where is the ${c.en}?`,vi:`${K(c.vi)} đâu nhỉ?`,say:[[`Where is the ${c.en}?`,"en-US"],[`${c.vi} đâu nhỉ?`,"vi-VN"]],opts:o.opts,answerIndex:o.answerIndex,svgOpt:!0,nm:pe(ii,k=>k.svg,k=>k.en),nmVi:pe(ii,k=>k.svg,k=>k.vi),win:[[`${c.en}!`,"en-US"],[c.vi,"vi-VN"]],we:`${K(c.en)}!`,wv:K(c.vi)}}})}function Q(f,m){se();const c=ne(),o=G(),k=ce(en).slice(0,f),w=ce(k.flatMap((de,he)=>[{uid:he*2,...de},{uid:he*2+1,...de}]));let v=[],_=new Set,$=0,I=!1;const O=Be("Match the pairs!",c.memoryHint(0,f));e.innerHTML=`
      <section class="game-stage">
        <div class="stage-head">
          ${Me("happy","sm")}
          <div class="say">
            <div class="en" id="mem-en">${O.primary}</div>
            <div class="vi" id="mem-vi" ${O.secondary?"":"hidden"}>${O.secondary}</div>
          </div>
        </div>
        <div class="mem-grid" id="mem-grid">
          ${w.map((de,he)=>`
              <button class="mem-card" data-idx="${he}" aria-label="${he+1}">
                <span class="mem-front">❓</span>
                <span class="mem-back">${de.e}</span>
              </button>
            `).join("")}
        </div>
      </section>
    `,X(me([["Match the pairs!","en-US"],["Lật 2 thẻ giống nhau nhé!","vi-VN"]]));const M=e.querySelector("#mem-grid"),D=Array.from(e.querySelectorAll(".mem-card")),j=e.querySelector("#mem-en"),Y=e.querySelector("#mem-vi"),re=()=>!!(M&&e.contains(M));D.forEach((de,he)=>{de.addEventListener("click",()=>{if(I)return;const Te=w[he];if(!(_.has(Te.id)||v.some(J=>J.idx===he))&&(N(),T("flip"),de.classList.add("open"),v.push({idx:he,btn:de,card:Te}),v.length===2)){$++,I=!0;const[J,Ae]=v;if(J.card.id===Ae.card.id){_.add(J.card.id),J.btn.classList.add("matched"),Ae.btn.classList.add("matched"),we(e,"dance"),xe(),T("good");const di=g.addStar(1);if(di.length&&a){const be=di[0];a(c.toastSticker(be.emoji,o==="en"?be.en:be.vi))}const fe=Be(`${K(J.card.en)}! ${J.card.e} (${_.size}/${f})`,`${K(J.card.vi)} ${J.card.e} (${_.size}/${f})`);j.textContent=fe.primary,Y.textContent=fe.secondary,Y.hidden=!fe.secondary,v=[],X(me([[`${J.card.en}!`,"en-US"],[J.card.vi,"vi-VN"]]),()=>{if(re()&&(I=!1,_.size===f)){const be=$<=f+2?f:Math.max(1,f-1);Ki({viewEl:e,gameKey:m,emoji:"🧠",subtitle:c.memoryWin(f,$),correctFirst:be,total:f,onAgain:()=>Q(f,m),onMenu:i,onCelebrate:t})}})}else T("bad"),we(e,"tilt"),setTimeout(()=>{re()&&(J.btn.classList.remove("open"),Ae.btn.classList.remove("open"),v=[],I=!1)},720)}})})}function W({minLen:f,maxLen:m,count:c,gameKey:o}){se();const k=ne(),w=G(),v=hi.filter(M=>new RegExp(`^[a-z]{${f},${m}}$`).test(M.en)),_=ce(v).slice(0,c);let $=0,I=0;function O(){const M=_[$],D=M.en.toUpperCase();let j=0,Y=!1;const re=D.split("").map(()=>"_"),de=ce("AEIOUSTMNPRBCDLKH".split("").filter(fe=>!D.includes(fe))).slice(0,2),he=ce([...D.split(""),...de]),Te=Be("Spell the word!",`Ghép chữ tiếng Anh: ${M.vi}`);e.innerHTML=`
        <section class="game-stage">
          ${Pt(_.length,$)}
          <div class="stage-head">
            ${Me("happy","sm")}
            <button class="say say-btn" id="sp-replay" aria-label="Replay">
              <span class="say-replay" aria-hidden="true">🔊</span>
              <div class="en" id="en">${Te.primary}</div>
              <div class="vi" id="vi" ${Te.secondary?"":"hidden"}>${Te.secondary}</div>
            </button>
          </div>
          <div class="vis">
            <div class="spell-emo">${M.e}</div>
            <div class="bigt spell-slots" id="sl"></div>
          </div>
          <div id="choices" class="choices"></div>
        </section>
      `;const J=e.querySelector(".game-stage"),Ae=()=>{const fe=e.querySelector("#sl");fe&&(fe.textContent=re.join(" "))};Ae(),e.querySelector("#sp-replay").addEventListener("click",()=>{N(),X(me([[M.en,"en-US"],[M.vi,"vi-VN"]],{keepEnglishWord:!0}))});const di=e.querySelector("#choices");he.forEach(fe=>{const be=document.createElement("button");be.className="pick sp",be.textContent=fe,be.addEventListener("click",()=>{if(!be.disabled)if(fe===D[j])if(re[j]=fe,j++,Ae(),be.disabled=!0,be.classList.add("correct"),N(),T("pop"),j===D.length){Y||I++,we(e,"dance"),xe(),T("good");const De=g.addStar(1);if(De.length&&a){const Ti=De[0];a(k.toastSticker(Ti.emoji,w==="en"?Ti.en:Ti.vi))}const Re=Be(`${K(M.en)}!`,`${K(M.en)} · ${K(M.vi)}`);e.querySelector("#en").textContent=Re.primary;const lt=e.querySelector("#vi");lt.textContent=Re.secondary,lt.hidden=!Re.secondary,X(me([[`${M.en}!`,"en-US"],[M.vi,"vi-VN"]],{keepEnglishWord:!0}),()=>{!J||!e.contains(J)||($++,$<_.length?O():Ki({viewEl:e,gameKey:o,emoji:"🔠",subtitle:k.spellWin(_.length),correctFirst:I,total:_.length,onAgain:()=>W({minLen:f,maxLen:m,count:c,gameKey:o}),onMenu:i,onCelebrate:t}))})}else xt(fe,"en-US");else{Y=!0,Vi(),T("bad"),we(e,"tilt");const De=Be("Try again!",k.tryAgainSpell);e.querySelector("#en").textContent=De.primary;const Re=e.querySelector("#vi");Re.textContent=De.secondary,Re.hidden=!De.secondary,xt(fe,"en-US")}}),di.appendChild(be)}),X(w==="en"?[["Spell the word!","en-US"],[M.en,"en-US"]]:w==="vi"?[["Ghép chữ thành từ nhé!","vi-VN"],[M.vi,"vi-VN"]]:[["Spell the word!","en-US"],[M.vi,"vi-VN"]])}O()}function E(){const f=G(),m=ce(hi).slice(0,6);oe({...s,gameKey:"wordpic",rounds:6,hintOnMiss:!0,keepEnglishWord:f!=="vi",onAgain:E,buildRound:c=>{const o=m[c],k=ye(o,hi,w=>f==="vi"?K(w.vi):w.en);return{vis:`<div class="wordpic-emo">${o.e}</div>`,en:"What is this?",vi:"Đây là gì nhỉ?",say:[["What is this?","en-US"],["Đây là gì nhỉ?","vi-VN"]],opts:k.opts,answerIndex:k.answerIndex,txt:!0,win:[[`${o.en}!`,"en-US"],[o.vi,"vi-VN"]],we:`${K(o.en)}!`,wv:K(o.vi)}}})}function y(f,m,c,o,k){const w=Ii(k,{min:0});return{vis:`${f?`<div class="math-vis">${f}</div>`:""}<div class="bigt">${m} = ?</div>`,en:"Calculate!",vi:"Bằng mấy nhỉ?",say:[[`What is ${o}?`,"en-US"],[`${c} bằng mấy?`,"vi-VN"]],opts:w.opts,answerIndex:w.answerIndex,num:!0,win:[[String(k),"en-US"],[String(k),"vi-VN"]],we:`${m} = ${k}`,wv:`${m} = ${k}`}}function V(){oe({...s,gameKey:"add10",rounds:6,hintOnMiss:!0,onAgain:V,buildRound:()=>{const f=Zi(["🍎","🐟","🌸","⭐"]);if(z(2)){const w=1+z(5),v=1+z(5);return y(`${f.repeat(w)} <span class="op">+</span> ${f.repeat(v)}`,`${w} + ${v}`,`${w} cộng ${v}`,`${w} plus ${v}`,w+v)}const m=2+z(8),c=1+z(m-1),o=f.repeat(m-c),k=Array.from({length:c},()=>`<span class="crossed">${f}</span>`).join("");return y(`${o}${k}`,`${m} − ${c}`,`${m} trừ ${c}`,`${m} minus ${c}`,m-c)}})}function S(){oe({...s,gameKey:"math2",rounds:8,hintOnMiss:!1,showScore:!0,onAgain:S,buildRound:()=>{const f=z(3);if(f===0){const o=10+z(41),k=10+z(90-o);return y("",`${o} + ${k}`,`${o} cộng ${k}`,`${o} plus ${k}`,o+k)}if(f===1){const o=30+z(70),k=10+z(o-19);return y("",`${o} − ${k}`,`${o} trừ ${k}`,`${o} minus ${k}`,o-k)}const m=2+z(9),c=2+z(9);return y("",`${m} × ${c}`,`${m} nhân ${c}`,`${m} times ${c}`,m*c)}})}function q(){oe({...s,gameKey:"math3",rounds:8,hintOnMiss:!1,showScore:!0,onAgain:q,buildRound:()=>{const f=z(3);if(f===0){const k=6+z(7),w=6+z(7);return y("",`${k} × ${w}`,`${k} nhân ${w}`,`${k} times ${w}`,k*w)}if(f===1){const k=2+z(11),w=2+z(11),v=k*w;return y("",`${v} ÷ ${k}`,`${v} chia ${k}`,`${v} divided by ${k}`,w)}const m=1+z(9),c=1+z(9),o=2+z(8);return y("",`(${m} + ${c}) × ${o}`,`mở ngoặc ${m} cộng ${c}, đóng ngoặc, nhân ${o}`,`${m} plus ${c}, times ${o}`,(m+c)*o)}})}function H(f,m){oe({...s,gameKey:m,rounds:8,hintOnMiss:!1,showScore:!0,onAgain:()=>H(f,m),buildRound:()=>{const c=f?z(4):0;let o;if(c===0){const w=f?5+z(20):1+z(10),v=f?4+z(9):2+z(4);o=[0,1,2,3,4].map(_=>w+v*_)}else if(c===1){const w=1+z(3),v=2+z(2);o=[0,1,2,3,4].map(_=>w*Math.pow(v,_))}else if(c===2){const w=2+z(5);o=[0,1,2,3,4].map(v=>(w+v)*(w+v))}else for(o=[1+z(3),2+z(3)];o.length<5;)o.push(o[o.length-1]+o[o.length-2]);const k=Ii(o[4],{min:1});return{vis:`<div class="bigt pattern-seq">${o.slice(0,4).join(", ")}, ?</div>`,en:"What comes next?",vi:"Số tiếp theo là số nào?",say:[["What comes next?","en-US"],["Số tiếp theo là số nào?","vi-VN"]],opts:k.opts,answerIndex:k.answerIndex,num:!0,win:[[String(o[4]),"en-US"],[String(o[4]),"vi-VN"]],we:`Next is ${o[4]}!`,wv:`Số tiếp theo là ${o[4]}`}}})}function F(f,m,c=!1){const o=G(),k=ce(f).slice(0,8);oe({...s,gameKey:m,rounds:8,hintOnMiss:!1,showScore:!0,keepEnglishWord:!0,onAgain:()=>F(f,m,c),buildRound:w=>{const v=k[w];if(o==="en"){if(c){const I=ye(v,f,O=>O.clueEn);return{vis:`<div class="bigt">${v.en}</div>`,en:"What does this word mean?",vi:"Từ này nghĩa là gì?",say:[[v.en,"en-US"]],opts:I.opts,answerIndex:I.answerIndex,txt:!0,win:[[`${v.en}!`,"en-US"]],we:`${K(v.en)}!`,wv:v.vi}}const $=ye(v,f,I=>I.e);return{vis:`<div class="bigt">${v.en}</div>`,en:"Match the picture!",vi:"Chọn hình đúng nhé!",say:[[v.en,"en-US"]],opts:$.opts,answerIndex:$.answerIndex,win:[[`${v.en}!`,"en-US"]],we:`${K(v.en)} ${v.e}`,wv:v.vi}}const _=ye(v,f,$=>$.vi);return{vis:`<div class="bigt">${v.en}</div>`,en:"What does it mean?",vi:"Từ này nghĩa là gì?",say:[[v.en,"en-US"]],opts:_.opts,answerIndex:_.answerIndex,txt:!0,win:[[`${v.en}!`,"en-US"],[v.vi,"vi-VN"]],we:K(v.en),wv:K(v.vi)}}})}return{animalExplore:u,animalFind:b,animalSound:x,learnVi:p,findVi:h,ghepVan:C,dauThanh:d,learn:A,find:L,picnic:B,count:P,color:U,shape:Z,memory1:()=>Q(4,"memory1"),spell:()=>W({minLen:3,maxLen:4,count:4,gameKey:"spell"}),wordpic:E,add10:V,memory2:()=>Q(6,"memory2"),math2:S,pat1:()=>H(!1,"pat1"),spell2:()=>W({minLen:5,maxLen:6,count:4,gameKey:"spell2"}),mean1:()=>F(hi,"mean1",!1),math3:q,pat2:()=>H(!0,"pat2"),mean2:()=>F(Jt,"mean2",!0),...r,...l}}const te=e=>document.getElementById(e),ae=te("view"),ia=te("ov"),bi=te("toast"),Je=te("audio-unlock-bar");let We=null,xi=null,ze=null,ve="ages",wi=!0,$t=null;const _i=document.createElement("div");_i.className="topic-stage";function Nt(){if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=te("confetti");if(!e)return;const i=e.getContext("2d");if(!i)return;e.width=window.innerWidth,e.height=window.innerHeight;const t=["#ff6b6b","#ffd93d","#6bcb77","#4d96ff","#c77dff","#ff9f43"],a=Array.from({length:55},()=>({x:Math.random()*e.width,y:-20-Math.random()*140,w:8+Math.random()*6,h:5+Math.random()*5,vx:(Math.random()-.5)*4,vy:2.5+Math.random()*4,rot:Math.random()*Math.PI*2,vrot:(Math.random()-.5)*.25,color:t[Math.floor(Math.random()*t.length)]}));let n=0;function s(){n++,i.clearRect(0,0,e.width,e.height),a.forEach(r=>{r.x+=r.vx,r.y+=r.vy,r.vy+=.06,r.rot+=r.vrot,i.save(),i.translate(r.x,r.y),i.rotate(r.rot),i.fillStyle=r.color,i.fillRect(-r.w/2,-r.h/2,r.w,r.h),i.restore()}),n<95?requestAnimationFrame(s):i.clearRect(0,0,e.width,e.height)}requestAnimationFrame(s)}function Ze(e){bi&&(clearTimeout($t),bi.textContent=e,bi.hidden=!1,$t=setTimeout(()=>{bi.hidden=!0},3e3))}function nt(){const e=g.settings.theme||"auto";e==="auto"?document.documentElement.removeAttribute("data-theme"):document.documentElement.setAttribute("data-theme",e);const i=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches,t=e==="dark"||e==="auto"&&i;Pe.isNativePlatform()&&Yt.setStyle({style:t?gi.Dark:gi.Light}).catch(()=>{})}function Mi(){const e=g.activeProfile,i=ni.find(l=>l.id===e.avatar)||ni[0],t=G(),a=ne(),n=ci.find(l=>l.id===t)||ci[2];document.documentElement.lang=t==="en"?"en":"vi",te("profile-avatar").textContent=i.emoji,te("profile-name").textContent=e.name,te("stars").textContent=`⭐ ${e.stars||0}`,te("sticker-dot").hidden=!e.hasUnseenSticker;const s=te("lang-btn");s&&(s.textContent=`${n.flag} ${n.short}`,s.setAttribute("aria-label",a.chooseLang)),te("home").setAttribute("aria-label",a.homeAria),te("profile-pill").setAttribute("aria-label",a.profileAria),te("stickers-btn").setAttribute("aria-label",a.stickersAria),te("gear").setAttribute("aria-label",a.parentAria);const r=!g.settings.tts&&!g.settings.sfx;te("mute-btn").textContent=r?"🔇":"🔊",te("mute-btn").setAttribute("aria-label",a.muteAria)}function Et(e){return String(e).replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i])}function Yi(){Mi(),ve==="ages"?Ue():ve==="games"?at(We??0):ve==="stickers"?ct():ve==="wardrobe"?ot():ve==="play"&&xi&&ze&&st(xi,ze)}function ta(e){g.updateSettings({language:e}),Ze(e==="vi"?"🌐 Đã chuyển sang Tiếng Việt":e==="en"?"🌐 Switched to English":"🌐 Chế độ Song ngữ (Việt + Anh)"),Yi()}function Ue(){se(),Mt(null),qt(null),ve="ages",We=null,ze=null;const e=g.activeProfile,i=G(),t=ne(),a=Be(`Hello, ${e.name}!`,`Xin chào, ${e.name}!`),n=t.agePromptSub,s=g.getDailyQuest(),r=Math.min(s.gamesToday,s.target),l=Math.round(r/s.target*100),u=g.getAvailableStars(),b=s.claimed?i==="en"?"🎯 Daily Quest Done! (+3 ⭐ earned)":"🎯 Đã hoàn thành nhiệm vụ hôm nay! (+3 ⭐)":i==="en"?`🎯 Today’s Quest: Play ${r}/${s.target} games → +3 ⭐`:`🎯 Nhiệm vụ hôm nay: Chơi ${r}/${s.target} ván → Thưởng +3 ⭐`,x=i==="en"?`🐻 Dress Bear (${u}⭐)`:`🐻 Tủ đồ Gấu (${u}⭐)`;ae.innerHTML=`
    <section class="menu-screen">
      <div class="lang-bar" role="group" aria-label="${t.chooseLang}">
        ${ci.map(p=>`<button type="button" class="lang-chip ${i===p.id?"active":""}" data-set-lang="${p.id}">${p.label}</button>`).join("")}
      </div>

      <div class="hero-row">
        <button class="bear-tap" id="bear-greet" aria-label="Bear">
          ${Me("happy","md")}
        </button>
        <div class="say">
          <div class="en">${Et(a.primary)}</div>
          <div class="vi">${Et(n)}</div>
        </div>
      </div>

      <div class="quest-strip ${s.claimed?"done":""}">
        <div class="quest-info">
          <div class="quest-title">${b}</div>
          <div class="quest-bar"><i style="width:${l}%"></i></div>
        </div>
        <button type="button" class="wardrobe-pill-btn" id="open-wardrobe-home">${x}</button>
      </div>

      <div class="age-grid">
        ${Di.map(p=>{const h=i==="en"?p.titleEn:p.title,C=i==="en"?p.subtitleEn:p.subtitle;return`
            <button class="tile age-tile" data-age="${p.id}" style="--accent:${p.color}">
              <span class="tile-emo">${p.emoji}</span>
              <span class="tile-text">
                <strong>${h}</strong>
                <small>${C}</small>
              </span>
            </button>
          `}).join("")}
      </div>

      <div class="hint-p">${t.parentHint}</div>
    </section>
  `,ae.querySelectorAll("[data-set-lang]").forEach(p=>{p.addEventListener("click",()=>{N(),T("pop"),ta(p.dataset.setLang)})}),ae.querySelector("#bear-greet").addEventListener("click",()=>{N(),T("pop"),we(ae,"dance"),X(me([["Hello! Let’s play together!","en-US"],["Xin chào bé yêu! Cùng học chơi nào!","vi-VN"]]))}),ae.querySelector("#open-wardrobe-home").addEventListener("click",()=>{N(),T("pop"),ot()}),ae.querySelectorAll("[data-age]").forEach(p=>{p.addEventListener("click",()=>{N(),T("pop");const h=parseInt(p.dataset.age,10);g.updateProfile(g.activeProfile.id,{preferredAge:h}),at(h)})})}function at(e){se(),Mt(e),qt(e),ve="games",We=e,xi=null,ze=null;const i=Di[e]||Di[0],t=mt[e]||mt[0],a=g.activeProfile.gameStats||{},n=G(),s=ne(),r=(n==="en"?i.titleEn:i.title).toUpperCase(),l=n==="en"?`TOPICS · <span class="nowrap">${r}</span>`:`CHỦ ĐỀ · <span class="nowrap">${r}</span>`;ae.innerHTML=`
    <section class="menu-screen topic-hub-screen">
      <div class="topic-hub-head">
        <button type="button" class="topic-circle-back" id="hub-back-age" aria-label="${s.changeAge}">⬅</button>
        <div class="topic-banner-pill" id="bear-encourage" role="button" tabindex="0">
          <span class="banner-star">★</span>
          <span class="banner-text">${l}</span>
          <span class="banner-star">★</span>
        </div>
        <button type="button" class="bear-tap topic-mini-bear" id="bear-hub-tap" aria-label="Bear">
          ${Me("happy","sm")}
        </button>
      </div>

      <div class="topic-card-grid">
        ${t.map(b=>{const x=Math.max(0,...b.activities.map(C=>a[C.key]?.bestStars||0)),p=x>0?`<div class="topic-card-stars" aria-label="${x}/3">${[1,2,3].map(C=>`<span class="mini-st ${C<=x?"on":""}">★</span>`).join("")}</div>`:"",h=b.activities.length>1?`<span class="topic-mode-badge">${n==="en"?`${b.activities.length} modes`:`${b.activities.length} chế độ`}</span>`:"";return`
              <button
                type="button"
                class="topic-card"
                data-topic="${b.id}"
                style="--t-bg:${b.bg};--t-border:${b.border};--t-pill:${b.pill}"
              >
                ${p}
                ${h}
                <span class="topic-circle">${an[b.icon]||""}</span>
                <span class="topic-pill-label">${n==="en"?b.titleEn:b.titleVi}</span>
              </button>
            `}).join("")}
      </div>

      <div class="menu-footer-actions">
        <button class="big alt" id="change-age-btn">${s.changeAge}</button>
        <button class="big alt" id="open-wardrobe-btn">${n==="en"?"🐻 Dress Bear":"🐻 Tủ đồ Gấu"}</button>
        <button class="big alt" id="open-stickers-btn">${s.stickerBookBtn}</button>
      </div>
    </section>
  `;const u=()=>{N(),T("pop"),we(ae,"dance"),X(me([["Pick a fun game!","en-US"],["Chọn trò chơi bé thích nào!","vi-VN"]]))};ae.querySelector("#bear-encourage").addEventListener("click",u),ae.querySelector("#bear-hub-tap").addEventListener("click",u),ae.querySelector("#hub-back-age").addEventListener("click",()=>{N(),T("pop"),Ue()}),ae.querySelectorAll("[data-topic]").forEach(b=>{b.addEventListener("click",()=>{N(),T("pop");const x=t.find(p=>p.id===b.dataset.topic);x&&x.activities.length&&st(x,x.activities[0].key)})}),ae.querySelector("#change-age-btn").addEventListener("click",()=>{N(),T("pop"),Ue()}),ae.querySelector("#open-wardrobe-btn").addEventListener("click",()=>{N(),T("pop"),ot()}),ae.querySelector("#open-stickers-btn").addEventListener("click",()=>{N(),T("pop"),ct()})}function st(e,i){se(),ve="play",xi=e,ze=i;const t=G();ae.innerHTML="";const a=document.createElement("section");a.className="topic-workspace";const n=document.createElement("div");n.className="topic-bar",n.style.setProperty("--t-pill",e.pill),n.innerHTML=`
    <button type="button" class="topic-circle-back sm" id="topic-back-btn" aria-label="${ne().backTopicsAria}">⬅</button>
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
  `,a.appendChild(n),_i.innerHTML="",a.appendChild(_i),ae.appendChild(a),n.querySelector("#topic-back-btn").addEventListener("click",()=>{N(),T("pop"),ri()}),n.querySelectorAll("[data-act]").forEach(s=>{s.addEventListener("click",()=>{s.dataset.act!==ze&&(N(),T("pop"),st(e,s.dataset.act))})}),Ct[i]&&Ct[i]()}function ri(){We===null?Ue():at(We)}function ct(){ve="stickers",Rn(ae,ri)}function ot(){ve="wardrobe",Hn(ae,{onBack:ri,onCelebrate:Nt,onToast:Ze})}const Ct=ea({viewEl:_i,onMenu:ri,onCelebrate:Nt,onToast:Ze,getAgeId:()=>We??0}),ge=zn({overlayEl:ia,onThemeChange:nt,onLanguageChange:e=>{Ze(e==="vi"?"🌐 Đã chuyển sang Tiếng Việt":e==="en"?"🌐 Switched to English":"🌐 Chế độ Song ngữ (Việt + Anh)"),Yi()},onProfileSwitched:Yi,onUnlocked:Mi});te("home").addEventListener("click",()=>{g.settings.timerLocked||ge.isOpen()||(N(),T("pop"),ve==="play"||ve==="stickers"||ve==="wardrobe"?ri():Ue())});te("profile-pill").addEventListener("click",()=>{g.settings.timerLocked||ge.isOpen()||(N(),T("pop"),ge.openFromGear())});te("stickers-btn").addEventListener("click",()=>{g.settings.timerLocked||ge.isOpen()||(N(),T("pop"),ct())});te("lang-btn").addEventListener("click",()=>{g.settings.timerLocked||ge.isOpen()||(N(),T("pop"),ge.openLanguagePicker())});te("mute-btn").addEventListener("click",()=>{if(ge.isOpen())return;N();const e=ne();!g.settings.tts&&!g.settings.sfx?(g.updateSettings({tts:!0,sfx:!0}),Ge(!1),T("pop"),Ze(e.muteOn)):(g.updateSettings({tts:!1,sfx:!1}),Ge(!0),Ze(e.muteOff))});te("gear").addEventListener("click",()=>{ge.isOpen()||(N(),T("pop"),ge.openFromGear())});document.addEventListener("visibilitychange",()=>{wi=document.visibilityState==="visible",wi?Li():se()});window.addEventListener("pageshow",()=>{Li()});window.addEventListener("focus",()=>{Li()});Je&&(wn(e=>{const i=g.settings.tts||g.settings.sfx;e&&i?(Je.textContent=G()==="en"?"🔊 Tap here to turn on sound":"🔊 Chạm vào đây để bật âm thanh",Je.hidden=!1):Je.hidden=!0}),Je.addEventListener("click",()=>{N(),Ci(!0),T("pop")}));Pe.isNativePlatform()&&Zt.addListener("appStateChange",({isActive:e})=>{wi=e,e?Li():se()}).catch(()=>{});setInterval(()=>{if(!wi||ge.isOpen()||g.settings.timerLocked)return;g.addActivePlayTime(1e3)&&ge.showTimeUpLock()},1e3);g.subscribe(Mi);En();nt();Mi();if(window.matchMedia)try{window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",nt)}catch{}g.settings.timerLocked?(Ue(),ge.showTimeUpLock()):Ue();Pe.isNativePlatform()&&Kt.hide({fadeOutDuration:280}).catch(()=>{});export{Wi as I,ki as N,Xi as W};
