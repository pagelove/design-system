/* Shared progressive enhancement; each example remains readable without JavaScript. */
const params = new URLSearchParams(location.search);
const {design, mode} = DesignSelection.resolve(designCatalog, params.get('design'), params.get('mode'));
document.documentElement.dataset.design = design.id;
document.documentElement.dataset.theme = mode;
const form = document.querySelector('.preview-tools form');
form.elements.design.replaceChildren(...designCatalog.designs.map(d => new Option(d.name, d.id)));
form.elements.design.value = design.id;
form.elements.mode.replaceChildren(...design.modes.map(m => new Option(m, m)));
form.elements.mode.value = mode;
form.elements.mode.disabled = design.modes.length === 1;
form.hidden = false;
for (const name of ['design', 'mode']) form.elements[name].addEventListener('change', event => {
  const url = new URL(location.href);
  url.searchParams.set(name, event.target.value);
  if (name === 'design') url.searchParams.delete('mode');
  location.assign(url);
});
for (const link of document.querySelectorAll('[data-composition-link]')) {
  const url = new URL(link.href);
  url.searchParams.set('design', design.id);
  url.searchParams.set('mode', mode);
  link.href = url;
}
const nav = document.querySelector('.composition-nav');
// Actual header height accommodates enlarged and localized navigation.
new ResizeObserver(() => {
  const clearance = getComputedStyle(nav).position === 'sticky' ? nav.getBoundingClientRect().height + 16 : 16;
  document.body.style.setProperty('--composition-clearance', `${clearance}px`);
}).observe(nav);
const size = document.querySelector('#reading-size');
if (size) {
  document.querySelector('#reading-controls').hidden = false;
  const resetReading = () => {
    size.value = '100';
    document.querySelector('.sample-content').style.removeProperty('--reading-size');
    document.querySelector('#reading-status').textContent = 'Changes apply to this sample and reset on reload.';
  };
  resetReading();
  // Firefox can restore native form values after deferred scripts finish.
  window.addEventListener('pageshow', resetReading);
  size.addEventListener('change', () => {
    document.querySelector('.sample-content').style.setProperty('--reading-size', `${Number(size.value) / 100}rem`);
    document.querySelector('#reading-status').textContent = `Sample reading size: ${size.value}%. This preview resets on reload.`;
  });
}
document.documentElement.dataset.ready = 'true';
