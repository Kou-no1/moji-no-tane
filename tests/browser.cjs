const assert=require("node:assert/strict");
const http=require("node:http"),fs=require("node:fs"),path=require("node:path");
const {chromium}=require("playwright");
const base=path.resolve(__dirname,"..");
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css",".svg":"image/svg+xml",".png":"image/png",".webmanifest":"application/manifest+json"};
const server=http.createServer((req,res)=>{try{let pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);if(pathname==="/")pathname="/index.html";const file=path.resolve(base,"."+pathname);if(!file.startsWith(base+path.sep)||!fs.statSync(file).isFile())throw Error("not found");res.writeHead(200,{"Content-Type":types[path.extname(file)]||"application/octet-stream","Cache-Control":"no-store"});fs.createReadStream(file).pipe(res)}catch{res.writeHead(404);res.end()}});
(async()=>{
 await new Promise(r=>server.listen(0,"127.0.0.1",r));
 const url="http://127.0.0.1:"+server.address().port+"/";
 const browser=await chromium.launch({headless:true});
 try{
 for(const width of [360,768,1280]){
  const context=await browser.newContext({viewport:{width,height:900}}),page=await context.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  const click=async(a,v)=>{const selector='button[data-action="'+a+'"]'+(v!==undefined?'[data-value="'+v+'"]':"");await page.locator(selector).first().click()};
  const screen=async(s)=>{await page.locator('body[data-screen="'+s+'"]').waitFor();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),"overflow "+s+" "+width)};
  await page.goto(url);await screen("home");assert.equal(await page.locator(".category").count(),6);
  await click("catalog","hira");await screen("catalog");assert.ok(await page.locator(".letter").count()>=75);
  await click("letter","あ");await screen("write");
  const board=page.locator("#drawBoard");await board.scrollIntoViewIfNeeded();
  const paths=await page.evaluate(()=>[...document.querySelectorAll("#drawBoard [data-model]")].map(el=>{const l=el.getTotalLength();return Array.from({length:40},(_,i)=>{const p=el.getPointAtLength(l*i/39);const q=new DOMPoint(p.x,p.y).matrixTransform(el.getScreenCTM());return {x:q.x,y:q.y}})}));
  for(const points of paths){await page.mouse.move(points[0].x,points[0].y);await page.mouse.down();for(const p of points.slice(1))await page.mouse.move(p.x,p.y);await page.mouse.up()}
  assert.equal(await page.locator("#userInk path").count(),paths.length);
  await click("check");await page.locator(".result.pass").waitFor();assert.equal(await page.locator(".feedback-chips span").count(),paths.length);await click("compare");assert.equal(await page.locator("#demoInk path").count(),0);await click("compare");assert.equal(await page.locator("#demoInk path").count(),paths.length);
  await click("next");await screen("records");assert.ok(await page.locator('button[data-action="letterRecord"][data-value="あ"].stage-2').count()>0);
  await page.reload();await screen("home");await click("records");await screen("records");assert.ok(await page.locator('button[data-action="letterRecord"][data-value="あ"].stage-2').count()>0);
  await click("home");await click("words");await screen("words");await page.locator("#customWord").fill("さくら123");await click("customWord");await screen("write");assert.ok((await page.locator(".practice-title p").textContent()).includes("さくら123"));
  await click("exitWrite");await screen("words");await click("home");await click("quizmenu");await screen("quizmenu");assert.equal(await page.locator(".quiz-grid button").count(),10);
  for(const type of ["listen","similar","mirror","pair","count","arrange","firstSound","hole","chain"]){await click("startQuiz",type);await screen("quiz");assert.ok(await page.locator(".choice").count()>=2);if(type==="arrange"){while(!(await page.locator(".quiz-feedback strong").count()))await page.locator(".choice:not(:disabled)").first().click()}else await page.locator(".choice").first().click();await page.locator('button[data-action="nextQuestion"]').waitFor();await click("home");await click("quizmenu")}
  await click("startQuiz","listenWrite");await screen("write");assert.match(await page.locator(".practice-title h1").textContent(),/きいて/);await click("exitWrite");await screen("quizmenu");
  await click("home");await click("print");await screen("print");await page.locator("#printText").fill("あA1");await page.locator("#printRepeat").selectOption("3");assert.equal(await page.locator(".print-cell").count(),12);await page.locator("#printPaper").selectOption("A3 landscape");assert.match(await page.locator("#printPageStyle").textContent(),/A3 landscape/);
  if(width===1280){await page.emulateMedia({media:"print"});const pdf=await page.pdf({preferCSSPageSize:true});assert.ok(pdf.length>1000);await page.emulateMedia({media:"screen"})}
  await click("home");await click("share");await screen("share");await page.locator("#shareText").fill("あいう");assert.ok(await page.locator("#shareQR svg").count()>0);const shared=await page.locator("#shareURL").inputValue();assert.equal(new URL(shared).searchParams.get("set"),"あいう");await page.goto(shared);await screen("home");await click("assigned");await screen("write");assert.match(await page.locator(".practice-progress").textContent(),/1 \/ 3/);
  await click("home");await click("settings");await screen("settings");await page.locator("#newProfile").fill("テスト");await click("addProfile");assert.equal(await page.locator("#profileSelect option").count(),2);
  await click("home");await click("atlas");await screen("atlas");assert.equal(await page.locator(".atlas-card").count(),46);await click("atlasOpen","0");assert.equal(await page.locator(".atlas-picture .picture-art").count(),1);await click("atlasTurn","1");assert.match(await page.locator(".atlas-word strong").textContent(),/いぬ/);await click("home");await click("pen");await screen("pen");assert.equal(await page.locator(".pen-card").count(),9);await click("penStart","_p0");await screen("write");assert.match(await page.locator(".practice-title h1").textContent(),/よこの/);await click("home");await click("course");await screen("course");assert.equal(await page.locator(".lesson").count(),30);await click("courseStart","1");await screen("write");assert.match(await page.locator(".practice-title h1").textContent(),/よこの/);await click("home");await click("materials");await screen("materials");assert.equal(await page.locator(".mat-card").count(),46);await click("materialSelect","pen");assert.equal(await page.locator(".mat-pen-row").count(),9);await click("materialSelect","course");await page.locator("#materialDay").selectOption("4");assert.equal(await page.locator(".mat-cells").count(),5);await click("home");await screen("home");await page.evaluate(()=>Promise.race([navigator.serviceWorker.ready,new Promise((_,r)=>setTimeout(()=>r(Error("SW timeout")),10000))]));await context.setOffline(true);await page.reload();await screen("home");await context.setOffline(false);
  assert.deepEqual(errors,[],"browser errors "+width);await context.close();console.log("PASS "+width+"px");
 }
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
