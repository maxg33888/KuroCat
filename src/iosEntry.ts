// iOS (Capacitor / WKWebView) entry: an in-app pet you can pet, tap and type to.
// iOS does not allow global keyboard hooks or overlays above other apps, so all
// interaction happens inside this page.
import { DEFAULT_TAIL_KEY_IDS, KuroCatEngine } from './catEngine';
import { BUILTIN_WEB_CATS } from '../website/src/builtinCats';
import { HONEY_BEAR } from './honeyBear';
import { catAudio } from './audio';
import { getKeyboardLayout, resolveKeyByVk } from './keyboardLayout';
import type { CatSkinConfig } from './catSkins';

const SKINS: CatSkinConfig[] = [
  HONEY_BEAR,
  ...BUILTIN_WEB_CATS.filter((c) => c.id === 'black' || c.id === 'ragdoll'),
];

const STORE_SKIN = 'honeybear.skin';
const STORE_SOUND = 'honeybear.sound';

function load(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function save(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // private mode etc.
  }
}

const canvas = document.getElementById('pet-canvas') as HTMLCanvasElement;
const stage = document.getElementById('stage') as HTMLElement;
const skinsEl = document.getElementById('skins') as HTMLElement;
const soundBtn = document.getElementById('sound') as HTMLButtonElement;
const typing = document.getElementById('typing') as HTMLTextAreaElement;
const clearBtn = document.getElementById('clear') as HTMLButtonElement;
const hint = document.getElementById('hint') as HTMLElement;

const engine = new KuroCatEngine(canvas, { embedded: true });
engine.setRenderScale(1.0);
engine.setKeyboardConfig('65', 'viewer');
engine.start();

// ---------- skins ----------
function applySkin(id: string): void {
  const skin = SKINS.find((s) => s.id === id) ?? SKINS[0];
  engine.setCatAppearance(skin.id, skin);
  // The bear's stub tail can't reach the keys, so tail-patting is off for it.
  engine.setTailKeyConfig(skin.tailStub ? 'off' : 'smart', DEFAULT_TAIL_KEY_IDS);
  engine.resize();
  save(STORE_SKIN, skin.id);
  for (const btn of skinsEl.querySelectorAll<HTMLButtonElement>('.skin')) {
    btn.setAttribute('aria-selected', String(btn.dataset.id === skin.id));
  }
  document.title = skin.name;
}
for (const s of SKINS) {
  const b = document.createElement('button');
  b.className = 'skin';
  b.dataset.id = s.id;
  b.textContent = s.emoji ?? '🐾';
  b.setAttribute('role', 'tab');
  b.setAttribute('aria-label', s.name);
  b.addEventListener('click', () => applySkin(s.id));
  skinsEl.appendChild(b);
}
applySkin(load(STORE_SKIN) ?? HONEY_BEAR.id);

// ---------- sound ----------
let soundOn = load(STORE_SOUND) !== 'off';
function applySound(): void {
  catAudio.setEnabled(soundOn);
  catAudio.setTypingSoundEnabled(soundOn);
  soundBtn.textContent = soundOn ? '🔊' : '🔇';
  save(STORE_SOUND, soundOn ? 'on' : 'off');
}
soundBtn.addEventListener('click', () => {
  soundOn = !soundOn;
  applySound();
});
applySound();

// ---------- key taps ----------
function keyPan(vk: number): number {
  const spec = resolveKeyByVk(vk, '65');
  if (!spec) return 0;
  const layout = getKeyboardLayout('65');
  const normX = Math.max(0, Math.min(1, (spec.uStart + spec.uWidth * 0.5) / layout.totalUnits));
  return (normX * 2 - 1) * 0.35;
}
function tapVk(vk: number, delayMs = 0, holdMs = 82): void {
  window.setTimeout(() => {
    catAudio.playKeyDown(vk, keyPan(vk));
    engine.onKeyDown(vk, false);
    window.setTimeout(() => {
      catAudio.playKeyUp(vk, keyPan(vk));
      engine.onKeyUp(vk);
    }, holdMs);
  }, delayMs);
}

