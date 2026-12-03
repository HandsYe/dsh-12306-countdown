
const { spawn } = require('node:child_process');
const assert = require('node:assert/strict');
const fs = require('node:fs'); const path = require('node:path');
const profile = path.resolve('.browser-probe'); fs.mkdirSync(profile,{recursive:true});
const reactSource='C:/Users/yehui/AppData/Local/Programs/DSH NEXT/resources/app/node_modules/react/umd/react.development.js';
(async()=>{let chrome,ws;
try {
const domPath=path.join(profile,'react-dom.development.js');
if(!fs.existsSync(domPath)){const response=await fetch('https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js');if(!response.ok)throw Error('ReactDOM download '+response.status);fs.writeFileSync(domPath,await response.text())}
const html='<!doctype html><html><head><meta charset="utf-8"><script>window.__errors=[];window.addEventListener("error",e=>__errors.push(String(e.error||e.message)));window.addEventListener("unhandledrejection",e=>__errors.push(String(e.reason)));localStorage.setItem("dsh-12306-countdown:settings:v1",JSON.stringify({from:"北京",to:"上海",saleTime:"08:00",returnSaleTime:"08:00",outboundDaysBefore:0,returnDaysBefore:0,holidaysText:"元旦|2027-01-01|2027-01-03",remoteHolidaysText:""}));</script><script src="react.js"></script><script src="react-dom.development.js"></script></head><body><div id="ticket"></div><div id="card"></div><script>window.__components={};window.__ModuleLoader__={load(def){const plugin=def.factory(name=>name==="react"?React:{createPortal:ReactDOM.createPortal});plugin.apply({locale:{register(){}},effect(fn){return fn()},slots:{inject(name,fn){fn();return()=>{}},register(opts,component){__components[opts.name+\":\"+opts.id]=component;return()=>{}}}})}};</script><script src="client.js"></script><script>__ModuleLoader__=undefined;</script><script>setTimeout(()=>{ReactDOM.createRoot(document.getElementById("ticket")).render(React.createElement(__components["sidebar.footer.action:railway-holiday-countdown"]));function Host(props){return React.createElement("div",{onClick:function(){window.__hostClicks=(window.__hostClicks||0)+1}},React.createElement(props.component))}ReactDOM.createRoot(document.getElementById("card")).render(React.createElement(Host,{component:__components["shell.overlay:railway-holiday-countdown"]}));},1800);</script></body></html>';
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
const state=async label=>{const result=await ev('({card:document.querySelector(".rtc-card")?.getBoundingClientRect().toJSON(),editor:!!document.querySelector(".rtc-editor"),ticket:!!document.querySelector(".rtc-ticket-button"),hostClicks:window.__hostClicks||0,errors:window.__errors})');console.log(label,JSON.stringify(result));return result.value};
await send('Runtime.enable');await send('Page.enable');await send('Page.navigate',{url:'file:///'+path.join(profile,'index.html').replace(/\\/g,'/')});await sleep(2600);
await ev('document.querySelector(".rtc-ticket-button").click()');await sleep(200);const opened=await state('opened');assert(opened.card && opened.ticket,'ticket must open the card');
await ev('[...document.querySelectorAll(".rtc-card button")].find(b=>b.textContent==="设置").click()');await sleep(200);const expanded=await state('settings');assert(expanded.editor,'settings editor must open');assert(expanded.card.top >= 0 && expanded.card.bottom <= 1000,'expanded card must stay inside the viewport');assert.equal(expanded.hostClicks,0,'settings click must not bubble to the host overlay');
await ev('document.querySelector(".rtc-ticket-button").click()');await sleep(200);const closed=await state('closed');assert(!closed.card,'ticket must close the card');
await ev('document.querySelector(".rtc-ticket-button").click()');await sleep(200);const reopened=await state('reopened');assert(reopened.card && reopened.editor,'ticket must reopen the card with its settings');assert(reopened.card.bottom <= 1000,'reopened card must stay inside the viewport');assert.deepEqual(reopened.errors,[],'browser must have no runtime errors');
assert.equal(errors.length,0,'CDP must report no uncaught exceptions');
console.log('Browser regression passed');
await send('Browser.close');
}catch(e){console.error(e);if(chrome)chrome.kill()}finally{if(ws&&ws.readyState===1)ws.close();setTimeout(()=>{if(chrome)chrome.kill()},1000).unref()}
})();