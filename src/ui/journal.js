import { missions, missionStatus, stampCount } from '../data/missions.js';
import { icon } from './icons.js';

// Novi's mission journal: one card per world, a checklist of its goals, and a
// stamp when the mission is complete. Progress is device-local (see
// core/progress.js).
export function journalActivity(ui, progress) {
  const stamps = stampCount(progress);
  const cards = missions.map(mission => {
    const status = missionStatus(progress, mission);
    return `<article class="mission-card${status.complete ? ' stamped' : ''}">
      <header>
        <span class="mission-icon" aria-hidden="true">${icon(status.complete ? 'stamp' : mission.icon)}</span>
        <div class="mission-head">
          <h3>${mission.title}</h3>
          <p class="mission-brief">${mission.briefing}</p>
        </div>
        <span class="mission-state">${status.complete ? `${icon('stamp')} ${mission.stamp}` : `${status.done} of ${status.total}`}</span>
      </header>
      <ul class="mission-goals">
        ${status.goals.map(goal => `<li class="${goal.complete ? 'done' : ''}">${icon(goal.complete ? 'check' : 'pending')}<span>${goal.label}</span></li>`).join('')}
      </ul>
    </article>`;
  }).join('');
  ui.openModal(`<p class="eyebrow">NOVI’S MISSION JOURNAL</p>
    <h2 id="modal-title">${stamps} of ${missions.length} mission stamps</h2>
    <p>Every world is a mission: discover its sights, try its activities, and earn its stamp. Your journal saves on this device only.</p>
    <div class="mission-list">${cards}</div>
    <button class="text-button journal-reset" id="journal-reset">${icon('back')}Start a fresh journal</button>`);
  const modal = ui.elements.modal;
  const reset = modal.querySelector('#journal-reset');
  reset.addEventListener('click', () => {
    if (!reset.dataset.confirm) {
      reset.dataset.confirm = '1';
      reset.innerHTML = `${icon('back')}Tap again to erase the journal on this device`;
      return;
    }
    progress.reset();
    ui.closeModal();
    ui.toast('Journal erased. A fresh universe awaits!');
  });
}
