(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const c of n)if(c.type==="childList")for(const r of c.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function t(n){const c={};return n.integrity&&(c.integrity=n.integrity),n.referrerPolicy&&(c.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?c.credentials="include":n.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(n){if(n.ep)return;n.ep=!0;const c=t(n);fetch(n.href,c)}})();var qe;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(qe||(qe={}));class di extends Error{constructor(i,t,a){super(i),this.message=i,this.code=t,this.data=a}}const lt=e=>{var i,t;return e?.androidBridge?"android":!((t=(i=e?.webkit)===null||i===void 0?void 0:i.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},rt=e=>{const i=e.CapacitorCustomPlatform||null,t=e.Capacitor||{},a=t.Plugins=t.Plugins||{},n=()=>i!==null?i.name:lt(e),c=()=>n()!=="web",r=b=>{const _=g.get(b);return!!(_?.platforms.has(n())||u(b))},u=b=>{var _;return(_=t.PluginHeaders)===null||_===void 0?void 0:_.find(V=>V.name===b)},h=b=>e.console.error(b),g=new Map,C=(b,_={})=>{const V=g.get(b);if(V)return console.warn(`Capacitor plugin "${b}" already registered. Cannot register plugins twice.`),V.proxy;const f=n(),A=u(b);let E;const S=async()=>(!E&&f in _?E=typeof _[f]=="function"?E=await _[f]():E=_[f]:i!==null&&!E&&"web"in _&&(E=typeof _.web=="function"?E=await _.web():E=_.web),E),P=(k,x)=>{var $,M;if(A){const D=A?.methods.find(d=>x===d.name);if(D)return D.rtype==="promise"?d=>t.nativePromise(b,x.toString(),d):(d,v)=>t.nativeCallback(b,x.toString(),d,v);if(k)return($=k[x])===null||$===void 0?void 0:$.bind(k)}else{if(k)return(M=k[x])===null||M===void 0?void 0:M.bind(k);throw new di(`"${b}" plugin is not implemented on ${f}`,qe.Unimplemented)}},U=k=>{let x;const $=(...M)=>{const D=S().then(d=>{const v=P(d,k);if(v){const s=v(...M);return x=s?.remove,s}else throw new di(`"${b}.${k}()" is not implemented on ${f}`,qe.Unimplemented)});return k==="addListener"&&(D.remove=async()=>x()),D};return $.toString=()=>`${k.toString()}() { [capacitor code] }`,Object.defineProperty($,"name",{value:k,writable:!1,configurable:!1}),$},N=U("addListener"),G=U("removeListener"),O=(k,x)=>{const $=N({eventName:k},x).then(d=>d),M=async()=>{const d=await $;await G({eventName:k,callbackId:d})},D=new Promise(d=>$.then(()=>d({remove:M})));return D.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await M()},D},y=new Proxy({},{get(k,x){switch(x){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return A?O:N;case"removeListener":return G;default:return U(x)}}});return a[b]=y,g.set(b,{name:b,proxy:y,platforms:new Set([...Object.keys(_),...A?[f]:[]])}),y};return t.convertFileSrc||(t.convertFileSrc=b=>b),t.getPlatform=n,t.handleError=h,t.isNativePlatform=c,t.isPluginAvailable=r,t.registerPlugin=C,t.Exception=di,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},dt=e=>e.Capacitor=rt(e),ye=dt(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),xe=ye.registerPlugin;class Si{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(i,t){let a=!1;this.listeners[i]||(this.listeners[i]=[],a=!0),this.listeners[i].push(t);const c=this.windowListeners[i];c&&!c.registered&&this.addWindowListener(c),a&&this.sendRetainedArgumentsForEvent(i);const r=async()=>this.removeListener(i,t);return Promise.resolve({remove:r})}async removeAllListeners(){this.listeners={};for(const i in this.windowListeners)this.removeWindowListener(this.windowListeners[i]);this.windowListeners={}}notifyListeners(i,t,a){const n=this.listeners[i];if(!n){if(a){let c=this.retainedEventArguments[i];c||(c=[]),c.push(t),this.retainedEventArguments[i]=c}return}n.forEach(c=>c(t))}hasListeners(i){var t;return!!(!((t=this.listeners[i])===null||t===void 0)&&t.length)}registerWindowListener(i,t){this.windowListeners[t]={registered:!1,windowEventName:i,pluginEventName:t,handler:a=>{this.notifyListeners(t,a)}}}unimplemented(i="not implemented"){return new ye.Exception(i,qe.Unimplemented)}unavailable(i="not available"){return new ye.Exception(i,qe.Unavailable)}async removeListener(i,t){const a=this.listeners[i];if(!a)return;const n=a.indexOf(t);n!==-1&&this.listeners[i].splice(n,1),this.listeners[i].length||this.removeWindowListener(this.windowListeners[i])}addWindowListener(i){window.addEventListener(i.windowEventName,i.handler),i.registered=!0}removeWindowListener(i){i&&(window.removeEventListener(i.windowEventName,i.handler),i.registered=!1)}sendRetainedArgumentsForEvent(i){const t=this.retainedEventArguments[i];t&&(delete this.retainedEventArguments[i],t.forEach(a=>{this.notifyListeners(i,a)}))}}const Pi=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Bi=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class ht extends Si{async getCookies(){const i=document.cookie,t={};return i.split(";").forEach(a=>{if(a.length<=0)return;let[n,c]=a.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");n=Bi(n).trim(),c=Bi(c).trim(),t[n]=c}),t}async setCookie(i){try{const t=Pi(i.key),a=Pi(i.value),n=i.expires?`; expires=${i.expires.replace("expires=","")}`:"",c=(i.path||"/").replace("path=",""),r=i.url!=null&&i.url.length>0?`domain=${i.url}`:"";document.cookie=`${t}=${a||""}${n}; path=${c}; ${r};`}catch(t){return Promise.reject(t)}}async deleteCookie(i){try{document.cookie=`${i.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const i=document.cookie.split(";")||[];for(const t of i)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(i){return Promise.reject(i)}}async clearAllCookies(){try{await this.clearCookies()}catch(i){return Promise.reject(i)}}}xe("CapacitorCookies",{web:()=>new ht});const ut=async e=>new Promise((i,t)=>{const a=new FileReader;a.onload=()=>{const n=a.result;i(n.indexOf(",")>=0?n.split(",")[1]:n)},a.onerror=n=>t(n),a.readAsDataURL(e)}),ft=(e={})=>{const i=Object.keys(e);return Object.keys(e).map(n=>n.toLocaleLowerCase()).reduce((n,c,r)=>(n[c]=e[i[r]],n),{})},pt=(e,i=!0)=>e?Object.entries(e).reduce((a,n)=>{const[c,r]=n;let u,h;return Array.isArray(r)?(h="",r.forEach(g=>{u=i?encodeURIComponent(g):g,h+=`${c}=${u}&`}),h.slice(0,-1)):(u=i?encodeURIComponent(r):r,h=`${c}=${u}`),`${a}&${h}`},"").substr(1):null,mt=(e,i={})=>{const t=Object.assign({method:e.method||"GET",headers:e.headers},i),n=ft(e.headers)["content-type"]||"";if(typeof e.data=="string")t.body=e.data;else if(n.includes("application/x-www-form-urlencoded")){const c=new URLSearchParams;for(const[r,u]of Object.entries(e.data||{}))c.set(r,u);t.body=c.toString()}else if(n.includes("multipart/form-data")||e.data instanceof FormData){const c=new FormData;if(e.data instanceof FormData)e.data.forEach((u,h)=>{c.append(h,u)});else for(const u of Object.keys(e.data))c.append(u,e.data[u]);t.body=c;const r=new Headers(t.headers);r.delete("content-type"),t.headers=r}else(n.includes("application/json")||typeof e.data=="object")&&(t.body=JSON.stringify(e.data));return t};class vt extends Si{async request(i){const t=mt(i,i.webFetchExtra),a=pt(i.params,i.shouldEncodeUrlParams),n=a?`${i.url}?${a}`:i.url,c=await fetch(n,t),r=c.headers.get("content-type")||"";let{responseType:u="text"}=c.ok?i:{};r.includes("application/json")&&(u="json");let h,g;switch(u){case"arraybuffer":case"blob":g=await c.blob(),h=await ut(g);break;case"json":h=await c.json();break;default:h=await c.text()}const C={};return c.headers.forEach((b,_)=>{C[_]=b}),{data:h,headers:C,status:c.status,url:c.url}}async get(i){return this.request(Object.assign(Object.assign({},i),{method:"GET"}))}async post(i){return this.request(Object.assign(Object.assign({},i),{method:"POST"}))}async put(i){return this.request(Object.assign(Object.assign({},i),{method:"PUT"}))}async patch(i){return this.request(Object.assign(Object.assign({},i),{method:"PATCH"}))}async delete(i){return this.request(Object.assign(Object.assign({},i),{method:"DELETE"}))}}xe("CapacitorHttp",{web:()=>new vt});var ji;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(ji||(ji={}));var Ni;(function(e){e.StatusBar="StatusBar",e.NavigationBar="NavigationBar"})(Ni||(Ni={}));class gt extends Si{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}xe("SystemBars",{web:()=>new gt});const bt="modulepreload",yt=function(e,i){return new URL(e,i).href},Oi={},ci=function(i,t,a){let n=Promise.resolve();if(t&&t.length>0){let g=function(C){return Promise.all(C.map(b=>Promise.resolve(b).then(_=>({status:"fulfilled",value:_}),_=>({status:"rejected",reason:_}))))};const r=document.getElementsByTagName("link"),u=document.querySelector("meta[property=csp-nonce]"),h=u?.nonce||u?.getAttribute("nonce");n=g(t.map(C=>{if(C=yt(C,a),C in Oi)return;Oi[C]=!0;const b=C.endsWith(".css"),_=b?'[rel="stylesheet"]':"";if(a)for(let f=r.length-1;f>=0;f--){const A=r[f];if(A.href===C&&(!b||A.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${C}"]${_}`))return;const V=document.createElement("link");if(V.rel=b?"stylesheet":bt,b||(V.as="script"),V.crossOrigin="",V.href=C,h&&V.setAttribute("nonce",h),document.head.appendChild(V),b)return new Promise((f,A)=>{V.addEventListener("load",f),V.addEventListener("error",()=>A(new Error(`Unable to preload CSS for ${C}`)))})}))}function c(r){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=r,window.dispatchEvent(u),!u.defaultPrevented)throw r}return n.then(r=>{for(const u of r||[])u.status==="rejected"&&c(u.reason);return i().catch(c)})},kt=xe("App",{web:()=>ci(()=>import("./web-BM0Jh6tI.js"),[],import.meta.url).then(e=>new e.AppWeb)}),xt=xe("SplashScreen",{web:()=>ci(()=>import("./web-DzXWTT7k.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var ei;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(ei||(ei={}));var Ui;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(Ui||(Ui={}));const wt=xe("StatusBar"),Ee=[{c:"A",en:"apple",vi:"quả táo",e:"🍎",ph:"A for apple",fx:"Ah ah apple! Yum yum!"},{c:"B",en:"ball",vi:"quả bóng",e:"⚽",ph:"B for ball",fx:"Buh buh ball! Bounce bounce!"},{c:"C",en:"cat",vi:"con mèo",e:"🐱",ph:"C for cat",fx:"Kuh kuh cat! Meow meow!"},{c:"D",en:"dog",vi:"con chó",e:"🐶",ph:"D for dog",fx:"Duh duh dog! Woof woof!"},{c:"E",en:"egg",vi:"quả trứng",e:"🥚",ph:"E for egg",fx:"Eh eh egg! Crack, crack!"},{c:"F",en:"fish",vi:"con cá",e:"🐟",ph:"F for fish",fx:"Fff fish! Blub blub!"},{c:"G",en:"grapes",vi:"chùm nho",e:"🍇",ph:"G for grapes",fx:"Guh guh grapes! So yummy!"},{c:"H",en:"hat",vi:"cái mũ",e:"👒",ph:"H for hat",fx:"Huh huh hat! Hat on my head!"},{c:"I",en:"ice cream",vi:"cây kem",e:"🍦",ph:"I for ice cream",fx:"Ih ih ice cream! Brrr, so cold!"},{c:"J",en:"juice",vi:"nước ép",e:"🧃",ph:"J for juice",fx:"Juh juh juice! Glug glug glug!"},{c:"K",en:"kite",vi:"con diều",e:"🪁",ph:"K for kite",fx:"Kuh kuh kite! Fly up high!"},{c:"L",en:"lion",vi:"sư tử",e:"🦁",ph:"L for lion",fx:"Lll lion! Roar!"},{c:"M",en:"moon",vi:"mặt trăng",e:"🌙",ph:"M for moon",fx:"Mmm moon! Good night, moon!"},{c:"N",en:"nose",vi:"cái mũi",e:"👃",ph:"N for nose",fx:"Nnn nose! Beep beep!"},{c:"O",en:"orange",vi:"quả cam",e:"🍊",ph:"O for orange",fx:"Oh oh orange! So juicy!"},{c:"P",en:"pig",vi:"con heo",e:"🐷",ph:"P for pig",fx:"Puh puh pig! Oink oink!"},{c:"Q",en:"queen",vi:"nữ hoàng",e:"👸",ph:"Q for queen",fx:"Kwuh kwuh queen! Hello, your majesty!"},{c:"R",en:"rabbit",vi:"con thỏ",e:"🐰",ph:"R for rabbit",fx:"Rrr rabbit! Hop hop hop!"},{c:"S",en:"sun",vi:"mặt trời",e:"☀️",ph:"S for sun",fx:"Sss sun! Shine, shine, shine!"},{c:"T",en:"tree",vi:"cái cây",e:"🌳",ph:"T for tree",fx:"Tuh tuh tree! Rustle rustle!"},{c:"U",en:"umbrella",vi:"cái ô",e:"☂️",ph:"U for umbrella",fx:"Uh uh umbrella! Splash!"},{c:"V",en:"violin",vi:"đàn vi-ô-lông",e:"🎻",ph:"V for violin",fx:"Vvv violin! La la la!"},{c:"W",en:"water",vi:"nước",e:"💧",ph:"W for water",fx:"Wuh wuh water! Splash splash!"},{c:"X",en:"fox",vi:"con cáo",e:"🦊",ph:"X, like in fox",fx:"Ks ks fox! Fox ends with x!"},{c:"Y",en:"yo-yo",vi:"con quay yo-yo",e:"🪀",ph:"Y for yo-yo",fx:"Yuh yuh yo-yo! Up and down!"},{c:"Z",en:"zebra",vi:"ngựa vằn",e:"🦓",ph:"Z for zebra",fx:"Zzz zebra! Zoom zoom!"}],hi=[{en:"apple",vi:"quả táo",e:"🍎"},{en:"ball",vi:"quả bóng",e:"⚽"},{en:"cup",vi:"cái cốc",e:"☕"},{en:"banana",vi:"quả chuối",e:"🍌"},{en:"bread",vi:"bánh mì",e:"🍞"},{en:"cake",vi:"bánh ngọt",e:"🍰"},{en:"milk",vi:"hộp sữa",e:"🥛"},{en:"strawberry",vi:"quả dâu tây",e:"🍓"}],_t=[{en:"cup",vi:"cái cốc",e:"☕"},{en:"banana",vi:"quả chuối",e:"🍌"},{en:"bread",vi:"bánh mì",e:"🍞"},{en:"cake",vi:"bánh ngọt",e:"🍰"},{en:"milk",vi:"sữa",e:"🥛"},{en:"bird",vi:"con chim",e:"🐦"},{en:"duck",vi:"con vịt",e:"🦆"},{en:"car",vi:"ô tô",e:"🚗"},{en:"book",vi:"quyển sách",e:"📘"},{en:"house",vi:"ngôi nhà",e:"🏠"},{en:"flower",vi:"bông hoa",e:"🌸"},{en:"star",vi:"ngôi sao",e:"⭐"},{en:"frog",vi:"con ếch",e:"🐸"},{en:"bear",vi:"con gấu",e:"🐻"}],Qe=(()=>{const e=new Set,i=[];for(const t of[...Ee,..._t]){const a=t.en.toLowerCase();e.has(a)||(e.add(a),i.push({en:t.en,vi:t.vi,e:t.e}))}return i})(),St=[{en:"library",vi:"thư viện",clueEn:"A quiet place full of books"},{en:"elephant",vi:"con voi",clueEn:"Huge gray animal with a trunk"},{en:"beautiful",vi:"xinh đẹp",clueEn:"Very lovely to look at"},{en:"mountain",vi:"ngọn núi",clueEn:"Very tall rocky land"},{en:"kitchen",vi:"nhà bếp",clueEn:"Room where we cook food"},{en:"hospital",vi:"bệnh viện",clueEn:"Place where doctors help you"},{en:"weather",vi:"thời tiết",clueEn:"Sunny, rainy, or windy outside"},{en:"breakfast",vi:"bữa sáng",clueEn:"First meal of the morning"},{en:"holiday",vi:"kỳ nghỉ",clueEn:"Special days off for fun"},{en:"neighbor",vi:"hàng xóm",clueEn:"Person living next door"},{en:"dangerous",vi:"nguy hiểm",clueEn:"Not safe; could hurt you"},{en:"important",vi:"quan trọng",clueEn:"Matters a lot"},{en:"adventure",vi:"cuộc phiêu lưu",clueEn:"An exciting journey"},{en:"knowledge",vi:"kiến thức",clueEn:"What you learn and know"},{en:"vegetable",vi:"rau củ",clueEn:"Healthy plant food like carrots"},{en:"strange",vi:"kỳ lạ",clueEn:"Unusual or surprising"},{en:"science",vi:"khoa học",clueEn:"Study of how nature works"},{en:"planet",vi:"hành tinh",clueEn:"Large world orbiting a star"},{en:"bridge",vi:"cây cầu",clueEn:"Path built across a river"},{en:"journey",vi:"hành trình",clueEn:"A long trip to a new place"},{en:"recycle",vi:"tái chế",clueEn:"Turn old items into new ones"},{en:"friendly",vi:"thân thiện",clueEn:"Kind and nice to others"},{en:"curious",vi:"tò mò",clueEn:"Eager to learn new things"},{en:"universe",vi:"vũ trụ",clueEn:"All of space, stars & planets"}],Ie=[{en:"red",vi:"đỏ",hex:"#ef4444",stroke:"#b91c1c"},{en:"blue",vi:"xanh dương",hex:"#3b82f6",stroke:"#1d4ed8"},{en:"yellow",vi:"vàng",hex:"#facc15",stroke:"#ca8a04"},{en:"green",vi:"xanh lá",hex:"#22c55e",stroke:"#15803d"},{en:"purple",vi:"tím",hex:"#a855f7",stroke:"#7e22ce"},{en:"orange",vi:"cam",hex:"#f97316",stroke:"#c2410c"},{en:"pink",vi:"hồng",hex:"#f472b6",stroke:"#be185d"},{en:"brown",vi:"nâu",hex:"#925c36",stroke:"#5c381f"}],He=[{en:"circle",vi:"hình tròn",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="#ef4444" stroke="#b91c1c" stroke-width="5"/></svg>'},{en:"square",vi:"hình vuông",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><rect x="16" y="16" width="68" height="68" rx="10" fill="#3b82f6" stroke="#1d4ed8" stroke-width="5"/></svg>'},{en:"triangle",vi:"hình tam giác",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,14 88,84 12,84" stroke-linejoin="round" fill="#22c55e" stroke="#15803d" stroke-width="5"/></svg>'},{en:"star",vi:"ngôi sao",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,10 61,36 90,38 68,57 75,86 50,70 25,86 32,57 10,38 39,36" stroke-linejoin="round" fill="#facc15" stroke="#ca8a04" stroke-width="5"/></svg>'},{en:"heart",vi:"trái tim",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 85 C20 65 10 46 10 31 C10 18 20 10 32 10 C40 10 46 15 50 22 C54 15 60 10 68 10 C80 10 90 18 90 31 C90 46 80 65 50 85 Z" fill="#f472b6" stroke="#be185d" stroke-width="5"/></svg>'},{en:"diamond",vi:"hình thoi",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,10 86,50 50,90 14,50" stroke-linejoin="round" fill="#a855f7" stroke="#7e22ce" stroke-width="5"/></svg>'}],$t=[{id:"cat",e:"🐱",en:"cat",vi:"con mèo"},{id:"dog",e:"🐶",en:"dog",vi:"con chó"},{id:"rabbit",e:"🐰",en:"rabbit",vi:"con thỏ"},{id:"lion",e:"🦁",en:"lion",vi:"sư tử"},{id:"frog",e:"🐸",en:"frog",vi:"con ếch"},{id:"duck",e:"🦆",en:"duck",vi:"con vịt"},{id:"apple",e:"🍎",en:"apple",vi:"quả táo"},{id:"banana",e:"🍌",en:"banana",vi:"quả chuối"},{id:"sun",e:"☀️",en:"sun",vi:"mặt trời"},{id:"moon",e:"🌙",en:"moon",vi:"mặt trăng"},{id:"car",e:"🚗",en:"car",vi:"ô tô"},{id:"flower",e:"🌸",en:"flower",vi:"bông hoa"}],Et=[["Hooray!","Hoan hô!"],["Yay!","Hoan hô bé!"],["Wow!","Giỏi quá!"],["Super!","Tuyệt vời!"],["Awesome!","Siêu quá!"],["Great job!","Bé giỏi ghê!"],["You did it!","Làm được rồi!"]],De=[{id:"bear",emoji:"🐻",label:"Gấu con"},{id:"rabbit",emoji:"🐰",label:"Thỏ trắng"},{id:"cat",emoji:"🐱",label:"Mèo con"},{id:"dog",emoji:"🐶",label:"Cún con"},{id:"fox",emoji:"🦊",label:"Cáo nhỏ"},{id:"panda",emoji:"🐼",label:"Gấu trúc"}],mi=[{id:0,emoji:"🍼",title:"1–2 tuổi",titleEn:"Ages 1–2",subtitle:"6 chủ đề: Động vật, Hoa quả, Xe cộ, Màu sắc, Loài hoa, Đồ dùng",subtitleEn:"6 topics: Animals, Fruits, Vehicles, Colors, Flowers & Items",color:"#ff6b81",games:["animalExplore","animalFind","animalSound"]},{id:1,emoji:"🧸",title:"2–3 tuổi",titleEn:"Ages 2–3",subtitle:"6 chủ đề: Bảng chữ cái, Chữ số, Động vật, Hoa quả, ABC, Đồ dùng",subtitleEn:"6 topics: Vietnamese ABC, Numbers, Animals, Fruits, ABC & Items",color:"#ff9f43",games:["learnVi","learn","find","picnic"]},{id:2,emoji:"🎈",title:"3–4 tuổi",titleEn:"Ages 3–4",subtitle:"6 chủ đề: Hình học, Màu sắc, Đếm số, Chữ Việt, Loài hoa, Trí nhớ",subtitleEn:"6 topics: Shapes, Colors, Counting, Vietnamese, Flowers & Memory",color:"#ee5253",games:["findVi","count","color","shape","memory1"]},{id:3,emoji:"🎒",title:"5–6 tuổi",titleEn:"Ages 5–6",subtitle:"Ghép vần, dấu thanh, ghép chữ Anh, cộng trừ 10",subtitleEn:"Syllables, tones, English spelling, +/- to 10 & memory",color:"#10ac84",games:["ghepVan","dauThanh","spell","wordpic","add10","memory2"]},{id:4,emoji:"🚀",title:"7–8 tuổi",titleEn:"Ages 7–8",subtitle:"Toán vui, dãy số, ghép từ, nghĩa từ",subtitleEn:"Fun math, patterns, spelling & vocab",color:"#2e86de",games:["math2","pat1","spell2","mean1"]},{id:5,emoji:"🔭",title:"9–11 tuổi",titleEn:"Ages 9–11",subtitle:"Toán nhanh, quy luật khó, từ nâng cao",subtitleEn:"Fast math, hard patterns & vocabulary",color:"#8854d0",games:["math3","pat2","mean2"]}],Ct={animalExplore:{emoji:"🐾",title:"Làm quen 12 con vật",titleEn:"Meet 12 Animals",skill:"Con vật",skillEn:"Animals"},animalFind:{emoji:"🐶",title:"Tìm con vật",titleEn:"Find the Animal",skill:"Con vật",skillEn:"Animals"},animalSound:{emoji:"🔊",title:"Con nào kêu thế nhỉ?",titleEn:"Who Says That?",skill:"Âm thanh",skillEn:"Animal Sounds"},learnVi:{emoji:"🇻🇳",title:"29 Chữ cái Tiếng Việt",titleEn:"29 Vietnamese Letters",skill:"Tiếng Việt",skillEn:"Vietnamese"},findVi:{emoji:"🔎",title:"Tìm chữ Ă, Â, Đ, Ê...",titleEn:"Find Vietnamese Letters",skill:"Tiếng Việt",skillEn:"Vietnamese"},ghepVan:{emoji:"🧩",title:"Tập ghép vần & Đánh vần",titleEn:"Vietnamese Syllables",skill:"Tiền tiểu học",skillEn:"Phonics"},dauThanh:{emoji:"🎵",title:"Luyện 6 dấu thanh",titleEn:"Vietnamese Tones",skill:"Tiền tiểu học",skillEn:"Tones"},learn:{emoji:"🔤",title:"Học chữ cái A–Z",titleEn:"Learn ABCs",skill:"Chữ cái Anh",skillEn:"Alphabet"},find:{emoji:"🔍",title:"Tìm chữ cái A–Z",titleEn:"Find the Letter",skill:"Chữ cái Anh",skillEn:"Alphabet"},picnic:{emoji:"🧺",title:"Gấu đi picnic",titleEn:"Bear’s Picnic",skill:"Từ đầu tiên",skillEn:"First Words"},count:{emoji:"🔢",title:"Đếm số",titleEn:"Counting 1–10",skill:"Số học",skillEn:"Numbers"},color:{emoji:"🎨",title:"Màu sắc",titleEn:"Colors",skill:"Nhận biết",skillEn:"Recognition"},shape:{emoji:"🔷",title:"Hình dạng",titleEn:"Shapes",skill:"Nhận biết",skillEn:"Recognition"},memory1:{emoji:"🃏",title:"Lật thẻ trí nhớ",titleEn:"Memory Match",skill:"Trí nhớ",skillEn:"Memory"},spell:{emoji:"🔠",title:"Ghép chữ tiếng Anh",titleEn:"Easy Spelling",skill:"Đánh vần Anh",skillEn:"Spelling"},wordpic:{emoji:"🖼️",title:"Đây là gì?",titleEn:"What Is This?",skill:"Từ vựng",skillEn:"Vocabulary"},add10:{emoji:"➕",title:"Cộng trừ trong 10",titleEn:"Add & Subtract 10",skill:"Toán học",skillEn:"Math"},memory2:{emoji:"🧠",title:"Siêu trí nhớ",titleEn:"Super Memory",skill:"Trí nhớ",skillEn:"Memory"},math2:{emoji:"🧮",title:"Toán vui",titleEn:"Fun Math",skill:"Toán học",skillEn:"Math"},pat1:{emoji:"🔮",title:"Dãy số bí ẩn",titleEn:"Number Patterns",skill:"Tư duy",skillEn:"Logic"},spell2:{emoji:"✍️",title:"Ghép từ nâng cao",titleEn:"Word Spelling+",skill:"Đánh vần Anh",skillEn:"Spelling"},mean1:{emoji:"📖",title:"Nghĩa của từ",titleEn:"Word Match",skill:"Từ vựng",skillEn:"Vocabulary"},math3:{emoji:"⚡",title:"Toán nhanh",titleEn:"Speed Math",skill:"Toán học",skillEn:"Math"},pat2:{emoji:"🧩",title:"Quy luật khó",titleEn:"Logic Sequences",skill:"Tư duy",skillEn:"Logic"},mean2:{emoji:"📚",title:"Từ vựng nâng cao",titleEn:"Advanced Vocab",skill:"Từ vựng",skillEn:"Vocabulary"}},Lt={alphabetVi:`<svg class="topic-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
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
  </svg>`},j={apple:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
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
  </svg>`};function Vt(e){const i=["#f59e0b","#ef4444","#3b82f6","#22c55e","#a855f7","#ec4899","#06b6d4","#f97316","#10b981","#6366f1","#e11d48"],t=i[e%i.length],a=[];if(e>0){const n=e<=5?e:Math.ceil(e/2),c=e<=5?1:2,r=24,u=c===1?132:120;for(let h=0;h<e;h++){const g=Math.floor(h/n),C=g===c-1?e-g*n:n,b=h%n,_=80-(C-1)*r/2+b*r,V=u+g*22;a.push(`<circle cx="${_}" cy="${V}" r="7.5" fill="${t}" stroke="#fff" stroke-width="2"/>`)}}return`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true">
    <text x="80" y="96" text-anchor="middle" font-family="Nunito,Quicksand,sans-serif" font-weight="900" font-size="84" fill="${t}" stroke="#ffffff" stroke-width="6" paint-order="stroke">${e}</text>
    ${a.join("")}
  </svg>`}const Mt=[{id:"apple",bg:"#fee2e2",vi:"quả táo",en:"apple",labelVi:"Quả táo",labelEn:"Apple",art:j.apple},{id:"banana",bg:"#fef9c3",vi:"quả chuối",en:"banana",labelVi:"Quả chuối",labelEn:"Banana",art:j.banana},{id:"orange",bg:"#ffedd5",vi:"quả cam",en:"orange",labelVi:"Quả cam",labelEn:"Orange",art:j.orange},{id:"grapes",bg:"#f3e8ff",vi:"chùm nho",en:"grapes",labelVi:"Chùm nho",labelEn:"Grapes",art:j.grapes},{id:"strawberry",bg:"#ffe4e6",vi:"quả dâu tây",en:"strawberry",labelVi:"Quả dâu tây",labelEn:"Strawberry",art:j.strawberry},{id:"watermelon",bg:"#dcfce7",vi:"quả dưa hấu",en:"watermelon",labelVi:"Quả dưa hấu",labelEn:"Watermelon",art:j.watermelon},{id:"pineapple",bg:"#fef3c7",vi:"quả dứa",en:"pineapple",labelVi:"Quả dứa",labelEn:"Pineapple",art:j.pineapple},{id:"mango",bg:"#fef08a",vi:"quả xoài",en:"mango",labelVi:"Quả xoài",labelEn:"Mango",art:j.mango}],Tt=[{id:"car",bg:"#fee2e2",vi:"xe ô tô",en:"car",labelVi:"Xe ô tô",labelEn:"Car",art:j.car},{id:"bus",bg:"#fef9c3",vi:"xe buýt",en:"bus",labelVi:"Xe buýt",labelEn:"Bus",art:j.bus},{id:"train",bg:"#dbeafe",vi:"tàu hỏa",en:"train",labelVi:"Tàu hỏa",labelEn:"Train",art:j.train},{id:"plane",bg:"#e0f2fe",vi:"máy bay",en:"airplane",labelVi:"Máy bay",labelEn:"Airplane",art:j.plane},{id:"boat",bg:"#cffafe",vi:"tàu thủy",en:"boat",labelVi:"Tàu thủy",labelEn:"Boat",art:j.boat},{id:"bike",bg:"#d1fae5",vi:"xe đạp",en:"bicycle",labelVi:"Xe đạp",labelEn:"Bicycle",art:j.bike}],At=[{id:"rose",bg:"#ffe4e6",vi:"hoa hồng",en:"rose",labelVi:"Hoa hồng",labelEn:"Rose",art:j.rose},{id:"sunflower",bg:"#fef9c3",vi:"hoa hướng dương",en:"sunflower",labelVi:"Hoa hướng dương",labelEn:"Sunflower",art:j.sunflower},{id:"lotus",bg:"#fce7f3",vi:"hoa sen",en:"lotus",labelVi:"Hoa sen",labelEn:"Lotus",art:j.lotus},{id:"apricot",bg:"#fef3c7",vi:"hoa mai",en:"apricot blossom",labelVi:"Hoa mai",labelEn:"Apricot Flower",art:j.apricot},{id:"daisy",bg:"#f1f5f9",vi:"hoa cúc",en:"daisy",labelVi:"Hoa cúc",labelEn:"Daisy",art:j.daisy},{id:"tulip",bg:"#f3e8ff",vi:"hoa tulip",en:"tulip",labelVi:"Hoa tulip",labelEn:"Tulip",art:j.tulip}],qt=[{id:"backpack",bg:"#ede9fe",vi:"cái ba lô",en:"backpack",labelVi:"Cái ba lô",labelEn:"Backpack",art:j.backpack},{id:"cup",bg:"#e0f2fe",vi:"cái cốc",en:"cup",labelVi:"Cái cốc",labelEn:"Cup",art:j.cup},{id:"hat",bg:"#ffe4e6",vi:"cái mũ",en:"hat",labelVi:"Cái mũ",labelEn:"Hat",art:j.hat},{id:"ball",bg:"#f1f5f9",vi:"quả bóng",en:"ball",labelVi:"Quả bóng",labelEn:"Ball",art:j.ball},{id:"book",bg:"#dbeafe",vi:"quyển sách",en:"book",labelVi:"Quyển sách",labelEn:"Book",art:j.book},{id:"shoes",bg:"#ffedd5",vi:"đôi giày",en:"shoes",labelVi:"Đôi giày",labelEn:"Shoes",art:j.shoes},{id:"umbrella",bg:"#fce7f3",vi:"cái ô",en:"umbrella",labelVi:"Cái ô",labelEn:"Umbrella",art:j.umbrella},{id:"clock",bg:"#fef3c7",vi:"đồng hồ",en:"clock",labelVi:"Đồng hồ",labelEn:"Clock",art:j.clock}],Pt=["số không","số một","số hai","số ba","số bốn","số năm","số sáu","số bảy","số tám","số chín","số mười"],Bt=["zero","one","two","three","four","five","six","seven","eight","nine","ten"],jt=["#fef9c3","#fee2e2","#dbeafe","#dcfce7","#f3e8ff","#fce7f3","#cffafe","#ffedd5","#d1fae5","#e0e7ff","#ffe4e6"],Nt=Pt.map((e,i)=>({id:`num_${i}`,bg:jt[i],vi:e,en:Bt[i],labelVi:`Số ${i}`,labelEn:`Number ${i}`,art:Vt(i)})),Ot=Ie.map(e=>({id:`col_${e.en}`,bg:`${e.hex}22`,vi:`màu ${e.vi}`,en:e.en,labelVi:`Màu ${e.vi}`,labelEn:e.en.charAt(0).toUpperCase()+e.en.slice(1),art:`<svg class="animal-svg" viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="54" fill="${e.hex}" stroke="${e.stroke}" stroke-width="6"/><ellipse cx="62" cy="60" rx="14" ry="8" fill="#fff" opacity="0.35" transform="rotate(-25 62 60)"/></svg>`})),Ut=He.map(e=>({id:`shp_${e.en}`,bg:"#eff6ff",vi:e.vi,en:e.en,labelVi:e.vi.charAt(0).toUpperCase()+e.vi.slice(1),labelEn:e.en.charAt(0).toUpperCase()+e.en.slice(1),art:e.svg.replace('class="shape-svg"','class="animal-svg"')})),ui={fruits:Mt,vehicles:Tt,flowers:At,items:qt,numbers:Nt,colors:Ot,shapes:Ut},Ri={0:[{id:"t0_animals",titleVi:"Động vật",titleEn:"Animals",icon:"animals",bg:"#ecfdf5",border:"#22c55e",pill:"#22c55e",activities:[{key:"animalExplore",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"animalFind",labelVi:"🔎 Tìm con vật",labelEn:"🔎 Find"},{key:"animalSound",labelVi:"🎵 Tiếng kêu",labelEn:"🎵 Sounds"}]},{id:"t0_fruits",titleVi:"Hoa quả",titleEn:"Fruits",icon:"fruits",bg:"#fff7ed",border:"#f97316",pill:"#f97316",activities:[{key:"deck_fruits_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_fruits_quiz",labelVi:"🎮 Tìm quả",labelEn:"🎮 Find Fruit"}]},{id:"t0_vehicles",titleVi:"Phương tiện",titleEn:"Vehicles",icon:"vehicles",bg:"#f0f9ff",border:"#0ea5e9",pill:"#0ea5e9",activities:[{key:"deck_vehicles_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_vehicles_quiz",labelVi:"🎮 Tìm xe",labelEn:"🎮 Find Vehicle"}]},{id:"t0_colors",titleVi:"Màu sắc",titleEn:"Colors",icon:"colors",bg:"#faf5ff",border:"#a855f7",pill:"#a855f7",activities:[{key:"deck_colors_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"color",labelVi:"🎮 Tìm màu",labelEn:"🎮 Find Color"}]},{id:"t0_flowers",titleVi:"Loài hoa",titleEn:"Flowers",icon:"flowers",bg:"#fdf2f8",border:"#ec4899",pill:"#ec4899",activities:[{key:"deck_flowers_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_flowers_quiz",labelVi:"🎮 Tìm hoa",labelEn:"🎮 Find Flower"}]},{id:"t0_items",titleVi:"Đồ dùng",titleEn:"Everyday Items",icon:"items",bg:"#f5f3ff",border:"#7c3aed",pill:"#7c3aed",activities:[{key:"deck_items_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_items_quiz",labelVi:"🎮 Tìm đồ vật",labelEn:"🎮 Find Item"}]}],1:[{id:"t1_alphabetVi",titleVi:"Bảng chữ cái",titleEn:"Vietnamese ABC",icon:"alphabetVi",bg:"#fff1f2",border:"#f43f5e",pill:"#f43f5e",activities:[{key:"learnVi",labelVi:"🔊 Đọc 29 chữ",labelEn:"🔊 29 Letters"},{key:"findVi",labelVi:"🔎 Tìm chữ Việt",labelEn:"🔎 Find Letter"}]},{id:"t1_numbers",titleVi:"Chữ số",titleEn:"Numbers 0–10",icon:"numbers",bg:"#fefce8",border:"#f59e0b",pill:"#f59e0b",activities:[{key:"deck_numbers_learn",labelVi:"🔊 Đọc số 0–10",labelEn:"🔊 Learn 0–10"},{key:"count",labelVi:"🔢 Đếm số",labelEn:"🔢 Count"}]},{id:"t1_animals",titleVi:"Động vật",titleEn:"Animals",icon:"animals",bg:"#ecfdf5",border:"#22c55e",pill:"#22c55e",activities:[{key:"animalExplore",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"animalFind",labelVi:"🔎 Tìm con vật",labelEn:"🔎 Find"},{key:"animalSound",labelVi:"🎵 Tiếng kêu",labelEn:"🎵 Sounds"}]},{id:"t1_fruits",titleVi:"Hoa quả",titleEn:"Fruits & Picnic",icon:"fruits",bg:"#fff7ed",border:"#f97316",pill:"#f97316",activities:[{key:"deck_fruits_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"picnic",labelVi:"🧺 Gấu đi picnic",labelEn:"🧺 Picnic"}]},{id:"t1_alphabetEn",titleVi:"Chữ cái ABC",titleEn:"English ABC",icon:"alphabetEn",bg:"#eef2ff",border:"#6366f1",pill:"#6366f1",activities:[{key:"learn",labelVi:"🔊 Đọc A–Z",labelEn:"🔊 Learn A–Z"},{key:"find",labelVi:"🔍 Tìm chữ ABC",labelEn:"🔍 Find ABC"}]},{id:"t1_items",titleVi:"Đồ dùng",titleEn:"Everyday Items",icon:"items",bg:"#f5f3ff",border:"#7c3aed",pill:"#7c3aed",activities:[{key:"deck_items_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_items_quiz",labelVi:"🎮 Tìm đồ vật",labelEn:"🎮 Find Item"}]}],2:[{id:"t2_shapes",titleVi:"Hình học",titleEn:"Shapes",icon:"shapes",bg:"#eff6ff",border:"#3b82f6",pill:"#3b82f6",activities:[{key:"deck_shapes_learn",labelVi:"🔊 Đọc hình",labelEn:"🔊 Learn Shapes"},{key:"shape",labelVi:"🎮 Tìm hình",labelEn:"🎮 Find Shape"}]},{id:"t2_colors",titleVi:"Màu sắc",titleEn:"Colors",icon:"colors",bg:"#faf5ff",border:"#a855f7",pill:"#a855f7",activities:[{key:"deck_colors_learn",labelVi:"🔊 Đọc màu",labelEn:"🔊 Learn Colors"},{key:"color",labelVi:"🎮 Tìm màu",labelEn:"🎮 Find Color"}]},{id:"t2_numbers",titleVi:"Đếm số",titleEn:"Counting",icon:"numbers",bg:"#fefce8",border:"#f59e0b",pill:"#f59e0b",activities:[{key:"count",labelVi:"🔢 Đếm số",labelEn:"🔢 Count 1–10"},{key:"deck_numbers_learn",labelVi:"🔊 Đọc số 0–10",labelEn:"🔊 Learn 0–10"}]},{id:"t2_alphabetVi",titleVi:"Chữ cái Việt",titleEn:"Vietnamese Letters",icon:"alphabetVi",bg:"#fff1f2",border:"#f43f5e",pill:"#f43f5e",activities:[{key:"findVi",labelVi:"🔎 Tìm chữ khó",labelEn:"🔎 Find Letters"},{key:"learnVi",labelVi:"🔊 Ôn 29 chữ",labelEn:"🔊 Review ABC"}]},{id:"t2_flowers",titleVi:"Loài hoa",titleEn:"Flowers",icon:"flowers",bg:"#fdf2f8",border:"#ec4899",pill:"#ec4899",activities:[{key:"deck_flowers_learn",labelVi:"🔊 Đọc theo",labelEn:"🔊 Listen"},{key:"deck_flowers_quiz",labelVi:"🎮 Tìm hoa",labelEn:"🎮 Find Flower"}]},{id:"t2_memory",titleVi:"Trí nhớ",titleEn:"Memory",icon:"memory",bg:"#f0fdfa",border:"#14b8a6",pill:"#14b8a6",activities:[{key:"memory1",labelVi:"🃏 Lật thẻ",labelEn:"🃏 Match Pairs"}]}],3:[{id:"t3_syllables",titleVi:"Ghép vần",titleEn:"Phonics",icon:"syllables",bg:"#ecfdf5",border:"#10b981",pill:"#10b981",activities:[{key:"ghepVan",labelVi:"🧩 Ghép vần",labelEn:"🧩 Syllables"}]},{id:"t3_tones",titleVi:"6 Dấu thanh",titleEn:"6 Tones",icon:"tones",bg:"#fdf2f8",border:"#ec4899",pill:"#ec4899",activities:[{key:"dauThanh",labelVi:"🎵 Luyện dấu",labelEn:"🎵 Tones"}]},{id:"t3_math",titleVi:"Toán cộng trừ",titleEn:"Math +/- 10",icon:"math",bg:"#fefce8",border:"#f59e0b",pill:"#f59e0b",activities:[{key:"add10",labelVi:"➕ Cộng trừ 10",labelEn:"➕ Add & Sub"}]},{id:"t3_spelling",titleVi:"Ghép chữ Anh",titleEn:"Spelling",icon:"spelling",bg:"#eff6ff",border:"#3b82f6",pill:"#3b82f6",activities:[{key:"spell",labelVi:"🔠 Ghép chữ",labelEn:"🔠 Spell"}]},{id:"t3_vocab",titleVi:"Từ vựng tranh",titleEn:"Picture Words",icon:"vocab",bg:"#fff7ed",border:"#f97316",pill:"#f97316",activities:[{key:"wordpic",labelVi:"🖼️ Đây là gì?",labelEn:"🖼️ What Is This?"}]},{id:"t3_memory",titleVi:"Siêu trí nhớ",titleEn:"Super Memory",icon:"memory",bg:"#f5f3ff",border:"#8b5cf6",pill:"#8b5cf6",activities:[{key:"memory2",labelVi:"🧠 Lật thẻ",labelEn:"🧠 Super Match"}]}],4:[{id:"t4_math",titleVi:"Toán vui",titleEn:"Fun Math",icon:"math",bg:"#eff6ff",border:"#2563eb",pill:"#2563eb",activities:[{key:"math2",labelVi:"🧮 Tính nhanh",labelEn:"🧮 Fun Math"}]},{id:"t4_logic",titleVi:"Quy luật số",titleEn:"Number Logic",icon:"logic",bg:"#faf5ff",border:"#9333ea",pill:"#9333ea",activities:[{key:"pat1",labelVi:"🔮 Dãy số bí ẩn",labelEn:"🔮 Patterns"}]},{id:"t4_spelling",titleVi:"Chính tả Anh",titleEn:"Spelling+",icon:"spelling",bg:"#ecfdf5",border:"#059669",pill:"#059669",activities:[{key:"spell2",labelVi:"✍️ Ghép từ",labelEn:"✍️ Spell+"}]},{id:"t4_vocab",titleVi:"Nghĩa của từ",titleEn:"Word Match",icon:"vocab",bg:"#fff7ed",border:"#ea580c",pill:"#ea580c",activities:[{key:"mean1",labelVi:"📖 Đoán nghĩa",labelEn:"📖 Vocab"}]}],5:[{id:"t5_math",titleVi:"Toán nhanh",titleEn:"Speed Math",icon:"math",bg:"#eef2ff",border:"#4f46e5",pill:"#4f46e5",activities:[{key:"math3",labelVi:"⚡ Tính nhẩm",labelEn:"⚡ Speed Math"}]},{id:"t5_logic",titleVi:"Quy luật khó",titleEn:"Hard Logic",icon:"logic",bg:"#f5f3ff",border:"#7c3aed",pill:"#7c3aed",activities:[{key:"pat2",labelVi:"🧩 Chuỗi số",labelEn:"🧩 Sequences"}]},{id:"t5_vocab",titleVi:"Từ nâng cao",titleEn:"Advanced Vocab",icon:"vocab",bg:"#fff1f2",border:"#e11d48",pill:"#e11d48",activities:[{key:"mean2",labelVi:"📚 Từ học thuật",labelEn:"📚 Advanced"}]}]},Te=[{id:"welcome_bear",emoji:"🧸",en:"Teddy Bear",vi:"Gấu bông chào bé",rule:"Quà tặng làm quen",ruleEn:"Welcome gift",check:()=>!0},{id:"first_game",emoji:"🌟",en:"Rising Star",vi:"Ngôi sao đầu tiên",rule:"Hoàn thành 1 trò chơi bất kỳ",ruleEn:"Finish your 1st game",check:e=>e.gamesPlayed>=1},{id:"stars_10",emoji:"🍎",en:"Sweet Apple",vi:"Táo đỏ chăm ngoan",rule:"Đạt 10 ngôi sao",ruleEn:"Earn 10 stars",check:e=>e.stars>=10},{id:"stars_25",emoji:"🦋",en:"Butterfly",vi:"Bướm xinh bay cao",rule:"Đạt 25 ngôi sao",ruleEn:"Earn 25 stars",check:e=>e.stars>=25},{id:"stars_50",emoji:"🌈",en:"Rainbow",vi:"Cầu vồng rực rỡ",rule:"Đạt 50 ngôi sao",ruleEn:"Earn 50 stars",check:e=>e.stars>=50},{id:"stars_100",emoji:"🚀",en:"Space Rocket",vi:"Tên lửa siêu sao",rule:"Đạt 100 ngôi sao",ruleEn:"Earn 100 stars",check:e=>e.stars>=100},{id:"stars_200",emoji:"👑",en:"Golden Crown",vi:"Vương miện học giỏi",rule:"Đạt 200 ngôi sao",ruleEn:"Earn 200 stars",check:e=>e.stars>=200},{id:"perfect_1",emoji:"💯",en:"Perfect Score",vi:"Điểm tuyệt đối",rule:"Đạt 3 sao hoàn hảo trong 1 ván",ruleEn:"Get 3 stars in a game",check:e=>Object.values(e.gameStats||{}).some(i=>i.bestStars>=3)},{id:"perfect_5",emoji:"🏆",en:"Champion Trophy",vi:"Cúp vô địch",rule:"Đạt 3 sao ở 5 trò chơi khác nhau",ruleEn:"Get 3 stars in 5 games",check:e=>Object.values(e.gameStats||{}).filter(i=>i.bestStars>=3).length>=5},{id:"explorer_3",emoji:"🧭",en:"Explorer",vi:"Nhà thám hiểm nhí",rule:"Thử 3 trò chơi khác nhau",ruleEn:"Try 3 different games",check:e=>Object.keys(e.gameStats||{}).length>=3},{id:"explorer_8",emoji:"🗺️",en:"Adventurer",vi:"Chinh phục bản đồ",rule:"Thử 8 trò chơi khác nhau",ruleEn:"Try 8 different games",check:e=>Object.keys(e.gameStats||{}).length>=8},{id:"abc_fan",emoji:"🔤",en:"Alphabet Friend",vi:"Bạn của chữ cái",rule:"Hoàn thành Học chữ hoặc Tìm chữ cái",ruleEn:"Play Learn or Find ABCs",check:e=>!!(e.gameStats?.learn?.plays||e.gameStats?.find?.plays)},{id:"picnic_chef",emoji:"🧺",en:"Picnic Basket",vi:"Chuyên gia picnic",rule:"Hoàn thành Gấu đi picnic",ruleEn:"Finish Bear’s Picnic",check:e=>!!e.gameStats?.picnic?.plays},{id:"color_artist",emoji:"🎨",en:"Little Artist",vi:"Họa sĩ nhí",rule:"Hoàn thành Màu sắc hoặc Hình dạng",ruleEn:"Play Colors or Shapes",check:e=>!!(e.gameStats?.color?.plays||e.gameStats?.shape?.plays)},{id:"memory_owl",emoji:"🦉",en:"Wise Owl",vi:"Cú mèo siêu trí nhớ",rule:"Hoàn thành Lật thẻ trí nhớ",ruleEn:"Finish Memory Match",check:e=>!!(e.gameStats?.memory1?.plays||e.gameStats?.memory2?.plays)},{id:"spell_bee",emoji:"🐝",en:"Spelling Bee",vi:"Ong chăm đánh vần",rule:"Hoàn thành Ghép chữ",ruleEn:"Finish a Spelling game",check:e=>!!(e.gameStats?.spell?.plays||e.gameStats?.spell2?.plays)},{id:"math_wizard",emoji:"🧙",en:"Math Wizard",vi:"Phù thủy toán học",rule:"Hoàn thành 1 trò Toán học",ruleEn:"Finish any Math game",check:e=>!!(e.gameStats?.add10?.plays||e.gameStats?.math2?.plays||e.gameStats?.math3?.plays)},{id:"vocab_book",emoji:"📚",en:"Word Master",vi:"Kho từ vựng",rule:"Hoàn thành trò Từ vựng",ruleEn:"Finish a Vocabulary game",check:e=>!!(e.gameStats?.wordpic?.plays||e.gameStats?.mean1?.plays||e.gameStats?.mean2?.plays)},{id:"streak_3",emoji:"🔥",en:"3-Day Streak",vi:"Chăm học 3 ngày liền",rule:"Học 3 ngày liên tiếp",ruleEn:"Play 3 days in a row",check:e=>(e.streakDays||1)>=3},{id:"animal_friend",emoji:"🐾",en:"Animal Friend",vi:"Bạn nhỏ của thú cưng",rule:"Chơi Làm quen hoặc Tìm con vật (1–2 tuổi)",ruleEn:"Meet or Find Animals (Ages 1–2)",check:e=>!!(e.gameStats?.animalExplore?.plays||e.gameStats?.animalFind?.plays)},{id:"animal_ear",emoji:"🦁",en:"Sound Detective",vi:"Tai thính nghe tiếng kêu",rule:"Hoàn thành Con nào kêu thế nhỉ?",ruleEn:"Finish Who Says That?",check:e=>!!e.gameStats?.animalSound?.plays},{id:"vi_abc",emoji:"🪷",en:"Lotus Learner",vi:"Bé yêu Tiếng Việt",rule:"Chơi 29 Chữ cái hoặc Tìm chữ Việt",ruleEn:"Play Vietnamese Letters",check:e=>!!(e.gameStats?.learnVi?.plays||e.gameStats?.findVi?.plays)},{id:"vi_van",emoji:"🎓",en:"Phonics Scholar",vi:"Trạng nguyên ghép vần",rule:"Hoàn thành Tập ghép vần hoặc Luyện dấu thanh",ruleEn:"Finish Syllables or Tones",check:e=>!!(e.gameStats?.ghepVan?.plays||e.gameStats?.dauThanh?.plays)},{id:"games_15",emoji:"🦄",en:"Magic Unicorn",vi:"Kỳ lân diệu kỳ",rule:"Hoàn thành tổng cộng 15 ván chơi",ruleEn:"Complete 15 total games",check:e=>(e.gamesPlayed||0)>=15}];function Xe(e){const i=new Set(e.unlockedStickers||["welcome_bear"]),t=[];for(const a of Te)!i.has(a.id)&&a.check(e)&&(i.add(a.id),t.push(a));return e.unlockedStickers=Array.from(i),t}const Ii="behocchoi_v2";function Ji(){const e=new Date,i=e.getFullYear(),t=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0");return`${i}-${t}-${a}`}function Rt(e,i){if(!e||!i)return 0;const t=new Date(`${e}T00:00:00`),a=new Date(`${i}T00:00:00`);return Math.round((a-t)/864e5)}function et(e,i,t="bear",a=0){return{id:e,name:(i||"Bé Gấu").trim().slice(0,18),avatar:t,preferredAge:null,stars:a,gamesPlayed:0,totalCorrectFirst:0,totalQuestions:0,gameStats:{},unlockedStickers:["welcome_bear"],hasUnseenSticker:!1,streakDays:1,lastPlayDate:Ji(),playSeconds:0}}function Ze(){let e=0;try{e=Math.max(0,parseInt(localStorage.getItem("stars")||"0",10)||0)}catch{e=0}const i=et("p1","Bé Gấu","bear",e);return Xe(i),{version:2,activeProfileId:"p1",profiles:[i],settings:{language:"both",sfx:!0,tts:!0,speechSpeedMode:"auto",speechRate:.82,haptics:!0,theme:"auto",timerLimitMinutes:0,timerElapsedMs:0,timerLocked:!1}}}class It{constructor(){this.state=this.load(),this.listeners=new Set,this.touchStreak()}load(){try{const i=localStorage.getItem(Ii);if(!i)return Ze();const t=JSON.parse(i);if(!t||!Array.isArray(t.profiles)||t.profiles.length===0)return Ze();const a=Ze();return t.settings={...a.settings,...t.settings||{}},t.profiles.some(n=>n.id===t.activeProfileId)||(t.activeProfileId=t.profiles[0].id),t}catch{return Ze()}}save(){try{localStorage.setItem(Ii,JSON.stringify(this.state))}catch{}this.listeners.forEach(i=>i(this.state))}subscribe(i){return this.listeners.add(i),()=>this.listeners.delete(i)}get settings(){return this.state.settings}get profiles(){return this.state.profiles}get activeProfile(){return this.state.profiles.find(i=>i.id===this.state.activeProfileId)||this.state.profiles[0]}touchStreak(){const i=this.activeProfile,t=Ji();if(!i.lastPlayDate){i.lastPlayDate=t,i.streakDays=1,this.save();return}const a=Rt(i.lastPlayDate,t);a===1?(i.streakDays=(i.streakDays||1)+1,i.lastPlayDate=t,Xe(i).length&&(i.hasUnseenSticker=!0),this.save()):a>1&&(i.streakDays=1,i.lastPlayDate=t,this.save())}setActiveProfile(i){this.state.profiles.some(t=>t.id===i)&&(this.state.activeProfileId=i,this.touchStreak(),this.save())}addProfile(i,t="rabbit"){if(this.state.profiles.length>=4)return null;const a="p_"+Date.now().toString(36),n=et(a,i||`Bé ${this.state.profiles.length+1}`,t,0);return this.state.profiles.push(n),this.state.activeProfileId=a,this.save(),n}updateProfile(i,t){const a=this.state.profiles.find(n=>n.id===i);a&&(typeof t.name=="string"&&t.name.trim()&&(a.name=t.name.trim().slice(0,18)),typeof t.avatar=="string"&&(a.avatar=t.avatar),t.preferredAge!==void 0&&(a.preferredAge=t.preferredAge),this.save())}deleteProfile(i){return this.state.profiles.length<=1?!1:(this.state.profiles=this.state.profiles.filter(t=>t.id!==i),this.state.activeProfileId===i&&(this.state.activeProfileId=this.state.profiles[0].id),this.save(),!0)}addStar(i=1){const t=this.activeProfile;t.stars=(t.stars||0)+i;const a=Xe(t);return a.length&&(t.hasUnseenSticker=!0),this.save(),a}recordGameResult(i,{correctFirst:t,total:a}){const n=this.activeProfile;n.gamesPlayed=(n.gamesPlayed||0)+1,n.totalCorrectFirst=(n.totalCorrectFirst||0)+t,n.totalQuestions=(n.totalQuestions||0)+a;const c=a>0?t/a:1,r=c>=.99?3:c>=.7?2:1;n.gameStats||(n.gameStats={});const u=n.gameStats[i]||{plays:0,bestStars:0,totalCorrect:0,totalQuestions:0};u.plays+=1,u.bestStars=Math.max(u.bestStars,r),u.totalCorrect+=t,u.totalQuestions+=a,n.gameStats[i]=u;const h=Xe(n);return h.length&&(n.hasUnseenSticker=!0),this.save(),{earnedStars:r,newlyUnlocked:h}}markStickersSeen(){const i=this.activeProfile;i.hasUnseenSticker&&(i.hasUnseenSticker=!1,this.save())}resetActiveProfileProgress(){const i=this.activeProfile;i.stars=0,i.gamesPlayed=0,i.totalCorrectFirst=0,i.totalQuestions=0,i.gameStats={},i.unlockedStickers=["welcome_bear"],i.hasUnseenSticker=!1,i.playSeconds=0,this.save()}updateSettings(i){this.state.settings={...this.state.settings,...i},this.save()}setTimerLimit(i){this.state.settings.timerLimitMinutes=i,this.state.settings.timerElapsedMs=0,this.state.settings.timerLocked=!1,this.save()}addActivePlayTime(i){if(i<=0)return!1;const t=this.activeProfile;t.playSeconds=(t.playSeconds||0)+i/1e3;const a=this.state.settings.timerLimitMinutes||0;return a>0&&!this.state.settings.timerLocked&&(this.state.settings.timerElapsedMs=(this.state.settings.timerElapsedMs||0)+i,this.state.settings.timerElapsedMs>=a*6e4)?(this.state.settings.timerLocked=!0,this.save(),!0):(this.save(),!1)}getRemainingTimerMs(){const i=this.state.settings.timerLimitMinutes||0;return i<=0?null:Math.max(0,i*6e4-(this.state.settings.timerElapsedMs||0))}}const w=new It;function W(){return w.settings.language||"both"}function be(e,i){const t=W();return t==="en"?{primary:e||i,secondary:""}:t==="vi"?{primary:i||e,secondary:""}:{primary:e||i,secondary:i&&i!==e?i:""}}function oe(e,{keepEnglishWord:i=!1}={}){const t=W();if(t==="both")return e;if(t==="en"){const n=e.filter(([,c])=>c==="sfx"||c.startsWith("en"));return n.some(([,c])=>c.startsWith("en"))?n:e}if(i)return e;const a=e.filter(([,n])=>n==="sfx"||n.startsWith("vi"));return a.some(([,n])=>n.startsWith("vi"))?a:e}const We=[{id:"vi",flag:"🌐",short:"VI",label:"Tiếng Việt"},{id:"en",flag:"🌐",short:"EN",label:"English"},{id:"both",flag:"🌐",short:"VI+EN",label:"Song ngữ"}],Hi={vi:{chooseLang:"Chọn ngôn ngữ",langChanged:"🇻🇳 Đã chuyển sang Tiếng Việt",homeAria:"Về trang chủ",profileAria:"Hồ sơ bé",stickersAria:"Sổ Sticker và Số sao",parentAria:"Góc phụ huynh",muteOn:"🔊 Đã bật lại âm thanh & giọng đọc",muteOff:"🔇 Đã tạm tắt âm thanh",agePromptEn:"Xin chào",agePromptSub:"Bé chọn nhóm tuổi để bắt đầu nhé",parentHint:"Ba mẹ chạm biểu tượng ⚙️ góc trên để quản lý hồ sơ, hẹn giờ chơi & cài đặt",pickGameSub:"Chọn trò chơi bé thích nào!",changeAge:"🔄 Đổi nhóm tuổi",stickerBookBtn:"🏅 Sổ Sticker",backToPlay:"🏠 Quay lại chơi",stickerTitle:"Sổ Sticker",stickerOf:(e,i,t)=>`Sổ Sticker của ${e} (${i}/${t})`,statStars:"Ngôi sao",statGames:"Ván đã chơi",statStreak:"Ngày liên tiếp",lockedLabel:"Chưa mở",playAgain:"🔄 Chơi lại",moreGames:"🏠 Chọn trò khác",completeTitle:"Giỏi quá!",completeSubOk:(e,i)=>`Bé trả lời đúng ngay lần đầu ${e}/${i} câu!`,completeSubDone:"Bé hoàn thành xuất sắc rồi!",newStickerTitle:"🎁 Bé vừa mở khóa Sticker mới!",toastSticker:(e,i)=>`🎁 Mở khóa Sticker: ${e} ${i}`,tryAgainPrimary:"Thử lại nhé!",tryAgainSpell:"Thử chữ khác nhé!",gateTitle:"🔒 Cổng phụ huynh",gateDesc:"Vui lòng trả lời phép tính dành cho người lớn để tiếp tục:",gateWrong:"Chưa đúng, ba mẹ thử lại nhé!",dashTitle:"👨‍👩‍👧 Góc phụ huynh",tabProfiles:"👶 Hồ sơ",tabTimer:"⏱️ Hẹn giờ",tabSettings:"⚙️ Cài đặt",activeTag:"Đang chọn",gamesShort:"ván",namePlaceholder:"Tên bé mới (vd: Bé Bông)...",addKid:"+ Thêm bé",maxProfiles:"Đã đạt tối đa 4 hồ sơ bé.",progressOf:e=>`📊 Tiến độ của ${e}`,statDone:"Ván hoàn thành",statAcc:"Đúng lần đầu",statTime:"Thời gian học",noStatsYet:"Bé chơi xong ván đầu tiên sẽ hiện thống kê kỹ năng tại đây.",resetBtn:"Đặt lại sao & tiến trình của bé này",resetConfirm:"Nhấn lần nữa để xác nhận xóa tiến trình",delConfirm:"Xóa?",timerDesc:"Bộ đếm chỉ tính <strong>thời gian bé đang mở ứng dụng</strong> (tự tạm dừng khi tắt màn hình). Thay đổi hẹn giờ không làm mất ván bé đang chơi.",timerRemainLabel:"Thời gian chơi còn lại",unlimited:"Không giới hạn",minutes:e=>`${e} phút`,fmtRemain:(e,i)=>`${e} phút ${String(i).padStart(2,"0")} giây`,unlockNow:"Mở khóa tiếp tục chơi (+10 phút)",setLanguage:"Ngôn ngữ hiển thị & giọng đọc",setTts:"🗣️ Giọng đọc",setSfx:"🎵 Âm thanh hiệu ứng",setHaptics:"📳 Rung phản hồi (iPhone)",setRate:"Tốc độ giọng đọc (tự chậm hơn với bé nhỏ)",rateAuto:"Theo tuổi",rateSlow:"Rất chậm",rateNormal:"Vừa",setTheme:"Giao diện Sáng / Tối",themeAuto:"Tự động",themeLight:"Sáng",themeDark:"Tối",shareBtn:"📤 Chia sẻ link cho phụ huynh khác",shareCopied:"✅ Đã sao chép link để dán vào Zalo / Messenger!",privacySummary:"🛡️ Chính sách quyền riêng tư (Việt / English)",footerMeta:"Phiên bản 2.0.0 · 100% Ngoại tuyến · Không quảng cáo",timeUpTitle:"🌙 Hết giờ chơi rồi!",timeUpDesc:"Bé nghỉ mắt và uống nước nhé. Hẹn gặp lại bé sau!",timeUpUnlock:"🔒 Phụ huynh mở khóa",picnicBasket:"Giỏ picnic",memoryHint:(e,i)=>`Lật 2 thẻ giống nhau nhé! (${e}/${i})`,memoryWin:(e,i)=>`Bé tìm đủ ${e} cặp chỉ trong ${i} lượt lật!`,spellWin:e=>`Bé đã ghép đúng ${e} từ tiếng Anh!`},en:{chooseLang:"Choose Language",langChanged:"🇺🇸 Switched to English",homeAria:"Home",profileAria:"Child profile",stickersAria:"Sticker Book and Stars",parentAria:"Parent Dashboard",muteOn:"🔊 Sound & voice turned on",muteOff:"🔇 Sound muted",agePromptEn:"Hello",agePromptSub:"Pick an age group to start playing!",parentHint:"Parents: tap the ⚙️ icon above for profiles, play timer & settings",pickGameSub:"Choose a fun game to play!",changeAge:"🔄 Change Age",stickerBookBtn:"🏅 Sticker Book",backToPlay:"🏠 Back to Games",stickerTitle:"Sticker Book!",stickerOf:(e,i,t)=>`${e}’s Stickers (${i}/${t})`,statStars:"Stars",statGames:"Games Played",statStreak:"Day Streak",lockedLabel:"Locked",playAgain:"🔄 Play Again",moreGames:"🏠 More Games",completeTitle:"Awesome Job!",completeSubOk:(e,i)=>`You got ${e}/${i} right on the first try!`,completeSubDone:"You completed every round!",newStickerTitle:"🎁 New Sticker Unlocked!",toastSticker:(e,i)=>`🎁 Unlocked Sticker: ${e} ${i}`,tryAgainPrimary:"Try again!",tryAgainSpell:"Try another letter!",gateTitle:"🔒 Parent Gate",gateDesc:"Please solve this adult math question to continue:",gateWrong:"Not quite right, please try again!",dashTitle:"👨‍👩‍👧 Parent Dashboard",tabProfiles:"👶 Profiles",tabTimer:"⏱️ Timer",tabSettings:"⚙️ Settings",activeTag:"Active",gamesShort:"games",namePlaceholder:"New child name (e.g. Lily)...",addKid:"+ Add",maxProfiles:"Maximum 4 child profiles reached.",progressOf:e=>`📊 ${e}’s Progress`,statDone:"Completed",statAcc:"1st-Try Acc.",statTime:"Play Time",noStatsYet:"Complete a game to see skill progress here.",resetBtn:"Reset stars & progress for this child",resetConfirm:"Tap again to confirm reset",delConfirm:"Delete?",timerDesc:"Counts <strong>active screen time only</strong> (pauses when screen locks). Changing the timer won’t interrupt the current game.",timerRemainLabel:"Play time remaining",unlimited:"Unlimited",minutes:e=>`${e} min`,fmtRemain:(e,i)=>`${e}m ${String(i).padStart(2,"0")}s`,unlockNow:"Unlock & continue (+10 min)",setLanguage:"App Language & Voice",setTts:"🗣️ Voice Reading (TTS)",setSfx:"🎵 Sound Effects",setHaptics:"📳 Haptic Feedback (iPhone)",setRate:"Voice Speed (auto-slower for toddlers)",rateAuto:"By Age",rateSlow:"Very Slow",rateNormal:"Normal",setTheme:"Appearance (Light / Dark)",themeAuto:"Auto",themeLight:"Light",themeDark:"Dark",shareBtn:"📤 Share app link with parents",shareCopied:"✅ Link copied! Paste it to share with friends.",privacySummary:"🛡️ Privacy Policy (Vietnamese / English)",footerMeta:"Version 2.0.0 · 100% Offline · Ad-Free",timeUpTitle:"🌙 Time’s Up!",timeUpDesc:"Time to rest your eyes! See you next time!",timeUpUnlock:"🔒 Parent Unlock",picnicBasket:"Picnic Basket",memoryHint:(e,i)=>`Flip 2 matching cards! (${e}/${i})`,memoryWin:(e,i)=>`You matched all ${e} pairs in ${i} flips!`,spellWin:e=>`You spelled all ${e} words right!`}};function X(){return W()==="en"?Hi.en:Hi.vi}var vi;(function(e){e[e.Flush=0]="Flush",e[e.Add=1]="Add"})(vi||(vi={}));const Ge=xe("TextToSpeech",{web:()=>ci(()=>import("./web-BFek6J7W.js"),[],import.meta.url).then(e=>new e.TextToSpeechWeb)}),Ht={"vi|đây là bạn chó con nè":"./audio/vi_358499625e.mp3","vi|bạn chó con ở đâu nhỉ?":"./audio/vi_4740630159.mp3","vi|đố bé biết bạn nào vừa kêu thế nhỉ?":"./audio/vi_92f3d93abe.mp3","en|this is a cute puppy dog":"./audio/en_edac531fd2.mp3","en|where is the puppy dog?":"./audio/en_2e8db9fc3b.mp3","en|listen! which animal makes this sound?":"./audio/en_e0147e60d1.mp3","vi|đây là bạn mèo con dễ thương nè":"./audio/vi_cb47178ed4.mp3","vi|bạn mèo con ở đâu nhỉ?":"./audio/vi_1055a3d947.mp3","vi|bé nghe xem, bạn nào vừa kêu thế nhỉ?":"./audio/vi_8c7db524d3.mp3","en|this is a sweet little cat":"./audio/en_6409dfcbb4.mp3","en|where is the little cat?":"./audio/en_476a9ca0e7.mp3","en|who makes this sound?":"./audio/en_2b24525188.mp3","vi|đây là bạn vịt vàng đang bơi nè":"./audio/vi_c04de27a79.mp3","vi|bạn vịt vàng ở đâu nhỉ?":"./audio/vi_ec0cadc091.mp3","vi|bạn nào đang kêu đó bé ơi?":"./audio/vi_3527b75734.mp3","en|this is a happy yellow duck":"./audio/en_9f2858f91b.mp3","en|where is the yellow duck?":"./audio/en_b6ee5ab6df.mp3","vi|đây là chú gà trống nè":"./audio/vi_ab3d9c876a.mp3","vi|chú gà trống ở đâu nhỉ?":"./audio/vi_50d97d3df8.mp3","en|this is a morning rooster":"./audio/en_6143afd705.mp3","en|where is the rooster?":"./audio/en_cb9d882dc5.mp3","vi|đây là bạn bò sữa nè":"./audio/vi_1209b318ad.mp3","vi|bạn bò sữa ở đâu nhỉ?":"./audio/vi_8125d7d646.mp3","en|this is a friendly cow":"./audio/en_ddb0b12594.mp3","en|where is the cow?":"./audio/en_060ebeb328.mp3","vi|đây là bạn heo hồng nè":"./audio/vi_2a6ed78a79.mp3","vi|bạn heo hồng ở đâu nhỉ?":"./audio/vi_909ad71473.mp3","en|this is a chubby pink piggy":"./audio/en_a4536dd4d5.mp3","en|where is the pink piggy?":"./audio/en_881aaa7f86.mp3","vi|đây là bạn ếch xanh nè":"./audio/vi_43759dbe6e.mp3","vi|bạn ếch xanh ở đâu nhỉ?":"./audio/vi_0222103a99.mp3","en|this is a happy green frog":"./audio/en_409b18c60d.mp3","en|where is the green frog?":"./audio/en_653b0d6a12.mp3","vi|đây là bạn cừu trắng lông mềm nè":"./audio/vi_f94f661f3d.mp3","vi|bạn cừu trắng ở đâu nhỉ?":"./audio/vi_f553c71630.mp3","en|this is a fluffy white sheep":"./audio/en_cd4167495d.mp3","en|where is the white sheep?":"./audio/en_f1952837ff.mp3","vi|đây là chú sư tử nè":"./audio/vi_9dca22f095.mp3","vi|chú sư tử ở đâu nhỉ?":"./audio/vi_7f519981ca.mp3","en|this is a brave golden lion":"./audio/en_1b222bbd3c.mp3","en|where is the lion?":"./audio/en_68da8663a2.mp3","vi|đây là chú voi có cái vòi dài nè":"./audio/vi_b8e87e1b89.mp3","vi|chú voi to ở đâu nhỉ?":"./audio/vi_0fc9ea65c5.mp3","en|this is a big gentle elephant":"./audio/en_977a1d182a.mp3","en|where is the elephant?":"./audio/en_59d33f10f5.mp3","vi|đây là bạn khỉ con thích ăn chuối nè":"./audio/vi_446084bb5b.mp3","vi|bạn khỉ con ở đâu nhỉ?":"./audio/vi_9b8dda7d21.mp3","en|this is a playful little monkey":"./audio/en_6e4b349246.mp3","en|where is the monkey?":"./audio/en_b71c1997b5.mp3","vi|đây là bạn cá nhỏ đang bơi dưới nước nè":"./audio/vi_871aa898c8.mp3","vi|bạn cá nhỏ ở đâu nhỉ?":"./audio/vi_a00a510fda.mp3","vi|bạn nào đang bơi tung tăng dưới nước nhỉ?":"./audio/vi_66fb57b7a2.mp3","en|this is a little swimming fish":"./audio/en_f9b0e02f12.mp3","en|where is the little fish?":"./audio/en_9a5da0929f.mp3","en|who swims in the bubbling water?":"./audio/en_6e67beef50.mp3","vi|quả táo":"./audio/vi_40f7f99cbf.mp3","en|apple":"./audio/en_a07ab6975c.mp3","vi|quả táo ở đâu nhỉ?":"./audio/vi_c21ec7b2ec.mp3","en|where is the apple?":"./audio/en_9d248bf44b.mp3","vi|quả chuối":"./audio/vi_624e9f80ae.mp3","en|banana":"./audio/en_9d9310ff5e.mp3","vi|quả chuối ở đâu nhỉ?":"./audio/vi_aebefa6721.mp3","en|where is the banana?":"./audio/en_25aae9bac1.mp3","vi|quả cam":"./audio/vi_4bb7845961.mp3","en|orange":"./audio/en_a5b7ca953a.mp3","vi|quả cam ở đâu nhỉ?":"./audio/vi_af139b60d1.mp3","en|where is the orange?":"./audio/en_f489226b87.mp3","vi|chùm nho":"./audio/vi_83e419329e.mp3","en|grapes":"./audio/en_d1499b8975.mp3","vi|chùm nho ở đâu nhỉ?":"./audio/vi_10f6339b5e.mp3","en|where is the grapes?":"./audio/en_e5485606f6.mp3","vi|quả dâu tây":"./audio/vi_54434fed00.mp3","en|strawberry":"./audio/en_c6f5a0cdb1.mp3","vi|quả dâu tây ở đâu nhỉ?":"./audio/vi_faf4ea6345.mp3","en|where is the strawberry?":"./audio/en_69fc12b81f.mp3","vi|quả dưa hấu":"./audio/vi_d85c34141c.mp3","en|watermelon":"./audio/en_20093742eb.mp3","vi|quả dưa hấu ở đâu nhỉ?":"./audio/vi_d4175628e8.mp3","en|where is the watermelon?":"./audio/en_0b99372837.mp3","vi|quả dứa":"./audio/vi_a4a913e378.mp3","en|pineapple":"./audio/en_92a79723d7.mp3","vi|quả dứa ở đâu nhỉ?":"./audio/vi_5683ee59c7.mp3","en|where is the pineapple?":"./audio/en_32be0636eb.mp3","vi|quả xoài":"./audio/vi_39aa536246.mp3","en|mango":"./audio/en_036a6b88b6.mp3","vi|quả xoài ở đâu nhỉ?":"./audio/vi_77a80e430e.mp3","en|where is the mango?":"./audio/en_2a1c662990.mp3","vi|xe ô tô":"./audio/vi_9bf193b01e.mp3","en|car":"./audio/en_7888d2d9cc.mp3","vi|xe ô tô ở đâu nhỉ?":"./audio/vi_dae2cb77c8.mp3","en|where is the car?":"./audio/en_2a3c29b593.mp3","vi|xe buýt":"./audio/vi_41c3355ee2.mp3","en|bus":"./audio/en_f7deead4b7.mp3","vi|xe buýt ở đâu nhỉ?":"./audio/vi_7e2fbb42b8.mp3","en|where is the bus?":"./audio/en_60c56693f1.mp3","vi|tàu hỏa":"./audio/vi_efe20ce0d8.mp3","en|train":"./audio/en_13fe4c5ba7.mp3","vi|tàu hỏa ở đâu nhỉ?":"./audio/vi_342edce55f.mp3","en|where is the train?":"./audio/en_f44ded3ac6.mp3","vi|máy bay":"./audio/vi_0575db821b.mp3","en|airplane":"./audio/en_2592c510b4.mp3","vi|máy bay ở đâu nhỉ?":"./audio/vi_c01c5682cf.mp3","en|where is the airplane?":"./audio/en_dadaa7ed41.mp3","vi|tàu thủy":"./audio/vi_b79b9d9f57.mp3","en|boat":"./audio/en_d2c44ae66a.mp3","vi|tàu thủy ở đâu nhỉ?":"./audio/vi_9eb7483edf.mp3","en|where is the boat?":"./audio/en_b9ef79537b.mp3","vi|xe đạp":"./audio/vi_b3662ef522.mp3","en|bicycle":"./audio/en_2656746569.mp3","vi|xe đạp ở đâu nhỉ?":"./audio/vi_226bd4fb7f.mp3","en|where is the bicycle?":"./audio/en_f4193b83d0.mp3","vi|hoa hồng":"./audio/vi_c7f9793222.mp3","en|rose":"./audio/en_d5f305e0ce.mp3","vi|hoa hồng ở đâu nhỉ?":"./audio/vi_f09a4f3fa0.mp3","en|where is the rose?":"./audio/en_3f52402e6f.mp3","vi|hoa hướng dương":"./audio/vi_0bb4e89bbe.mp3","en|sunflower":"./audio/en_6e3bea3cd1.mp3","vi|hoa hướng dương ở đâu nhỉ?":"./audio/vi_b5cf0651d1.mp3","en|where is the sunflower?":"./audio/en_1efc5a5814.mp3","vi|hoa sen":"./audio/vi_83e4231eaf.mp3","en|lotus":"./audio/en_116f9b4c0b.mp3","vi|hoa sen ở đâu nhỉ?":"./audio/vi_39ba4729d0.mp3","en|where is the lotus?":"./audio/en_b550ab0176.mp3","vi|hoa mai":"./audio/vi_8c772f9b98.mp3","en|apricot blossom":"./audio/en_394fc0a426.mp3","vi|hoa mai ở đâu nhỉ?":"./audio/vi_264618e162.mp3","en|where is the apricot blossom?":"./audio/en_7af116a282.mp3","vi|hoa cúc":"./audio/vi_1ab79d6490.mp3","en|daisy":"./audio/en_a41d0d75b1.mp3","vi|hoa cúc ở đâu nhỉ?":"./audio/vi_dd7f30b220.mp3","en|where is the daisy?":"./audio/en_aaf99defb1.mp3","vi|hoa tulip":"./audio/vi_2b85bc1033.mp3","en|tulip":"./audio/en_9d8f486ec8.mp3","vi|hoa tulip ở đâu nhỉ?":"./audio/vi_0f0c504ae4.mp3","en|where is the tulip?":"./audio/en_4c60b0cc68.mp3","vi|cái ba lô":"./audio/vi_c3efcae11f.mp3","en|backpack":"./audio/en_74e3246a4a.mp3","vi|cái ba lô ở đâu nhỉ?":"./audio/vi_67193f140f.mp3","en|where is the backpack?":"./audio/en_1f9726a6fd.mp3","vi|cái cốc":"./audio/vi_d35ac5895f.mp3","en|cup":"./audio/en_942152146e.mp3","vi|cái cốc ở đâu nhỉ?":"./audio/vi_1fc96a3f94.mp3","en|where is the cup?":"./audio/en_76b41f0643.mp3","vi|cái mũ":"./audio/vi_b08febbb5f.mp3","en|hat":"./audio/en_af36674316.mp3","vi|cái mũ ở đâu nhỉ?":"./audio/vi_e9aab338a0.mp3","en|where is the hat?":"./audio/en_de64689160.mp3","vi|quả bóng":"./audio/vi_175cdf78be.mp3","en|ball":"./audio/en_282961f0da.mp3","vi|quả bóng ở đâu nhỉ?":"./audio/vi_3802ee1432.mp3","en|where is the ball?":"./audio/en_f89d09c4aa.mp3","vi|quyển sách":"./audio/vi_05be0c5005.mp3","en|book":"./audio/en_a847cc9b46.mp3","vi|quyển sách ở đâu nhỉ?":"./audio/vi_a2c54a8307.mp3","en|where is the book?":"./audio/en_3105c17db7.mp3","vi|đôi giày":"./audio/vi_79f71a16a5.mp3","en|shoes":"./audio/en_a991c33f5f.mp3","vi|đôi giày ở đâu nhỉ?":"./audio/vi_9b2609d3f4.mp3","en|where is the shoes?":"./audio/en_c3922dc2be.mp3","vi|cái ô":"./audio/vi_0e354a117a.mp3","en|umbrella":"./audio/en_d0c1091526.mp3","vi|cái ô ở đâu nhỉ?":"./audio/vi_5dc6710af6.mp3","en|where is the umbrella?":"./audio/en_0c5790b2e3.mp3","vi|đồng hồ":"./audio/vi_b4defad5f1.mp3","en|clock":"./audio/en_434f51b2e0.mp3","vi|đồng hồ ở đâu nhỉ?":"./audio/vi_f92bce7ba8.mp3","en|where is the clock?":"./audio/en_ce0e8fd7ca.mp3","vi|số không":"./audio/vi_856a9b23d3.mp3","en|zero":"./audio/en_b26701ca31.mp3","vi|số một":"./audio/vi_24f9c679e0.mp3","en|one":"./audio/en_2c61a3ba88.mp3","vi|số hai":"./audio/vi_a6911716c6.mp3","en|two":"./audio/en_fae2c765c3.mp3","vi|số ba":"./audio/vi_5263c64c0e.mp3","en|three":"./audio/en_af56e89de9.mp3","vi|số bốn":"./audio/vi_644a3c754e.mp3","en|four":"./audio/en_c32cac2b76.mp3","vi|số năm":"./audio/vi_99fb57beac.mp3","en|five":"./audio/en_b4608cf38b.mp3","vi|số sáu":"./audio/vi_c886f7ae46.mp3","en|six":"./audio/en_a426614563.mp3","vi|số bảy":"./audio/vi_012b499fe7.mp3","en|seven":"./audio/en_2d47edff38.mp3","vi|số tám":"./audio/vi_1a0770e6ab.mp3","en|eight":"./audio/en_8746921c5f.mp3","vi|số chín":"./audio/vi_42478ef9af.mp3","en|nine":"./audio/en_2c14de06cd.mp3","vi|số mười":"./audio/vi_7f0e56d67e.mp3","en|ten":"./audio/en_543d67143e.mp3","vi|màu đỏ":"./audio/vi_5ce0e0ec49.mp3","en|red":"./audio/en_abec0bd86d.mp3","vi|màu xanh dương":"./audio/vi_ac118a0c54.mp3","en|blue":"./audio/en_0544f340c5.mp3","vi|màu vàng":"./audio/vi_2f6ebf437a.mp3","en|yellow":"./audio/en_26705445f0.mp3","vi|màu xanh lá":"./audio/vi_f4bea69410.mp3","en|green":"./audio/en_c5bc979881.mp3","vi|màu tím":"./audio/vi_3929f8df59.mp3","en|purple":"./audio/en_b9b93cacb6.mp3","vi|màu cam":"./audio/vi_48294b8fff.mp3","vi|màu hồng":"./audio/vi_de9dd73e76.mp3","en|pink":"./audio/en_2f88f0404b.mp3","vi|màu nâu":"./audio/vi_42177bb9d0.mp3","en|brown":"./audio/en_c900340e19.mp3","vi|hình tròn":"./audio/vi_04c9fefed6.mp3","en|circle":"./audio/en_6bcd864982.mp3","vi|hình vuông":"./audio/vi_6ad18edcb5.mp3","en|square":"./audio/en_ef12939ec5.mp3","vi|hình tam giác":"./audio/vi_1a52d99d0e.mp3","en|triangle":"./audio/en_97e3c0d59a.mp3","vi|ngôi sao":"./audio/vi_a74ad7150c.mp3","en|star":"./audio/en_7cc936bfe2.mp3","vi|trái tim":"./audio/vi_3c78648e84.mp3","en|heart":"./audio/en_640716fc7c.mp3","vi|hình thoi":"./audio/vi_7412672d2d.mp3","en|diamond":"./audio/en_a9553f8b91.mp3","vi|chữ a, cái áo":"./audio/vi_2567fae647.mp3","vi|chữ a":"./audio/vi_9dfabf0114.mp3","vi|chữ a đâu nhỉ?":"./audio/vi_130b32bc61.mp3","vi|chữ á, mặt trăng":"./audio/vi_e0fa7d449a.mp3","vi|chữ á":"./audio/vi_7ff7dfb3d0.mp3","vi|chữ á đâu nhỉ?":"./audio/vi_5fd6eb8e18.mp3","vi|chữ ớ, con gấu":"./audio/vi_cc4fdc2930.mp3","vi|chữ ớ":"./audio/vi_b3e5343604.mp3","vi|chữ ớ đâu nhỉ?":"./audio/vi_d0b8906e0d.mp3","vi|chữ bờ, quả bóng":"./audio/vi_1fe88dee96.mp3","vi|chữ bờ":"./audio/vi_0e5b8b6903.mp3","vi|chữ bờ đâu nhỉ?":"./audio/vi_6ca8c8aaa7.mp3","vi|chữ cờ, con cá":"./audio/vi_2de21b1d3f.mp3","vi|chữ cờ":"./audio/vi_ebd588bd48.mp3","vi|chữ cờ đâu nhỉ?":"./audio/vi_1b34652a10.mp3","vi|chữ dờ, con dê":"./audio/vi_abd8720d6d.mp3","vi|chữ dờ":"./audio/vi_d187305f55.mp3","vi|chữ dờ đâu nhỉ?":"./audio/vi_4c30348c9f.mp3","vi|chữ đờ, đồng hồ":"./audio/vi_40b7e25243.mp3","vi|chữ đờ":"./audio/vi_93b1549d5b.mp3","vi|chữ đờ đâu nhỉ?":"./audio/vi_89f8751b1a.mp3","vi|chữ e, em bé":"./audio/vi_7487e122f2.mp3","vi|chữ e":"./audio/vi_95a64b7077.mp3","vi|chữ e đâu nhỉ?":"./audio/vi_45a41bc5d2.mp3","vi|chữ ê, con ếch":"./audio/vi_d72568e8b3.mp3","vi|chữ ê":"./audio/vi_b5b8d57a68.mp3","vi|chữ ê đâu nhỉ?":"./audio/vi_716c4ee35c.mp3","vi|chữ gờ, con gà":"./audio/vi_ce9cac9084.mp3","vi|chữ gờ":"./audio/vi_490c73aae0.mp3","vi|chữ gờ đâu nhỉ?":"./audio/vi_9ff24afdcf.mp3","vi|chữ hờ, bông hoa":"./audio/vi_074b887918.mp3","vi|chữ hờ":"./audio/vi_5f1ba31f64.mp3","vi|chữ hờ đâu nhỉ?":"./audio/vi_e65eff431b.mp3","vi|chữ i ngắn, con vịt":"./audio/vi_44c123f708.mp3","vi|chữ i ngắn":"./audio/vi_df25f1ccff.mp3","vi|chữ i ngắn đâu nhỉ?":"./audio/vi_97315d53ee.mp3","vi|chữ ca, cái kéo":"./audio/vi_27925913f7.mp3","vi|chữ ca":"./audio/vi_4b489dbbd0.mp3","vi|chữ ca đâu nhỉ?":"./audio/vi_c2fac40646.mp3","vi|chữ lờ, chiếc lá":"./audio/vi_f79b877395.mp3","vi|chữ lờ":"./audio/vi_e99be5e240.mp3","vi|chữ lờ đâu nhỉ?":"./audio/vi_78d911d306.mp3","vi|chữ mờ, con mèo":"./audio/vi_79ffd6d8d2.mp3","vi|chữ mờ":"./audio/vi_af3caf7fc2.mp3","vi|chữ mờ đâu nhỉ?":"./audio/vi_56eb2576e5.mp3","vi|chữ nờ, cái nơ":"./audio/vi_a3be2c0774.mp3","vi|chữ nờ":"./audio/vi_17b718ef72.mp3","vi|chữ nờ đâu nhỉ?":"./audio/vi_73485b1678.mp3","vi|chữ o, con ong":"./audio/vi_832d0a05b3.mp3","vi|chữ o":"./audio/vi_a1debdd5fc.mp3","vi|chữ o đâu nhỉ?":"./audio/vi_2075700a9b.mp3","vi|chữ ô, cái ô":"./audio/vi_8af3450cc0.mp3","vi|chữ ô":"./audio/vi_91ef962c09.mp3","vi|chữ ô đâu nhỉ?":"./audio/vi_663b5508fa.mp3","vi|chữ ơ, quả bơ":"./audio/vi_8fe4abfd19.mp3","vi|chữ ơ":"./audio/vi_a62f16aa07.mp3","vi|chữ ơ đâu nhỉ?":"./audio/vi_11495fb484.mp3","vi|chữ pờ, đèn pin":"./audio/vi_1efe9d9d86.mp3","vi|chữ pờ":"./audio/vi_b241c25cec.mp3","vi|chữ pờ đâu nhỉ?":"./audio/vi_d5f9704f20.mp3","vi|chữ cu, hộp quà":"./audio/vi_fd83d4ee77.mp3","vi|chữ cu":"./audio/vi_d9901a79bb.mp3","vi|chữ cu đâu nhỉ?":"./audio/vi_84dc182fe3.mp3","vi|chữ rờ, con rùa":"./audio/vi_fec65e6bd8.mp3","vi|chữ rờ":"./audio/vi_380de8fb40.mp3","vi|chữ rờ đâu nhỉ?":"./audio/vi_463dfdb09f.mp3","vi|chữ sờ, sư tử":"./audio/vi_727e8bda3f.mp3","vi|chữ sờ":"./audio/vi_967ccd6a57.mp3","vi|chữ sờ đâu nhỉ?":"./audio/vi_ebbc83b23a.mp3","vi|chữ tờ, quả táo":"./audio/vi_64f86e6a36.mp3","vi|chữ tờ":"./audio/vi_61e63f43b9.mp3","vi|chữ tờ đâu nhỉ?":"./audio/vi_ded7955b83.mp3","vi|chữ u, quả đu đủ":"./audio/vi_707991aab5.mp3","vi|chữ u":"./audio/vi_1526767b96.mp3","vi|chữ u đâu nhỉ?":"./audio/vi_ac663e8858.mp3","vi|chữ ư, con cừu":"./audio/vi_81fde5a605.mp3","vi|chữ ư":"./audio/vi_c7b914a97e.mp3","vi|chữ ư đâu nhỉ?":"./audio/vi_ebb0109db9.mp3","vi|chữ vờ, con voi":"./audio/vi_7adf45967a.mp3","vi|chữ vờ":"./audio/vi_c1020419d9.mp3","vi|chữ vờ đâu nhỉ?":"./audio/vi_1166350f2d.mp3","vi|chữ xờ, xe đạp":"./audio/vi_f464c03fac.mp3","vi|chữ xờ":"./audio/vi_adbc858eea.mp3","vi|chữ xờ đâu nhỉ?":"./audio/vi_138640a70f.mp3","vi|chữ i dài, y tá":"./audio/vi_415218aec4.mp3","vi|chữ i dài":"./audio/vi_abdcfb4d3b.mp3","vi|chữ i dài đâu nhỉ?":"./audio/vi_a82357d743.mp3","vi|ghép vần từ con cá nhé":"./audio/vi_68db9547f6.mp3","vi|cờ, a, ca, sắc, cá. con cá":"./audio/vi_7a317cd8ed.mp3","vi|ghép vần từ con mèo nhé":"./audio/vi_b95cd89cab.mp3","vi|mờ, eo, meo, huyền, mèo. con mèo":"./audio/vi_7839f974d9.mp3","vi|ghép vần từ ngôi nhà nhé":"./audio/vi_369adbcf5e.mp3","vi|nhờ, a, nha, huyền, nhà. ngôi nhà":"./audio/vi_acc8c9d047.mp3","vi|ghép vần từ con gà nhé":"./audio/vi_6a535bf123.mp3","vi|gờ, a, ga, huyền, gà. con gà":"./audio/vi_5a88b1ec3b.mp3","vi|ghép vần từ con bò nhé":"./audio/vi_a0933ee3bd.mp3","vi|bờ, o, bo, huyền, bò. con bò":"./audio/vi_23e1d4fa1a.mp3","vi|ghép vần từ con vịt nhé":"./audio/vi_4c5e5bbcf4.mp3","vi|vờ, ít, vít, nặng, vịt. con vịt":"./audio/vi_06c76d423a.mp3","vi|ghép vần từ bông hoa nhé":"./audio/vi_8d4e8c7caa.mp3","vi|hờ, oa, hoa. bông hoa":"./audio/vi_1ad20e9098.mp3","vi|ghép vần từ con chó nhé":"./audio/vi_375bd0b79b.mp3","vi|chờ, o, cho, sắc, chó. con chó":"./audio/vi_4846094890.mp3","vi|ghép vần từ quả táo nhé":"./audio/vi_8e0c852252.mp3","vi|tờ, ao, tao, sắc, táo. quả táo":"./audio/vi_aef9d9a546.mp3","vi|ghép vần từ chiếc xe nhé":"./audio/vi_4d072a393f.mp3","vi|xờ, e, xe. chiếc xe":"./audio/vi_bf04f3fc24.mp3","vi|ghép vần từ con thỏ nhé":"./audio/vi_62ce02163f.mp3","vi|thờ, o, tho, hỏi, thỏ. con thỏ":"./audio/vi_433923ccb1.mp3","vi|ghép vần từ con rùa nhé":"./audio/vi_610030e39b.mp3","vi|rờ, ua, rua, huyền, rùa. con rùa":"./audio/vi_32bb06a963.mp3","vi|ghép vần từ con cua nhé":"./audio/vi_4b9ff0e1a1.mp3","vi|cờ, ua, cua. con cua":"./audio/vi_942dc14551.mp3","vi|ghép vần từ chiếc lá nhé":"./audio/vi_01e9f164c3.mp3","vi|lờ, a, la, sắc, lá. chiếc lá":"./audio/vi_d50763080b.mp3","vi|ghép vần từ con ngựa nhé":"./audio/vi_52a8daa280.mp3","vi|ngờ, ưa, ngưa, nặng, ngựa. con ngựa":"./audio/vi_7fe1ed0909.mp3","vi|ghép vần từ cái nơ nhé":"./audio/vi_c8e75e8d11.mp3","vi|nờ, ơ, nơ. cái nơ":"./audio/vi_413480647a.mp3","vi|từ nào viết đúng: con cá?":"./audio/vi_53823af8f1.mp3","vi|con cá, dấu sắc":"./audio/vi_ba416fc52f.mp3","vi|từ nào viết đúng: con mèo?":"./audio/vi_cfb7f09584.mp3","vi|con mèo, dấu huyền":"./audio/vi_eaf68ace03.mp3","vi|từ nào viết đúng: con thỏ?":"./audio/vi_af49105ffc.mp3","vi|con thỏ, dấu hỏi":"./audio/vi_212404cce2.mp3","vi|từ nào viết đúng: con ngựa?":"./audio/vi_b47e26c066.mp3","vi|con ngựa, dấu nặng":"./audio/vi_9d21ff2633.mp3","vi|từ nào viết đúng: cái mũ?":"./audio/vi_eaf22a5356.mp3","vi|cái mũ, dấu ngã":"./audio/vi_dc642e4b80.mp3","vi|từ nào viết đúng: hộp sữa?":"./audio/vi_cc459bd46f.mp3","vi|hộp sữa, dấu ngã":"./audio/vi_7e62643806.mp3","vi|từ nào viết đúng: con gấu?":"./audio/vi_a8ed576255.mp3","vi|con gấu, dấu sắc":"./audio/vi_d5b934a093.mp3","vi|từ nào viết đúng: quả táo?":"./audio/vi_b005f5b490.mp3","vi|quả táo, dấu sắc":"./audio/vi_f5171e55d4.mp3","vi|từ nào viết đúng: quả dừa?":"./audio/vi_842d89b663.mp3","vi|quả dừa, dấu huyền":"./audio/vi_4511b76829.mp3","vi|từ nào viết đúng: quả dứa?":"./audio/vi_1ad3c5582b.mp3","vi|quả dứa, dấu sắc":"./audio/vi_802d7604db.mp3","vi|từ nào viết đúng: con bò?":"./audio/vi_13636c1927.mp3","vi|con bò, dấu huyền":"./audio/vi_6bff365e85.mp3","vi|từ nào viết đúng: con gà?":"./audio/vi_9f0982f813.mp3","vi|con gà, dấu huyền":"./audio/vi_467df4b69d.mp3","vi|từ nào viết đúng: con chó?":"./audio/vi_8593db9376.mp3","vi|con chó, dấu sắc":"./audio/vi_7623ff7b75.mp3","vi|từ nào viết đúng: chùm nho?":"./audio/vi_83322e2392.mp3","vi|chùm nho, không dấu":"./audio/vi_ec903dc5be.mp3","en|where is the letter":"./audio/en_2302374ea2.mp3","en|a":"./audio/en_c1a26ae596.mp3","en|ah ah apple! yum yum":"./audio/en_8d5e394095.mp3","en|b":"./audio/en_d9579cccb2.mp3","en|buh buh ball! bounce bounce":"./audio/en_865b5541bc.mp3","vi|chữ b":"./audio/vi_4dca730f86.mp3","vi|chữ b đâu nhỉ?":"./audio/vi_2cf5fddccd.mp3","en|c":"./audio/en_6ced7a202e.mp3","en|kuh kuh cat! meow meow":"./audio/en_b1b0a3032a.mp3","en|cat":"./audio/en_df1d5c972d.mp3","vi|chữ c":"./audio/vi_e75f2c0c7c.mp3","vi|chữ c đâu nhỉ?":"./audio/vi_99c8558965.mp3","vi|con mèo":"./audio/vi_d93bd9f7d7.mp3","en|d":"./audio/en_db050e19de.mp3","en|duh duh dog! woof woof":"./audio/en_6b90f368cf.mp3","en|dog":"./audio/en_c3dd1cc798.mp3","vi|chữ d":"./audio/vi_72df29430f.mp3","vi|chữ d đâu nhỉ?":"./audio/vi_7867ce77b1.mp3","vi|con chó":"./audio/vi_4d35b0f3c5.mp3","en|e":"./audio/en_572cc3922d.mp3","en|eh eh egg! crack, crack":"./audio/en_9548d30e89.mp3","en|egg":"./audio/en_c21b1707ed.mp3","vi|quả trứng":"./audio/vi_78ca8afe1b.mp3","en|f":"./audio/en_6be1ec41d1.mp3","en|fff fish! blub blub":"./audio/en_e12693f585.mp3","en|fish":"./audio/en_f3c6270268.mp3","vi|chữ f":"./audio/vi_6b8ed03712.mp3","vi|chữ f đâu nhỉ?":"./audio/vi_85511d5075.mp3","vi|con cá":"./audio/vi_323b508488.mp3","en|g":"./audio/en_ec6391e6f8.mp3","en|guh guh grapes! so yummy":"./audio/en_76a24feb83.mp3","vi|chữ g":"./audio/vi_8eb4a036bc.mp3","vi|chữ g đâu nhỉ?":"./audio/vi_4d6a776a45.mp3","en|h":"./audio/en_f7532b2b65.mp3","en|huh huh hat! hat on my head":"./audio/en_23a2605d88.mp3","vi|chữ h":"./audio/vi_e903aee78e.mp3","vi|chữ h đâu nhỉ?":"./audio/vi_7dd120c98b.mp3","en|i":"./audio/en_876fdff21f.mp3","en|ih ih ice cream! brrr, so cold":"./audio/en_a7a096e1fa.mp3","en|ice cream":"./audio/en_9cf9f6c138.mp3","vi|chữ i":"./audio/vi_6497632e25.mp3","vi|chữ i đâu nhỉ?":"./audio/vi_a780a1ab35.mp3","vi|cây kem":"./audio/vi_62a785498e.mp3","en|j":"./audio/en_3ccbfcbb8d.mp3","en|juh juh juice! glug glug glug":"./audio/en_af07ea88fc.mp3","en|juice":"./audio/en_2f6c522cdc.mp3","vi|chữ j":"./audio/vi_ad43a42c6e.mp3","vi|chữ j đâu nhỉ?":"./audio/vi_c818ec20b0.mp3","vi|nước ép":"./audio/vi_1c226763ab.mp3","en|k":"./audio/en_43ff3a08f0.mp3","en|kuh kuh kite! fly up high":"./audio/en_9869abd3d7.mp3","en|kite":"./audio/en_93f1476004.mp3","vi|chữ k":"./audio/vi_cab9f33014.mp3","vi|chữ k đâu nhỉ?":"./audio/vi_886b250c4a.mp3","vi|con diều":"./audio/vi_97bc5d8e7b.mp3","en|l":"./audio/en_38be7512c0.mp3","en|lll lion! roar":"./audio/en_01ab66053c.mp3","en|lion":"./audio/en_2a7a4c1454.mp3","vi|chữ l":"./audio/vi_00846814fb.mp3","vi|chữ l đâu nhỉ?":"./audio/vi_b245738102.mp3","vi|sư tử":"./audio/vi_200449db5d.mp3","en|m":"./audio/en_ee93b0dd13.mp3","en|mmm moon! good night, moon":"./audio/en_4d5b8fa887.mp3","en|moon":"./audio/en_dc0f12bf8e.mp3","vi|chữ m":"./audio/vi_468c922a6c.mp3","vi|chữ m đâu nhỉ?":"./audio/vi_f120541e4e.mp3","vi|mặt trăng":"./audio/vi_7e23d19e99.mp3","en|n":"./audio/en_b3798ab7bf.mp3","en|nnn nose! beep beep":"./audio/en_5420ad43ba.mp3","en|nose":"./audio/en_99931ca91c.mp3","vi|chữ n":"./audio/vi_9c599d1372.mp3","vi|chữ n đâu nhỉ?":"./audio/vi_19e0e3b425.mp3","vi|cái mũi":"./audio/vi_4d1ae17dfe.mp3","en|o":"./audio/en_27935baf88.mp3","en|oh oh orange! so juicy":"./audio/en_cb1067a8ec.mp3","en|p":"./audio/en_0a2361277c.mp3","en|puh puh pig! oink oink":"./audio/en_3e0d58be5c.mp3","en|pig":"./audio/en_e62564550e.mp3","vi|chữ p":"./audio/vi_095690f706.mp3","vi|chữ p đâu nhỉ?":"./audio/vi_a8cb64421b.mp3","vi|con heo":"./audio/vi_74dcd17970.mp3","en|q":"./audio/en_01219c7a20.mp3","en|kwuh kwuh queen! hello, your majesty":"./audio/en_81310b69a8.mp3","en|queen":"./audio/en_6bd0efdf69.mp3","vi|chữ q":"./audio/vi_9047c422fc.mp3","vi|chữ q đâu nhỉ?":"./audio/vi_0ca1664f8d.mp3","vi|nữ hoàng":"./audio/vi_500749b4df.mp3","en|r":"./audio/en_dae48b9810.mp3","en|rrr rabbit! hop hop hop":"./audio/en_8c6886aeec.mp3","en|rabbit":"./audio/en_0c264cb9f8.mp3","vi|chữ r":"./audio/vi_8e72716baf.mp3","vi|chữ r đâu nhỉ?":"./audio/vi_f960fd2a10.mp3","vi|con thỏ":"./audio/vi_dc26502e65.mp3","en|s":"./audio/en_51c63e5c97.mp3","en|sss sun! shine, shine, shine":"./audio/en_142c5f0a8b.mp3","en|sun":"./audio/en_e53351e494.mp3","vi|chữ s":"./audio/vi_ee98ed4ec5.mp3","vi|chữ s đâu nhỉ?":"./audio/vi_733ac6116a.mp3","vi|mặt trời":"./audio/vi_01cf24b979.mp3","en|t":"./audio/en_51b62d5b08.mp3","en|tuh tuh tree! rustle rustle":"./audio/en_3ab3971406.mp3","en|tree":"./audio/en_c26fdcf0ce.mp3","vi|chữ t":"./audio/vi_eb764265a8.mp3","vi|chữ t đâu nhỉ?":"./audio/vi_cef63ded4c.mp3","vi|cái cây":"./audio/vi_f124b29f59.mp3","en|u":"./audio/en_862e1ced55.mp3","en|uh uh umbrella! splash":"./audio/en_2a43f44829.mp3","en|v":"./audio/en_503e3fd22c.mp3","en|vvv violin! la la la":"./audio/en_7935e574a7.mp3","en|violin":"./audio/en_79507146f3.mp3","vi|chữ v":"./audio/vi_8d424cf46f.mp3","vi|chữ v đâu nhỉ?":"./audio/vi_64ff7628c8.mp3","vi|đàn vi-ô-lông":"./audio/vi_3cff6759a2.mp3","en|w":"./audio/en_3ec4e81ad7.mp3","en|wuh wuh water! splash splash":"./audio/en_e03c260822.mp3","en|water":"./audio/en_fcb29491f4.mp3","vi|chữ w":"./audio/vi_cc32eb7a23.mp3","vi|chữ w đâu nhỉ?":"./audio/vi_de34276215.mp3","vi|nước":"./audio/vi_d68ac98699.mp3","en|x":"./audio/en_c2c86d4199.mp3","en|ks ks fox! fox ends with x":"./audio/en_dca64128bc.mp3","en|fox":"./audio/en_eeb8cfab05.mp3","vi|chữ x":"./audio/vi_4dd646c0c5.mp3","vi|chữ x đâu nhỉ?":"./audio/vi_7255234b97.mp3","vi|con cáo":"./audio/vi_75b9d975b3.mp3","en|y":"./audio/en_cd49d3299e.mp3","en|yuh yuh yo-yo! up and down":"./audio/en_b9140dbd69.mp3","en|yo-yo":"./audio/en_3e7394302d.mp3","vi|chữ y":"./audio/vi_0558267085.mp3","vi|chữ y đâu nhỉ?":"./audio/vi_6578012a97.mp3","vi|con quay yo-yo":"./audio/vi_a4542d0143.mp3","en|z":"./audio/en_0d64d84ab9.mp3","en|zzz zebra! zoom zoom":"./audio/en_e4cc02b69d.mp3","en|zebra":"./audio/en_1a0379e4b7.mp3","vi|chữ z":"./audio/vi_3791185418.mp3","vi|chữ z đâu nhỉ?":"./audio/vi_227964d600.mp3","vi|ngựa vằn":"./audio/vi_cb15743c70.mp3","vi|quả táo đâu nhỉ?":"./audio/vi_adf8c0ec7b.mp3","vi|quả bóng đâu nhỉ?":"./audio/vi_e32a4d256b.mp3","vi|cái cốc đâu nhỉ?":"./audio/vi_3bae93eff9.mp3","vi|quả chuối đâu nhỉ?":"./audio/vi_6e18bdf88f.mp3","en|where is the bread?":"./audio/en_76dae61f92.mp3","en|bread":"./audio/en_33ad2b356e.mp3","vi|bánh mì đâu nhỉ?":"./audio/vi_4a6c1c3cf0.mp3","vi|bánh mì":"./audio/vi_32add1b73f.mp3","en|where is the cake?":"./audio/en_a79b5eb5c0.mp3","en|cake":"./audio/en_ca629d7863.mp3","vi|bánh ngọt đâu nhỉ?":"./audio/vi_d8e56c5896.mp3","vi|bánh ngọt":"./audio/vi_56638001f8.mp3","en|where is the milk?":"./audio/en_be640394aa.mp3","en|milk":"./audio/en_c216c84a26.mp3","vi|hộp sữa đâu nhỉ?":"./audio/vi_0e430af73a.mp3","vi|hộp sữa":"./audio/vi_212f2a56b8.mp3","vi|quả dâu tây đâu nhỉ?":"./audio/vi_d7f212ac3b.mp3","en|where is the red one?":"./audio/en_42d6b8a543.mp3","vi|màu đỏ đâu nhỉ?":"./audio/vi_d378a6f6d3.mp3","en|where is the blue one?":"./audio/en_96e78b710a.mp3","vi|màu xanh dương đâu nhỉ?":"./audio/vi_b36f6a6709.mp3","en|where is the yellow one?":"./audio/en_8fc07679d0.mp3","vi|màu vàng đâu nhỉ?":"./audio/vi_49375c62db.mp3","en|where is the green one?":"./audio/en_3a2fa5b8a8.mp3","vi|màu xanh lá đâu nhỉ?":"./audio/vi_05c940bb4d.mp3","en|where is the purple one?":"./audio/en_c0c787d2c4.mp3","vi|màu tím đâu nhỉ?":"./audio/vi_85e6c5792e.mp3","en|where is the orange one?":"./audio/en_2dcdf34fbb.mp3","vi|màu cam đâu nhỉ?":"./audio/vi_9e89ea6e06.mp3","en|where is the pink one?":"./audio/en_18e8df16b5.mp3","vi|màu hồng đâu nhỉ?":"./audio/vi_77619bbf57.mp3","en|where is the brown one?":"./audio/en_76988e7586.mp3","vi|màu nâu đâu nhỉ?":"./audio/vi_fb4724a98d.mp3","en|where is the circle?":"./audio/en_6866ad88c3.mp3","vi|hình tròn đâu nhỉ?":"./audio/vi_686562e666.mp3","en|where is the square?":"./audio/en_cdcae3a139.mp3","vi|hình vuông đâu nhỉ?":"./audio/vi_d266fb2a14.mp3","en|where is the triangle?":"./audio/en_fa0a1e5bd6.mp3","vi|hình tam giác đâu nhỉ?":"./audio/vi_5fdd62ea9c.mp3","en|where is the star?":"./audio/en_cfbbc9060f.mp3","vi|ngôi sao đâu nhỉ?":"./audio/vi_3a79c0d41f.mp3","en|where is the heart?":"./audio/en_2616b017b6.mp3","vi|trái tim đâu nhỉ?":"./audio/vi_81e66694d6.mp3","en|where is the diamond?":"./audio/en_10a1f8a19f.mp3","vi|hình thoi đâu nhỉ?":"./audio/vi_922f8a9987.mp3","en|1":"./audio/en_5af247669b.mp3","vi|có 1":"./audio/vi_2773a25d82.mp3","en|2":"./audio/en_acc9c12024.mp3","vi|có 2":"./audio/vi_a445b76ce3.mp3","en|3":"./audio/en_a3c44e6069.mp3","vi|có 3":"./audio/vi_d094a87e8c.mp3","en|4":"./audio/en_73bd2ec2a9.mp3","vi|có 4":"./audio/vi_a327978267.mp3","en|5":"./audio/en_19b9acefd5.mp3","vi|có 5":"./audio/vi_c3df74eecd.mp3","en|6":"./audio/en_8f86a6f0f5.mp3","vi|có 6":"./audio/vi_344fab897f.mp3","en|7":"./audio/en_305c91bee5.mp3","vi|có 7":"./audio/vi_6a6825bf24.mp3","en|8":"./audio/en_c2bcef795c.mp3","vi|có 8":"./audio/vi_7814522b41.mp3","en|9":"./audio/en_ddba3136bf.mp3","vi|có 9":"./audio/vi_70bd6616fd.mp3","en|10":"./audio/en_4b53d22192.mp3","vi|có 10":"./audio/vi_c11873a02c.mp3","en|frog":"./audio/en_0cc123dfc2.mp3","vi|con ếch":"./audio/vi_d0f896251d.mp3","en|duck":"./audio/en_be4ac8d440.mp3","vi|con vịt":"./audio/vi_419e8f35a9.mp3","vi|ô tô":"./audio/vi_428ba0d87b.mp3","en|flower":"./audio/en_4e391809a4.mp3","vi|bông hoa":"./audio/vi_bbdc26e321.mp3","en|hooray":"./audio/en_0f07381ed5.mp3","vi|hoan hô":"./audio/vi_1a553fbcd8.mp3","en|yay":"./audio/en_fbfb1ebd81.mp3","vi|hoan hô bé":"./audio/vi_8d9cd66192.mp3","en|wow":"./audio/en_4f15b358f7.mp3","vi|giỏi quá":"./audio/vi_de548dd6bc.mp3","en|super":"./audio/en_59fad05cb3.mp3","vi|tuyệt vời":"./audio/vi_9fe2922180.mp3","en|awesome":"./audio/en_89198630f3.mp3","vi|siêu quá":"./audio/vi_11af7b208e.mp3","en|great job":"./audio/en_0aa9a1c926.mp3","vi|bé giỏi ghê":"./audio/vi_7b8c20d401.mp3","en|you did it":"./audio/en_c1a2cb02a3.mp3","vi|làm được rồi":"./audio/vi_eb6a9fa38f.mp3","vi|bé giỏi quá":"./audio/vi_92ca286a74.mp3","vi|thử lại nhé":"./audio/vi_f39c3b3bdc.mp3","vi|xin chào bé yêu! cùng học chơi nào":"./audio/vi_f216e30645.mp3","vi|chọn trò chơi bé thích nào":"./audio/vi_b6c35bdfba.mp3","vi|có mấy cái nhỉ? bé đếm nào":"./audio/vi_a63c952a30.mp3","vi|lật 2 thẻ giống nhau nhé":"./audio/vi_5dd640cf7c.mp3","vi|ghép chữ thành từ nhé":"./audio/vi_9193865f51.mp3","vi|đây là gì nhỉ?":"./audio/vi_58c4f3734c.mp3","vi|số tiếp theo là số nào?":"./audio/vi_88982c9e11.mp3","en|yay! you did it":"./audio/en_1eb849d29b.mp3","en|try again":"./audio/en_121ec1c004.mp3","en|hello! let’s play together":"./audio/en_cbd50d36a8.mp3","en|pick a fun game":"./audio/en_cc267ff018.mp3","en|how many? let’s count":"./audio/en_aadf314257.mp3","en|match the pairs":"./audio/en_94bc4ae3ca.mp3","en|spell the word":"./audio/en_b143815e3c.mp3","en|what is this?":"./audio/en_8dcfe2de8c.mp3","en|what comes next?":"./audio/en_91a1516626.mp3"},je=ye.isNativePlatform(),Di={0:{mp3Rate:1,ttsRate:.78,pauseMs:420,nextDelayMs:740,labelVi:"Chậm êm dịu (1–2 tuổi)",labelEn:"Gentle & slow (Ages 1–2)"},1:{mp3Rate:1,ttsRate:.8,pauseMs:380,nextDelayMs:600,labelVi:"Chậm rõ (2–3 tuổi)",labelEn:"Slow & clear (Ages 2–3)"},2:{mp3Rate:1,ttsRate:.84,pauseMs:340,nextDelayMs:480,labelVi:"Vừa chậm (3–4 tuổi)",labelEn:"Easy pace (Ages 3–4)"},3:{mp3Rate:1,ttsRate:.88,pauseMs:280,nextDelayMs:380,labelVi:"Chậm vừa (5–6 tuổi)",labelEn:"Balanced (Ages 5–6)"},4:{mp3Rate:1,ttsRate:.94,pauseMs:220,nextDelayMs:290,labelVi:"Vừa phải (7–8 tuổi)",labelEn:"Moderate (Ages 7–8)"},5:{mp3Rate:1.02,ttsRate:.98,pauseMs:180,nextDelayMs:220,labelVi:"Tự nhiên (9–11 tuổi)",labelEn:"Natural (Ages 9–11)"}},Dt={dog:"./audio/sfx_dog.mp3",cat:"./audio/sfx_cat.mp3",duck:"./audio/sfx_duck.mp3",chicken:"./audio/sfx_chicken.mp3",cow:"./audio/sfx_cow.mp3",pig:"./audio/sfx_pig.mp3",frog:"./audio/sfx_frog.mp3",sheep:"./audio/sfx_sheep.mp3",lion:"./audio/sfx_lion.mp3",elephant:"./audio/sfx_elephant.mp3",monkey:"./audio/sfx_monkey.mp3",fish:"./audio/sfx_fish.mp3"};let gi=null,Me=null,he=null,Ae=null,te=0,Je={},Ue=null;function it(e){gi=typeof e=="number"?e:null}function oi(){const e=w.settings.speechSpeedMode||"auto";if(e==="very_slow")return{mp3Rate:.92,ttsRate:.72,pauseMs:520,nextDelayMs:720,labelVi:"Rất chậm",labelEn:"Very slow"};if(e==="normal")return{mp3Rate:1.02,ttsRate:.94,pauseMs:210,nextDelayMs:250,labelVi:"Vừa",labelEn:"Normal"};const i=gi!==null?gi:w.activeProfile?.preferredAge??0;return Di[i]||Di[0]}function tt(){try{if(!Me){const e=window.AudioContext||window.webkitAudioContext;e&&(Me=new e)}Me&&Me.state==="suspended"&&Me.resume().catch(()=>{})}catch{}return Me}function nt(){return!he&&typeof Audio<"u"&&(he=new Audio,he.preload="auto"),he}function Wt(){const e=()=>{tt(),nt(),window.removeEventListener("pointerdown",e),window.removeEventListener("touchstart",e)};window.addEventListener("pointerdown",e,{passive:!0}),window.addEventListener("touchstart",e,{passive:!0})}function pe(e,i,t,a="sine",n=.14){if(!w.settings.sfx)return;const c=tt();if(c)try{const r=c.createOscillator(),u=c.createGain(),h=c.currentTime+i;r.type=a,r.frequency.setValueAtTime(e,h),u.gain.setValueAtTime(1e-4,h),u.gain.linearRampToValueAtTime(n,h+.018),u.gain.exponentialRampToValueAtTime(.001,h+t),r.connect(u),u.connect(c.destination),r.start(h),r.stop(h+t+.04)}catch{}}function L(e){w.settings.sfx&&(e==="pop"?(pe(880,0,.07,"sine",.12),pe(1320,.045,.08,"sine",.12)):e==="flip"?(pe(660,0,.06,"triangle",.11),pe(990,.04,.07,"triangle",.11)):e==="good"?[523,659,784,1047,1319].forEach((i,t)=>pe(i,t*.07,.19,"triangle",.13)):e==="bad"?(pe(330,0,.14,"sine",.1),pe(262,.13,.2,"sine",.1)):e==="sticker"?[587,740,880,1175,1480].forEach((i,t)=>pe(i,t*.08,.22,"sine",.13)):e==="win"&&[523,659,784,659,784,1047,988,1047,1319].forEach((i,t)=>pe(i,t*.095,.24,"triangle",.12)))}function Ft(e,i){if(!e||!i)return null;const t=i.slice(0,2).toLowerCase(),a=String(e).trim().toLowerCase().replace(/[!.,]+$/g,"");return Ht[`${t}|${a}`]||null}function $i(){if(Ae){const e=Ae;Ae=null,e()}if(he)try{he.pause(),he.onended=null,he.onerror=null,he.onloadedmetadata=null,he.onplay=null}catch{}}function bi(e,i){return new Promise(t=>{if(e<=0||i!==te){t();return}setTimeout(t,e)})}function Wi(e,i,t=!1){return new Promise(a=>{if(i!==te){a("aborted");return}const n=nt();if(!n){a("fallback");return}const c=t?1:oi().mp3Rate;let r=!1;const u=()=>{clearTimeout(C),n.onended=null,n.onerror=null,n.onloadedmetadata=null,n.onplay=null,Ae===g&&(Ae=null)},h=_=>{r||(r=!0,u(),a(_))},g=()=>{try{n.pause()}catch{}h("aborted")};Ae=g;const C=setTimeout(()=>h("ok"),12e3),b=()=>{try{"preservesPitch"in n&&(n.preservesPitch=!0),"mozPreservesPitch"in n&&(n.mozPreservesPitch=!0),"webkitPreservesPitch"in n&&(n.webkitPreservesPitch=!0),n.defaultPlaybackRate=c,n.playbackRate=c}catch{}};try{n.pause(),b(),n.onloadedmetadata=b,n.onplay=b,n.onended=()=>h("ok"),n.onerror=()=>h("fallback"),n.src=e,n.load(),b();const _=n.play();_&&typeof _.catch=="function"&&_.catch(V=>{V&&V.name==="NotAllowedError"?h("ok"):h("fallback")})}catch{h("fallback")}})}async function Gt(e){if(je)try{if(!Ue){const t=(await Ge.getSupportedVoices())?.voices||[];Ue={};const a=(n,c)=>{const r=t.map((h,g)=>({v:h,idx:g})).filter(({v:h})=>(h.lang||"").replace("_","-").toLowerCase().startsWith(n));return r.length?(r.find(({v:h})=>c.test(h.name||""))||r[0]).idx:void 0};Ue.en=a("en",/samantha|ava|allison|nicky|karen|siri/i),Ue.vi=a("vi",/linh|mai|siri/i)}return Ue[e.slice(0,2)]}catch{return}}function zt(e){const i=e.slice(0,2);if(Je[i]!==void 0)return Je[i];let t=null;try{const a=window.speechSynthesis.getVoices().filter(n=>(n.lang||"").replace("_","-").toLowerCase().startsWith(i));t=a.find(n=>/hoaimy|linh|mai|an|female|samantha|aria|jenny|zira|google/i.test(n.name))||a[0]||null}catch{t=null}return t&&(Je[i]=t),t}if(!je&&typeof window<"u"&&"speechSynthesis"in window)try{window.speechSynthesis.onvoiceschanged=()=>{Je={}}}catch{}function Z(){if(te++,$i(),je)Ge.stop().catch(()=>{});else if(typeof window<"u"&&"speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}function Qt(e,i,t){return new Promise(a=>{if(t!==te){a();return}const{ttsRate:n}=oi(),c=Math.min(8500,Math.max(2600,e.length*185));let r=!1;const u=()=>{r||(r=!0,clearTimeout(h),a())},h=setTimeout(u,c);if(je){Gt(i).then(C=>{if(t!==te){u();return}const b={text:e,lang:i,rate:n,pitch:1,volume:1,category:"playback",queueStrategy:vi.Flush};return C!==void 0&&(b.voice=C),Ge.speak(b)}).then(u).catch(u);return}if(typeof window>"u"||!("speechSynthesis"in window)){clearTimeout(h),setTimeout(a,350);return}const g=zt(i);if(i.startsWith("vi")&&!g){clearTimeout(h),setTimeout(a,450);return}setTimeout(()=>{if(t!==te){u();return}try{const C=new SpeechSynthesisUtterance(e);C.lang=i,C.rate=n,C.pitch=1,g&&(C.voice=g),C.onend=u,C.onerror=u,window.speechSynthesis.speak(C)}catch{u()}},55)})}async function yi(e,i,t){if(t!==te)return;if(!e){await bi(200,t);return}if(i==="sfx"&&String(e).startsWith("__sfx:")){if(!w.settings.sfx)return;const n=String(e).slice(6),c=Dt[n];c&&await Wi(c,t,!0);return}if(!w.settings.tts){await bi(280,t);return}const a=Ft(e,i);if(a){const n=await Wi(a,t,!1);if(n==="ok"||n==="aborted"||t!==te)return}await Qt(e,i,t)}function Fi(e,i="en-US"){const t=++te;if($i(),je)Ge.stop().catch(()=>{}).finally(()=>{t===te&&yi(e,i,t)});else{try{window.speechSynthesis?.cancel()}catch{}yi(e,i,t)}}function z(e,i){const t=++te;if($i(),je)Ge.stop().catch(()=>{});else try{window.speechSynthesis?.cancel()}catch{}(async()=>{const{pauseMs:a}=oi();for(let n=0;n<e.length;n++){if(t!==te)return;const[c,r]=e[n];if(await yi(c,r,t),t!==te)return;n<e.length-1&&await bi(r==="sfx"?220:a,t)}t===te&&typeof i=="function"&&i()})()}var ki;(function(e){e.Heavy="HEAVY",e.Medium="MEDIUM",e.Light="LIGHT"})(ki||(ki={}));var ii;(function(e){e.Success="SUCCESS",e.Warning="WARNING",e.Error="ERROR"})(ii||(ii={}));const Ei=xe("Haptics",{web:()=>ci(()=>import("./web-BdJX7tTG.js"),[],import.meta.url).then(e=>new e.HapticsWeb)}),Zt=ye.isNativePlatform();function Ci(){return Zt&&w.settings.haptics}async function T(){if(Ci())try{await Ei.impact({style:ki.Light})}catch{}}async function ve(){if(Ci())try{await Ei.notification({type:ii.Success})}catch{}}async function Li(){if(Ci())try{await Ei.notification({type:ii.Warning})}catch{}}const $e=`
  <svg class="scene-hills" viewBox="0 0 1440 360" preserveAspectRatio="none" aria-hidden="true">
    <path class="hill-back" d="M0,170 C240,70 520,220 820,130 C1080,55 1290,140 1440,110 L1440,360 L0,360 Z"/>
    <path class="hill-front" d="M0,220 C310,130 620,270 980,175 C1190,120 1350,185 1440,165 L1440,360 L0,360 Z"/>
  </svg>
`,Gi={home:`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <div class="cloud c3"></div>
    <span class="float-prop p1">✨</span>
    <span class="float-prop p2">🦋</span>
    <span class="float-prop p3">🌸</span>
    <span class="float-prop p4">⭐</span>
    ${$e}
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
    ${$e}
  `,"age-1":`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <div class="cloud c3"></div>
    <span class="float-prop p1">🍬</span>
    <span class="float-prop p2">🧸</span>
    <span class="float-prop p3">🌟</span>
    <span class="float-prop p4">🍭</span>
    ${$e}
  `,"age-2":`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <span class="float-prop p1">🎈</span>
    <span class="float-prop p2">🎨</span>
    <span class="float-prop p3">🫧</span>
    <span class="float-prop p4">🎈</span>
    ${$e}
  `,"age-3":`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <div class="cloud c3"></div>
    <span class="float-prop p1">✏️</span>
    <span class="float-prop p2">✈️</span>
    <span class="float-prop p3">📚</span>
    <span class="float-prop p4">⭐</span>
    ${$e}
  `,"age-4":`
    <div class="sun-orb"></div>
    <div class="cloud c1"></div>
    <div class="cloud c2"></div>
    <span class="float-prop p1">🎈</span>
    <span class="float-prop p2">🧭</span>
    <span class="float-prop p3">⚡</span>
    <span class="float-prop p4">✨</span>
    ${$e}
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
    ${$e}
  `};let at="home";function Kt(){return at}function ct(e){const i=typeof e=="number"?`age-${e}`:"home";if(at=i,typeof document<"u"){document.body.dataset.world=i;const t=document.getElementById("world-scene");t&&t.dataset.rendered!==i&&(t.dataset.rendered=i,t.innerHTML=Gi[i]||Gi.home)}}function Yt(e){switch(e){case"age-0":return`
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
      `}}function ke(e="happy",i="md",t=null){const a=t||Kt(),n=i==="sm"?"bear sm":i==="lg"?"bear lg":"bear";let c=`
    <circle cx="55" cy="68" r="6.5" fill="#3a2a1e"/>
    <circle cx="95" cy="68" r="6.5" fill="#3a2a1e"/>
    <circle cx="57" cy="66" r="2.2" fill="#fff"/>
    <circle cx="97" cy="66" r="2.2" fill="#fff"/>
  `,r='<path d="M64 98 q11 10 22 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>',u=`
    <ellipse cx="43" cy="84" rx="7.5" ry="4.8" fill="#f58b7c" opacity="0.6"/>
    <ellipse cx="107" cy="84" rx="7.5" ry="4.8" fill="#f58b7c" opacity="0.6"/>
  `,h="";return e==="cheer"?(c=`
      <path d="M47 68 q8 -10 16 0" stroke="#3a2a1e" stroke-width="4.2" fill="none" stroke-linecap="round"/>
      <path d="M87 68 q8 -10 16 0" stroke="#3a2a1e" stroke-width="4.2" fill="none" stroke-linecap="round"/>
    `,r='<path d="M62 96 q13 15 26 0 Z" fill="#e8503a" stroke="#3a2a1e" stroke-width="3" stroke-linejoin="round"/>',h=`
      <text x="8" y="34" font-size="18">✨</text>
      <text x="124" y="34" font-size="18">✨</text>
    `):e==="think"?r='<path d="M67 101 q8 -4 16 0" stroke="#3a2a1e" stroke-width="3.6" fill="none" stroke-linecap="round"/>':e==="sleep"&&(c=`
      <path d="M47 70 q8 7 16 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>
      <path d="M87 70 q8 7 16 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>
    `,r='<circle cx="75" cy="100" r="4" fill="#3a2a1e" opacity="0.7"/>',h='<text x="114" y="28" font-size="18" font-weight="800" fill="#ffd24a">Zzz</text>'),`
    <svg class="${n}" data-bear="1" viewBox="0 0 150 150" role="img" aria-label="Chú gấu thân thiện">
      <circle cx="38" cy="38" r="21" fill="#b9783f"/>
      <circle cx="112" cy="38" r="21" fill="#b9783f"/>
      <circle cx="38" cy="38" r="11" fill="#ecc092"/>
      <circle cx="112" cy="38" r="11" fill="#ecc092"/>
      <circle cx="75" cy="80" r="52" fill="#b9783f"/>
      <ellipse cx="75" cy="96" rx="26" ry="20" fill="#ecc092"/>
      ${u}
      ${c}
      <ellipse cx="75" cy="87" rx="8.5" ry="6.2" fill="#3a2a1e"/>
      <ellipse cx="73" cy="85" rx="2.2" ry="1.4" fill="#fff" opacity="0.65"/>
      ${r}
      ${Yt(a)}
      ${h}
    </svg>
  `}function ge(e,i){const t=e.querySelector('[data-bear="1"]');t&&(t.classList.remove("dance","tilt"),t.getBoundingClientRect(),t.classList.add(i))}function Xt(e,i){Z(),w.markStickersSeen();const t=w.activeProfile,a=new Set(t.unlockedStickers||["welcome_bear"]),n=Te.filter(h=>a.has(h.id)).length,c=W(),r=X(),u=be("Sticker Book!",`Sổ Sticker của ${t.name} (${n}/${Te.length})`);e.innerHTML=`
    <section class="sticker-screen">
      <div class="sticker-hero">
        ${ke("cheer","sm")}
        <div class="say">
          <div class="en">${Re(c==="en"?r.stickerOf(t.name,n,Te.length):u.primary)}</div>
          ${u.secondary?`<div class="vi">${Re(u.secondary)}</div>`:""}
        </div>
      </div>

      <div class="summary-strip">
        <div class="stat-chip"><strong>⭐ ${t.stars||0}</strong><span>${r.statStars}</span></div>
        <div class="stat-chip"><strong>🎮 ${t.gamesPlayed||0}</strong><span>${r.statGames}</span></div>
        <div class="stat-chip"><strong>🔥 ${t.streakDays||1}</strong><span>${r.statStreak}</span></div>
      </div>

      <div class="sticker-grid" id="sticker-grid">
        ${Te.map(h=>{const g=a.has(h.id),C=c==="en"?h.en:h.vi,b=g?c==="both"?h.en:c==="en"?"Unlocked":"Đã mở":c==="en"?h.ruleEn:h.rule;return`
            <button class="sticker-card ${g?"unlocked":"locked"}" data-sid="${h.id}" aria-label="${Re(C)}">
              <div class="sticker-emoji">${g?h.emoji:"🔒"}</div>
              <div class="sticker-name">${g?Re(C):r.lockedLabel}</div>
              <div class="sticker-rule">${Re(b)}</div>
            </button>
          `}).join("")}
      </div>

      <button class="big alt" id="sticker-back">${r.backToPlay}</button>
    </section>
  `,e.querySelectorAll(".sticker-card").forEach(h=>{h.addEventListener("click",()=>{const g=Te.find(C=>C.id===h.dataset.sid);g&&(T(),a.has(g.id)?(L("sticker"),h.classList.remove("pop-anim"),h.getBoundingClientRect(),h.classList.add("pop-anim"),z(oe([[g.en+"!","en-US"],[g.vi,"vi-VN"]]))):(L("pop"),z(c==="en"?[[g.ruleEn,"en-US"]]:[[g.rule,"vi-VN"]])))})}),e.querySelector("#sticker-back").addEventListener("click",()=>{L("pop"),T(),i()})}function Re(e){return String(e).replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i])}const Jt="20/12/2026",en=`
  <div class="privacy-doc">
    <h4>Tiếng Việt</h4>
    <p><strong>Cập nhật lần cuối:</strong> ${Jt}</p>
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
`;function zi(e){return String(e).replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i])}function tn(){const e=Math.floor(Math.random()*3);if(e===0){const a=6+Math.floor(Math.random()*4),n=4+Math.floor(Math.random()*5);return{text:`${a} × ${n} = ?`,answer:a*n}}if(e===1){const a=15+Math.floor(Math.random()*14),n=12+Math.floor(Math.random()*13);return{text:`${a} + ${n} = ?`,answer:a+n}}const i=32+Math.floor(Math.random()*18),t=13+Math.floor(Math.random()*12);return{text:`${i} − ${t} = ?`,answer:i-t}}function Qi(e){const i=X();if(e===null)return i.unlimited;const t=Math.ceil(e/1e3),a=Math.floor(t/60),n=t%60;return i.fmtRemain(a,n)}function nn({overlayEl:e,onThemeChange:i,onLanguageChange:t,onProfileSwitched:a,onUnlocked:n}){let c="profiles",r=null;function u(){r&&(clearInterval(r),r=null)}function h(){if(u(),w.settings.timerLocked){V();return}e.hidden=!0,e.innerHTML=""}function g(f){Z(),u();const A=tn(),E=X();let S="";e.hidden=!1,e.innerHTML=`
      <div class="modal-box gate-box">
        <div class="modal-head">
          <h2>${E.gateTitle}</h2>
          ${w.settings.timerLocked?"":'<button class="close-x" id="gate-close" aria-label="Đóng">✕</button>'}
        </div>
        <p class="muted">${E.gateDesc}</p>
        <div class="gate-question">${A.text}</div>
        <div class="gate-display" id="gate-val" aria-live="polite">_</div>
        <div class="gate-msg" id="gate-err" aria-live="assertive"></div>
        <div class="numpad">
          ${[1,2,3,4,5,6,7,8,9,"C",0,"OK"].map(O=>`<button class="pad-btn ${O==="OK"?"ok":O==="C"?"clear":""}" data-k="${O}">${O}</button>`).join("")}
        </div>
      </div>
    `;const P=e.querySelector("#gate-val"),U=e.querySelector("#gate-err"),N=e.querySelector("#gate-close");N&&N.addEventListener("click",()=>{L("pop"),h()});const G=()=>{parseInt(S,10)===A.answer?(ve(),L("pop"),f()):(Li(),L("bad"),S="",P.textContent="_",U.textContent=E.gateWrong)};e.querySelectorAll(".pad-btn").forEach(O=>{O.addEventListener("click",()=>{const y=O.dataset.k;T(),U.textContent="",y==="C"?(S=S.slice(0,-1),P.textContent=S||"_"):y==="OK"?G():S.length<3&&(S+=y,P.textContent=S)})})}function C(){Z(),u();const f=W(),A=X();e.hidden=!1,e.innerHTML=`
      <div class="modal-box">
        <div class="modal-head">
          <h2>🌐 ${A.chooseLang}</h2>
          <button class="close-x" id="lang-close" aria-label="Đóng">✕</button>
        </div>
        <div class="lang-modal-list">
          ${We.map(E=>{const S=E.id==="vi"?"Giao diện & giọng đọc Tiếng Việt":E.id==="en"?"Full English UI & voice":"Hiển thị & đọc cả Tiếng Anh + Tiếng Việt";return`
              <button class="lang-modal-opt ${f===E.id?"active":""}" data-pick-lang="${E.id}">
                <span>${E.flag} ${E.label}<small style="display:block;font-size:12.5px;font-weight:600;opacity:.75">${S}</small></span>
                <span>${f===E.id?"✓":""}</span>
              </button>
            `}).join("")}
        </div>
      </div>
    `,e.querySelector("#lang-close").addEventListener("click",()=>{L("pop"),h()}),e.querySelectorAll("[data-pick-lang]").forEach(E=>{E.addEventListener("click",()=>{const S=E.dataset.pickLang;T(),L("pop"),w.updateSettings({language:S}),h(),t&&t(S)})})}function b(){u(),e.hidden=!1,_()}function _(){u();const f=X(),A=W(),E=w.activeProfile,S=w.settings,P=E.totalQuestions>0?Math.round(E.totalCorrectFirst/E.totalQuestions*100):0,U=Math.max(1,Math.round((E.playSeconds||0)/60)),N={};Object.entries(E.gameStats||{}).forEach(([y,k])=>{const x=Ct[y],$=x?A==="en"?x.skillEn:x.skill:"General";N[$]||(N[$]={c:0,t:0,plays:0}),N[$].c+=k.totalCorrect||0,N[$].t+=k.totalQuestions||0,N[$].plays+=k.plays||0});const G=Object.entries(N).sort((y,k)=>k[1].plays-y[1].plays).slice(0,5);let O="";if(c==="profiles")O=`
        <div class="dash-section">
          <div class="profile-list">
            ${w.profiles.map(y=>{const k=De.find($=>$.id===y.avatar)||De[0],x=y.id===E.id;return`
                  <div class="profile-row ${x?"active":""}">
                    <button class="profile-select" data-pid="${y.id}">
                      <span class="av">${k.emoji}</span>
                      <span class="p-info">
                        <strong>${zi(y.name)}</strong>
                        <small>⭐ ${y.stars||0} · ${y.gamesPlayed||0} ${f.gamesShort}</small>
                      </span>
                      ${x?`<span class="pill-tag">${f.activeTag}</span>`:""}
                    </button>
                    ${w.profiles.length>1?`<button class="mini-del" data-del="${y.id}" aria-label="Delete">🗑️</button>`:""}
                  </div>
                `}).join("")}
          </div>

          ${w.profiles.length<4?`
            <div class="add-profile-box">
              <div class="field-row">
                <input id="new-name" type="text" maxlength="16" placeholder="${f.namePlaceholder}" />
                <button class="btn-sm primary" id="add-profile-btn">${f.addKid}</button>
              </div>
              <div class="avatar-picker" id="av-picker">
                ${De.map((y,k)=>`<button type="button" class="av-opt ${k===1?"selected":""}" data-av="${y.id}" title="${y.label}">${y.emoji}</button>`).join("")}
              </div>
            </div>
          `:`<p class="muted small">${f.maxProfiles}</p>`}

          <div class="stats-panel">
            <h3>${f.progressOf(zi(E.name))}</h3>
            <div class="stats-mini-grid">
              <div><strong>${E.gamesPlayed||0}</strong><span>${f.statDone}</span></div>
              <div><strong>${P}%</strong><span>${f.statAcc}</span></div>
              <div><strong>${U}m</strong><span>${f.statTime}</span></div>
            </div>
            ${G.length?`<div class="skill-bars">
                    ${G.map(([y,k])=>{const x=k.t>0?Math.round(k.c/k.t*100):100;return`<div class="skill-row"><span>${y} (${k.plays})</span><div class="bar"><i style="width:${x}%"></i></div><b>${x}%</b></div>`}).join("")}
                  </div>`:`<p class="muted small">${f.noStatsYet}</p>`}
            <button class="btn-sm danger-outline" id="reset-progress-btn">${f.resetBtn}</button>
          </div>
        </div>
      `;else if(c==="timer"){const y=w.getRemainingTimerMs();O=`
        <div class="dash-section">
          <p class="muted">${f.timerDesc}</p>
          <div class="timer-status-card">
            <span>${f.timerRemainLabel}</span>
            <strong id="timer-remaining">${Qi(y)}</strong>
          </div>
          <div class="timer-grid">
            ${[5,10,15,30,0].map(k=>`<button class="timer-opt ${S.timerLimitMinutes===k&&!S.timerLocked?"active":""}" data-m="${k}">${k===0?f.unlimited:f.minutes(k)}</button>`).join("")}
          </div>
          ${S.timerLocked?`<button class="big" id="unlock-now">${f.unlockNow}</button>`:""}
        </div>
      `}else O=`
        <div class="dash-section">
          <div class="seg-group">
            <span>🌐 ${f.setLanguage}</span>
            <div class="seg-btns">
              ${We.map(y=>`<button class="seg-btn ${A===y.id?"active":""}" data-lang="${y.id}">${y.flag} ${y.label}</button>`).join("")}
            </div>
          </div>

          <div class="toggle-list">
            <label class="toggle-row">
              <span>${f.setTts}</span>
              <input type="checkbox" id="set-tts" ${S.tts?"checked":""} />
            </label>
            <label class="toggle-row">
              <span>${f.setSfx}</span>
              <input type="checkbox" id="set-sfx" ${S.sfx?"checked":""} />
            </label>
            <label class="toggle-row">
              <span>${f.setHaptics}</span>
              <input type="checkbox" id="set-haptics" ${S.haptics?"checked":""} />
            </label>
          </div>

          <div class="seg-group">
            <span>${f.setRate}</span>
            <div class="seg-btns">
              <button class="seg-btn ${(S.speechSpeedMode||"auto")==="auto"?"active":""}" data-speed="auto">${f.rateAuto}</button>
              <button class="seg-btn ${S.speechSpeedMode==="very_slow"?"active":""}" data-speed="very_slow">${f.rateSlow}</button>
              <button class="seg-btn ${S.speechSpeedMode==="normal"?"active":""}" data-speed="normal">${f.rateNormal}</button>
            </div>
          </div>

          <div class="seg-group">
            <span>${f.setTheme}</span>
            <div class="seg-btns">
              <button class="seg-btn ${S.theme==="auto"?"active":""}" data-theme="auto">${f.themeAuto}</button>
              <button class="seg-btn ${S.theme==="light"?"active":""}" data-theme="light">${f.themeLight}</button>
              <button class="seg-btn ${S.theme==="dark"?"active":""}" data-theme="dark">${f.themeDark}</button>
            </div>
          </div>

          <button class="btn-sm primary" id="share-app-btn" style="width:100%;padding:11px 14px">${f.shareBtn}</button>
          <p class="muted small center" id="share-app-msg" style="min-height:16px"></p>

          <details class="privacy-accordion">
            <summary>${f.privacySummary}</summary>
            ${en}
          </details>
          <p class="muted small center">${f.footerMeta}</p>
        </div>
      `;if(e.innerHTML=`
      <div class="modal-box dash-box">
        <div class="modal-head">
          <h2>${f.dashTitle}</h2>
          <button class="close-x" id="dash-close" aria-label="Đóng">✕</button>
        </div>
        <div class="dash-tabs" role="tablist">
          <button class="tab-btn ${c==="profiles"?"active":""}" data-tab="profiles">${f.tabProfiles}</button>
          <button class="tab-btn ${c==="timer"?"active":""}" data-tab="timer">${f.tabTimer}</button>
          <button class="tab-btn ${c==="settings"?"active":""}" data-tab="settings">${f.tabSettings}</button>
        </div>
        <div class="dash-body">${O}</div>
      </div>
    `,e.querySelector("#dash-close").addEventListener("click",()=>{L("pop"),h()}),e.querySelectorAll(".tab-btn").forEach(y=>{y.addEventListener("click",()=>{T(),c=y.dataset.tab,_()})}),c==="profiles"){let y="rabbit";e.querySelectorAll(".av-opt").forEach($=>{$.addEventListener("click",()=>{y=$.dataset.av,e.querySelectorAll(".av-opt").forEach(M=>M.classList.toggle("selected",M===$))})}),e.querySelectorAll(".profile-select").forEach($=>{$.addEventListener("click",()=>{T(),L("pop"),w.setActiveProfile($.dataset.pid),a(),_()})}),e.querySelectorAll("[data-del]").forEach($=>{$.addEventListener("click",()=>{const M=w.profiles.find(D=>D.id===$.dataset.del);M&&($.dataset.confirm==="1"?(w.deleteProfile(M.id),a(),_()):($.dataset.confirm="1",$.textContent=f.delConfirm))})});const k=e.querySelector("#add-profile-btn");k&&k.addEventListener("click",()=>{const M=(e.querySelector("#new-name")?.value||"").trim()||`Kid ${w.profiles.length+1}`;w.addProfile(M,y),ve(),L("pop"),a(),_()});const x=e.querySelector("#reset-progress-btn");x&&x.addEventListener("click",()=>{x.dataset.confirm==="1"?(w.resetActiveProfileProgress(),ve(),L("pop"),a(),_()):(x.dataset.confirm="1",x.textContent=f.resetConfirm)})}else if(c==="timer"){e.querySelectorAll(".timer-opt").forEach(k=>{k.addEventListener("click",()=>{const x=parseInt(k.dataset.m,10);w.setTimerLimit(x),ve(),L("pop"),n(),_()})});const y=e.querySelector("#unlock-now");y&&y.addEventListener("click",()=>{w.setTimerLimit(10),ve(),L("pop"),n(),h()}),r=setInterval(()=>{const k=e.querySelector("#timer-remaining");k&&(k.textContent=Qi(w.getRemainingTimerMs()))},1e3)}else{e.querySelectorAll("[data-lang]").forEach(x=>{x.addEventListener("click",()=>{const $=x.dataset.lang;T(),L("pop"),w.updateSettings({language:$}),t&&t($),_()})}),e.querySelector("#set-tts").addEventListener("change",x=>{w.updateSettings({tts:x.target.checked})}),e.querySelector("#set-sfx").addEventListener("change",x=>{w.updateSettings({sfx:x.target.checked}),x.target.checked&&L("pop")}),e.querySelector("#set-haptics").addEventListener("change",x=>{w.updateSettings({haptics:x.target.checked}),x.target.checked&&T()}),e.querySelectorAll("[data-speed]").forEach(x=>{x.addEventListener("click",()=>{w.updateSettings({speechSpeedMode:x.dataset.speed}),_()})}),e.querySelectorAll("[data-theme]").forEach(x=>{x.addEventListener("click",()=>{w.updateSettings({theme:x.dataset.theme}),i(),_()})});const y=e.querySelector("#share-app-btn"),k=e.querySelector("#share-app-msg");y&&y.addEventListener("click",()=>{const x="https://nck197.github.io/be-hoc-choi-cung-gau/app/";T(),L("pop"),navigator.share?navigator.share({title:"Bé học chơi cùng Gấu",text:"18 trò chơi học chữ cái, số, toán & tiếng Anh song ngữ miễn phí cho bé 2–11 tuổi!",url:x}).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText&&navigator.clipboard.writeText(x).then(()=>{k&&(k.textContent=f.shareCopied)}).catch(()=>{})})}}function V(){Z(),u();const f=X();e.hidden=!1,e.innerHTML=`
      <div class="modal-box lock-box">
        ${ke("sleep","md")}
        <h2>${f.timeUpTitle}</h2>
        <p>${f.timeUpDesc}</p>
        <button class="big alt" id="lock-parent-btn">${f.timeUpUnlock}</button>
      </div>
    `,e.querySelector("#lock-parent-btn").addEventListener("click",()=>{c="timer",g(()=>b())})}return{openFromGear(){g(()=>b())},openLanguagePicker:C,showTimeUpLock:V,isOpen(){return!e.hidden}}}const me=[{c:"A",low:"a",word:"cái áo",e:"👕",call:"Chữ A",read:"Chữ A, cái áo.",conf:["Ă","Â"]},{c:"Ă",low:"ă",word:"mặt trăng",e:"🌙",call:"Chữ Á",read:"Chữ Á, mặt trăng.",special:!0,conf:["A","Â"]},{c:"Â",low:"â",word:"con gấu",e:"🐻",call:"Chữ Ớ",read:"Chữ Ớ, con gấu.",special:!0,conf:["A","Ă"]},{c:"B",low:"b",word:"quả bóng",e:"⚽",call:"Chữ Bờ",read:"Chữ Bờ, quả bóng.",conf:["D","Đ"]},{c:"C",low:"c",word:"con cá",e:"🐟",call:"Chữ Cờ",read:"Chữ Cờ, con cá.",conf:["O","G"]},{c:"D",low:"d",word:"con dê",e:"🐐",call:"Chữ Dờ",read:"Chữ Dờ, con dê.",conf:["Đ","B"]},{c:"Đ",low:"đ",word:"đồng hồ",e:"⏰",call:"Chữ Đờ",read:"Chữ Đờ, đồng hồ.",special:!0,conf:["D","B"]},{c:"E",low:"e",word:"em bé",e:"👶",call:"Chữ E",read:"Chữ E, em bé.",conf:["Ê","C"]},{c:"Ê",low:"ê",word:"con ếch",e:"🐸",call:"Chữ Ê",read:"Chữ Ê, con ếch.",special:!0,conf:["E","O"]},{c:"G",low:"g",word:"con gà",e:"🐓",call:"Chữ Gờ",read:"Chữ Gờ, con gà.",conf:["C","Q"]},{c:"H",low:"h",word:"bông hoa",e:"🌸",call:"Chữ Hờ",read:"Chữ Hờ, bông hoa.",conf:["N","M"]},{c:"I",low:"i",word:"con vịt",e:"🦆",call:"Chữ I ngắn",read:"Chữ I ngắn, con vịt.",conf:["Y","L"]},{c:"K",low:"k",word:"cái kéo",e:"✂️",call:"Chữ Ca",read:"Chữ Ca, cái kéo.",conf:["H","X"]},{c:"L",low:"l",word:"chiếc lá",e:"🍃",call:"Chữ Lờ",read:"Chữ Lờ, chiếc lá.",conf:["I","T"]},{c:"M",low:"m",word:"con mèo",e:"🐱",call:"Chữ Mờ",read:"Chữ Mờ, con mèo.",conf:["N","H"]},{c:"N",low:"n",word:"cái nơ",e:"🎀",call:"Chữ Nờ",read:"Chữ Nờ, cái nơ.",conf:["M","U"]},{c:"O",low:"o",word:"con ong",e:"🐝",call:"Chữ O",read:"Chữ O, con ong.",conf:["Ô","Ơ"]},{c:"Ô",low:"ô",word:"cái ô",e:"☂️",call:"Chữ Ô",read:"Chữ Ô, cái ô.",special:!0,conf:["O","Ơ"]},{c:"Ơ",low:"ơ",word:"quả bơ",e:"🥑",call:"Chữ Ơ",read:"Chữ Ơ, quả bơ.",special:!0,conf:["O","Ô"]},{c:"P",low:"p",word:"đèn pin",e:"🔦",call:"Chữ Pờ",read:"Chữ Pờ, đèn pin.",conf:["B","Q"]},{c:"Q",low:"q",word:"hộp quà",e:"🎁",call:"Chữ Cu",read:"Chữ Cu, hộp quà.",conf:["O","P"]},{c:"R",low:"r",word:"con rùa",e:"🐢",call:"Chữ Rờ",read:"Chữ Rờ, con rùa.",conf:["K","N"]},{c:"S",low:"s",word:"sư tử",e:"🦁",call:"Chữ Sờ",read:"Chữ Sờ, sư tử.",conf:["X","C"]},{c:"T",low:"t",word:"quả táo",e:"🍎",call:"Chữ Tờ",read:"Chữ Tờ, quả táo.",conf:["L","I"]},{c:"U",low:"u",word:"quả đu đủ",e:"🍈",call:"Chữ U",read:"Chữ U, quả đu đủ.",conf:["Ư","N"]},{c:"Ư",low:"ư",word:"con cừu",e:"🐑",call:"Chữ Ư",read:"Chữ Ư, con cừu.",special:!0,conf:["U","O"]},{c:"V",low:"v",word:"con voi",e:"🐘",call:"Chữ Vờ",read:"Chữ Vờ, con voi.",conf:["U","Y"]},{c:"X",low:"x",word:"xe đạp",e:"🚲",call:"Chữ Xờ",read:"Chữ Xờ, xe đạp.",conf:["S","K"]},{c:"Y",low:"y",word:"y tá",e:"🩺",call:"Chữ I dài",read:"Chữ I dài, y tá.",conf:["I","V"]}],an=[{id:"ca",e:"🐟",onset:"c",rime:"á",word:"cá",full:"con cá",spell:"Cờ, a, ca, sắc, cá. Con cá.",wrongs:["ô","ư"]},{id:"meo",e:"🐱",onset:"m",rime:"èo",word:"mèo",full:"con mèo",spell:"Mờ, eo, meo, huyền, mèo. Con mèo.",wrongs:["ua","ây"]},{id:"nha",e:"🏠",onset:"nh",rime:"à",word:"nhà",full:"ngôi nhà",spell:"Nhờ, a, nha, huyền, nhà. Ngôi nhà.",wrongs:["ô","e"]},{id:"ga",e:"🐓",onset:"g",rime:"à",word:"gà",full:"con gà",spell:"Gờ, a, ga, huyền, gà. Con gà.",wrongs:["ô","ư"]},{id:"bo",e:"🐄",onset:"b",rime:"ò",word:"bò",full:"con bò",spell:"Bờ, o, bo, huyền, bò. Con bò.",wrongs:["ê","a"]},{id:"vit",e:"🦆",onset:"v",rime:"ịt",word:"vịt",full:"con vịt",spell:"Vờ, ít, vít, nặng, vịt. Con vịt.",wrongs:["oi","é"]},{id:"hoa",e:"🌸",onset:"h",rime:"oa",word:"hoa",full:"bông hoa",spell:"Hờ, oa, hoa. Bông hoa.",wrongs:["ư","é"]},{id:"cho",e:"🐶",onset:"ch",rime:"ó",word:"chó",full:"con chó",spell:"Chờ, o, cho, sắc, chó. Con chó.",wrongs:["à","ê"]},{id:"tao",e:"🍎",onset:"t",rime:"áo",word:"táo",full:"quả táo",spell:"Tờ, ao, tao, sắc, táo. Quả táo.",wrongs:["ôi","ư"]},{id:"xe",e:"🚗",onset:"x",rime:"e",word:"xe",full:"chiếc xe",spell:"Xờ, e, xe. Chiếc xe.",wrongs:["ô","a"]},{id:"tho",e:"🐰",onset:"th",rime:"ỏ",word:"thỏ",full:"con thỏ",spell:"Thờ, o, tho, hỏi, thỏ. Con thỏ.",wrongs:["ư","ê"]},{id:"rua",e:"🐢",onset:"r",rime:"ùa",word:"rùa",full:"con rùa",spell:"Rờ, ua, rua, huyền, rùa. Con rùa.",wrongs:["á","ơi"]},{id:"cua",e:"🦀",onset:"c",rime:"ua",word:"cua",full:"con cua",spell:"Cờ, ua, cua. Con cua.",wrongs:["ó","ê"]},{id:"la",e:"🍃",onset:"l",rime:"á",word:"lá",full:"chiếc lá",spell:"Lờ, a, la, sắc, lá. Chiếc lá.",wrongs:["ô","ư"]},{id:"ngua",e:"🐴",onset:"ng",rime:"ựa",word:"ngựa",full:"con ngựa",spell:"Ngờ, ưa, ngưa, nặng, ngựa. Con ngựa.",wrongs:["ô","á"]},{id:"no",e:"🎀",onset:"n",rime:"ơ",word:"nơ",full:"cái nơ",spell:"Nờ, ơ, nơ. Cái nơ.",wrongs:["á","u"]}],cn=[{id:"t_ca",e:"🐟",base:"ca",word:"cá",toneName:"dấu sắc",full:"con cá",wrongs:["cà","cả"]},{id:"t_meo",e:"🐱",base:"meo",word:"mèo",toneName:"dấu huyền",full:"con mèo",wrongs:["méo","mẻo"]},{id:"t_tho",e:"🐰",base:"tho",word:"thỏ",toneName:"dấu hỏi",full:"con thỏ",wrongs:["thò","thọ"]},{id:"t_ngua",e:"🐴",base:"ngưa",word:"ngựa",toneName:"dấu nặng",full:"con ngựa",wrongs:["ngửa","ngứa"]},{id:"t_mu",e:"🧢",base:"mu",word:"mũ",toneName:"dấu ngã",full:"cái mũ",wrongs:["mù","mú"]},{id:"t_sua",e:"🥛",base:"sưa",word:"sữa",toneName:"dấu ngã",full:"hộp sữa",wrongs:["sửa","sứa"]},{id:"t_gau",e:"🐻",base:"gâu",word:"gấu",toneName:"dấu sắc",full:"con gấu",wrongs:["gầu","gẩu"]},{id:"t_tao",e:"🍎",base:"tao",word:"táo",toneName:"dấu sắc",full:"quả táo",wrongs:["tào","tảo"]},{id:"t_dua",e:"🥥",base:"dưa",word:"dừa",toneName:"dấu huyền",full:"quả dừa",wrongs:["dứa","dưa"]},{id:"t_thom",e:"🍍",base:"dưa",word:"dứa",toneName:"dấu sắc",full:"quả dứa",wrongs:["dừa","dưa"]},{id:"t_bo",e:"🐄",base:"bo",word:"bò",toneName:"dấu huyền",full:"con bò",wrongs:["bó","bỏ"]},{id:"t_ga",e:"🐓",base:"ga",word:"gà",toneName:"dấu huyền",full:"con gà",wrongs:["gá","gả"]},{id:"t_cho",e:"🐶",base:"cho",word:"chó",toneName:"dấu sắc",full:"con chó",wrongs:["chò","chỏ"]},{id:"t_nho",e:"🍇",base:"nho",word:"nho",toneName:"không dấu",full:"chùm nho",wrongs:["nhỏ","nhớ"]}],ae=[{id:"dog",e:"🐶",bg:"#fef3c7",vi:"con chó",en:"puppy dog",labelVi:"Chó con",labelEn:"Puppy Dog",exploreVi:"Đây là bạn chó con nè.",exploreEn:"This is a cute puppy dog.",findVi:"Bạn chó con ở đâu nhỉ?",findEn:"Where is the puppy dog?",whoVi:"Đố bé biết bạn nào vừa kêu thế nhỉ?",whoEn:"Listen! Which animal makes this sound?"},{id:"cat",e:"🐱",bg:"#fce7f3",vi:"con mèo",en:"little cat",labelVi:"Mèo con",labelEn:"Little Cat",exploreVi:"Đây là bạn mèo con dễ thương nè.",exploreEn:"This is a sweet little cat.",findVi:"Bạn mèo con ở đâu nhỉ?",findEn:"Where is the little cat?",whoVi:"Bé nghe xem, bạn nào vừa kêu thế nhỉ?",whoEn:"Who makes this sound?"},{id:"duck",e:"🦆",bg:"#dbeafe",vi:"con vịt",en:"yellow duck",labelVi:"Vịt vàng",labelEn:"Yellow Duck",exploreVi:"Đây là bạn vịt vàng đang bơi nè.",exploreEn:"This is a happy yellow duck.",findVi:"Bạn vịt vàng ở đâu nhỉ?",findEn:"Where is the yellow duck?",whoVi:"Bạn nào đang kêu đó bé ơi?",whoEn:"Listen! Which animal makes this sound?"},{id:"chicken",e:"🐓",bg:"#ffedd5",vi:"con gà trống",en:"rooster",labelVi:"Gà trống",labelEn:"Rooster",exploreVi:"Đây là chú gà trống nè.",exploreEn:"This is a morning rooster.",findVi:"Chú gà trống ở đâu nhỉ?",findEn:"Where is the rooster?",whoVi:"Đố bé biết bạn nào vừa kêu thế nhỉ?",whoEn:"Who makes this sound?"},{id:"cow",e:"🐄",bg:"#dcfce7",vi:"con bò sữa",en:"spotted cow",labelVi:"Bò sữa",labelEn:"Cow",exploreVi:"Đây là bạn bò sữa nè.",exploreEn:"This is a friendly cow.",findVi:"Bạn bò sữa ở đâu nhỉ?",findEn:"Where is the cow?",whoVi:"Bé nghe xem, bạn nào vừa kêu thế nhỉ?",whoEn:"Listen! Which animal makes this sound?"},{id:"pig",e:"🐷",bg:"#ffe4e6",vi:"con heo",en:"pink piggy",labelVi:"Heo hồng",labelEn:"Pink Piggy",exploreVi:"Đây là bạn heo hồng nè.",exploreEn:"This is a chubby pink piggy.",findVi:"Bạn heo hồng ở đâu nhỉ?",findEn:"Where is the pink piggy?",whoVi:"Bạn nào đang kêu đó bé ơi?",whoEn:"Who makes this sound?"},{id:"frog",e:"🐸",bg:"#d1fae5",vi:"con ếch",en:"green frog",labelVi:"Ếch xanh",labelEn:"Green Frog",exploreVi:"Đây là bạn ếch xanh nè.",exploreEn:"This is a happy green frog.",findVi:"Bạn ếch xanh ở đâu nhỉ?",findEn:"Where is the green frog?",whoVi:"Đố bé biết bạn nào vừa kêu thế nhỉ?",whoEn:"Listen! Which animal makes this sound?"},{id:"sheep",e:"🐑",bg:"#f1f5f9",vi:"con cừu",en:"white sheep",labelVi:"Cừu trắng",labelEn:"White Sheep",exploreVi:"Đây là bạn cừu trắng lông mềm nè.",exploreEn:"This is a fluffy white sheep.",findVi:"Bạn cừu trắng ở đâu nhỉ?",findEn:"Where is the white sheep?",whoVi:"Bé nghe xem, bạn nào vừa kêu thế nhỉ?",whoEn:"Who makes this sound?"},{id:"lion",e:"🦁",bg:"#fef08a",vi:"sư tử",en:"lion",labelVi:"Sư tử",labelEn:"Lion",exploreVi:"Đây là chú sư tử nè.",exploreEn:"This is a brave golden lion.",findVi:"Chú sư tử ở đâu nhỉ?",findEn:"Where is the lion?",whoVi:"Bạn nào đang kêu đó bé ơi?",whoEn:"Listen! Which animal makes this sound?"},{id:"elephant",e:"🐘",bg:"#e0e7ff",vi:"con voi",en:"elephant",labelVi:"Chú voi",labelEn:"Elephant",exploreVi:"Đây là chú voi có cái vòi dài nè.",exploreEn:"This is a big gentle elephant.",findVi:"Chú voi to ở đâu nhỉ?",findEn:"Where is the elephant?",whoVi:"Đố bé biết bạn nào vừa kêu thế nhỉ?",whoEn:"Who makes this sound?"},{id:"monkey",e:"🐵",bg:"#fde68a",vi:"con khỉ",en:"monkey",labelVi:"Khỉ con",labelEn:"Monkey",exploreVi:"Đây là bạn khỉ con thích ăn chuối nè.",exploreEn:"This is a playful little monkey.",findVi:"Bạn khỉ con ở đâu nhỉ?",findEn:"Where is the monkey?",whoVi:"Bé nghe xem, bạn nào vừa kêu thế nhỉ?",whoEn:"Listen! Which animal makes this sound?"},{id:"fish",e:"🐟",bg:"#cffafe",vi:"con cá",en:"little fish",labelVi:"Cá nhỏ",labelEn:"Little Fish",exploreVi:"Đây là bạn cá nhỏ đang bơi dưới nước nè.",exploreEn:"This is a little swimming fish.",findVi:"Bạn cá nhỏ ở đâu nhỉ?",findEn:"Where is the little fish?",whoVi:"Bạn nào đang bơi tung tăng dưới nước nhỉ?",whoEn:"Who swims in the bubbling water?"}],Ke={dog:`<svg class="animal-svg" viewBox="0 0 160 160" role="img" aria-label="Con chó">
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
  </svg>`},q=e=>Math.floor(Math.random()*e),xi=e=>e[q(e.length)];function R(e){const i=[...e];for(let t=i.length-1;t>0;t--){const a=q(t+1);[i[t],i[a]]=[i[a],i[t]]}return i}function ot(e,i){const t=R([e,...i]);return{opts:t,answerIndex:t.indexOf(e)}}function re(e,i,t,a=2){const n=t(e),c=R(i.filter(u=>u!==e&&t(u)!==n)),r=[];for(const u of c){const h=t(u);if(r.includes(h)||r.push(h),r.length>=a)break}return ot(n,r)}function fi(e,{min:i=0,max:t=1/0}={}){const a=e>=40?[1,-1,2,-2,5,-5,10,-10,12,-12]:[1,-1,2,-2,3,-3,10,-10],n=[];for(const r of R(a)){const u=e+r;if(u>=i&&u<=t&&u!==e&&!n.includes(u)&&(n.push(u),n.length>=2))break}let c=Math.max(i,e+1);for(;n.length<2;)c!==e&&!n.includes(c)&&n.push(c),c++;return ot(String(e),n.map(String))}function H(e){return e?e.charAt(0).toUpperCase()+e.slice(1):""}function st(e,i){return`
    <div class="progress-dots" aria-label="${i+1}/${e}">
      ${Array.from({length:e},(t,a)=>`<span class="${a<i?"dot done":a===i?"dot cur":"dot"}"></span>`).join("")}
    </div>
  `}function wi({viewEl:e,gameKey:i,title:t,subtitle:a,emoji:n="🎉",correctFirst:c,total:r,onAgain:u,onMenu:h,onCelebrate:g}){Z();const C=X(),b=W(),_=t||C.completeTitle,{earnedStars:V,newlyUnlocked:f}=w.recordGameResult(i,{correctFirst:c,total:r}),A=[1,2,3].map(S=>`<span class="res-star ${S<=V?"lit":""}">⭐</span>`).join(""),E=f.length?`
      <div class="unlock-banner">
        <div class="unlock-title">${C.newStickerTitle}</div>
        <div class="unlock-items">
          ${f.map(S=>`<div class="unlock-chip"><span>${S.emoji}</span><b>${b==="en"?S.en:S.vi}</b></div>`).join("")}
        </div>
      </div>
    `:"";e.innerHTML=`
    <section class="complete-screen">
      <div class="complete-emo">${n}</div>
      ${ke("cheer","md")}
      <div class="res-stars" aria-label="${V}/3">${A}</div>
      <div class="say">
        <div class="en">${_}</div>
        <div class="vi">${a}</div>
      </div>
      ${E}
      <div class="complete-actions">
        <button class="big" id="btn-again">${C.playAgain}</button>
        <button class="big alt" id="btn-menu">${C.moreGames}</button>
      </div>
    </section>
  `,e.querySelector("#btn-again").addEventListener("click",()=>{L("pop"),T(),u()}),e.querySelector("#btn-menu").addEventListener("click",()=>{L("pop"),T(),h()}),ge(e,"dance"),L(f.length?"sticker":"win"),ve(),typeof g=="function"&&g(),z(oe([["Yay! You did it!","en-US"],["Bé giỏi quá!","vi-VN"]]))}function Y({viewEl:e,gameKey:i,rounds:t,buildRound:a,hintOnMiss:n=!0,showScore:c=!1,keepEnglishWord:r=!1,forceVietnamese:u=!1,onAgain:h,onMenu:g,onCelebrate:C,onToast:b}){Z();let _=0,V=0,f=null,A=!1,E=!1;function S(){f=a(_),A=!1,E=!1;const U=W(),N=X(),G=f.say||[[f.en,"en-US"],[f.vi,"vi-VN"]],O=u?G.filter(([,$])=>$==="sfx"||$.startsWith("vi")):oe(G,{keepEnglishWord:r});e.innerHTML=`
      <section class="game-stage">
        ${st(t,_)}
        <div class="stage-head">
          ${ke("happy","sm")}
          <button class="say say-btn" id="say-box" aria-label="Replay">
            <span class="say-replay" aria-hidden="true">🔊</span>
            <div class="en" id="en"></div>
            <div class="vi" id="vi"></div>
          </button>
        </div>
        ${f.vis?`<div class="vis">${f.vis}</div>`:""}
        <div id="choices" class="choices"></div>
      </section>
    `;const y=($,M)=>{const D=e.querySelector("#en"),d=e.querySelector("#vi"),v=be($,M);D&&(D.textContent=v.primary),d&&(d.textContent=v.secondary,d.hidden=!v.secondary)};y(f.en,f.vi),e.querySelector("#say-box").addEventListener("click",()=>{E||(T(),L("pop"),z(O))});const k=e.querySelector("#replay-sfx");k&&k.addEventListener("click",()=>{E||(T(),z(O))});const x=e.querySelector("#choices");f.opts.forEach(($,M)=>{const D=document.createElement("button");D.className="pick"+(f.txt?" txt":"")+(f.num?" num":"")+(f.giant?" giant":"")+(f.svgOpt?" svg-opt":""),D.innerHTML=$,D.addEventListener("click",()=>P(M,D,y,U,N)),x.appendChild(D)}),z(O)}function P(U,N,G,O,y){if(!E)if(U===f.answerIndex){E=!0,A||V++,N.classList.add("correct"),ge(e,"dance"),ve(),L("good");const k=w.addStar(1);if(k.length&&b){const M=k[0];b(y.toastSticker(M.emoji,O==="en"?M.en:M.vi))}const x=xi(Et);G(`${x[0]} ${f.we}`,`${x[1]} ${f.wv}`);const $=u?[[x[1],"vi-VN"],...f.win.filter(([,M])=>M==="sfx"||M.startsWith("vi"))]:oe([[x[0],"en-US"],[x[1],"vi-VN"],...f.win],{keepEnglishWord:r});z($,()=>{const{nextDelayMs:M}=oi();setTimeout(()=>{_++,_<t?S():wi({viewEl:e,gameKey:i,subtitle:c?y.completeSubOk(V,t):y.completeSubDone,correctFirst:V,total:t,onAgain:h,onMenu:g,onCelebrate:C})},M)})}else{A=!0,Li(),L("bad"),ge(e,"tilt");const k=f.nm&&f.nm[f.opts[U]],x=f.nmVi&&f.nmVi[f.opts[U]];if(G(k||"Try again!",x||"Thử lại nhé!"),n){const M=e.querySelector("#choices")?.children[f.answerIndex];M&&M.classList.add("hint")}else N.disabled=!0;const $=[];u||O==="vi"?(x?$.push([x,"vi-VN"]):k&&r&&$.push([k,"en-US"]),$.push(["Thử lại nhé!","vi-VN"])):O==="en"?(k&&$.push([k,"en-US"]),$.push(["Try again!","en-US"])):(k&&$.push([k,"en-US"]),$.push(["Try again!","en-US"])),z($)}}S()}function Zi(e,i,t){const a={};return e.forEach(n=>{a[i(n)]=t(n)}),a}function on({viewEl:e,onMenu:i,onCelebrate:t,onToast:a,getAgeId:n}){const c={viewEl:e,onMenu:i,onCelebrate:t,onToast:a};function r(g){return function(){Z();const b=ui[g]||[],_=new Set;let V=0;e.innerHTML=`
        <section class="animal-explore">
          <button class="say animal-stage-card" id="dk-stage" aria-label="Chạm để đọc theo"></button>
          <div class="nav">
            <button class="big" id="dk-pv" aria-label="Thẻ trước">◀</button>
            <button class="big" id="dk-sp" aria-label="Đọc lại">🔊</button>
            <button class="big" id="dk-nx" aria-label="Thẻ sau">▶</button>
          </div>
          <div class="animal-grid" id="dk-grid">
            ${b.map((S,P)=>`
              <button class="animal-tile" data-di="${P}" style="background:${S.bg}" aria-label="${S.labelVi}">
                <span class="an-art-sm">${S.art}</span>
                <span class="an-lbl">${W()==="en"?S.labelEn:S.labelVi}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `;const f=e.querySelector("#dk-grid"),A=e.querySelector("#dk-stage");function E(S){V=S;const P=b[S],U=W(),N=X();if(!_.has(S)){if(_.add(S),_.size%4===0){const y=w.addStar(1);y.length&&a&&a(N.toastSticker(y[0].emoji,U==="en"?y[0].en:y[0].vi))}_.size===Math.min(4,b.length)&&w.recordGameResult(`deck_${g}_learn`,{correctFirst:4,total:4})}const G=U==="en"?P.labelEn:P.labelVi,O=U==="both"?`${P.labelEn} • Chạm để đọc theo`:U==="en"?"🔊 Tap the picture to repeat!":"🔊 Bé chạm vào hình để đọc theo nhé!";A.style.background=P.bg,A.innerHTML=`
          <div class="an-stage-art"><span class="b">${P.art}</span></div>
          <div class="en">${G}</div>
          <div class="vi">${O}</div>
        `,Array.from(f.children).forEach((y,k)=>{y.classList.toggle("active",k===S)}),T(),L("pop"),z(oe([[`${P.en}!`,"en-US"],[P.vi,"vi-VN"]]))}f.querySelectorAll("[data-di]").forEach(S=>{S.addEventListener("click",()=>E(parseInt(S.dataset.di,10)))}),A.addEventListener("click",()=>E(V)),e.querySelector("#dk-pv").addEventListener("click",()=>E((V+b.length-1)%b.length)),e.querySelector("#dk-nx").addEventListener("click",()=>E((V+1)%b.length)),e.querySelector("#dk-sp").addEventListener("click",()=>E(V)),E(0)}}function u(g){return function C(){const b=ui[g]||[],V=(typeof n=="function"?n():0)===0,f=V?1:2,A=R(b).slice(0,Math.min(5,b.length)),E=S=>`<span class="giant-animal-wrap" style="background:${S.bg}">${S.art}</span>`;Y({...c,gameKey:`deck_${g}_quiz`,rounds:A.length,hintOnMiss:!0,onAgain:C,buildRound:S=>{const P=A[S],U=re(P,b,E,f);return{en:`Where is the ${P.en}?`,vi:`${P.labelVi} ở đâu nhỉ?`,say:[[`Where is the ${P.en}?`,"en-US"],[`${P.labelVi} ở đâu nhỉ?`,"vi-VN"]],opts:U.opts,answerIndex:U.answerIndex,giant:V,svgOpt:!V,nm:Zi(b,E,N=>`${N.en}!`),nmVi:Zi(b,E,N=>N.vi),win:[[`${P.en}!`,"en-US"],[P.vi,"vi-VN"]],we:`${P.labelEn}!`,wv:`${P.labelVi} nè!`}}})}}const h={};return Object.keys(ui).forEach(g=>{h[`deck_${g}_learn`]=r(g),h[`deck_${g}_quiz`]=u(g)}),h}function ie(e,i,t){const a={};return e.forEach(n=>{a[i(n)]=t(n)}),a}function pi(e){return`<svg class="shape-svg" viewBox="0 0 100 100" aria-label="${e.vi}"><circle cx="50" cy="50" r="38" fill="${e.hex}" stroke="${e.stroke}" stroke-width="5"/><ellipse cx="38" cy="36" rx="10" ry="6" fill="#fff" opacity="0.35" transform="rotate(-25 38 36)"/></svg>`}function sn({viewEl:e,onMenu:i,onCelebrate:t,onToast:a,getAgeId:n}){const c={viewEl:e,onMenu:i,onCelebrate:t,onToast:a},r=on({viewEl:e,onMenu:i,onCelebrate:t,onToast:a,getAgeId:n});function u(){Z();const d=new Set;let v=0;e.innerHTML=`
      <section class="animal-explore">
        <button class="say animal-stage-card" id="an-stage" aria-label="Chạm để nghe lại"></button>
        <div class="nav">
          <button class="big" id="an-pv" aria-label="Con vật trước">◀</button>
          <button class="big" id="an-sp" aria-label="Nghe lại">🔊</button>
          <button class="big" id="an-nx" aria-label="Con vật sau">▶</button>
        </div>
        <div class="animal-grid" id="an-grid">
          ${ae.map((p,m)=>`
            <button class="animal-tile" data-ai="${m}" style="background:${p.bg}" aria-label="${H(p.vi)}">
              <span class="an-art-sm">${Ke[p.id]}</span>
              <span class="an-lbl">${W()==="en"?p.labelEn:p.labelVi}</span>
            </button>
          `).join("")}
        </div>
      </section>
    `;const s=e.querySelector("#an-grid"),o=e.querySelector("#an-stage");function l(p){v=p;const m=ae[p],B=W(),Q=X();if(!d.has(p)){if(d.add(p),d.size%4===0){const I=w.addStar(1);I.length&&a&&a(Q.toastSticker(I[0].emoji,B==="en"?I[0].en:I[0].vi))}d.size===4&&w.recordGameResult("animalExplore",{correctFirst:4,total:4})}const K=B==="en"?m.labelEn:m.labelVi,de=B==="both"?`${m.labelEn} • Chạm để nghe lại`:B==="en"?"🔊 Tap to hear the animal again!":"🔊 Bé chạm vào hình để nghe lại nhé!";o.style.background=m.bg,o.innerHTML=`
        <div class="an-stage-art"><span class="b">${Ke[m.id]}</span></div>
        <div class="en">${K}</div>
        <div class="vi">${de}</div>
      `,Array.from(s.children).forEach((I,fe)=>{I.classList.toggle("active",fe===p)}),T(),z(oe([[`__sfx:${m.id}`,"sfx"],[m.exploreEn,"en-US"],[m.exploreVi,"vi-VN"]]))}s.querySelectorAll("[data-ai]").forEach(p=>{p.addEventListener("click",()=>l(parseInt(p.dataset.ai,10)))}),o.addEventListener("click",()=>l(v)),e.querySelector("#an-pv").addEventListener("click",()=>l((v+ae.length-1)%ae.length)),e.querySelector("#an-nx").addEventListener("click",()=>l((v+1)%ae.length)),e.querySelector("#an-sp").addEventListener("click",()=>l(v)),l(0)}function h(){const d=R(ae).slice(0,5),v=s=>`<span class="giant-animal-wrap" style="background:${s.bg}">${Ke[s.id]}</span>`;Y({...c,gameKey:"animalFind",rounds:d.length,hintOnMiss:!0,onAgain:h,buildRound:s=>{const o=d[s],l=re(o,ae,v,1);return{en:o.findEn,vi:o.findVi,say:[[o.findEn,"en-US"],[o.findVi,"vi-VN"]],opts:l.opts,answerIndex:l.answerIndex,giant:!0,nm:ie(ae,v,p=>p.exploreEn),nmVi:ie(ae,v,p=>p.exploreVi),win:[[`__sfx:${o.id}`,"sfx"],[o.exploreEn,"en-US"],[o.exploreVi,"vi-VN"]],we:`${o.labelEn}! ${o.e}`,wv:`${o.labelVi} nè! ${o.e}`}}})}function g(){const d=R(ae).slice(0,5),v=s=>`<span class="giant-animal-wrap" style="background:${s.bg}">${Ke[s.id]}</span>`;Y({...c,gameKey:"animalSound",rounds:d.length,hintOnMiss:!0,onAgain:g,buildRound:s=>{const o=d[s],l=re(o,ae,v,1);return{vis:`<button type="button" class="sound-bubble" id="replay-sfx">${W()==="en"?"🔊 Tap to hear the sound again!":"🔊 Chạm để nghe lại tiếng kêu!"}</button>`,en:o.whoEn,vi:o.whoVi,say:[[`__sfx:${o.id}`,"sfx"],[o.whoEn,"en-US"],[o.whoVi,"vi-VN"]],opts:l.opts,answerIndex:l.answerIndex,giant:!0,nm:ie(ae,v,m=>m.exploreEn),nmVi:ie(ae,v,m=>m.exploreVi),win:[[`__sfx:${o.id}`,"sfx"],[o.exploreEn,"en-US"],[o.exploreVi,"vi-VN"]],we:`${o.labelEn}! ${o.e}`,wv:`${o.labelVi} nè! ${o.e}`}}})}function C(){Z();let d=0;const v=new Set;e.innerHTML=`
      <section class="learn-layout">
        <div class="learn-left">
          <button class="say learn-card" id="card" aria-label="Chạm để nghe lại"></button>
          <div class="nav">
            <button class="big" id="pv" aria-label="Chữ trước">◀</button>
            <button class="big" id="sp" aria-label="Nghe lại">🔊</button>
            <button class="big" id="nx" aria-label="Chữ sau">▶</button>
          </div>
        </div>
        <div class="learn-right">
          <div class="grid vi-grid" id="letter-grid"></div>
          <div class="vi-legend"><span class="legend-dot"></span> 7 chữ đặc trưng Tiếng Việt: Ă, Â, Đ, Ê, Ô, Ơ, Ư</div>
        </div>
      </section>
    `;const s=e.querySelector("#letter-grid");me.forEach((l,p)=>{const m=document.createElement("button");m.className="lt"+(l.special?" special":""),m.textContent=l.c,m.addEventListener("click",()=>o(p)),s.appendChild(m)});function o(l){d=l;const p=me[l];v.has(l)||(v.add(l),v.size===6&&w.recordGameResult("learnVi",{correctFirst:6,total:6})),e.querySelector("#card").innerHTML=`
        <div class="L">${p.c} ${p.low}</div>
        <div class="E"><span class="b">${p.e}</span></div>
        <div class="en">${p.call}</div>
        <div class="vi">${H(p.word)}</div>
      `,Array.from(s.children).forEach((m,B)=>{m.classList.toggle("on",B===l),m.classList.toggle("seen",v.has(B))}),T(),L("pop"),z([[p.read,"vi-VN"]])}e.querySelector("#pv").addEventListener("click",()=>o((d+me.length-1)%me.length)),e.querySelector("#nx").addEventListener("click",()=>o((d+1)%me.length)),e.querySelector("#sp").addEventListener("click",()=>o(d)),e.querySelector("#card").addEventListener("click",()=>o(d)),o(0)}function b(){const d=R(me.filter(o=>o.special)).slice(0,4),v=R(me.filter(o=>!o.special)).slice(0,2),s=R([...d,...v]);Y({...c,gameKey:"findVi",rounds:s.length,hintOnMiss:!0,forceVietnamese:!0,onAgain:b,buildRound:o=>{const l=s[o],p=R([l.c,...l.conf.slice(0,2)]);return{en:`Find letter ${l.c}!`,vi:`${l.call} đâu nhỉ?`,say:[[`${l.call} đâu nhỉ?`,"vi-VN"]],opts:p,answerIndex:p.indexOf(l.c),nm:ie(me,m=>m.c,m=>m.call),nmVi:ie(me,m=>m.c,m=>m.call),win:[[l.read,"vi-VN"]],we:`${l.c}  ${l.e}`,wv:`${l.call} · ${H(l.word)} ${l.e}`}}})}function _(){const d=R(an).slice(0,6);Y({...c,gameKey:"ghepVan",rounds:d.length,hintOnMiss:!0,forceVietnamese:!0,onAgain:_,buildRound:v=>{const s=d[v],o=R([s.rime,...s.wrongs]);return{vis:`
            <div class="spell-emo">${s.e}</div>
            <div class="syl-eq">
              <span class="syl-part">${s.onset}</span>
              <span class="syl-plus">+</span>
              <span class="syl-blank">?</span>
            </div>
          `,en:"Blend the syllable!",vi:"Nghe và ghép vần đúng nhé!",say:[[`Ghép vần từ ${s.full} nhé!`,"vi-VN"]],opts:o,answerIndex:o.indexOf(s.rime),num:!0,win:[[s.spell,"vi-VN"]],we:`${s.onset} + ${s.rime} = ${s.word}!`,wv:`${s.onset} + ${s.rime} = ${s.word} (${s.full})`}}})}function V(){const d=R(cn).slice(0,6);Y({...c,gameKey:"dauThanh",rounds:d.length,hintOnMiss:!0,forceVietnamese:!0,onAgain:V,buildRound:v=>{const s=d[v],o=R([s.word,...s.wrongs]);return{vis:`<div class="wordpic-emo">${s.e}</div>`,en:"Listen & choose the right tone!",vi:"Nghe và chọn từ viết đúng dấu nhé!",say:[[`Từ nào viết đúng: ${s.full}?`,"vi-VN"]],opts:o,answerIndex:o.indexOf(s.word),txt:!0,win:[[`${H(s.full)}, ${s.toneName}.`,"vi-VN"]],we:`${s.word} (${s.toneName})`,wv:`${H(s.word)} · ${s.toneName}`}}})}function f(){Z();let d=0;const v=new Set;e.innerHTML=`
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
    `;const s=e.querySelector("#letter-grid");Ee.forEach((l,p)=>{const m=document.createElement("button");m.className="lt",m.textContent=l.c,m.addEventListener("click",()=>o(p)),s.appendChild(m)});function o(l){d=l;const p=Ee[l],m=W();v.has(l)||(v.add(l),v.size===5&&w.recordGameResult("learn",{correctFirst:5,total:5})),e.querySelector("#card").innerHTML=`
        <div class="L">${p.c} ${p.c.toLowerCase()}</div>
        <div class="E"><span class="b">${p.e}</span></div>
        <div class="en">${m==="vi"?H(p.vi):p.ph}</div>
        ${m==="en"?"":`<div class="vi">${m==="vi"?p.ph:p.vi}</div>`}
      `,Array.from(s.children).forEach((Q,K)=>{Q.classList.toggle("on",K===l),Q.classList.toggle("seen",v.has(K))}),T(),L("pop");const B=m==="en"?[[`${p.c}!`,"en-US"],[p.fx,"en-US"]]:m==="vi"?[[`Chữ ${p.c}`,"vi-VN"],[p.vi,"vi-VN"]]:[[`${p.c}!`,"en-US"],[p.fx,"en-US"],[p.vi,"vi-VN"]];z(B)}e.querySelector("#pv").addEventListener("click",()=>o((d+25)%26)),e.querySelector("#nx").addEventListener("click",()=>o((d+1)%26)),e.querySelector("#sp").addEventListener("click",()=>o(d)),e.querySelector("#card").addEventListener("click",()=>o(d)),o(0)}function A(){const d=R(Ee).slice(0,5);Y({...c,gameKey:"find",rounds:5,hintOnMiss:!0,onAgain:A,buildRound:v=>{const s=d[v],o=re(s,Ee,l=>l.c);return{en:`Where is the letter ${s.c}?`,vi:`Chữ ${s.c} đâu nhỉ?`,say:[["Where is the letter","en-US"],[`${s.c}!`,"en-US"],[`Chữ ${s.c} đâu nhỉ?`,"vi-VN"]],opts:o.opts,answerIndex:o.answerIndex,nm:ie(Ee,l=>l.c,l=>l.c),nmVi:ie(Ee,l=>l.c,l=>`Chữ ${l.c}`),win:[[s.fx,"en-US"],[s.vi,"vi-VN"]],we:`${s.c}  ${s.e}`,wv:`${s.c} · ${s.vi}`}}})}function E(){const d=R(hi).slice(0,5),v=X();Y({...c,gameKey:"picnic",rounds:5,hintOnMiss:!0,onAgain:E,buildRound:s=>{const o=d[s],l=re(o,d,p=>p.e);return{vis:`<div id="basket"><small>${v.picnicBasket}</small>${d.slice(0,s).map(p=>p.e).join(" ")||"🧺"}</div>`,en:`Where is the ${o.en}?`,vi:`${H(o.vi)} đâu nhỉ?`,say:[[`Where is the ${o.en}?`,"en-US"],[`${o.vi} đâu nhỉ?`,"vi-VN"]],opts:l.opts,answerIndex:l.answerIndex,nm:ie(hi,p=>p.e,p=>p.en),nmVi:ie(hi,p=>p.e,p=>p.vi),win:[[`${o.en}!`,"en-US"],[o.vi,"vi-VN"]],we:`${o.en}!  ${o.e}`,wv:`${H(o.vi)} ${o.e}`}}})}function S(){Y({...c,gameKey:"count",rounds:6,hintOnMiss:!0,onAgain:S,buildRound:()=>{const d=1+q(10),v=xi(["🍎","⭐","🐟","🚗","🌸","🐶","🦋"]),s=fi(d,{min:1,max:12});return{vis:`<div class="count-items">${(v+" ").repeat(d).trim()}</div>`,en:"How many?",vi:"Có mấy cái nhỉ?",say:[["How many? Let’s count!","en-US"],["Có mấy cái nhỉ? Bé đếm nào!","vi-VN"]],opts:s.opts,answerIndex:s.answerIndex,num:!0,win:[[`${d}!`,"en-US"],[`có ${d}`,"vi-VN"]],we:`${d}!`,wv:`Có ${d}`}}})}function P(){const d=R(Ie).slice(0,6);Y({...c,gameKey:"color",rounds:6,hintOnMiss:!0,onAgain:P,buildRound:v=>{const s=d[v],o=re(s,Ie,l=>pi(l));return{en:`Where is the ${s.en} one?`,vi:`Màu ${s.vi} đâu nhỉ?`,say:[[`Where is the ${s.en} one?`,"en-US"],[`Màu ${s.vi} đâu nhỉ?`,"vi-VN"]],opts:o.opts,answerIndex:o.answerIndex,svgOpt:!0,nm:ie(Ie,l=>pi(l),l=>l.en),nmVi:ie(Ie,l=>pi(l),l=>`Màu ${l.vi}`),win:[[`${s.en}!`,"en-US"],[`màu ${s.vi}`,"vi-VN"]],we:`${H(s.en)}!`,wv:`Màu ${s.vi}`}}})}function U(){const d=R(He).slice(0,6);Y({...c,gameKey:"shape",rounds:6,hintOnMiss:!0,onAgain:U,buildRound:v=>{const s=d[v],o=re(s,He,l=>l.svg);return{en:`Where is the ${s.en}?`,vi:`${H(s.vi)} đâu nhỉ?`,say:[[`Where is the ${s.en}?`,"en-US"],[`${s.vi} đâu nhỉ?`,"vi-VN"]],opts:o.opts,answerIndex:o.answerIndex,svgOpt:!0,nm:ie(He,l=>l.svg,l=>l.en),nmVi:ie(He,l=>l.svg,l=>l.vi),win:[[`${s.en}!`,"en-US"],[s.vi,"vi-VN"]],we:`${H(s.en)}!`,wv:H(s.vi)}}})}function N(d,v){Z();const s=X(),o=W(),l=R($t).slice(0,d),p=R(l.flatMap((le,ce)=>[{uid:ce*2,...le},{uid:ce*2+1,...le}]));let m=[],B=new Set,Q=0,K=!1;const de=be("Match the pairs!",s.memoryHint(0,d));e.innerHTML=`
      <section class="game-stage">
        <div class="stage-head">
          ${ke("happy","sm")}
          <div class="say">
            <div class="en" id="mem-en">${de.primary}</div>
            <div class="vi" id="mem-vi" ${de.secondary?"":"hidden"}>${de.secondary}</div>
          </div>
        </div>
        <div class="mem-grid" id="mem-grid">
          ${p.map((le,ce)=>`
              <button class="mem-card" data-idx="${ce}" aria-label="${ce+1}">
                <span class="mem-front">❓</span>
                <span class="mem-back">${le.e}</span>
              </button>
            `).join("")}
        </div>
      </section>
    `,z(oe([["Match the pairs!","en-US"],["Lật 2 thẻ giống nhau nhé!","vi-VN"]]));const I=Array.from(e.querySelectorAll(".mem-card")),fe=e.querySelector("#mem-en"),we=e.querySelector("#mem-vi");I.forEach((le,ce)=>{le.addEventListener("click",()=>{if(K)return;const ze=p[ce];if(!(B.has(ze.id)||m.some(ee=>ee.idx===ce))&&(T(),L("flip"),le.classList.add("open"),m.push({idx:ce,btn:le,card:ze}),m.length===2)){Q++,K=!0;const[ee,_e]=m;if(ee.card.id===_e.card.id){B.add(ee.card.id),ee.btn.classList.add("matched"),_e.btn.classList.add("matched"),ge(e,"dance"),ve(),L("good");const Ne=w.addStar(1);if(Ne.length&&a){const ne=Ne[0];a(s.toastSticker(ne.emoji,o==="en"?ne.en:ne.vi))}const Oe=be(`${H(ee.card.en)}! ${ee.card.e} (${B.size}/${d})`,`${H(ee.card.vi)} ${ee.card.e} (${B.size}/${d})`);fe.textContent=Oe.primary,we.textContent=Oe.secondary,we.hidden=!Oe.secondary,m=[],z(oe([[`${ee.card.en}!`,"en-US"],[ee.card.vi,"vi-VN"]]),()=>{if(K=!1,B.size===d){const ne=Q<=d+2?d:Math.max(1,d-1);wi({viewEl:e,gameKey:v,emoji:"🧠",subtitle:s.memoryWin(d,Q),correctFirst:ne,total:d,onAgain:()=>N(d,v),onMenu:i,onCelebrate:t})}})}else L("bad"),ge(e,"tilt"),setTimeout(()=>{ee.btn.classList.remove("open"),_e.btn.classList.remove("open"),m=[],K=!1},720)}})})}function G({minLen:d,maxLen:v,count:s,gameKey:o}){Z();const l=X(),p=W(),m=Qe.filter(I=>new RegExp(`^[a-z]{${d},${v}}$`).test(I.en)),B=R(m).slice(0,s);let Q=0,K=0;function de(){const I=B[Q],fe=I.en.toUpperCase();let we=0,le=!1;const ce=fe.split("").map(()=>"_"),ze=R("AEIOUSTMNPRBCDLKH".split("").filter(ne=>!fe.includes(ne))).slice(0,2),ee=R([...fe.split(""),...ze]),_e=be("Spell the word!",`Ghép chữ tiếng Anh: ${I.vi}`);e.innerHTML=`
        <section class="game-stage">
          ${st(B.length,Q)}
          <div class="stage-head">
            ${ke("happy","sm")}
            <button class="say say-btn" id="sp-replay" aria-label="Replay">
              <span class="say-replay" aria-hidden="true">🔊</span>
              <div class="en" id="en">${_e.primary}</div>
              <div class="vi" id="vi" ${_e.secondary?"":"hidden"}>${_e.secondary}</div>
            </button>
          </div>
          <div class="vis">
            <div class="spell-emo">${I.e}</div>
            <div class="bigt spell-slots" id="sl"></div>
          </div>
          <div id="choices" class="choices"></div>
        </section>
      `;const Ne=()=>{e.querySelector("#sl").textContent=ce.join(" ")};Ne(),e.querySelector("#sp-replay").addEventListener("click",()=>{T(),z(oe([[I.en,"en-US"],[I.vi,"vi-VN"]],{keepEnglishWord:!0}))});const Oe=e.querySelector("#choices");ee.forEach(ne=>{const Se=document.createElement("button");Se.className="pick sp",Se.textContent=ne,Se.addEventListener("click",()=>{if(!Se.disabled)if(ne===fe[we])if(ce[we]=ne,we++,Ne(),Se.disabled=!0,Se.classList.add("correct"),T(),L("pop"),we===fe.length){le||K++,ge(e,"dance"),ve(),L("good");const Le=w.addStar(1);if(Le.length&&a){const ri=Le[0];a(l.toastSticker(ri.emoji,p==="en"?ri.en:ri.vi))}const Ve=be(`${H(I.en)}!`,`${H(I.en)} · ${H(I.vi)}`);e.querySelector("#en").textContent=Ve.primary;const qi=e.querySelector("#vi");qi.textContent=Ve.secondary,qi.hidden=!Ve.secondary,z(oe([[`${I.en}!`,"en-US"],[I.vi,"vi-VN"]],{keepEnglishWord:!0}),()=>{Q++,Q<B.length?de():wi({viewEl:e,gameKey:o,emoji:"🔠",subtitle:l.spellWin(B.length),correctFirst:K,total:B.length,onAgain:()=>G({minLen:d,maxLen:v,count:s,gameKey:o}),onMenu:i,onCelebrate:t})})}else Fi(ne,"en-US");else{le=!0,Li(),L("bad"),ge(e,"tilt");const Le=be("Try again!",l.tryAgainSpell);e.querySelector("#en").textContent=Le.primary;const Ve=e.querySelector("#vi");Ve.textContent=Le.secondary,Ve.hidden=!Le.secondary,Fi(ne,"en-US")}}),Oe.appendChild(Se)}),z(p==="en"?[["Spell the word!","en-US"],[I.en,"en-US"]]:p==="vi"?[["Ghép chữ thành từ nhé!","vi-VN"],[I.vi,"vi-VN"]]:[["Spell the word!","en-US"],[I.vi,"vi-VN"]])}de()}function O(){const d=W(),v=R(Qe).slice(0,6);Y({...c,gameKey:"wordpic",rounds:6,hintOnMiss:!0,keepEnglishWord:d!=="vi",onAgain:O,buildRound:s=>{const o=v[s],l=re(o,Qe,p=>d==="vi"?H(p.vi):p.en);return{vis:`<div class="wordpic-emo">${o.e}</div>`,en:"What is this?",vi:"Đây là gì nhỉ?",say:[["What is this?","en-US"],["Đây là gì nhỉ?","vi-VN"]],opts:l.opts,answerIndex:l.answerIndex,txt:!0,win:[[`${o.en}!`,"en-US"],[o.vi,"vi-VN"]],we:`${H(o.en)}!`,wv:H(o.vi)}}})}function y(d,v,s,o,l){const p=fi(l,{min:0});return{vis:`${d?`<div class="math-vis">${d}</div>`:""}<div class="bigt">${v} = ?</div>`,en:"Calculate!",vi:"Bằng mấy nhỉ?",say:[[`What is ${o}?`,"en-US"],[`${s} bằng mấy?`,"vi-VN"]],opts:p.opts,answerIndex:p.answerIndex,num:!0,win:[[String(l),"en-US"],[String(l),"vi-VN"]],we:`${v} = ${l}`,wv:`${v} = ${l}`}}function k(){Y({...c,gameKey:"add10",rounds:6,hintOnMiss:!0,onAgain:k,buildRound:()=>{const d=xi(["🍎","🐟","🌸","⭐"]);if(q(2)){const p=1+q(5),m=1+q(5);return y(`${d.repeat(p)} <span class="op">+</span> ${d.repeat(m)}`,`${p} + ${m}`,`${p} cộng ${m}`,`${p} plus ${m}`,p+m)}const v=2+q(8),s=1+q(v-1),o=d.repeat(v-s),l=Array.from({length:s},()=>`<span class="crossed">${d}</span>`).join("");return y(`${o}${l}`,`${v} − ${s}`,`${v} trừ ${s}`,`${v} minus ${s}`,v-s)}})}function x(){Y({...c,gameKey:"math2",rounds:8,hintOnMiss:!1,showScore:!0,onAgain:x,buildRound:()=>{const d=q(3);if(d===0){const o=10+q(41),l=10+q(90-o);return y("",`${o} + ${l}`,`${o} cộng ${l}`,`${o} plus ${l}`,o+l)}if(d===1){const o=30+q(70),l=10+q(o-19);return y("",`${o} − ${l}`,`${o} trừ ${l}`,`${o} minus ${l}`,o-l)}const v=2+q(9),s=2+q(9);return y("",`${v} × ${s}`,`${v} nhân ${s}`,`${v} times ${s}`,v*s)}})}function $(){Y({...c,gameKey:"math3",rounds:8,hintOnMiss:!1,showScore:!0,onAgain:$,buildRound:()=>{const d=q(3);if(d===0){const l=6+q(7),p=6+q(7);return y("",`${l} × ${p}`,`${l} nhân ${p}`,`${l} times ${p}`,l*p)}if(d===1){const l=2+q(11),p=2+q(11),m=l*p;return y("",`${m} ÷ ${l}`,`${m} chia ${l}`,`${m} divided by ${l}`,p)}const v=1+q(9),s=1+q(9),o=2+q(8);return y("",`(${v} + ${s}) × ${o}`,`mở ngoặc ${v} cộng ${s}, đóng ngoặc, nhân ${o}`,`${v} plus ${s}, times ${o}`,(v+s)*o)}})}function M(d,v){Y({...c,gameKey:v,rounds:8,hintOnMiss:!1,showScore:!0,onAgain:()=>M(d,v),buildRound:()=>{const s=d?q(4):0;let o;if(s===0){const p=d?5+q(20):1+q(10),m=d?4+q(9):2+q(4);o=[0,1,2,3,4].map(B=>p+m*B)}else if(s===1){const p=1+q(3),m=2+q(2);o=[0,1,2,3,4].map(B=>p*Math.pow(m,B))}else if(s===2){const p=2+q(5);o=[0,1,2,3,4].map(m=>(p+m)*(p+m))}else for(o=[1+q(3),2+q(3)];o.length<5;)o.push(o[o.length-1]+o[o.length-2]);const l=fi(o[4],{min:1});return{vis:`<div class="bigt pattern-seq">${o.slice(0,4).join(", ")}, ?</div>`,en:"What comes next?",vi:"Số tiếp theo là số nào?",say:[["What comes next?","en-US"],["Số tiếp theo là số nào?","vi-VN"]],opts:l.opts,answerIndex:l.answerIndex,num:!0,win:[[String(o[4]),"en-US"],[String(o[4]),"vi-VN"]],we:`Next is ${o[4]}!`,wv:`Số tiếp theo là ${o[4]}`}}})}function D(d,v,s=!1){const o=W(),l=R(d).slice(0,8);Y({...c,gameKey:v,rounds:8,hintOnMiss:!1,showScore:!0,keepEnglishWord:!0,onAgain:()=>D(d,v,s),buildRound:p=>{const m=l[p];if(o==="en"){if(s){const K=re(m,d,de=>de.clueEn);return{vis:`<div class="bigt">${m.en}</div>`,en:"What does this word mean?",vi:"Từ này nghĩa là gì?",say:[[m.en,"en-US"]],opts:K.opts,answerIndex:K.answerIndex,txt:!0,win:[[`${m.en}!`,"en-US"]],we:`${H(m.en)}!`,wv:m.vi}}const Q=re(m,d,K=>K.e);return{vis:`<div class="bigt">${m.en}</div>`,en:"Match the picture!",vi:"Chọn hình đúng nhé!",say:[[m.en,"en-US"]],opts:Q.opts,answerIndex:Q.answerIndex,win:[[`${m.en}!`,"en-US"]],we:`${H(m.en)} ${m.e}`,wv:m.vi}}const B=re(m,d,Q=>Q.vi);return{vis:`<div class="bigt">${m.en}</div>`,en:"What does it mean?",vi:"Từ này nghĩa là gì?",say:[[m.en,"en-US"]],opts:B.opts,answerIndex:B.answerIndex,txt:!0,win:[[`${m.en}!`,"en-US"],[m.vi,"vi-VN"]],we:H(m.en),wv:H(m.vi)}}})}return{animalExplore:u,animalFind:h,animalSound:g,learnVi:C,findVi:b,ghepVan:_,dauThanh:V,learn:f,find:A,picnic:E,count:S,color:P,shape:U,memory1:()=>N(4,"memory1"),spell:()=>G({minLen:3,maxLen:4,count:4,gameKey:"spell"}),wordpic:O,add10:k,memory2:()=>N(6,"memory2"),math2:x,pat1:()=>M(!1,"pat1"),spell2:()=>G({minLen:5,maxLen:6,count:4,gameKey:"spell2"}),mean1:()=>D(Qe,"mean1",!1),math3:$,pat2:()=>M(!0,"pat2"),mean2:()=>D(St,"mean2",!0),...r}}const F=e=>document.getElementById(e),J=F("view"),ln=F("ov"),Ye=F("toast");let Pe=null,ti=null,Be=null,ue="ages",ni=!0,Ki=null;const ai=document.createElement("div");ai.className="topic-stage";function rn(){if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=F("confetti");if(!e)return;const i=e.getContext("2d");if(!i)return;e.width=window.innerWidth,e.height=window.innerHeight;const t=["#ff6b6b","#ffd93d","#6bcb77","#4d96ff","#c77dff","#ff9f43"],a=Array.from({length:55},()=>({x:Math.random()*e.width,y:-20-Math.random()*140,w:8+Math.random()*6,h:5+Math.random()*5,vx:(Math.random()-.5)*4,vy:2.5+Math.random()*4,rot:Math.random()*Math.PI*2,vrot:(Math.random()-.5)*.25,color:t[Math.floor(Math.random()*t.length)]}));let n=0;function c(){n++,i.clearRect(0,0,e.width,e.height),a.forEach(r=>{r.x+=r.vx,r.y+=r.vy,r.vy+=.06,r.rot+=r.vrot,i.save(),i.translate(r.x,r.y),i.rotate(r.rot),i.fillStyle=r.color,i.fillRect(-r.w/2,-r.h/2,r.w,r.h),i.restore()}),n<95?requestAnimationFrame(c):i.clearRect(0,0,e.width,e.height)}requestAnimationFrame(c)}function Fe(e){Ye&&(clearTimeout(Ki),Ye.textContent=e,Ye.hidden=!1,Ki=setTimeout(()=>{Ye.hidden=!0},3e3))}function Vi(){const e=w.settings.theme||"auto";e==="auto"?document.documentElement.removeAttribute("data-theme"):document.documentElement.setAttribute("data-theme",e);const i=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches,t=e==="dark"||e==="auto"&&i;ye.isNativePlatform()&&wt.setStyle({style:t?ei.Dark:ei.Light}).catch(()=>{})}function si(){const e=w.activeProfile,i=De.find(u=>u.id===e.avatar)||De[0],t=W(),a=X(),n=We.find(u=>u.id===t)||We[2];document.documentElement.lang=t==="en"?"en":"vi",F("profile-avatar").textContent=i.emoji,F("profile-name").textContent=e.name,F("stars").textContent=`⭐ ${e.stars||0}`,F("sticker-dot").hidden=!e.hasUnseenSticker;const c=F("lang-btn");c&&(c.textContent=`${n.flag} ${n.short}`,c.setAttribute("aria-label",a.chooseLang)),F("home").setAttribute("aria-label",a.homeAria),F("profile-pill").setAttribute("aria-label",a.profileAria),F("stickers-btn").setAttribute("aria-label",a.stickersAria),F("gear").setAttribute("aria-label",a.parentAria);const r=!w.settings.tts&&!w.settings.sfx;F("mute-btn").textContent=r?"🔇":"🔊"}function Yi(e){return String(e).replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i])}function _i(){si(),ue==="ages"?Ce():ue==="games"?Mi(Pe??0):ue==="stickers"?Ai():ue==="play"&&ti&&Be&&Ti(ti,Be)}function dn(e){w.updateSettings({language:e}),Fe(e==="vi"?"🌐 Đã chuyển sang Tiếng Việt":e==="en"?"🌐 Switched to English":"🌐 Chế độ Song ngữ (Việt + Anh)"),_i()}function Ce(){Z(),it(null),ct(null),ue="ages",Pe=null,Be=null;const e=w.activeProfile,i=W(),t=X(),a=be(`Hello, ${e.name}!`,`Xin chào, ${e.name}!`),n=t.agePromptSub;J.innerHTML=`
    <section class="menu-screen">
      <div class="lang-bar" role="group" aria-label="${t.chooseLang}">
        ${We.map(c=>`<button type="button" class="lang-chip ${i===c.id?"active":""}" data-set-lang="${c.id}">${c.label}</button>`).join("")}
      </div>

      <div class="hero-row">
        <button class="bear-tap" id="bear-greet" aria-label="Bear">
          ${ke("happy","md")}
        </button>
        <div class="say">
          <div class="en">${Yi(a.primary)}</div>
          <div class="vi">${Yi(n)}</div>
        </div>
      </div>

      <div class="age-grid">
        ${mi.map(c=>{const r=i==="en"?c.titleEn:c.title,u=i==="en"?c.subtitleEn:c.subtitle;return`
            <button class="tile age-tile" data-age="${c.id}" style="--accent:${c.color}">
              <span class="tile-emo">${c.emoji}</span>
              <span class="tile-text">
                <strong>${r}</strong>
                <small>${u}</small>
              </span>
            </button>
          `}).join("")}
      </div>

      <div class="hint-p">${t.parentHint}</div>
    </section>
  `,J.querySelectorAll("[data-set-lang]").forEach(c=>{c.addEventListener("click",()=>{T(),L("pop"),dn(c.dataset.setLang)})}),J.querySelector("#bear-greet").addEventListener("click",()=>{T(),L("pop"),ge(J,"dance"),z(oe([["Hello! Let’s play together!","en-US"],["Xin chào bé yêu! Cùng học chơi nào!","vi-VN"]]))}),J.querySelectorAll("[data-age]").forEach(c=>{c.addEventListener("click",()=>{T(),L("pop");const r=parseInt(c.dataset.age,10);w.updateProfile(w.activeProfile.id,{preferredAge:r}),Mi(r)})})}function Mi(e){Z(),it(e),ct(e),ue="games",Pe=e,ti=null,Be=null;const i=mi[e]||mi[0],t=Ri[e]||Ri[0],a=w.activeProfile.gameStats||{},n=W(),c=X(),r=n==="en"?`TOPICS · ${i.titleEn.toUpperCase()}`:`CHỦ ĐỀ · ${i.title.toUpperCase()}`;J.innerHTML=`
    <section class="menu-screen topic-hub-screen">
      <div class="topic-hub-head">
        <button type="button" class="topic-circle-back" id="hub-back-age" aria-label="${c.changeAge}">⬅</button>
        <div class="topic-banner-pill" id="bear-encourage" role="button" tabindex="0">
          <span class="banner-star">★</span>
          <span>${r}</span>
          <span class="banner-star">★</span>
        </div>
        <button type="button" class="bear-tap topic-mini-bear" id="bear-hub-tap" aria-label="Bear">
          ${ke("happy","sm")}
        </button>
      </div>

      <div class="topic-card-grid">
        ${t.map(h=>{const g=Math.max(0,...h.activities.map(_=>a[_.key]?.bestStars||0)),C=g>0?`<div class="topic-card-stars" aria-label="${g}/3">${[1,2,3].map(_=>`<span class="mini-st ${_<=g?"on":""}">★</span>`).join("")}</div>`:"",b=h.activities.length>1?`<span class="topic-mode-badge">${n==="en"?`${h.activities.length} modes`:`${h.activities.length} chế độ`}</span>`:"";return`
              <button
                type="button"
                class="topic-card"
                data-topic="${h.id}"
                style="--t-bg:${h.bg};--t-border:${h.border};--t-pill:${h.pill}"
              >
                ${C}
                ${b}
                <span class="topic-circle">${Lt[h.icon]||""}</span>
                <span class="topic-pill-label">${n==="en"?h.titleEn:h.titleVi}</span>
              </button>
            `}).join("")}
      </div>

      <div class="menu-footer-actions">
        <button class="big alt" id="change-age-btn">${c.changeAge}</button>
        <button class="big alt" id="open-stickers-btn">${c.stickerBookBtn}</button>
      </div>
    </section>
  `;const u=()=>{T(),L("pop"),ge(J,"dance"),z(oe([["Pick a fun game!","en-US"],["Chọn trò chơi bé thích nào!","vi-VN"]]))};J.querySelector("#bear-encourage").addEventListener("click",u),J.querySelector("#bear-hub-tap").addEventListener("click",u),J.querySelector("#hub-back-age").addEventListener("click",()=>{T(),L("pop"),Ce()}),J.querySelectorAll("[data-topic]").forEach(h=>{h.addEventListener("click",()=>{T(),L("pop");const g=t.find(C=>C.id===h.dataset.topic);g&&g.activities.length&&Ti(g,g.activities[0].key)})}),J.querySelector("#change-age-btn").addEventListener("click",()=>{T(),L("pop"),Ce()}),J.querySelector("#open-stickers-btn").addEventListener("click",()=>{T(),L("pop"),Ai()})}function Ti(e,i){Z(),ue="play",ti=e,Be=i;const t=W();J.innerHTML="";const a=document.createElement("section");a.className="topic-workspace";const n=document.createElement("div");n.className="topic-bar",n.style.setProperty("--t-pill",e.pill),n.innerHTML=`
    <button type="button" class="topic-circle-back sm" id="topic-back-btn" aria-label="Quay lại chủ đề">⬅</button>
    <div class="topic-bar-title">${t==="en"?e.titleEn:e.titleVi}</div>
    ${e.activities.length>1?`<div class="topic-tabs" role="tablist">
            ${e.activities.map(c=>`
              <button
                type="button"
                class="topic-tab ${c.key===i?"active":""}"
                data-act="${c.key}"
              >${t==="en"?c.labelEn:c.labelVi}</button>
            `).join("")}
          </div>`:""}
  `,a.appendChild(n),ai.innerHTML="",a.appendChild(ai),J.appendChild(a),n.querySelector("#topic-back-btn").addEventListener("click",()=>{T(),L("pop"),li()}),n.querySelectorAll("[data-act]").forEach(c=>{c.addEventListener("click",()=>{c.dataset.act!==Be&&(T(),L("pop"),Ti(e,c.dataset.act))})}),Xi[i]&&Xi[i]()}function li(){Pe===null?Ce():Mi(Pe)}function Ai(){ue="stickers",Xt(J,li)}const Xi=sn({viewEl:ai,onMenu:li,onCelebrate:rn,onToast:Fe,getAgeId:()=>Pe??0}),se=nn({overlayEl:ln,onThemeChange:Vi,onLanguageChange:e=>{Fe(e==="vi"?"🌐 Đã chuyển sang Tiếng Việt":e==="en"?"🌐 Switched to English":"🌐 Chế độ Song ngữ (Việt + Anh)"),_i()},onProfileSwitched:_i,onUnlocked:si});F("home").addEventListener("click",()=>{w.settings.timerLocked||se.isOpen()||(T(),L("pop"),ue==="play"||ue==="stickers"?li():Ce())});F("profile-pill").addEventListener("click",()=>{w.settings.timerLocked||se.isOpen()||(T(),L("pop"),se.openFromGear())});F("stickers-btn").addEventListener("click",()=>{w.settings.timerLocked||se.isOpen()||(T(),L("pop"),Ai())});F("lang-btn").addEventListener("click",()=>{w.settings.timerLocked||se.isOpen()||(T(),L("pop"),se.openLanguagePicker())});F("mute-btn").addEventListener("click",()=>{if(se.isOpen())return;T();const e=X();!w.settings.tts&&!w.settings.sfx?(w.updateSettings({tts:!0,sfx:!0}),L("pop"),Fe(e.muteOn)):(Z(),w.updateSettings({tts:!1,sfx:!1}),Fe(e.muteOff))});F("gear").addEventListener("click",()=>{se.isOpen()||(T(),L("pop"),se.openFromGear())});document.addEventListener("visibilitychange",()=>{ni=document.visibilityState==="visible",ni||Z()});ye.isNativePlatform()&&kt.addListener("appStateChange",({isActive:e})=>{ni=e,e||Z()}).catch(()=>{});setInterval(()=>{if(!ni||se.isOpen()||w.settings.timerLocked)return;w.addActivePlayTime(1e3)&&se.showTimeUpLock()},1e3);w.subscribe(si);Wt();Vi();si();if(window.matchMedia)try{window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Vi)}catch{}w.settings.timerLocked?(Ce(),se.showTimeUpLock()):Ce();ye.isNativePlatform()&&xt.hide({fadeOutDuration:280}).catch(()=>{});export{ki as I,ii as N,Si as W};
