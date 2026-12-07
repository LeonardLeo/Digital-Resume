import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
const proc=spawn(process.execPath,["node_modules/astro/astro.js","preview","--host","127.0.0.1","--port","4321"],{stdio:"inherit"});
let browser;
try {
  for(let i=0;i<80;i++){try{if((await fetch("http://127.0.0.1:4321/")).ok)break;}catch{}if(i===79)throw Error("Preview unavailable");await new Promise(r=>setTimeout(r,250));}
  browser=await chromium.launch();
  const page=await browser.newPage({viewport:{width:1440,height:1000}});
  await page.goto("http://127.0.0.1:4321/");
  await page.locator("h1").waitFor();
  assert.equal(await page.locator("[data-entry]").count()>0,true);
  const all=await page.locator("[data-entry]:not([hidden])").count();
  await page.getByRole("button",{name:"SQL",exact:true}).click();
  assert.match(await page.locator("#filter-status").innerText(),/SQL/);
  assert.ok(await page.locator("[data-entry]:not([hidden])").count()<all);
  assert.equal(await page.locator("[data-empty=projects]").isVisible(),true);
  assert.equal(await page.getByRole("button",{name:"SQL",exact:true}).getAttribute("aria-pressed"),"true");
  await page.getByRole("button",{name:"All skills",exact:true}).click();
  assert.equal(await page.locator("[data-entry]:not([hidden])").count(),all);
  await mkdir("review",{recursive:true});
  for(const [name,width,height] of [["desktop",1440,1000],["mobile",390,844],["narrow",320,720]]){
    await page.setViewportSize({width,height});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),true);
    await page.screenshot({path:"review/"+name+".png",fullPage:true});
  }
  await page.setViewportSize({width:1280,height:900});
  await page.getByRole("link",{name:"Read case study →"}).first().click();
  await page.getByRole("heading",{name:"The problem"}).waitFor();
  await page.screenshot({path:"review/case-study.png",fullPage:true});
  await page.goto("http://127.0.0.1:4321/builder/");
  await page.getByRole("button",{name:"Clear selection"}).click();
  assert.equal(await page.locator("[data-cv-entry]:not([hidden])").count(),0);
  await page.locator("[data-select]").first().check();
  assert.equal(await page.locator("[data-cv-entry]:not([hidden])").count(),1);
  await page.locator("#target").fill("Data Analyst");
  assert.match(await page.locator("#cv-headline").innerText(),/Target role: Data Analyst/);
  const download=page.waitForEvent("download");await page.getByRole("button",{name:"Download text"}).click();assert.equal((await download).suggestedFilename(),"digital-resume.txt");
  await page.screenshot({path:"review/builder.png",fullPage:true});
  await page.emulateMedia({media:"print"});
  await page.pdf({path:"review/print-preview.pdf",format:"A4",printBackground:false});
  await page.emulateMedia({media:"screen"});
  await page.goto("http://127.0.0.1:4321/editor/");
  await page.getByRole("button",{name:"Validate",exact:true}).click();
  await page.waitForFunction(()=>document.querySelector("#editor-status")?.textContent?.startsWith("Profile is valid"));
  const original=await page.locator("#profile-json").inputValue();
  await page.locator("#profile-json").fill("{invalid");await page.getByRole("button",{name:"Validate",exact:true}).click();assert.equal(await page.locator("#export-profile").isDisabled(),true);
  await page.locator("#profile-json").fill(original);await page.getByRole("button",{name:"Validate",exact:true}).click();await page.waitForFunction(()=>!document.querySelector("#export-profile")?.disabled);
  const exportFile=page.waitForEvent("download");await page.locator("#export-profile").click();assert.equal((await exportFile).suggestedFilename(),"profile.json");
  await page.setViewportSize({width:390,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),true);
  await page.screenshot({path:"review/editor-mobile.png",fullPage:true});
  console.log("DIGITAL_RESUME_BROWSER_PASS");
}finally{await browser?.close();proc.kill();}
