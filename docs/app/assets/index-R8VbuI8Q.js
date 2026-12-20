(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const c of r.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();var re;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(re||(re={}));class je extends Error{constructor(t,n,s){super(t),this.message=t,this.code=n,this.data=s}}const ft=e=>{var t,n;return e?.androidBridge?"android":!((n=(t=e?.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},vt=e=>{const t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},s=n.Plugins=n.Plugins||{},i=()=>t!==null?t.name:ft(e),r=()=>i()!=="web",c=b=>{const p=x.get(b);return!!(p?.platforms.has(i())||u(b))},u=b=>{var p;return(p=n.PluginHeaders)===null||p===void 0?void 0:p.find($=>$.name===b)},v=b=>e.console.error(b),x=new Map,k=(b,p={})=>{const $=x.get(b);if($)return console.warn(`Capacitor plugin "${b}" already registered. Cannot register plugins twice.`),$.proxy;const w=i(),T=u(b);let M;const E=async()=>(!M&&w in p?M=typeof p[w]=="function"?M=await p[w]():M=p[w]:t!==null&&!M&&"web"in p&&(M=typeof p.web=="function"?M=await p.web():M=p.web),M),j=(d,g)=>{var y,A;if(T){const H=T?.methods.find(C=>g===C.name);if(H)return H.rtype==="promise"?C=>n.nativePromise(b,g.toString(),C):(C,D)=>n.nativeCallback(b,g.toString(),C,D);if(d)return(y=d[g])===null||y===void 0?void 0:y.bind(d)}else{if(d)return(A=d[g])===null||A===void 0?void 0:A.bind(d);throw new je(`"${b}" plugin is not implemented on ${w}`,re.Unimplemented)}},f=d=>{let g;const y=(...A)=>{const H=E().then(C=>{const D=j(C,d);if(D){const q=D(...A);return g=q?.remove,q}else throw new je(`"${b}.${d}()" is not implemented on ${w}`,re.Unimplemented)});return d==="addListener"&&(H.remove=async()=>g()),H};return y.toString=()=>`${d.toString()}() { [capacitor code] }`,Object.defineProperty(y,"name",{value:d,writable:!1,configurable:!1}),y},a=f("addListener"),l=f("removeListener"),o=(d,g)=>{const y=a({eventName:d},g).then(C=>C),A=async()=>{const C=await y;await l({eventName:d,callbackId:C})},H=new Promise(C=>y.then(()=>C({remove:A})));return H.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await A()},H},h=new Proxy({},{get(d,g){switch(g){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return T?o:a;case"removeListener":return l;default:return f(g)}}});return s[b]=h,x.set(b,{name:b,proxy:h,platforms:new Set([...Object.keys(p),...T?[w]:[]])}),h};return n.convertFileSrc||(n.convertFileSrc=b=>b),n.getPlatform=i,n.handleError=v,n.isNativePlatform=r,n.isPluginAvailable=c,n.registerPlugin=k,n.Exception=je,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},bt=e=>e.Capacitor=vt(e),J=bt(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),ee=J.registerPlugin;class De{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(t,n){let s=!1;this.listeners[t]||(this.listeners[t]=[],s=!0),this.listeners[t].push(n);const r=this.windowListeners[t];r&&!r.registered&&this.addWindowListener(r),s&&this.sendRetainedArgumentsForEvent(t);const c=async()=>this.removeListener(t,n);return Promise.resolve({remove:c})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,n,s){const i=this.listeners[t];if(!i){if(s){let r=this.retainedEventArguments[t];r||(r=[]),r.push(n),this.retainedEventArguments[t]=r}return}i.forEach(r=>r(n))}hasListeners(t){var n;return!!(!((n=this.listeners[t])===null||n===void 0)&&n.length)}registerWindowListener(t,n){this.windowListeners[n]={registered:!1,windowEventName:t,pluginEventName:n,handler:s=>{this.notifyListeners(n,s)}}}unimplemented(t="not implemented"){return new J.Exception(t,re.Unimplemented)}unavailable(t="not available"){return new J.Exception(t,re.Unavailable)}async removeListener(t,n){const s=this.listeners[t];if(!s)return;const i=s.indexOf(n);i!==-1&&this.listeners[t].splice(i,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const n=this.retainedEventArguments[t];n&&(delete this.retainedEventArguments[t],n.forEach(s=>{this.notifyListeners(t,s)}))}}const Ye=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Ze=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class yt extends De{async getCookies(){const t=document.cookie,n={};return t.split(";").forEach(s=>{if(s.length<=0)return;let[i,r]=s.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=Ze(i).trim(),r=Ze(r).trim(),n[i]=r}),n}async setCookie(t){try{const n=Ye(t.key),s=Ye(t.value),i=t.expires?`; expires=${t.expires.replace("expires=","")}`:"",r=(t.path||"/").replace("path=",""),c=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${n}=${s||""}${i}; path=${r}; ${c};`}catch(n){return Promise.reject(n)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const n of t)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}ee("CapacitorCookies",{web:()=>new yt});const kt=async e=>new Promise((t,n)=>{const s=new FileReader;s.onload=()=>{const i=s.result;t(i.indexOf(",")>=0?i.split(",")[1]:i)},s.onerror=i=>n(i),s.readAsDataURL(e)}),wt=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(i=>i.toLocaleLowerCase()).reduce((i,r,c)=>(i[r]=e[t[c]],i),{})},St=(e,t=!0)=>e?Object.entries(e).reduce((s,i)=>{const[r,c]=i;let u,v;return Array.isArray(c)?(v="",c.forEach(x=>{u=t?encodeURIComponent(x):x,v+=`${r}=${u}&`}),v.slice(0,-1)):(u=t?encodeURIComponent(c):c,v=`${r}=${u}`),`${s}&${v}`},"").substr(1):null,$t=(e,t={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},t),i=wt(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(i.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[c,u]of Object.entries(e.data||{}))r.set(c,u);n.body=r.toString()}else if(i.includes("multipart/form-data")||e.data instanceof FormData){const r=new FormData;if(e.data instanceof FormData)e.data.forEach((u,v)=>{r.append(v,u)});else for(const u of Object.keys(e.data))r.append(u,e.data[u]);n.body=r;const c=new Headers(n.headers);c.delete("content-type"),n.headers=c}else(i.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class xt extends De{async request(t){const n=$t(t,t.webFetchExtra),s=St(t.params,t.shouldEncodeUrlParams),i=s?`${t.url}?${s}`:t.url,r=await fetch(i,n),c=r.headers.get("content-type")||"";let{responseType:u="text"}=r.ok?t:{};c.includes("application/json")&&(u="json");let v,x;switch(u){case"arraybuffer":case"blob":x=await r.blob(),v=await kt(x);break;case"json":v=await r.json();break;default:v=await r.text()}const k={};return r.headers.forEach((b,p)=>{k[p]=b}),{data:v,headers:k,status:r.status,url:r.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}ee("CapacitorHttp",{web:()=>new xt});var Je;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(Je||(Je={}));var Xe;(function(e){e.StatusBar="StatusBar",e.NavigationBar="NavigationBar"})(Xe||(Xe={}));class Lt extends De{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}ee("SystemBars",{web:()=>new Lt});const Ct="modulepreload",Pt=function(e,t){return new URL(e,t).href},et={},Te=function(t,n,s){let i=Promise.resolve();if(n&&n.length>0){let x=function(k){return Promise.all(k.map(b=>Promise.resolve(b).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const c=document.getElementsByTagName("link"),u=document.querySelector("meta[property=csp-nonce]"),v=u?.nonce||u?.getAttribute("nonce");i=x(n.map(k=>{if(k=Pt(k,s),k in et)return;et[k]=!0;const b=k.endsWith(".css"),p=b?'[rel="stylesheet"]':"";if(s)for(let w=c.length-1;w>=0;w--){const T=c[w];if(T.href===k&&(!b||T.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${k}"]${p}`))return;const $=document.createElement("link");if($.rel=b?"stylesheet":Ct,b||($.as="script"),$.crossOrigin="",$.href=k,v&&$.setAttribute("nonce",v),document.head.appendChild($),b)return new Promise((w,T)=>{$.addEventListener("load",w),$.addEventListener("error",()=>T(new Error(`Unable to preload CSS for ${k}`)))})}))}function r(c){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=c,window.dispatchEvent(u),!u.defaultPrevented)throw c}return i.then(c=>{for(const u of c||[])u.status==="rejected"&&r(u.reason);return t().catch(r)})},Mt=ee("App",{web:()=>Te(()=>import("./web-CQohrCip.js"),[],import.meta.url).then(e=>new e.AppWeb)}),Tt=ee("SplashScreen",{web:()=>Te(()=>import("./web-5syMuhgh.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var xe;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(xe||(xe={}));var tt;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(tt||(tt={}));const At=ee("StatusBar"),ae=[{c:"A",en:"apple",vi:"quả táo",e:"🍎",ph:"A for apple",fx:"Ah ah apple! Yum yum!"},{c:"B",en:"ball",vi:"quả bóng",e:"⚽",ph:"B for ball",fx:"Buh buh ball! Bounce bounce!"},{c:"C",en:"cat",vi:"con mèo",e:"🐱",ph:"C for cat",fx:"Kuh kuh cat! Meow meow!"},{c:"D",en:"dog",vi:"con chó",e:"🐶",ph:"D for dog",fx:"Duh duh dog! Woof woof!"},{c:"E",en:"egg",vi:"quả trứng",e:"🥚",ph:"E for egg",fx:"Eh eh egg! Crack, crack!"},{c:"F",en:"fish",vi:"con cá",e:"🐟",ph:"F for fish",fx:"Fff fish! Blub blub!"},{c:"G",en:"grapes",vi:"chùm nho",e:"🍇",ph:"G for grapes",fx:"Guh guh grapes! So yummy!"},{c:"H",en:"hat",vi:"cái mũ",e:"👒",ph:"H for hat",fx:"Huh huh hat! Hat on my head!"},{c:"I",en:"ice cream",vi:"cây kem",e:"🍦",ph:"I for ice cream",fx:"Ih ih ice cream! Brrr, so cold!"},{c:"J",en:"juice",vi:"nước ép",e:"🧃",ph:"J for juice",fx:"Juh juh juice! Glug glug glug!"},{c:"K",en:"kite",vi:"con diều",e:"🪁",ph:"K for kite",fx:"Kuh kuh kite! Fly up high!"},{c:"L",en:"lion",vi:"sư tử",e:"🦁",ph:"L for lion",fx:"Lll lion! Roar!"},{c:"M",en:"moon",vi:"mặt trăng",e:"🌙",ph:"M for moon",fx:"Mmm moon! Good night, moon!"},{c:"N",en:"nose",vi:"cái mũi",e:"👃",ph:"N for nose",fx:"Nnn nose! Beep beep!"},{c:"O",en:"orange",vi:"quả cam",e:"🍊",ph:"O for orange",fx:"Oh oh orange! So juicy!"},{c:"P",en:"pig",vi:"con heo",e:"🐷",ph:"P for pig",fx:"Puh puh pig! Oink oink!"},{c:"Q",en:"queen",vi:"nữ hoàng",e:"👸",ph:"Q for queen",fx:"Kwuh kwuh queen! Hello, your majesty!"},{c:"R",en:"rabbit",vi:"con thỏ",e:"🐰",ph:"R for rabbit",fx:"Rrr rabbit! Hop hop hop!"},{c:"S",en:"sun",vi:"mặt trời",e:"☀️",ph:"S for sun",fx:"Sss sun! Shine, shine, shine!"},{c:"T",en:"tree",vi:"cái cây",e:"🌳",ph:"T for tree",fx:"Tuh tuh tree! Rustle rustle!"},{c:"U",en:"umbrella",vi:"cái ô",e:"☂️",ph:"U for umbrella",fx:"Uh uh umbrella! Splash!"},{c:"V",en:"violin",vi:"đàn vi-ô-lông",e:"🎻",ph:"V for violin",fx:"Vvv violin! La la la!"},{c:"W",en:"water",vi:"nước",e:"💧",ph:"W for water",fx:"Wuh wuh water! Splash splash!"},{c:"X",en:"fox",vi:"con cáo",e:"🦊",ph:"X, like in fox",fx:"Ks ks fox! Fox ends with x!"},{c:"Y",en:"yo-yo",vi:"con quay yo-yo",e:"🪀",ph:"Y for yo-yo",fx:"Yuh yuh yo-yo! Up and down!"},{c:"Z",en:"zebra",vi:"ngựa vằn",e:"🦓",ph:"Z for zebra",fx:"Zzz zebra! Zoom zoom!"}],nt=[{en:"apple",vi:"quả táo",e:"🍎"},{en:"ball",vi:"quả bóng",e:"⚽"},{en:"cup",vi:"cái cốc",e:"☕"},{en:"banana",vi:"quả chuối",e:"🍌"},{en:"bread",vi:"bánh mì",e:"🍞"},{en:"cake",vi:"bánh ngọt",e:"🍰"},{en:"milk",vi:"hộp sữa",e:"🥛"},{en:"strawberry",vi:"quả dâu tây",e:"🍓"}],jt=[{en:"cup",vi:"cái cốc",e:"☕"},{en:"banana",vi:"quả chuối",e:"🍌"},{en:"bread",vi:"bánh mì",e:"🍞"},{en:"cake",vi:"bánh ngọt",e:"🍰"},{en:"milk",vi:"sữa",e:"🥛"},{en:"bird",vi:"con chim",e:"🐦"},{en:"duck",vi:"con vịt",e:"🦆"},{en:"car",vi:"ô tô",e:"🚗"},{en:"book",vi:"quyển sách",e:"📘"},{en:"house",vi:"ngôi nhà",e:"🏠"},{en:"flower",vi:"bông hoa",e:"🌸"},{en:"star",vi:"ngôi sao",e:"⭐"},{en:"frog",vi:"con ếch",e:"🐸"},{en:"bear",vi:"con gấu",e:"🐻"}],fe=(()=>{const e=new Set,t=[];for(const n of[...ae,...jt]){const s=n.en.toLowerCase();e.has(s)||(e.add(s),t.push({en:n.en,vi:n.vi,e:n.e}))}return t})(),qt=[{en:"library",vi:"thư viện"},{en:"elephant",vi:"con voi"},{en:"beautiful",vi:"xinh đẹp"},{en:"mountain",vi:"ngọn núi"},{en:"kitchen",vi:"nhà bếp"},{en:"hospital",vi:"bệnh viện"},{en:"weather",vi:"thời tiết"},{en:"breakfast",vi:"bữa sáng"},{en:"holiday",vi:"kỳ nghỉ"},{en:"neighbor",vi:"hàng xóm"},{en:"dangerous",vi:"nguy hiểm"},{en:"important",vi:"quan trọng"},{en:"adventure",vi:"cuộc phiêu lưu"},{en:"knowledge",vi:"kiến thức"},{en:"vegetable",vi:"rau củ"},{en:"strange",vi:"kỳ lạ"},{en:"science",vi:"khoa học"},{en:"planet",vi:"hành tinh"},{en:"bridge",vi:"cây cầu"},{en:"journey",vi:"hành trình"},{en:"recycle",vi:"tái chế"},{en:"friendly",vi:"thân thiện"},{en:"curious",vi:"tò mò"},{en:"universe",vi:"vũ trụ"}],qe=[{en:"red",vi:"đỏ",hex:"#ef4444",stroke:"#b91c1c"},{en:"blue",vi:"xanh dương",hex:"#3b82f6",stroke:"#1d4ed8"},{en:"yellow",vi:"vàng",hex:"#facc15",stroke:"#ca8a04"},{en:"green",vi:"xanh lá",hex:"#22c55e",stroke:"#15803d"},{en:"purple",vi:"tím",hex:"#a855f7",stroke:"#7e22ce"},{en:"orange",vi:"cam",hex:"#f97316",stroke:"#c2410c"},{en:"pink",vi:"hồng",hex:"#f472b6",stroke:"#be185d"},{en:"brown",vi:"nâu",hex:"#925c36",stroke:"#5c381f"}],Ee=[{en:"circle",vi:"hình tròn",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="#ef4444" stroke="#b91c1c" stroke-width="5"/></svg>'},{en:"square",vi:"hình vuông",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><rect x="16" y="16" width="68" height="68" rx="10" fill="#3b82f6" stroke="#1d4ed8" stroke-width="5"/></svg>'},{en:"triangle",vi:"hình tam giác",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,14 88,84 12,84" stroke-linejoin="round" fill="#22c55e" stroke="#15803d" stroke-width="5"/></svg>'},{en:"star",vi:"ngôi sao",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,10 61,36 90,38 68,57 75,86 50,70 25,86 32,57 10,38 39,36" stroke-linejoin="round" fill="#facc15" stroke="#ca8a04" stroke-width="5"/></svg>'},{en:"heart",vi:"trái tim",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 85 C20 65 10 46 10 31 C10 18 20 10 32 10 C40 10 46 15 50 22 C54 15 60 10 68 10 C80 10 90 18 90 31 C90 46 80 65 50 85 Z" fill="#f472b6" stroke="#be185d" stroke-width="5"/></svg>'},{en:"diamond",vi:"hình thoi",svg:'<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,10 86,50 50,90 14,50" stroke-linejoin="round" fill="#a855f7" stroke="#7e22ce" stroke-width="5"/></svg>'}],Et=[{id:"cat",e:"🐱",en:"cat",vi:"con mèo"},{id:"dog",e:"🐶",en:"dog",vi:"con chó"},{id:"rabbit",e:"🐰",en:"rabbit",vi:"con thỏ"},{id:"lion",e:"🦁",en:"lion",vi:"sư tử"},{id:"frog",e:"🐸",en:"frog",vi:"con ếch"},{id:"duck",e:"🦆",en:"duck",vi:"con vịt"},{id:"apple",e:"🍎",en:"apple",vi:"quả táo"},{id:"banana",e:"🍌",en:"banana",vi:"quả chuối"},{id:"sun",e:"☀️",en:"sun",vi:"mặt trời"},{id:"moon",e:"🌙",en:"moon",vi:"mặt trăng"},{id:"car",e:"🚗",en:"car",vi:"ô tô"},{id:"flower",e:"🌸",en:"flower",vi:"bông hoa"}],Ot=[["Hooray!","Hoan hô!"],["Yay!","Hoan hô bé!"],["Wow!","Giỏi quá!"],["Super!","Tuyệt vời!"],["Awesome!","Siêu quá!"],["Great job!","Bé giỏi ghê!"],["You did it!","Làm được rồi!"]],pe=[{id:"bear",emoji:"🐻",label:"Gấu con"},{id:"rabbit",emoji:"🐰",label:"Thỏ trắng"},{id:"cat",emoji:"🐱",label:"Mèo con"},{id:"dog",emoji:"🐶",label:"Cún con"},{id:"fox",emoji:"🦊",label:"Cáo nhỏ"},{id:"panda",emoji:"🐼",label:"Gấu trúc"}],Be=[{id:0,emoji:"🧸",title:"2–3 tuổi",subtitle:"Chữ cái & từ đầu tiên",color:"#ff9f43",games:["learn","find","picnic"]},{id:1,emoji:"🎈",title:"3–4 tuổi",subtitle:"Số đếm, màu sắc, hình dạng, trí nhớ",color:"#ee5253",games:["count","color","shape","memory1"]},{id:2,emoji:"🎒",title:"5–6 tuổi",subtitle:"Ghép chữ, từ vựng, cộng trừ, trí nhớ",color:"#10ac84",games:["spell","wordpic","add10","memory2"]},{id:3,emoji:"🚀",title:"7–8 tuổi",subtitle:"Toán vui, dãy số, ghép từ, nghĩa từ",color:"#2e86de",games:["math2","pat1","spell2","mean1"]},{id:4,emoji:"🔭",title:"9–11 tuổi",subtitle:"Toán nhanh, quy luật khó, từ nâng cao",color:"#8854d0",games:["math3","pat2","mean2"]}],dt={learn:{emoji:"🔤",title:"Học chữ cái",skill:"Chữ cái"},find:{emoji:"🔍",title:"Tìm chữ cái",skill:"Chữ cái"},picnic:{emoji:"🧺",title:"Gấu đi picnic",skill:"Từ đầu tiên"},count:{emoji:"🔢",title:"Đếm số",skill:"Số học"},color:{emoji:"🎨",title:"Màu sắc",skill:"Nhận biết"},shape:{emoji:"🔷",title:"Hình dạng",skill:"Nhận biết"},memory1:{emoji:"🃏",title:"Lật thẻ trí nhớ",skill:"Trí nhớ"},spell:{emoji:"🔠",title:"Ghép chữ cơ bản",skill:"Đánh vần"},wordpic:{emoji:"🖼️",title:"Đây là gì?",skill:"Từ vựng"},add10:{emoji:"➕",title:"Cộng trừ trong 10",skill:"Toán học"},memory2:{emoji:"🧠",title:"Siêu trí nhớ",skill:"Trí nhớ"},math2:{emoji:"🧮",title:"Toán vui",skill:"Toán học"},pat1:{emoji:"🔮",title:"Dãy số bí ẩn",skill:"Tư duy"},spell2:{emoji:"✍️",title:"Ghép từ nâng cao",skill:"Đánh vần"},mean1:{emoji:"📖",title:"Nghĩa của từ",skill:"Từ vựng"},math3:{emoji:"⚡",title:"Toán nhanh",skill:"Toán học"},pat2:{emoji:"🧩",title:"Quy luật khó",skill:"Tư duy"},mean2:{emoji:"📚",title:"Từ vựng nâng cao",skill:"Từ vựng"}},ue=[{id:"welcome_bear",emoji:"🧸",en:"Teddy Bear",vi:"Gấu bông chào bé",rule:"Quà tặng làm quen",check:()=>!0},{id:"first_game",emoji:"🌟",en:"Rising Star",vi:"Ngôi sao đầu tiên",rule:"Hoàn thành 1 trò chơi bất kỳ",check:e=>e.gamesPlayed>=1},{id:"stars_10",emoji:"🍎",en:"Sweet Apple",vi:"Táo đỏ chăm ngoan",rule:"Đạt 10 ngôi sao",check:e=>e.stars>=10},{id:"stars_25",emoji:"🦋",en:"Butterfly",vi:"Bướm xinh bay cao",rule:"Đạt 25 ngôi sao",check:e=>e.stars>=25},{id:"stars_50",emoji:"🌈",en:"Rainbow",vi:"Cầu vồng rực rỡ",rule:"Đạt 50 ngôi sao",check:e=>e.stars>=50},{id:"stars_100",emoji:"🚀",en:"Space Rocket",vi:"Tên lửa siêu sao",rule:"Đạt 100 ngôi sao",check:e=>e.stars>=100},{id:"stars_200",emoji:"👑",en:"Golden Crown",vi:"Vương miện học giỏi",rule:"Đạt 200 ngôi sao",check:e=>e.stars>=200},{id:"perfect_1",emoji:"💯",en:"Perfect Score",vi:"Điểm tuyệt đối",rule:"Đạt 3 sao hoàn hảo trong 1 ván",check:e=>Object.values(e.gameStats||{}).some(t=>t.bestStars>=3)},{id:"perfect_5",emoji:"🏆",en:"Champion Trophy",vi:"Cúp vô địch",rule:"Đạt 3 sao ở 5 trò chơi khác nhau",check:e=>Object.values(e.gameStats||{}).filter(t=>t.bestStars>=3).length>=5},{id:"explorer_3",emoji:"🧭",en:"Explorer",vi:"Nhà thám hiểm nhí",rule:"Thử 3 trò chơi khác nhau",check:e=>Object.keys(e.gameStats||{}).length>=3},{id:"explorer_8",emoji:"🗺️",en:"Adventurer",vi:"Chinh phục bản đồ",rule:"Thử 8 trò chơi khác nhau",check:e=>Object.keys(e.gameStats||{}).length>=8},{id:"abc_fan",emoji:"🔤",en:"Alphabet Friend",vi:"Bạn của chữ cái",rule:"Hoàn thành Học chữ hoặc Tìm chữ cái",check:e=>!!(e.gameStats?.learn?.plays||e.gameStats?.find?.plays)},{id:"picnic_chef",emoji:"🧺",en:"Picnic Basket",vi:"Chuyên gia picnic",rule:"Hoàn thành Gấu đi picnic",check:e=>!!e.gameStats?.picnic?.plays},{id:"color_artist",emoji:"🎨",en:"Little Artist",vi:"Họa sĩ nhí",rule:"Hoàn thành Màu sắc hoặc Hình dạng",check:e=>!!(e.gameStats?.color?.plays||e.gameStats?.shape?.plays)},{id:"memory_owl",emoji:"🦉",en:"Wise Owl",vi:"Cú mèo siêu trí nhớ",rule:"Hoàn thành Lật thẻ trí nhớ",check:e=>!!(e.gameStats?.memory1?.plays||e.gameStats?.memory2?.plays)},{id:"spell_bee",emoji:"🐝",en:"Spelling Bee",vi:"Ong chăm đánh vần",rule:"Hoàn thành Ghép chữ",check:e=>!!(e.gameStats?.spell?.plays||e.gameStats?.spell2?.plays)},{id:"math_wizard",emoji:"🧙",en:"Math Wizard",vi:"Phù thủy toán học",rule:"Hoàn thành 1 trò Toán học",check:e=>!!(e.gameStats?.add10?.plays||e.gameStats?.math2?.plays||e.gameStats?.math3?.plays)},{id:"vocab_book",emoji:"📚",en:"Word Master",vi:"Kho từ vựng",rule:"Hoàn thành trò Từ vựng",check:e=>!!(e.gameStats?.wordpic?.plays||e.gameStats?.mean1?.plays||e.gameStats?.mean2?.plays)},{id:"streak_3",emoji:"🔥",en:"3-Day Streak",vi:"Chăm học 3 ngày liền",rule:"Học 3 ngày liên tiếp",check:e=>(e.streakDays||1)>=3},{id:"games_15",emoji:"🦄",en:"Magic Unicorn",vi:"Kỳ lân diệu kỳ",rule:"Hoàn thành tổng cộng 15 ván chơi",check:e=>(e.gamesPlayed||0)>=15}];function Se(e){const t=new Set(e.unlockedStickers||["welcome_bear"]),n=[];for(const s of ue)!t.has(s.id)&&s.check(e)&&(t.add(s.id),n.push(s));return e.unlockedStickers=Array.from(t),n}const it="behocchoi_v2";function ht(){const e=new Date,t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),s=String(e.getDate()).padStart(2,"0");return`${t}-${n}-${s}`}function Bt(e,t){if(!e||!t)return 0;const n=new Date(`${e}T00:00:00`),s=new Date(`${t}T00:00:00`);return Math.round((s-n)/864e5)}function ut(e,t,n="bear",s=0){return{id:e,name:(t||"Bé Gấu").trim().slice(0,18),avatar:n,preferredAge:null,stars:s,gamesPlayed:0,totalCorrectFirst:0,totalQuestions:0,gameStats:{},unlockedStickers:["welcome_bear"],hasUnseenSticker:!1,streakDays:1,lastPlayDate:ht(),playSeconds:0}}function ve(){let e=0;try{e=Math.max(0,parseInt(localStorage.getItem("stars")||"0",10)||0)}catch{e=0}const t=ut("p1","Bé Gấu","bear",e);return Se(t),{version:2,activeProfileId:"p1",profiles:[t],settings:{sfx:!0,tts:!0,speechRate:.9,haptics:!0,theme:"auto",timerLimitMinutes:0,timerElapsedMs:0,timerLocked:!1}}}class Ut{constructor(){this.state=this.load(),this.listeners=new Set,this.touchStreak()}load(){try{const t=localStorage.getItem(it);if(!t)return ve();const n=JSON.parse(t);if(!n||!Array.isArray(n.profiles)||n.profiles.length===0)return ve();const s=ve();return n.settings={...s.settings,...n.settings||{}},n.profiles.some(i=>i.id===n.activeProfileId)||(n.activeProfileId=n.profiles[0].id),n}catch{return ve()}}save(){try{localStorage.setItem(it,JSON.stringify(this.state))}catch{}this.listeners.forEach(t=>t(this.state))}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}get settings(){return this.state.settings}get profiles(){return this.state.profiles}get activeProfile(){return this.state.profiles.find(t=>t.id===this.state.activeProfileId)||this.state.profiles[0]}touchStreak(){const t=this.activeProfile,n=ht();if(!t.lastPlayDate){t.lastPlayDate=n,t.streakDays=1,this.save();return}const s=Bt(t.lastPlayDate,n);s===1?(t.streakDays=(t.streakDays||1)+1,t.lastPlayDate=n,Se(t).length&&(t.hasUnseenSticker=!0),this.save()):s>1&&(t.streakDays=1,t.lastPlayDate=n,this.save())}setActiveProfile(t){this.state.profiles.some(n=>n.id===t)&&(this.state.activeProfileId=t,this.touchStreak(),this.save())}addProfile(t,n="rabbit"){if(this.state.profiles.length>=4)return null;const s="p_"+Date.now().toString(36),i=ut(s,t||`Bé ${this.state.profiles.length+1}`,n,0);return this.state.profiles.push(i),this.state.activeProfileId=s,this.save(),i}updateProfile(t,n){const s=this.state.profiles.find(i=>i.id===t);s&&(typeof n.name=="string"&&n.name.trim()&&(s.name=n.name.trim().slice(0,18)),typeof n.avatar=="string"&&(s.avatar=n.avatar),n.preferredAge!==void 0&&(s.preferredAge=n.preferredAge),this.save())}deleteProfile(t){return this.state.profiles.length<=1?!1:(this.state.profiles=this.state.profiles.filter(n=>n.id!==t),this.state.activeProfileId===t&&(this.state.activeProfileId=this.state.profiles[0].id),this.save(),!0)}addStar(t=1){const n=this.activeProfile;n.stars=(n.stars||0)+t;const s=Se(n);return s.length&&(n.hasUnseenSticker=!0),this.save(),s}recordGameResult(t,{correctFirst:n,total:s}){const i=this.activeProfile;i.gamesPlayed=(i.gamesPlayed||0)+1,i.totalCorrectFirst=(i.totalCorrectFirst||0)+n,i.totalQuestions=(i.totalQuestions||0)+s;const r=s>0?n/s:1,c=r>=.99?3:r>=.7?2:1;i.gameStats||(i.gameStats={});const u=i.gameStats[t]||{plays:0,bestStars:0,totalCorrect:0,totalQuestions:0};u.plays+=1,u.bestStars=Math.max(u.bestStars,c),u.totalCorrect+=n,u.totalQuestions+=s,i.gameStats[t]=u;const v=Se(i);return v.length&&(i.hasUnseenSticker=!0),this.save(),{earnedStars:c,newlyUnlocked:v}}markStickersSeen(){const t=this.activeProfile;t.hasUnseenSticker&&(t.hasUnseenSticker=!1,this.save())}resetActiveProfileProgress(){const t=this.activeProfile;t.stars=0,t.gamesPlayed=0,t.totalCorrectFirst=0,t.totalQuestions=0,t.gameStats={},t.unlockedStickers=["welcome_bear"],t.hasUnseenSticker=!1,t.playSeconds=0,this.save()}updateSettings(t){this.state.settings={...this.state.settings,...t},this.save()}setTimerLimit(t){this.state.settings.timerLimitMinutes=t,this.state.settings.timerElapsedMs=0,this.state.settings.timerLocked=!1,this.save()}addActivePlayTime(t){if(t<=0)return!1;const n=this.activeProfile;n.playSeconds=(n.playSeconds||0)+t/1e3;const s=this.state.settings.timerLimitMinutes||0;return s>0&&!this.state.settings.timerLocked&&(this.state.settings.timerElapsedMs=(this.state.settings.timerElapsedMs||0)+t,this.state.settings.timerElapsedMs>=s*6e4)?(this.state.settings.timerLocked=!0,this.save(),!0):(this.save(),!1)}getRemainingTimerMs(){const t=this.state.settings.timerLimitMinutes||0;return t<=0?null:Math.max(0,t*6e4-(this.state.settings.timerElapsedMs||0))}}const m=new Ut;var Ue;(function(e){e[e.Flush=0]="Flush",e[e.Add=1]="Add"})(Ue||(Ue={}));const me=ee("TextToSpeech",{web:()=>Te(()=>import("./web-wzJRF4fG.js"),[],import.meta.url).then(e=>new e.TextToSpeechWeb)}),ce=J.isNativePlatform();let ie=null,Y=0,$e={},he=null;function pt(){try{if(!ie){const e=window.AudioContext||window.webkitAudioContext;e&&(ie=new e)}ie&&ie.state==="suspended"&&ie.resume().catch(()=>{})}catch{}return ie}function Rt(){const e=()=>{pt(),window.removeEventListener("pointerdown",e),window.removeEventListener("touchstart",e)};window.addEventListener("pointerdown",e,{passive:!0}),window.addEventListener("touchstart",e,{passive:!0})}function K(e,t,n,s="sine",i=.16){if(!m.settings.sfx)return;const r=pt();if(r)try{const c=r.createOscillator(),u=r.createGain(),v=r.currentTime+t;c.type=s,c.frequency.setValueAtTime(e,v),u.gain.setValueAtTime(1e-4,v),u.gain.linearRampToValueAtTime(i,v+.018),u.gain.exponentialRampToValueAtTime(.001,v+n),c.connect(u),u.connect(r.destination),c.start(v),c.stop(v+n+.04)}catch{}}function S(e){m.settings.sfx&&(e==="pop"?(K(880,0,.07,"sine",.14),K(1320,.045,.08,"sine",.14)):e==="flip"?(K(660,0,.06,"triangle",.12),K(990,.04,.07,"triangle",.12)):e==="good"?[523,659,784,1047,1319].forEach((t,n)=>K(t,n*.07,.19,"triangle",.15)):e==="bad"?(K(330,0,.14,"sine",.11),K(262,.13,.2,"sine",.11)):e==="sticker"?[587,740,880,1175,1480].forEach((t,n)=>K(t,n*.08,.22,"sine",.15)):e==="win"&&[523,659,784,659,784,1047,988,1047,1319].forEach((t,n)=>K(t,n*.095,.24,"triangle",.13)))}async function Ht(e){if(ce)try{if(!he){const n=(await me.getSupportedVoices())?.voices||[];he={};const s=(i,r)=>{const c=n.map((v,x)=>({v,idx:x})).filter(({v})=>(v.lang||"").replace("_","-").toLowerCase().startsWith(i));return c.length?(c.find(({v})=>r.test(v.name||""))||c[0]).idx:void 0};he.en=s("en",/samantha|ava|allison|nicky|karen|siri/i),he.vi=s("vi",/linh|mai|siri/i)}return he[e.slice(0,2)]}catch{return}}function It(e){const t=e.slice(0,2);if($e[t]!==void 0)return $e[t];let n=null;try{const s=window.speechSynthesis.getVoices().filter(i=>(i.lang||"").replace("_","-").toLowerCase().startsWith(t));n=s.find(i=>/female|samantha|zira|aria|jenny|google|linh|mai|an/i.test(i.name))||s[0]||null}catch{n=null}return n&&($e[t]=n),n}if(!ce&&typeof window<"u"&&"speechSynthesis"in window)try{window.speechSynthesis.onvoiceschanged=()=>{$e={}}}catch{}function _(){if(Y++,ce)me.stop().catch(()=>{});else if(typeof window<"u"&&"speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}function Re(e,t,n){return new Promise(s=>{if(n!==Y){s();return}if(!m.settings.tts||!e){setTimeout(s,260);return}const i=m.settings.speechRate||.9,r=Math.min(6500,Math.max(2200,e.length*145));let c=!1;const u=()=>{c||(c=!0,clearTimeout(v),s())},v=setTimeout(u,r);if(ce){Ht(t).then(x=>{if(n!==Y){u();return}const k={text:e,lang:t,rate:i,pitch:t.startsWith("vi")?1.08:1.15,volume:1,category:"playback",queueStrategy:Ue.Flush};return x!==void 0&&(k.voice=x),me.speak(k)}).then(u).catch(u);return}if(typeof window>"u"||!("speechSynthesis"in window)){clearTimeout(v),setTimeout(s,350);return}setTimeout(()=>{if(n!==Y){u();return}try{const x=new SpeechSynthesisUtterance(e);x.lang=t,x.rate=i,x.pitch=t.startsWith("vi")?1.1:1.2;const k=It(t);k&&(x.voice=k),x.onend=u,x.onerror=u,window.speechSynthesis.speak(x)}catch{u()}},45)})}function st(e,t="en-US"){const n=++Y;if(ce)me.stop().catch(()=>{}).finally(()=>{n===Y&&Re(e,t,n)});else{try{window.speechSynthesis?.cancel()}catch{}Re(e,t,n)}}function O(e,t){const n=++Y;if(ce)me.stop().catch(()=>{});else try{window.speechSynthesis?.cancel()}catch{}(async()=>{for(const[s,i]of e){if(n!==Y)return;await Re(s,i,n)}n===Y&&typeof t=="function"&&t()})()}var He;(function(e){e.Heavy="HEAVY",e.Medium="MEDIUM",e.Light="LIGHT"})(He||(He={}));var Le;(function(e){e.Success="SUCCESS",e.Warning="WARNING",e.Error="ERROR"})(Le||(Le={}));const Ge=ee("Haptics",{web:()=>Te(()=>import("./web-Cbv85TvX.js"),[],import.meta.url).then(e=>new e.HapticsWeb)}),_t=J.isNativePlatform();function Ne(){return _t&&m.settings.haptics}async function P(){if(Ne())try{await Ge.impact({style:He.Light})}catch{}}async function z(){if(Ne())try{await Ge.notification({type:Le.Success})}catch{}}async function Ve(){if(Ne())try{await Ge.notification({type:Le.Warning})}catch{}}function X(e="happy",t="md"){const n=t==="sm"?"bear sm":t==="lg"?"bear lg":"bear";let s=`
    <circle cx="55" cy="68" r="6.5" fill="#3a2a1e"/>
    <circle cx="95" cy="68" r="6.5" fill="#3a2a1e"/>
    <circle cx="57" cy="66" r="2.2" fill="#fff"/>
    <circle cx="97" cy="66" r="2.2" fill="#fff"/>
  `,i='<path d="M64 98 q11 10 22 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>',r=`
    <ellipse cx="43" cy="84" rx="7" ry="4.5" fill="#f58b7c" opacity="0.55"/>
    <ellipse cx="107" cy="84" rx="7" ry="4.5" fill="#f58b7c" opacity="0.55"/>
  `,c="";return e==="cheer"?(s=`
      <path d="M47 68 q8 -10 16 0" stroke="#3a2a1e" stroke-width="4.2" fill="none" stroke-linecap="round"/>
      <path d="M87 68 q8 -10 16 0" stroke="#3a2a1e" stroke-width="4.2" fill="none" stroke-linecap="round"/>
    `,i='<path d="M62 96 q13 15 26 0 Z" fill="#e8503a" stroke="#3a2a1e" stroke-width="3" stroke-linejoin="round"/>',c=`
      <text x="12" y="34" font-size="18">✨</text>
      <text x="122" y="34" font-size="18">✨</text>
    `):e==="think"?i='<path d="M67 101 q8 -4 16 0" stroke="#3a2a1e" stroke-width="3.6" fill="none" stroke-linecap="round"/>':e==="sleep"&&(s=`
      <path d="M47 70 q8 7 16 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>
      <path d="M87 70 q8 7 16 0" stroke="#3a2a1e" stroke-width="3.8" fill="none" stroke-linecap="round"/>
    `,i='<circle cx="75" cy="100" r="4" fill="#3a2a1e" opacity="0.7"/>',c='<text x="114" y="28" font-size="18" font-weight="800" fill="#ffd24a">Zzz</text>'),`
    <svg class="${n}" data-bear="1" viewBox="0 0 150 150" role="img" aria-label="Chú gấu thân thiện">
      <circle cx="38" cy="36" r="21" fill="#b9783f"/>
      <circle cx="112" cy="36" r="21" fill="#b9783f"/>
      <circle cx="38" cy="36" r="11" fill="#ecc092"/>
      <circle cx="112" cy="36" r="11" fill="#ecc092"/>
      <circle cx="75" cy="79" r="53" fill="#b9783f"/>
      <ellipse cx="75" cy="95" rx="26" ry="20" fill="#ecc092"/>
      ${r}
      ${s}
      <ellipse cx="75" cy="86" rx="8.5" ry="6.2" fill="#3a2a1e"/>
      <ellipse cx="73" cy="84" rx="2.2" ry="1.4" fill="#fff" opacity="0.6"/>
      ${i}
      ${c}
    </svg>
  `}function Q(e,t){const n=e.querySelector('[data-bear="1"]');n&&(n.classList.remove("dance","tilt"),n.getBoundingClientRect(),n.classList.add(t))}function Dt(e,t){_(),m.markStickersSeen();const n=m.activeProfile,s=new Set(n.unlockedStickers||["welcome_bear"]),i=ue.filter(r=>s.has(r.id)).length;e.innerHTML=`
    <section class="sticker-screen">
      <div class="sticker-hero">
        ${X("cheer","sm")}
        <div class="say">
          <div class="en">Sticker Book!</div>
          <div class="vi">Sổ Sticker của ${be(n.name)} (${i}/${ue.length})</div>
        </div>
      </div>

      <div class="summary-strip">
        <div class="stat-chip"><strong>⭐ ${n.stars||0}</strong><span>Ngôi sao</span></div>
        <div class="stat-chip"><strong>🎮 ${n.gamesPlayed||0}</strong><span>Ván đã chơi</span></div>
        <div class="stat-chip"><strong>🔥 ${n.streakDays||1}</strong><span>Ngày liên tiếp</span></div>
      </div>

      <div class="sticker-grid" id="sticker-grid">
        ${ue.map(r=>{const c=s.has(r.id);return`
            <button class="sticker-card ${c?"unlocked":"locked"}" data-sid="${r.id}" aria-label="${be(r.vi)}">
              <div class="sticker-emoji">${c?r.emoji:"🔒"}</div>
              <div class="sticker-name">${c?be(r.vi):"Chưa mở"}</div>
              <div class="sticker-rule">${be(c?r.en:r.rule)}</div>
            </button>
          `}).join("")}
      </div>

      <button class="big alt" id="sticker-back">🏠 Quay lại chơi</button>
    </section>
  `,e.querySelectorAll(".sticker-card").forEach(r=>{r.addEventListener("click",()=>{const c=ue.find(u=>u.id===r.dataset.sid);c&&(P(),s.has(c.id)?(S("sticker"),r.classList.remove("pop-anim"),r.getBoundingClientRect(),r.classList.add("pop-anim"),O([[c.en+"!","en-US"],[c.vi,"vi-VN"]])):(S("pop"),O([[c.rule,"vi-VN"]])))})}),e.querySelector("#sticker-back").addEventListener("click",()=>{S("pop"),P(),t()})}function be(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}const Gt="20/12/2026",Nt=`
  <div class="privacy-doc">
    <h4>Tiếng Việt</h4>
    <p><strong>Cập nhật lần cuối:</strong> ${Gt}</p>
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
`;function at(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Vt(){const e=Math.floor(Math.random()*3);if(e===0){const s=6+Math.floor(Math.random()*4),i=4+Math.floor(Math.random()*5);return{text:`${s} × ${i} = ?`,answer:s*i}}if(e===1){const s=15+Math.floor(Math.random()*14),i=12+Math.floor(Math.random()*13);return{text:`${s} + ${i} = ?`,answer:s+i}}const t=32+Math.floor(Math.random()*18),n=13+Math.floor(Math.random()*12);return{text:`${t} − ${n} = ?`,answer:t-n}}function rt(e){if(e===null)return"Không giới hạn";const t=Math.ceil(e/1e3),n=Math.floor(t/60),s=t%60;return`${n} phút ${String(s).padStart(2,"0")} giây`}function Wt({overlayEl:e,onThemeChange:t,onProfileSwitched:n,onUnlocked:s}){let i="profiles",r=null;function c(){r&&(clearInterval(r),r=null)}function u(){if(c(),m.settings.timerLocked){b();return}e.hidden=!0,e.innerHTML=""}function v(p){_(),c();const $=Vt();let w="";e.hidden=!1,e.innerHTML=`
      <div class="modal-box gate-box">
        <div class="modal-head">
          <h2>🔒 Cổng phụ huynh</h2>
          ${m.settings.timerLocked?"":'<button class="close-x" id="gate-close" aria-label="Đóng">✕</button>'}
        </div>
        <p class="muted">Vui lòng trả lời phép tính dành cho người lớn để tiếp tục:</p>
        <div class="gate-question">${$.text}</div>
        <div class="gate-display" id="gate-val" aria-live="polite">_</div>
        <div class="gate-msg" id="gate-err" aria-live="assertive"></div>
        <div class="numpad">
          ${[1,2,3,4,5,6,7,8,9,"C",0,"OK"].map(f=>`<button class="pad-btn ${f==="OK"?"ok":f==="C"?"clear":""}" data-k="${f}">${f}</button>`).join("")}
        </div>
      </div>
    `;const T=e.querySelector("#gate-val"),M=e.querySelector("#gate-err"),E=e.querySelector("#gate-close");E&&E.addEventListener("click",()=>{S("pop"),u()});const j=()=>{parseInt(w,10)===$.answer?(z(),S("pop"),p()):(Ve(),S("bad"),w="",T.textContent="_",M.textContent="Chưa đúng, ba mẹ thử lại nhé!")};e.querySelectorAll(".pad-btn").forEach(f=>{f.addEventListener("click",()=>{const a=f.dataset.k;P(),M.textContent="",a==="C"?(w=w.slice(0,-1),T.textContent=w||"_"):a==="OK"?j():w.length<3&&(w+=a,T.textContent=w)})})}function x(){c(),e.hidden=!1,k()}function k(){c();const p=m.activeProfile,$=m.settings,w=p.totalQuestions>0?Math.round(p.totalCorrectFirst/p.totalQuestions*100):0,T=Math.max(1,Math.round((p.playSeconds||0)/60)),M={};Object.entries(p.gameStats||{}).forEach(([f,a])=>{const l=dt[f]?.skill||"Tổng hợp";M[l]||(M[l]={c:0,t:0,plays:0}),M[l].c+=a.totalCorrect||0,M[l].t+=a.totalQuestions||0,M[l].plays+=a.plays||0});const E=Object.entries(M).sort((f,a)=>a[1].plays-f[1].plays).slice(0,5);let j="";if(i==="profiles")j=`
        <div class="dash-section">
          <div class="profile-list">
            ${m.profiles.map(f=>{const a=pe.find(o=>o.id===f.avatar)||pe[0],l=f.id===p.id;return`
                  <div class="profile-row ${l?"active":""}">
                    <button class="profile-select" data-pid="${f.id}">
                      <span class="av">${a.emoji}</span>
                      <span class="p-info">
                        <strong>${at(f.name)}</strong>
                        <small>⭐ ${f.stars||0} · ${f.gamesPlayed||0} ván</small>
                      </span>
                      ${l?'<span class="pill-tag">Đang chọn</span>':""}
                    </button>
                    ${m.profiles.length>1?`<button class="mini-del" data-del="${f.id}" aria-label="Xóa hồ sơ">🗑️</button>`:""}
                  </div>
                `}).join("")}
          </div>

          ${m.profiles.length<4?`
            <div class="add-profile-box">
              <div class="field-row">
                <input id="new-name" type="text" maxlength="16" placeholder="Tên bé mới (vd: Bé Bông)..." />
                <button class="btn-sm primary" id="add-profile-btn">+ Thêm bé</button>
              </div>
              <div class="avatar-picker" id="av-picker">
                ${pe.map((f,a)=>`<button type="button" class="av-opt ${a===1?"selected":""}" data-av="${f.id}" title="${f.label}">${f.emoji}</button>`).join("")}
              </div>
            </div>
          `:'<p class="muted small">Đã đạt tối đa 4 hồ sơ bé.</p>'}

          <div class="stats-panel">
            <h3>📊 Tiến độ của ${at(p.name)}</h3>
            <div class="stats-mini-grid">
              <div><strong>${p.gamesPlayed||0}</strong><span>Ván hoàn thành</span></div>
              <div><strong>${w}%</strong><span>Đúng lần đầu</span></div>
              <div><strong>${T}p</strong><span>Thời gian học</span></div>
            </div>
            ${E.length?`<div class="skill-bars">
                    ${E.map(([f,a])=>{const l=a.t>0?Math.round(a.c/a.t*100):100;return`<div class="skill-row"><span>${f} (${a.plays} ván)</span><div class="bar"><i style="width:${l}%"></i></div><b>${l}%</b></div>`}).join("")}
                  </div>`:'<p class="muted small">Bé chơi xong ván đầu tiên sẽ hiện thống kê kỹ năng tại đây.</p>'}
            <button class="btn-sm danger-outline" id="reset-progress-btn">Đặt lại sao & tiến trình của bé này</button>
          </div>
        </div>
      `;else if(i==="timer"){const f=m.getRemainingTimerMs();j=`
        <div class="dash-section">
          <p class="muted">Bộ đếm chỉ tính <strong>thời gian bé đang mở ứng dụng</strong> (tự tạm dừng khi tắt màn hình). Thay đổi hẹn giờ không làm mất ván bé đang chơi.</p>
          <div class="timer-status-card">
            <span>Thời gian chơi còn lại</span>
            <strong id="timer-remaining">${rt(f)}</strong>
          </div>
          <div class="timer-grid">
            ${[5,10,15,30,0].map(a=>`<button class="timer-opt ${$.timerLimitMinutes===a&&!$.timerLocked?"active":""}" data-m="${a}">${a===0?"Không giới hạn":a+" phút"}</button>`).join("")}
          </div>
          ${$.timerLocked?'<button class="big" id="unlock-now">Mở khóa tiếp tục chơi (+10 phút)</button>':""}
        </div>
      `}else j=`
        <div class="dash-section">
          <div class="toggle-list">
            <label class="toggle-row">
              <span>🗣️ Giọng đọc (Tiếng Anh & Việt)</span>
              <input type="checkbox" id="set-tts" ${$.tts?"checked":""} />
            </label>
            <label class="toggle-row">
              <span>🎵 Âm thanh hiệu ứng</span>
              <input type="checkbox" id="set-sfx" ${$.sfx?"checked":""} />
            </label>
            <label class="toggle-row">
              <span>📳 Rung phản hồi (iPhone)</span>
              <input type="checkbox" id="set-haptics" ${$.haptics?"checked":""} />
            </label>
          </div>

          <div class="seg-group">
            <span>Tốc độ giọng đọc</span>
            <div class="seg-btns">
              <button class="seg-btn ${$.speechRate<=.8?"active":""}" data-rate="0.76">Chậm</button>
              <button class="seg-btn ${$.speechRate>.8?"active":""}" data-rate="0.9">Vừa</button>
            </div>
          </div>

          <div class="seg-group">
            <span>Giao diện Sáng / Tối</span>
            <div class="seg-btns">
              <button class="seg-btn ${$.theme==="auto"?"active":""}" data-theme="auto">Tự động</button>
              <button class="seg-btn ${$.theme==="light"?"active":""}" data-theme="light">Sáng</button>
              <button class="seg-btn ${$.theme==="dark"?"active":""}" data-theme="dark">Tối</button>
            </div>
          </div>

          <button class="btn-sm primary" id="share-app-btn" style="width:100%;padding:11px 14px">📤 Chia sẻ link cho phụ huynh khác</button>
          <p class="muted small center" id="share-app-msg" style="min-height:16px"></p>

          <details class="privacy-accordion">
            <summary>🛡️ Chính sách quyền riêng tư (Việt / English)</summary>
            ${Nt}
          </details>
          <p class="muted small center">Phiên bản 2.0.0 · 100% Ngoại tuyến · Không quảng cáo</p>
        </div>
      `;if(e.innerHTML=`
      <div class="modal-box dash-box">
        <div class="modal-head">
          <h2>👨‍👩‍👧 Góc phụ huynh</h2>
          <button class="close-x" id="dash-close" aria-label="Đóng">✕</button>
        </div>
        <div class="dash-tabs" role="tablist">
          <button class="tab-btn ${i==="profiles"?"active":""}" data-tab="profiles">👶 Hồ sơ</button>
          <button class="tab-btn ${i==="timer"?"active":""}" data-tab="timer">⏱️ Hẹn giờ</button>
          <button class="tab-btn ${i==="settings"?"active":""}" data-tab="settings">⚙️ Cài đặt</button>
        </div>
        <div class="dash-body">${j}</div>
      </div>
    `,e.querySelector("#dash-close").addEventListener("click",()=>{S("pop"),u()}),e.querySelectorAll(".tab-btn").forEach(f=>{f.addEventListener("click",()=>{P(),i=f.dataset.tab,k()})}),i==="profiles"){let f="rabbit";e.querySelectorAll(".av-opt").forEach(o=>{o.addEventListener("click",()=>{f=o.dataset.av,e.querySelectorAll(".av-opt").forEach(h=>h.classList.toggle("selected",h===o))})}),e.querySelectorAll(".profile-select").forEach(o=>{o.addEventListener("click",()=>{P(),S("pop"),m.setActiveProfile(o.dataset.pid),n(),k()})}),e.querySelectorAll("[data-del]").forEach(o=>{o.addEventListener("click",()=>{const h=m.profiles.find(d=>d.id===o.dataset.del);h&&(o.dataset.confirm==="1"?(m.deleteProfile(h.id),n(),k()):(o.dataset.confirm="1",o.textContent="Xóa?"))})});const a=e.querySelector("#add-profile-btn");a&&a.addEventListener("click",()=>{const h=(e.querySelector("#new-name")?.value||"").trim()||`Bé ${m.profiles.length+1}`;m.addProfile(h,f),z(),S("pop"),n(),k()});const l=e.querySelector("#reset-progress-btn");l&&l.addEventListener("click",()=>{l.dataset.confirm==="1"?(m.resetActiveProfileProgress(),z(),S("pop"),n(),k()):(l.dataset.confirm="1",l.textContent="Nhấn lần nữa để xác nhận xóa tiến trình")})}else if(i==="timer"){e.querySelectorAll(".timer-opt").forEach(a=>{a.addEventListener("click",()=>{const l=parseInt(a.dataset.m,10);m.setTimerLimit(l),z(),S("pop"),s(),k()})});const f=e.querySelector("#unlock-now");f&&f.addEventListener("click",()=>{m.setTimerLimit(10),z(),S("pop"),s(),u()}),r=setInterval(()=>{const a=e.querySelector("#timer-remaining");a&&(a.textContent=rt(m.getRemainingTimerMs()))},1e3)}else{e.querySelector("#set-tts").addEventListener("change",l=>{m.updateSettings({tts:l.target.checked})}),e.querySelector("#set-sfx").addEventListener("change",l=>{m.updateSettings({sfx:l.target.checked}),l.target.checked&&S("pop")}),e.querySelector("#set-haptics").addEventListener("change",l=>{m.updateSettings({haptics:l.target.checked}),l.target.checked&&P()}),e.querySelectorAll("[data-rate]").forEach(l=>{l.addEventListener("click",()=>{m.updateSettings({speechRate:parseFloat(l.dataset.rate)}),k()})}),e.querySelectorAll("[data-theme]").forEach(l=>{l.addEventListener("click",()=>{m.updateSettings({theme:l.dataset.theme}),t(),k()})});const f=e.querySelector("#share-app-btn"),a=e.querySelector("#share-app-msg");f&&f.addEventListener("click",()=>{const l="https://nck197.github.io/be-hoc-choi-cung-gau/app/";P(),S("pop"),navigator.share?navigator.share({title:"Bé học chơi cùng Gấu",text:"18 trò chơi học chữ cái, số, toán & tiếng Anh song ngữ miễn phí cho bé 2–11 tuổi!",url:l}).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText&&navigator.clipboard.writeText(l).then(()=>{a&&(a.textContent="✅ Đã sao chép link để dán vào Zalo / Messenger!")}).catch(()=>{})})}}function b(){_(),c(),e.hidden=!1,e.innerHTML=`
      <div class="modal-box lock-box">
        ${X("sleep","md")}
        <h2>🌙 Hết giờ chơi rồi!</h2>
        <p>Bé nghỉ mắt và uống nước nhé. Hẹn gặp lại bé sau!</p>
        <button class="big alt" id="lock-parent-btn">🔒 Phụ huynh mở khóa</button>
      </div>
    `,e.querySelector("#lock-parent-btn").addEventListener("click",()=>{i="timer",v(()=>x())})}return{openFromGear(){v(()=>x())},showTimeUpLock:b,isOpen(){return!e.hidden}}}const L=e=>Math.floor(Math.random()*e),Ce=e=>e[L(e.length)];function R(e){const t=[...e];for(let n=t.length-1;n>0;n--){const s=L(n+1);[t[n],t[s]]=[t[s],t[n]]}return t}function gt(e,t){const n=R([e,...t]);return{opts:n,answerIndex:n.indexOf(e)}}function se(e,t,n,s=2){const i=n(e),r=R(t.filter(u=>u!==e&&n(u)!==i)),c=[];for(const u of r){const v=n(u);if(c.includes(v)||c.push(v),c.length>=s)break}return gt(i,c)}function Oe(e,{min:t=0,max:n=1/0}={}){const s=e>=40?[1,-1,2,-2,5,-5,10,-10,12,-12]:[1,-1,2,-2,3,-3,10,-10],i=[];for(const c of R(s)){const u=e+c;if(u>=t&&u<=n&&u!==e&&!i.includes(u)&&(i.push(u),i.length>=2))break}let r=Math.max(t,e+1);for(;i.length<2;)r!==e&&!i.includes(r)&&i.push(r),r++;return gt(String(e),i.map(String))}function U(e){return e?e.charAt(0).toUpperCase()+e.slice(1):""}function mt(e,t){return`
    <div class="progress-dots" aria-label="Câu ${t+1} trên ${e}">
      ${Array.from({length:e},(n,s)=>`<span class="${s<t?"dot done":s===t?"dot cur":"dot"}"></span>`).join("")}
    </div>
  `}function Ie({viewEl:e,gameKey:t,title:n="Giỏi quá!",subtitle:s,emoji:i="🎉",correctFirst:r,total:c,onAgain:u,onMenu:v,onCelebrate:x}){_();const{earnedStars:k,newlyUnlocked:b}=m.recordGameResult(t,{correctFirst:r,total:c}),p=[1,2,3].map(w=>`<span class="res-star ${w<=k?"lit":""}">⭐</span>`).join(""),$=b.length?`
      <div class="unlock-banner">
        <div class="unlock-title">🎁 Bé vừa mở khóa Sticker mới!</div>
        <div class="unlock-items">
          ${b.map(w=>`<div class="unlock-chip"><span>${w.emoji}</span><b>${w.vi}</b></div>`).join("")}
        </div>
      </div>
    `:"";e.innerHTML=`
    <section class="complete-screen">
      <div class="complete-emo">${i}</div>
      ${X("cheer","md")}
      <div class="res-stars" aria-label="Đạt ${k} trên 3 sao">${p}</div>
      <div class="say">
        <div class="en">${n}</div>
        <div class="vi">${s}</div>
      </div>
      ${$}
      <div class="complete-actions">
        <button class="big" id="btn-again">🔄 Chơi lại</button>
        <button class="big alt" id="btn-menu">🏠 Chọn trò khác</button>
      </div>
    </section>
  `,e.querySelector("#btn-again").addEventListener("click",()=>{S("pop"),P(),u()}),e.querySelector("#btn-menu").addEventListener("click",()=>{S("pop"),P(),v()}),Q(e,"dance"),S(b.length?"sticker":"win"),z(),typeof x=="function"&&x(),O([["Yay! You did it!","en-US"],["Bé giỏi quá!","vi-VN"]])}function V({viewEl:e,gameKey:t,rounds:n,buildRound:s,hintOnMiss:i=!0,showScore:r=!1,onAgain:c,onMenu:u,onCelebrate:v,onToast:x}){_();let k=0,b=0,p=null,$=!1,w=!1;function T(){p=s(k),$=!1,w=!1;const E=p.say||[[p.en,"en-US"]];e.innerHTML=`
      <section class="game-stage">
        ${mt(n,k)}
        <div class="stage-head">
          ${X("happy","sm")}
          <button class="say say-btn" id="say-box" aria-label="Nghe lại câu hỏi">
            <span class="say-replay" aria-hidden="true">🔊</span>
            <div class="en" id="en"></div>
            <div class="vi" id="vi"></div>
          </button>
        </div>
        ${p.vis?`<div class="vis">${p.vis}</div>`:""}
        <div id="choices" class="choices"></div>
      </section>
    `;const j=(a,l)=>{const o=e.querySelector("#en"),h=e.querySelector("#vi");o&&(o.textContent=a),h&&(h.textContent=l)};j(p.en,p.vi),e.querySelector("#say-box").addEventListener("click",()=>{w||(P(),S("pop"),O(E))});const f=e.querySelector("#choices");p.opts.forEach((a,l)=>{const o=document.createElement("button");o.className="pick"+(p.txt?" txt":"")+(p.num?" num":"")+(p.svgOpt?" svg-opt":""),o.innerHTML=a,o.addEventListener("click",()=>M(l,o,j)),f.appendChild(o)}),O(E)}function M(E,j,f){if(!w)if(E===p.answerIndex){w=!0,$||b++,j.classList.add("correct"),Q(e,"dance"),z(),S("good");const a=m.addStar(1);a.length&&x&&x(`🎁 Mở khóa Sticker: ${a[0].emoji} ${a[0].vi}`);const l=Ce(Ot);f(`${l[0]} ${p.we}`,p.wv),O([[l[0],"en-US"],...p.win],()=>{k++,k<n?T():Ie({viewEl:e,gameKey:t,subtitle:r?`Bé trả lời đúng ngay lần đầu ${b}/${n} câu!`:"Bé hoàn thành xuất sắc rồi!",correctFirst:b,total:n,onAgain:c,onMenu:u,onCelebrate:v})})}else{$=!0,Ve(),S("bad"),Q(e,"tilt");const a=p.nm&&p.nm[p.opts[E]];if(f(a||"Try again!","Thử lại nhé!"),i){const l=e.querySelector("#choices")?.children[p.answerIndex];l&&l.classList.add("hint")}else j.disabled=!0;O(a?[[a,"en-US"],["Try again!","en-US"]]:[["Try again!","en-US"]])}}T()}function ye(e){return Ce([`Where is ${e}?`,`Can you find ${e}?`,`Touch ${e}!`,`Show me ${e}!`])}function ke(e,t,n){const s={};return e.forEach(i=>{s[t(i)]=n(i)}),s}function ot(e){return`<svg class="shape-svg" viewBox="0 0 100 100" aria-label="${e.vi}"><circle cx="50" cy="50" r="38" fill="${e.hex}" stroke="${e.stroke}" stroke-width="5"/><ellipse cx="38" cy="36" rx="10" ry="6" fill="#fff" opacity="0.35" transform="rotate(-25 38 36)"/></svg>`}function Ft({viewEl:e,onMenu:t,onCelebrate:n,onToast:s}){const i={viewEl:e,onMenu:t,onCelebrate:n,onToast:s};function r(){_();let a=0;const l=new Set;e.innerHTML=`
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
          <div class="grid" id="letter-grid"></div>
        </div>
      </section>
    `;const o=e.querySelector("#letter-grid");ae.forEach((d,g)=>{const y=document.createElement("button");y.className="lt",y.textContent=d.c,y.addEventListener("click",()=>h(g)),o.appendChild(y)});function h(d){a=d;const g=ae[d];l.has(d)||(l.add(d),l.size===5&&m.recordGameResult("learn",{correctFirst:5,total:5})),e.querySelector("#card").innerHTML=`
        <div class="L">${g.c} ${g.c.toLowerCase()}</div>
        <div class="E"><span class="b">${g.e}</span></div>
        <div class="en">${g.ph}</div>
        <div class="vi">${g.vi}</div>
      `,Array.from(o.children).forEach((y,A)=>{y.classList.toggle("on",A===d),y.classList.toggle("seen",l.has(A))}),P(),S("pop"),O([[`${g.c}!`,"en-US"],[g.fx,"en-US"],[g.vi,"vi-VN"]])}e.querySelector("#pv").addEventListener("click",()=>h((a+25)%26)),e.querySelector("#nx").addEventListener("click",()=>h((a+1)%26)),e.querySelector("#sp").addEventListener("click",()=>h(a)),e.querySelector("#card").addEventListener("click",()=>h(a)),h(0)}function c(){const a=R(ae).slice(0,5);V({...i,gameKey:"find",rounds:5,hintOnMiss:!0,onAgain:c,buildRound:l=>{const o=a[l],h=se(o,ae,d=>d.c);return{en:ye(`the letter ${o.c}`),vi:`Chữ ${o.c} đâu nhỉ?`,opts:h.opts,answerIndex:h.answerIndex,nm:ke(ae,d=>d.c,d=>d.c),win:[[o.fx,"en-US"],[o.vi,"vi-VN"]],we:`${o.c}  ${o.e}`,wv:`${o.ph} · ${o.vi}`}}})}function u(){const a=R(nt).slice(0,5);V({...i,gameKey:"picnic",rounds:5,hintOnMiss:!0,onAgain:u,buildRound:l=>{const o=a[l],h=se(o,a,d=>d.e);return{vis:`<div id="basket"><small>Giỏ picnic</small>${a.slice(0,l).map(d=>d.e).join(" ")||"🧺"}</div>`,en:ye(`the ${o.en}`),vi:`${U(o.vi)} đâu nhỉ?`,opts:h.opts,answerIndex:h.answerIndex,nm:ke(nt,d=>d.e,d=>d.en),win:[[`${o.en}!`,"en-US"],[o.vi,"vi-VN"]],we:`${o.en}!  ${o.e}`,wv:U(o.vi)}}})}function v(){V({...i,gameKey:"count",rounds:6,hintOnMiss:!0,onAgain:v,buildRound:()=>{const a=1+L(10),l=Ce(["🍎","⭐","🐟","🚗","🌸","🐶","🦋"]),o=Oe(a,{min:1,max:12});return{vis:`<div class="count-items">${(l+" ").repeat(a).trim()}</div>`,en:"How many?",vi:"Có mấy cái nhỉ?",say:[["How many? Let’s count!","en-US"]],opts:o.opts,answerIndex:o.answerIndex,num:!0,win:[[`${a}!`,"en-US"],[`có ${a}`,"vi-VN"]],we:`${a}!`,wv:`Có ${a}`}}})}function x(){const a=R(qe).slice(0,6);V({...i,gameKey:"color",rounds:6,hintOnMiss:!0,onAgain:x,buildRound:l=>{const o=a[l],h=se(o,qe,d=>ot(d));return{en:ye(`the ${o.en} one`),vi:`Màu ${o.vi} đâu nhỉ?`,opts:h.opts,answerIndex:h.answerIndex,svgOpt:!0,nm:ke(qe,d=>ot(d),d=>d.en),win:[[`${o.en}!`,"en-US"],[`màu ${o.vi}`,"vi-VN"]],we:`${U(o.en)}!`,wv:`Màu ${o.vi}`}}})}function k(){const a=R(Ee).slice(0,6);V({...i,gameKey:"shape",rounds:6,hintOnMiss:!0,onAgain:k,buildRound:l=>{const o=a[l],h=se(o,Ee,d=>d.svg);return{en:ye(`the ${o.en}`),vi:`${U(o.vi)} đâu nhỉ?`,opts:h.opts,answerIndex:h.answerIndex,svgOpt:!0,nm:ke(Ee,d=>d.svg,d=>d.en),win:[[`${o.en}!`,"en-US"],[o.vi,"vi-VN"]],we:`${U(o.en)}!`,wv:U(o.vi)}}})}function b(a,l){_();const o=R(Et).slice(0,a),h=R(o.flatMap((q,G)=>[{uid:G*2,...q},{uid:G*2+1,...q}]));let d=[],g=new Set,y=0,A=!1;e.innerHTML=`
      <section class="game-stage">
        <div class="stage-head">
          ${X("happy","sm")}
          <div class="say">
            <div class="en" id="mem-en">Match the pairs!</div>
            <div class="vi" id="mem-vi">Lật 2 thẻ giống nhau nhé! (0/${a})</div>
          </div>
        </div>
        <div class="mem-grid cols-4" id="mem-grid">
          ${h.map((q,G)=>`
              <button class="mem-card" data-idx="${G}" aria-label="Thẻ úp ${G+1}">
                <span class="mem-front">❓</span>
                <span class="mem-back">${q.e}</span>
              </button>
            `).join("")}
        </div>
      </section>
    `,O([["Match the pairs!","en-US"]]);const H=Array.from(e.querySelectorAll(".mem-card")),C=e.querySelector("#mem-en"),D=e.querySelector("#mem-vi");H.forEach((q,G)=>{q.addEventListener("click",()=>{if(A)return;const le=h[G];if(!(g.has(le.id)||d.some(I=>I.idx===G))&&(P(),S("flip"),q.classList.add("open"),d.push({idx:G,btn:q,card:le}),d.length===2)){y++,A=!0;const[I,de]=d;if(I.card.id===de.card.id){g.add(I.card.id),I.btn.classList.add("matched"),de.btn.classList.add("matched"),Q(e,"dance"),z(),S("good");const ne=m.addStar(1);ne.length&&s&&s(`🎁 Mở khóa Sticker: ${ne[0].emoji} ${ne[0].vi}`),C.textContent=`${U(I.card.en)}! ${I.card.e}`,D.textContent=`${U(I.card.vi)} (${g.size}/${a})`,d=[],O([[`${I.card.en}!`,"en-US"],[I.card.vi,"vi-VN"]],()=>{if(A=!1,g.size===a){const F=y<=a+2?a:Math.max(1,a-1);Ie({viewEl:e,gameKey:l,emoji:"🧠",subtitle:`Bé tìm đủ ${a} cặp chỉ trong ${y} lượt lật!`,correctFirst:F,total:a,onAgain:()=>b(a,l),onMenu:t,onCelebrate:n})}})}else S("bad"),Q(e,"tilt"),setTimeout(()=>{I.btn.classList.remove("open"),de.btn.classList.remove("open"),d=[],A=!1},720)}})})}function p({minLen:a,maxLen:l,count:o,gameKey:h}){_();const d=fe.filter(C=>new RegExp(`^[a-z]{${a},${l}}$`).test(C.en)),g=R(d).slice(0,o);let y=0,A=0;function H(){const C=g[y],D=C.en.toUpperCase();let q=0,G=!1;const le=D.split("").map(()=>"_"),I=R("AEIOUSTMNPRBCDLKH".split("").filter(F=>!D.includes(F))).slice(0,2),de=R([...D.split(""),...I]);e.innerHTML=`
        <section class="game-stage">
          ${mt(g.length,y)}
          <div class="stage-head">
            ${X("happy","sm")}
            <button class="say say-btn" id="sp-replay" aria-label="Nghe lại">
              <span class="say-replay" aria-hidden="true">🔊</span>
              <div class="en" id="en">Spell the word!</div>
              <div class="vi" id="vi">Ghép chữ thành từ: ${C.vi}</div>
            </button>
          </div>
          <div class="vis">
            <div class="spell-emo">${C.e}</div>
            <div class="bigt spell-slots" id="sl"></div>
          </div>
          <div id="choices" class="choices"></div>
        </section>
      `;const ne=()=>{e.querySelector("#sl").textContent=le.join(" ")};ne(),e.querySelector("#sp-replay").addEventListener("click",()=>{P(),O([[C.en,"en-US"],[C.vi,"vi-VN"]])});const Qe=e.querySelector("#choices");de.forEach(F=>{const te=document.createElement("button");te.className="pick sp",te.textContent=F,te.addEventListener("click",()=>{if(!te.disabled)if(F===D[q])if(le[q]=F,q++,ne(),te.disabled=!0,te.classList.add("correct"),P(),S("pop"),q===D.length){G||A++,Q(e,"dance"),z(),S("good");const Ae=m.addStar(1);Ae.length&&s&&s(`🎁 Mở khóa Sticker: ${Ae[0].emoji} ${Ae[0].vi}`),e.querySelector("#en").textContent=`${U(C.en)}!`,e.querySelector("#vi").textContent=U(C.vi),O([[`${C.en}!`,"en-US"],[C.vi,"vi-VN"]],()=>{y++,y<g.length?H():Ie({viewEl:e,gameKey:h,emoji:"🔠",subtitle:`Bé đã ghép đúng ${g.length} từ tiếng Anh!`,correctFirst:A,total:g.length,onAgain:()=>p({minLen:a,maxLen:l,count:o,gameKey:h}),onMenu:t,onCelebrate:n})})}else st(F,"en-US");else G=!0,Ve(),S("bad"),Q(e,"tilt"),e.querySelector("#en").textContent="Try again!",e.querySelector("#vi").textContent="Thử chữ khác nhé!",st(F,"en-US")}),Qe.appendChild(te)}),O([["Spell the word!","en-US"],[C.vi,"vi-VN"]])}H()}function $(){const a=R(fe).slice(0,6);V({...i,gameKey:"wordpic",rounds:6,hintOnMiss:!0,onAgain:$,buildRound:l=>{const o=a[l],h=se(o,fe,d=>d.en);return{vis:`<div class="wordpic-emo">${o.e}</div>`,en:"What is this?",vi:"Đây là gì nhỉ?",say:[["What is this?","en-US"]],opts:h.opts,answerIndex:h.answerIndex,txt:!0,win:[[`${o.en}!`,"en-US"],[o.vi,"vi-VN"]],we:`${U(o.en)}!`,wv:U(o.vi)}}})}function w(a,l,o,h){const d=Oe(h,{min:0});return{vis:`${a?`<div class="math-vis">${a}</div>`:""}<div class="bigt">${l} = ?</div>`,en:"Calculate!",vi:"Bằng mấy nhỉ?",say:[[`${o} bằng mấy?`,"vi-VN"]],opts:d.opts,answerIndex:d.answerIndex,num:!0,win:[[String(h),"vi-VN"]],we:"Great!",wv:`${l} = ${h}`}}function T(){V({...i,gameKey:"add10",rounds:6,hintOnMiss:!0,onAgain:T,buildRound:()=>{const a=Ce(["🍎","🐟","🌸","⭐"]);if(L(2)){const g=1+L(5),y=1+L(5);return w(`${a.repeat(g)} <span class="op">+</span> ${a.repeat(y)}`,`${g} + ${y}`,`${g} cộng ${y}`,g+y)}const l=2+L(8),o=1+L(l-1),h=a.repeat(l-o),d=Array.from({length:o},()=>`<span class="crossed">${a}</span>`).join("");return w(`${h}${d}`,`${l} − ${o}`,`${l} trừ ${o}`,l-o)}})}function M(){V({...i,gameKey:"math2",rounds:8,hintOnMiss:!1,showScore:!0,onAgain:M,buildRound:()=>{const a=L(3);if(a===0){const h=10+L(41),d=10+L(90-h);return w("",`${h} + ${d}`,`${h} cộng ${d}`,h+d)}if(a===1){const h=30+L(70),d=10+L(h-19);return w("",`${h} − ${d}`,`${h} trừ ${d}`,h-d)}const l=2+L(9),o=2+L(9);return w("",`${l} × ${o}`,`${l} nhân ${o}`,l*o)}})}function E(){V({...i,gameKey:"math3",rounds:8,hintOnMiss:!1,showScore:!0,onAgain:E,buildRound:()=>{const a=L(3);if(a===0){const d=6+L(7),g=6+L(7);return w("",`${d} × ${g}`,`${d} nhân ${g}`,d*g)}if(a===1){const d=2+L(11),g=2+L(11),y=d*g;return w("",`${y} ÷ ${d}`,`${y} chia ${d}`,g)}const l=1+L(9),o=1+L(9),h=2+L(8);return w("",`(${l} + ${o}) × ${h}`,`mở ngoặc ${l} cộng ${o}, đóng ngoặc, nhân ${h}`,(l+o)*h)}})}function j(a,l){V({...i,gameKey:l,rounds:8,hintOnMiss:!1,showScore:!0,onAgain:()=>j(a,l),buildRound:()=>{const o=a?L(4):0;let h;if(o===0){const g=a?5+L(20):1+L(10),y=a?4+L(9):2+L(4);h=[0,1,2,3,4].map(A=>g+y*A)}else if(o===1){const g=1+L(3),y=2+L(2);h=[0,1,2,3,4].map(A=>g*Math.pow(y,A))}else if(o===2){const g=2+L(5);h=[0,1,2,3,4].map(y=>(g+y)*(g+y))}else for(h=[1+L(3),2+L(3)];h.length<5;)h.push(h[h.length-1]+h[h.length-2]);const d=Oe(h[4],{min:1});return{vis:`<div class="bigt pattern-seq">${h.slice(0,4).join(", ")}, ?</div>`,en:"What comes next?",vi:"Số tiếp theo là số nào?",say:[["Số tiếp theo là số nào?","vi-VN"]],opts:d.opts,answerIndex:d.answerIndex,num:!0,win:[[String(h[4]),"vi-VN"]],we:"Great!",wv:`Số tiếp theo là ${h[4]}`}}})}function f(a,l){const o=R(a).slice(0,8);V({...i,gameKey:l,rounds:8,hintOnMiss:!1,showScore:!0,onAgain:()=>f(a,l),buildRound:h=>{const d=o[h],g=se(d,a,y=>y.vi);return{vis:`<div class="bigt">${d.en}</div>`,en:"What does it mean?",vi:"Từ này nghĩa là gì?",say:[[d.en,"en-US"]],opts:g.opts,answerIndex:g.answerIndex,txt:!0,win:[[`${d.en}!`,"en-US"],[d.vi,"vi-VN"]],we:U(d.en),wv:U(d.vi)}}})}return{learn:r,find:c,picnic:u,count:v,color:x,shape:k,memory1:()=>b(4,"memory1"),spell:()=>p({minLen:3,maxLen:4,count:4,gameKey:"spell"}),wordpic:$,add10:T,memory2:()=>b(6,"memory2"),math2:M,pat1:()=>j(!1,"pat1"),spell2:()=>p({minLen:5,maxLen:6,count:4,gameKey:"spell2"}),mean1:()=>f(fe,"mean1"),math3:E,pat2:()=>j(!0,"pat2"),mean2:()=>f(qt,"mean2")}}const B=e=>document.getElementById(e),N=B("view"),Kt=B("ov"),we=B("toast");let ge=null,Z="ages",Pe=!0,ct=null;function zt(){if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=B("confetti");if(!e)return;const t=e.getContext("2d");if(!t)return;e.width=window.innerWidth,e.height=window.innerHeight;const n=["#ff6b6b","#ffd93d","#6bcb77","#4d96ff","#c77dff","#ff9f43"],s=Array.from({length:55},()=>({x:Math.random()*e.width,y:-20-Math.random()*140,w:8+Math.random()*6,h:5+Math.random()*5,vx:(Math.random()-.5)*4,vy:2.5+Math.random()*4,rot:Math.random()*Math.PI*2,vrot:(Math.random()-.5)*.25,color:n[Math.floor(Math.random()*n.length)]}));let i=0;function r(){i++,t.clearRect(0,0,e.width,e.height),s.forEach(c=>{c.x+=c.vx,c.y+=c.vy,c.vy+=.06,c.rot+=c.vrot,t.save(),t.translate(c.x,c.y),t.rotate(c.rot),t.fillStyle=c.color,t.fillRect(-c.w/2,-c.h/2,c.w,c.h),t.restore()}),i<95?requestAnimationFrame(r):t.clearRect(0,0,e.width,e.height)}requestAnimationFrame(r)}function _e(e){we&&(clearTimeout(ct),we.textContent=e,we.hidden=!1,ct=setTimeout(()=>{we.hidden=!0},3200))}function We(){const e=m.settings.theme||"auto";e==="auto"?document.documentElement.removeAttribute("data-theme"):document.documentElement.setAttribute("data-theme",e);const t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches,n=e==="dark"||e==="auto"&&t;J.isNativePlatform()&&At.setStyle({style:n?xe.Dark:xe.Light}).catch(()=>{})}function Me(){const e=m.activeProfile,t=pe.find(s=>s.id===e.avatar)||pe[0];B("profile-avatar").textContent=t.emoji,B("profile-name").textContent=e.name,B("stars").textContent=`⭐ ${e.stars||0}`,B("sticker-dot").hidden=!e.hasUnseenSticker;const n=!m.settings.tts&&!m.settings.sfx;B("mute-btn").textContent=n?"🔇":"🔊",B("mute-btn").setAttribute("aria-label",n?"Đang tắt âm thanh, chạm để bật":"Đang bật âm thanh, chạm để tắt")}function Qt(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function oe(){_(),Z="ages",ge=null;const e=m.activeProfile;N.innerHTML=`
    <section class="menu-screen">
      <div class="hero-row">
        <button class="bear-tap" id="bear-greet" aria-label="Chạm vào chú Gấu để chào">
          ${X("happy","md")}
        </button>
        <div class="say">
          <div class="en">Hello, ${Qt(e.name)}!</div>
          <div class="vi">Xin chào! Bé chọn nhóm tuổi để bắt đầu nhé</div>
        </div>
      </div>

      <div class="age-grid">
        ${Be.map(t=>`
          <button class="tile age-tile" data-age="${t.id}" style="--accent:${t.color}">
            <span class="tile-emo">${t.emoji}</span>
            <span class="tile-text">
              <strong>${t.title}</strong>
              <small>${t.subtitle}</small>
            </span>
          </button>
        `).join("")}
      </div>

      <div class="hint-p">Ba mẹ chạm biểu tượng ⚙️ góc trên để quản lý hồ sơ, hẹn giờ chơi &amp; cài đặt</div>
    </section>
  `,N.querySelector("#bear-greet").addEventListener("click",()=>{P(),S("pop"),Q(N,"dance"),O([["Hello! Let’s play together!","en-US"],["Xin chào bé yêu!","vi-VN"]])}),N.querySelectorAll("[data-age]").forEach(t=>{t.addEventListener("click",()=>{P(),S("pop");const n=parseInt(t.dataset.age,10);m.updateProfile(m.activeProfile.id,{preferredAge:n}),Fe(n)})})}function Fe(e){_(),Z="games",ge=e;const t=Be[e]||Be[0],n=m.activeProfile.gameStats||{};N.innerHTML=`
    <section class="menu-screen">
      <div class="hero-row">
        <button class="bear-tap" id="bear-encourage" aria-label="Chạm vào chú Gấu">
          ${X("happy","sm")}
        </button>
        <div class="say">
          <div class="en">${t.emoji} ${t.title}</div>
          <div class="vi">Chọn trò chơi bé thích nào!</div>
        </div>
      </div>

      <div class="game-grid">
        ${t.games.map(s=>{const i=dt[s],r=n[s]?.bestStars||0,c=[1,2,3].map(u=>`<span class="mini-st ${u<=r?"on":""}">★</span>`).join("");return`
              <button class="tile game-tile" data-game="${s}" style="--accent:${t.color}">
                <span class="tile-emo">${i.emoji}</span>
                <span class="tile-text">
                  <strong>${i.title}</strong>
                  <small class="game-meta-row">
                    <span>${i.skill}</span>
                    <span class="mini-stars" aria-label="Đạt ${r} trên 3 sao">${c}</span>
                  </small>
                </span>
              </button>
            `}).join("")}
      </div>

      <div class="menu-footer-actions">
        <button class="big alt" id="change-age-btn">🔄 Đổi nhóm tuổi</button>
        <button class="big alt" id="open-stickers-btn">🏅 Sổ Sticker</button>
      </div>
    </section>
  `,N.querySelector("#bear-encourage").addEventListener("click",()=>{P(),S("pop"),Q(N,"dance"),O([["Pick a fun game!","en-US"]])}),N.querySelectorAll("[data-game]").forEach(s=>{s.addEventListener("click",()=>{P(),S("pop"),Z="play";const i=s.dataset.game;lt[i]&&lt[i]()})}),N.querySelector("#change-age-btn").addEventListener("click",()=>{P(),S("pop"),oe()}),N.querySelector("#open-stickers-btn").addEventListener("click",()=>{P(),S("pop"),ze()})}function Ke(){ge===null?oe():Fe(ge)}function ze(){Z="stickers",Dt(N,Ke)}const lt=Ft({viewEl:N,onMenu:Ke,onCelebrate:zt,onToast:_e}),W=Wt({overlayEl:Kt,onThemeChange:We,onProfileSwitched:()=>{Me(),Z==="ages"?oe():Z==="games"?Fe(ge??0):Z==="stickers"&&ze()},onUnlocked:()=>{Me()}});B("home").addEventListener("click",()=>{m.settings.timerLocked||W.isOpen()||(P(),S("pop"),Z==="play"||Z==="stickers"?Ke():oe())});B("profile-pill").addEventListener("click",()=>{m.settings.timerLocked||W.isOpen()||(P(),S("pop"),W.openFromGear())});B("stickers-btn").addEventListener("click",()=>{m.settings.timerLocked||W.isOpen()||(P(),S("pop"),ze())});B("mute-btn").addEventListener("click",()=>{if(W.isOpen())return;P(),!m.settings.tts&&!m.settings.sfx?(m.updateSettings({tts:!0,sfx:!0}),S("pop"),_e("🔊 Đã bật lại âm thanh & giọng đọc")):(_(),m.updateSettings({tts:!1,sfx:!1}),_e("🔇 Đã tạm tắt âm thanh"))});B("gear").addEventListener("click",()=>{W.isOpen()||(P(),S("pop"),W.openFromGear())});document.addEventListener("visibilitychange",()=>{Pe=document.visibilityState==="visible",Pe||_()});J.isNativePlatform()&&Mt.addListener("appStateChange",({isActive:e})=>{Pe=e,e||_()}).catch(()=>{});setInterval(()=>{if(!Pe||W.isOpen()||m.settings.timerLocked)return;m.addActivePlayTime(1e3)&&W.showTimeUpLock()},1e3);m.subscribe(Me);Rt();We();Me();if(window.matchMedia)try{window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",We)}catch{}m.settings.timerLocked?(oe(),W.showTimeUpLock()):oe();J.isNativePlatform()&&Tt.hide({fadeOutDuration:280}).catch(()=>{});export{He as I,Le as N,De as W};
