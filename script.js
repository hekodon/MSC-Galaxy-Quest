const launchButton = document.getElementById('launchButton');
const statusPanel = document.getElementById('statusPanel');
const warpOverlay = document.getElementById('warpOverlay');
const statusModal = document.getElementById('statusModal');
const modalClose = document.getElementById('modalClose');
const scene = document.getElementById('scene');

const launchSteps = [
  'Power systems initializing...',
  'Cargo bay sealed and verified...',
  'Navigation arrays aligning...',
  'Flight trajectory engaged...',
  'Warp field charging...'
];

let currentStep = 0;
let launchInProgress = false;

function setStatus(message) {
  statusPanel.textContent = message;
}

function openModal() {
  statusModal.classList.remove('hidden');
  requestAnimationFrame(() => statusModal.classList.add('visible'));
}

function closeModal() {
  statusModal.classList.remove('visible');
  setTimeout(() => {
    statusModal.classList.add('hidden');
  }, 280);
  scene.classList.remove('warping');
  launchButton.classList.remove('active', 'warp');
  launchButton.removeAttribute('aria-disabled');
  warpOverlay.classList.remove('active');
  setTimeout(() => warpOverlay.classList.add('hidden'), 320);
  setStatus('SYSTEM READY');
  launchInProgress = false;
}

function startWarpSequence() {
  launchButton.classList.add('warp');
  scene.classList.add('warping');
  warpOverlay.classList.remove('hidden');
  warpOverlay.classList.add('active');
  setStatus('WARP SPEED ENGAGED...');
  setTimeout(() => openModal(), 1200);
}

function launchStep() {
  if (currentStep < launchSteps.length) {
    setStatus(launchSteps[currentStep]);
    currentStep += 1;
    setTimeout(launchStep, 700);
    return;
  }
  startWarpSequence();
}

function beginLaunch() {
  if (launchInProgress) return;
  launchInProgress = true;
  launchButton.classList.add('active');
  launchButton.setAttribute('aria-disabled', 'true');
  setStatus('LAUNCH SEQUENCE INITIATED...');
  currentStep = 0;
  setTimeout(() => launchStep(), 450);
}

launchButton.addEventListener('click', beginLaunch);
launchButton.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    beginLaunch();
  }
});

modalClose.addEventListener('click', closeModal);
statusModal.addEventListener('click', (event) => {
  if (event.target === statusModal) {
    closeModal();
  }
});
