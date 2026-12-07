const { spawn } = require('node:child_process');
const assert = require('node:assert/strict');
const fs = require('node:fs'); const path = require('node:path');
const profile = path.resolve('.browser-probe'); fs.mkdirSync(profile,{recursive:true});
const reactSource='C:/Users/yehui/AppData/Local/Programs/DSH NEXT/resources/app/node_modules/react/umd/react.development.js';
(async()=>{let chrome,ws;
try {
const domPath=path.join(profile,'react-dom.development.js');
if(!fs.existsSync(domPath)){const response=await fetch('https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js');if(!response.ok)throw Error('ReactDOM download '+response.status);fs.writeFileSync(domPath,await response.text())}
const html='<!doctype html><html><head><meta charset="utf-8"><script>window.__errors=[];window.addEventListener("error",e=>__errors.push(String(e.error||e.message)));window.addEventListener("unhandledrejection",e=>__errors.push(String(e.reason)));localStorage.removeItem("dsh-12306-countdown:settings:v1");localStorage.removeItem("dsh-12306-countdown:visible:v1");localStorage.setItem("dsh-12306-countdown:settings:v1",JSON.stringify({from:"北京",to:"上海",saleTime:"08:00",returnSaleTime:"08:00",outboundDaysBefore:0,returnDaysBefore:0,holidaysText:"元旦|2027-01-01|2027-01-03",remoteHolidaysText:""}));</script><script src="react.js"></script><script src="react-dom.development.js"></script></head><body><div id="ticket"></div><div id="card"></div><script>window.__components={};window.__ModuleLoader__={load(def){const plugin=def.factory(name=>name==="react"?React:{createRoot:ReactDOM.createRoot});plugin.apply({locale:{register(){}},effect(fn){return fn()},slots:{inject(name,fn){fn();return()=>{}},register(opts,component){__components[opts.name+":"+opts.id]=component;return()=>{}}}})}};</script><script src="client.js"></script><script>__ModuleLoader__=undefined;</script><script>setTimeout(()=>{ReactDOM.createRoot(document.getElementById("ticket")).render(React.createElement(__components["sidebar.footer.action:railway-holiday-countdown"]));},1800);</script></body></html>';
fs.writeFileSync(path.join(profile,'index.html'),html);fs.copyFileSync(reactSource,path.join(profile,'react.js'));fs.copyFileSync('client.js',path.join(profile,'client.js'));
chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--no-first-run','--remote-debugging-port=9223','--user-data-dir='+path.join(profile,'profile'),'--window-size=1440,1000','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let targets;
for(let i=0;i<50;i++){try{targets=await (await fetch('http://127.0.0.1:9223/json')).json();break}catch{await sleep(100)}}
if(!targets)throw Error('CDP did not start');
const target=targets.find(t=>t.type==='page'); ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});
let seq=0;const pending=new Map();const errors=[];
ws.onmessage=e=>{const msg=JSON.parse(e.data);if(msg.id){const p=pending.get(msg.id);pending.delete(msg.id);if(msg.error)p.reject(Error(JSON.stringify(msg.error)));else p.resolve(msg.result)}else if(msg.method==='Runtime.exceptionThrown')errors.push(msg.params.exceptionDetails)};
const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))});
const ev=async expression=>(await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result;
const box='(()=>{const el=document.querySelector(".rtc-card");if(!el)return null;const r=el.getBoundingClientRect();return {top:Math.round(r.top),bottom:Math.round(r.bottom),left:Math.round(r.left),width:Math.round(r.width),display:getComputedStyle(el).display,visible:r.width>0&&r.height>0};})()';
const state=async label=>{const result=await ev('({card:'+box+',editor:!!document.querySelector(".rtc-editor"),ticket:!!document.querySelector(".rtc-ticket-button"),hosts:document.querySelectorAll("[data-rtc-overlay]").length,isolated:!!document.querySelector("[data-rtc-overlay] > .rtc-card")&&!document.getElementById("card").contains(document.querySelector(".rtc-card")),flag:window.__railwayCountdownVisible,audit:(window.__rtcAudit||[]).length,docH:document.documentElement.scrollHeight,clientW:document.documentElement.clientWidth,errors:window.__errors})');console.log(label,JSON.stringify(result));return result.value};
await send('Runtime.enable');await send('Page.enable');await send('Page.navigate',{url:'file:///'+path.join(profile,'index.html').replace(/\\/g,'/')});await sleep(2600);
const initial=await state('initial');assert(initial.card,'card node must be mounted on first load');assert(!initial.card.visible,'card must be hidden by default');assert(initial.ticket,'ticket button must exist');assert.equal(initial.flag,false);
await ev('document.querySelector(".rtc-ticket-button").click()');await sleep(300);const opened=await state('opened');assert(opened.card&&opened.card.visible,'ticket must show the card');
assert.equal(opened.docH,initial.docH,'showing the card must not extend the document (no page scrollbar)');
assert.equal(opened.clientW,initial.clientW,'showing the card must not change the client width (no page scrollbar)');
await ev('document.querySelector(".rtc-ticket-button").click()');await sleep(250);const hiddenAgain=await state('hidden');assert(hiddenAgain.card&&!hiddenAgain.card.visible,'ticket must hide the card again');
await ev('document.querySelector(".rtc-ticket-button").click()');await sleep(300);const shown=await state('shown');assert(shown.card&&shown.card.visible,'ticket must show the card again');
await ev('[...document.querySelectorAll(".rtc-card button")].find(b=>b.textContent==="设置").click()');await sleep(400);const settings=await state('settings');assert(settings.editor,'settings editor must open');assert(settings.card.visible,'card must stay visible after opening settings');assert(settings.card.top>=0&&settings.card.bottom<=1000,'expanded card must stay inside the viewport');assert.equal(settings.isolated,true,'card must live in its own React root outside the shell overlay');
 const optionCount=await ev('document.querySelectorAll(".rtc-holiday-option input[type=checkbox]").length');assert(optionCount.value>0,'settings must expose per-holiday ticket switches');
 const noDuplicateTextarea=await ev('!document.querySelector("#rtc-holidays")');assert(noDuplicateTextarea.value,'merged settings must not render the duplicate holiday textarea');
 await ev('document.querySelector(".rtc-holiday-option input[type=checkbox]").click()');await sleep(150);const optedOut=await ev('({checked:document.querySelector(".rtc-holiday-option input").checked,label:document.querySelector(".rtc-holiday-option-state").textContent})');assert.equal(optedOut.value.checked,false,'holiday switch must turn off');assert.equal(optedOut.value.label,'不抢票');
 const beforeDelete=await ev('document.querySelectorAll(".rtc-holiday-option").length');await ev('document.querySelector(".rtc-holiday-remove").click()');await sleep(150);const removed=await ev('document.querySelectorAll(".rtc-holiday-option").length');assert.equal(removed.value,beforeDelete.value-1,'delete button must remove exactly one holiday from the merged list');
 await ev('[...document.querySelectorAll(".rtc-card button")].find(b=>b.textContent==="取消").click()');await sleep(150);
// 模拟宿主把宿主节点整个摘掉（真实故障形态）
await ev('document.querySelector("[data-rtc-overlay]").remove()');await sleep(1800);const healed=await state('healed');assert(healed.card&&healed.card.visible,'watchdog must rebuild the card after the host is removed by the host');
assert.equal(healed.hosts,1,'exactly one card host must exist');
// 模拟宿主把它惰性化
await ev('document.querySelector("[data-rtc-overlay]").setAttribute("inert","")');await sleep(1400);const inerted=await state('inerted');assert.equal(inerted.card.visible,true,'card element must survive an inert host');
await ev('document.querySelector(".rtc-ticket-button").click()');await sleep(200);const closed=await state('closed');assert(!closed.card.visible,'ticket must still close the card');
await ev('document.querySelector(".rtc-ticket-button").click()');await sleep(1200);const reopened=await state('reopened');assert(reopened.card.visible,'ticket must reopen the card');assert(reopened.card.bottom<=1000,'reopened card must stay inside the viewport');
// 模拟真实故障：卡片被推出视口下方（日志里出现过 top=1219、视口高 1032）
await ev('(()=>{const el=document.querySelector(".rtc-card");el.style.left="292px";el.style.top="1400px";})()');await sleep(1800);const reanchored=await state('reanchored');assert(reanchored.card.visible,'off-screen card must stay rendered');assert(reanchored.card.top>=0&&reanchored.card.bottom<=1000,'watchdog must pull an off-screen card back into the viewport');
assert.deepEqual(reopened.errors,[],'browser must have no runtime errors');assert.equal(errors.length,0,'CDP must report no uncaught exceptions');
console.log('Browser regression passed');
await send('Browser.close');
}catch(e){console.error(e);if(chrome)chrome.kill()}finally{if(ws&&ws.readyState===1)ws.close();setTimeout(()=>{if(chrome)chrome.kill()},1000).unref()}
})();
