const DOUBLE_ESCAPE_MS = 1000;

async function loadShowcase(version) {
  const showcase = await import(/* @vite-ignore */ `/showcase/ruxtui_showcase.js?v=${version}`);
  await initialize(showcase, `/showcase/ruxtui_showcase_bg.wasm?v=${version}`);
  return showcase;
}

/**
 * Two previews that download the module at the same time share one cache entry, and Chrome
 * drops the download of one of them when it cannot write it. The second try skips the cache.
 */
export async function initialize(showcase, url) {
  try {
    await showcase.default({ module_or_path: url });
  } catch {
    await showcase.default({ module_or_path: new Request(url, { cache: 'no-store' }) });
  }
}

export async function hasGraphics(view) {
  try {
    if (await view.navigator.gpu?.requestAdapter()) return true;
  } catch {
    // Some browsers expose WebGPU and reject every adapter request.
  }
  return Boolean(view.document.createElement('canvas').getContext('webgl2'));
}

function paint(view, dark) {
  view.document.documentElement.classList.toggle('dark', dark);
}

/**
 * GPUI focuses its keyboard field as soon as it starts, which would pull the reader into
 * the preview. Holds that back until the reader chooses to use it.
 */
export function guardFocus(view) {
  const prototype = view.HTMLElement.prototype;
  const focus = prototype.focus;
  let wanted = null;
  let allowed = false;
  prototype.focus = function (...options) {
    wanted = this;
    if (allowed) focus.apply(this, options);
  };
  const allow = () => {
    allowed = true;
  };
  view.addEventListener('pointerdown', allow, { capture: true });
  return () => {
    allow();
    if (wanted) focus.call(wanted);
  };
}

/** Runs one example in this page and keeps it in step with the site around it. */
export async function start(view, load = loadShowcase) {
  const query = new URLSearchParams(view.location.search);
  const origin = view.location.origin;
  const tell = (message) => view.parent.postMessage(message, origin);

  let dark = query.get('theme') === 'dark';
  let showcase = null;
  paint(view, dark);
  const enter = guardFocus(view);

  view.addEventListener('message', (event) => {
    if (event.origin !== origin || event.source !== view.parent) return;
    if (event.data?.type === 'enter') enter();
    if (event.data?.type !== 'theme') return;
    dark = event.data.dark === true;
    paint(view, dark);
    showcase?.set_dark(dark);
  });

  // GPUI cancels wheel events. Without them the browser scrolls the page around the preview.
  view.addEventListener('wheel', (event) => event.stopImmediatePropagation(), { capture: true });

  // GPUI keeps Tab inside the preview, so the keyboard needs a way out.
  let lastEscape = -Infinity;
  view.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Escape' || event.repeat) return;
      if (event.timeStamp - lastEscape < DOUBLE_ESCAPE_MS) tell({ type: 'leave' });
      lastEscape = event.timeStamp;
    },
    { capture: true },
  );

  if (!(await hasGraphics(view))) {
    tell({ type: 'unsupported' });
    return;
  }
  try {
    showcase = await load(query.get('v') ?? '');
    showcase.run(query.get('example') ?? undefined, dark);
    tell({ type: 'ready' });
  } catch (error) {
    console.error(error);
    tell({ type: 'failed' });
  }
}
