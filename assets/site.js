import {classify,metrics} from "./logic.js";
const form=document.querySelector("#telemetry");
if(form){const render=()=>{const [status,reason]=classify(Object.fromEntries(new FormData(form)));document.querySelector("#status").textContent=status;document.querySelector("#reason").textContent=reason;};form.addEventListener("change",render);render();}
const metric=document.querySelector("#metric");
if(metric){const render=()=>{const [model,base,note,decimals]=metrics[metric.value];const max=Math.max(model,base);document.querySelector("#model-bar").style.width=(100*model/max)+"%";document.querySelector("#base-bar").style.width=(100*base/max)+"%";document.querySelector("#model-num").textContent=model.toFixed(decimals);document.querySelector("#base-num").textContent=base.toFixed(decimals);document.querySelector("#interpretation").textContent=note;};metric.addEventListener("change",render);render();}
document.querySelector("#print")?.addEventListener("click",()=>window.print());
const legacy={"about":"cv/","projects":"projects/","bachelor":"projects/bachelor-real-time-detection/","bachelor-project":"projects/bachelor-real-time-detection/","fpl-ai":"projects/fantasy-football-ai/","fantasy-football-ai":"projects/fantasy-football-ai/","bajazzo":"projects/bajazzo/","contact":"contact/"};
const hash=location.hash.match(/^#\/([\w-]+)$/);if(hash&&legacy[hash[1]]){const root=new URL("../",import.meta.url);location.replace(new URL(legacy[hash[1]],root));}
