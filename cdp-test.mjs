import fs from "node:fs";

const list = await (await fetch("http://127.0.0.1:9333/json/list")).json();
const page = list.find((t) => t.type === "page" && t.url.includes("preview.html"));
if (!page) throw new Error("no preview page");

const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.addEventListener("open", resolve, { once: true });
  ws.addEventListener("error", reject, { once: true });
});

let nextId = 1;
const pending = new Map();
const errors = [];
ws.addEventListener("message", (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(JSON.stringify(msg.error)));
    else resolve(msg.result);
    return;
  }
  if (msg.method === "Runtime.exceptionThrown") {
    errors.push(msg.params.exceptionDetails.text + " " + (msg.params.exceptionDetails.exception?.description ?? ""));
  }
});

function send(method, params = {}) {
  const id = nextId++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

async function evalJS(expression) {
  const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
  return result.result.value;
}

async function shot(path) {
  const result = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path, Buffer.from(result.data, "base64"));
}

await send("Runtime.enable");
await send("Page.enable");
await new Promise((r) => setTimeout(r, 500));

console.log("viewport:", await evalJS("JSON.stringify({ w: innerWidth, sw: document.documentElement.scrollWidth })"));

// Q1: sandbox toggle
console.log("sandbox click:", await evalJS(`(() => {
  const b = [...document.querySelectorAll("button")].find(x => x.textContent.includes("Try adding the pair"));
  b.click();
  return b.textContent.trim();
})()`));
await new Promise((r) => setTimeout(r, 400));
console.log("sandbox warning:", await evalJS(`document.body.innerText.includes("input 1 has TWO outputs")`));
await shot("/tmp/dm-sandbox.png");

// Q1: click input 2, then output c
console.log("input 2:", await evalJS(`(() => {
  const g = [...document.querySelectorAll("g")].find(g => g.querySelector("title")?.textContent === "input 2");
  g.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  return g.querySelector("title").textContent;
})()`));
await new Promise((r) => setTimeout(r, 250));
console.log("trace text:", await evalJS(`document.body.innerText.split("\\n").find(l => l.includes("You traced input"))`));
console.log("output c:", await evalJS(`(() => {
  const g = [...document.querySelectorAll("g")].find(g => g.querySelector("title")?.textContent === "output c");
  g.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  return g.querySelector("title").textContent;
})()`));
await new Promise((r) => setTimeout(r, 250));
console.log("preimage text:", await evalJS(`document.body.innerText.split("\\n").find(l => l.includes("Preimage(s)"))`));

// Q2 step 1: click target 7 then target 0
await send("Page.navigate", { url: "http://127.0.0.1:5199/preview.html?lab=q2&step=1" });
await new Promise((r) => setTimeout(r, 1500));
console.log("q2 y=0 preselected:", await evalJS(`document.body.innerText.includes("no integer preimage")`));
console.log("click target 7:", await evalJS(`(() => {
  const g = [...document.querySelectorAll("g")].find(g => g.querySelector("title")?.textContent === "target 7");
  g.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  return g.querySelector("title").textContent;
})()`));
await new Promise((r) => setTimeout(r, 250));
console.log("target 7 feedback:", await evalJS(`document.body.innerText.split("\\n").find(l => l.includes("Target 7"))`));
await shot("/tmp/dm-q2-target7.png");

// Q2 step 2: move slider to 7
await send("Page.navigate", { url: "http://127.0.0.1:5199/preview.html?lab=q2&step=2" });
await new Promise((r) => setTimeout(r, 1500));
console.log("slider move:", await evalJS(`(() => {
  const el = document.querySelector("#q2-real-target");
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
  setter.call(el, "7");
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
  return el.value;
})()`));
await new Promise((r) => setTimeout(r, 400));
console.log("real readout:", await evalJS(`document.body.innerText.split("\\n").find(l => l.includes("exists in ℝ"))`));
console.log("graph footer:", await evalJS(`document.body.innerText.split("\\n").find(l => l.includes("target y = 7"))`));
await shot("/tmp/dm-real7.png");

// Q2 step 0: check integer feedback via button 4
await send("Page.navigate", { url: "http://127.0.0.1:5199/preview.html?lab=q2&step=0" });
await new Promise((r) => setTimeout(r, 1500));
console.log("click y=4 button:", await evalJS(`(() => {
  const b = [...document.querySelectorAll("button")].find(x => x.textContent.trim() === "y = 4");
  b.click();
  return b.textContent.trim();
})()`));
await new Promise((r) => setTimeout(r, 250));
console.log("y=4 feedback:", await evalJS(`document.body.innerText.split("\\n").find(l => l.includes("Target 4"))`));

console.log("console errors:", errors.length ? errors : "none");
ws.close();