const LEFT = [0x41, 0x53, 0x44, 0x46, 0x47, 0x51, 0x57, 0x45, 0x52, 0x54, 0x5a, 0x58, 0x43, 0x56];
const RIGHT = [0x48, 0x4a, 0x4b, 0x4c, 0x59, 0x55, 0x49, 0x4f, 0x50, 0x42, 0x4e, 0x4d];
let step = 0;

function vkForChar(ch: string): number {
  const up = ch.toUpperCase();
  if (/^[A-Z0-9]$/.test(up)) return up.charCodeAt(0);
  if (ch === ' ') return 0x20;
  if (ch === '\n') return 0x0d;
  // Non-Latin input (e.g. Chinese): alternate paws naturally.
  step++;
  return step % 2 === 0 ? LEFT[(step * 3) % LEFT.length] : RIGHT[(step * 5) % RIGHT.length];
}

function typeText(text: string): void {
  const chars = Array.from(text).slice(0, 6);
  chars.forEach((ch, i) => tapVk(vkForChar(ch), i * 60, 78));
}

let composing = false;
typing.addEventListener('compositionstart', () => {
  composing = true;
});
typing.addEventListener('compositionend', (e) => {
  composing = false;
  typeText(e.data || '');
});
typing.addEventListener('input', (e) => {
  const ev = e as InputEvent;
  hideHint();
  if (ev.inputType === 'insertCompositionText') {
    // Pinyin keystrokes while composing: one gentle tap per change.
    tapVk(vkForChar('中'), 0, 70);
    return;
  }
  if (composing) return;
  if (ev.inputType.startsWith('delete')) {
    tapVk(0x08);
  } else if (ev.inputType === 'insertLineBreak' || ev.inputType === 'insertParagraph') {
    tapVk(0x0d);
  } else if (ev.data) {
    typeText(ev.data);
  }
});
clearBtn.addEventListener('click', () => {
  typing.value = '';
  tapVk(0x08);
});

// ---------- touch: pet the head, tap keys, boop the nose ----------
function toRel(clientX: number, clientY: number): { x: number; y: number } | null {
  const pt = engine.clientToLogical(clientX, clientY);
  if (!pt) return null;
  const { w, h } = engine.getLogicalSize();
  return { x: pt.x / w, y: pt.y / h };
}

let petting = false;
let hintTimer: number | null = null;
function hideHint(): void {
  if (hintTimer !== null) return;
  hintTimer = window.setTimeout(() => hint.classList.add('gone'), 400);
}

stage.addEventListener('pointerdown', (e) => {
  hideHint();
  typing.blur();
  const key = engine.hitTestKeyAtClientPoint(e.clientX, e.clientY);
  if (key && key.vkCodes.length) {
    tapVk(key.vkCodes[0]);
    return;
  }
  const zone = engine.onCatTapAtClientPoint(e.clientX, e.clientY);
  if (zone === 'head' || zone === 'body' || zone === 'chin') {
    petting = true;
    stage.setPointerCapture(e.pointerId);
    const rel = toRel(e.clientX, e.clientY);
    if (rel) engine.onWindowCursor(rel.x, rel.y, true, 'touch');
  } else if (!zone) {
    catAudio.playMouseDown('left');
    engine.onMouseDown('left');
    window.setTimeout(() => {
      catAudio.playMouseUp('left');
      engine.onMouseUp('left');
    }, 95);
  }
});
stage.addEventListener('pointermove', (e) => {
  if (!petting) return;
  const rel = toRel(e.clientX, e.clientY);
  if (rel) engine.onWindowCursor(rel.x, rel.y, true, 'touch');
});
const endPet = (): void => {
  if (!petting) return;
  petting = false;
  window.setTimeout(() => engine.onWindowCursor(-1, -1, false, 'touch'), 320);
};
stage.addEventListener('pointerup', endPet);
stage.addEventListener('pointercancel', endPet);

// Pause rendering while the app is in the background to save battery.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) engine.stop();
  else engine.start();
});

new ResizeObserver(() => engine.resize()).observe(stage);
