import{s as d,m as l,b as m,i as t}from"./missions-Qafx5gO0.js";function $(e,n){const r=d(n),c=l.map(a=>{const s=m(n,a);return`<article class="mission-card${s.complete?" stamped":""}">
      <header>
        <span class="mission-icon" aria-hidden="true">${t(s.complete?"stamp":a.icon)}</span>
        <div class="mission-head">
          <h3>${a.title}</h3>
          <p class="mission-brief">${a.briefing}</p>
        </div>
        <span class="mission-state">${s.complete?`${t("stamp")} ${a.stamp}`:`${s.done} of ${s.total}`}</span>
      </header>
      <ul class="mission-goals">
        ${s.goals.map(o=>`<li class="${o.complete?"done":""}">${t(o.complete?"check":"pending")}<span>${o.label}</span></li>`).join("")}
      </ul>
    </article>`}).join("");e.openModal(`<p class="eyebrow">NOVI’S MISSION JOURNAL</p>
    <h2 id="modal-title">${r} of ${l.length} mission stamps</h2>
    <p>Every world is a mission: discover its sights, try its activities, and earn its stamp. Your journal saves on this device only.</p>
    <div class="mission-list">${c}</div>
    <button class="text-button journal-reset" id="journal-reset">${t("back")}Start a fresh journal</button>`);const i=e.elements.modal.querySelector("#journal-reset");i.addEventListener("click",()=>{if(!i.dataset.confirm){i.dataset.confirm="1",i.innerHTML=`${t("back")}Tap again to erase the journal on this device`;return}n.reset(),e.closeModal(),e.toast("Journal erased. A fresh universe awaits!")})}export{$ as journalActivity};
