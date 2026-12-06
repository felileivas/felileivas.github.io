// Levantamiento de requerimientos: arma un brief en el navegador. No envía nada por sí solo:
// el usuario decide si lo manda por correo (mailto:) o lo copia.
document.querySelectorAll('[data-intake]').forEach((form) => {
  const box = form.closest('.intake-box');
  const steps = [...form.querySelectorAll('[data-step]')];
  const stepped = form.dataset.mode === 'steps';
  const prev = form.querySelector('[data-prev]');
  const next = form.querySelector('[data-next]');
  const submit = form.querySelector('[type=submit]');
  const label = form.querySelector('[data-label]');
  const brief = box.querySelector('.brief');
  let i = 0;

  const show = () => {
    if (!stepped) return;
    steps.forEach((s, k) => (s.hidden = k !== i));
    prev.hidden = i === 0;
    next.hidden = i === steps.length - 1;
    submit.hidden = i !== steps.length - 1;
    label.textContent = `Paso ${i + 1} de ${steps.length}`;
    form.style.setProperty('--progress', `${((i + 1) / steps.length) * 100}%`);
  };
  const stepValid = () => [...steps[i].querySelectorAll('input,textarea,select')].every((f) => f.reportValidity());
  next?.addEventListener('click', () => { if (stepValid()) { i++; show(); } });
  prev?.addEventListener('click', () => { i--; show(); });
  show();

  const build = () => {
    const d = new FormData(form);
    const needs = d.getAll('need').join(', ') || 'Sin especificar';
    return [
      'BRIEF DE PROYECTO — TICRAFT', '',
      `Nombre: ${d.get('nombre')}`, `Correo: ${d.get('email')}`, `Empresa: ${d.get('empresa') || '—'}`, '',
      `Necesidad: ${needs}`, 'Objetivo / problema:', String(d.get('objetivo')), '',
      `Tecnologías actuales: ${d.get('stack') || '—'}`, `Plazo: ${d.get('plazo')}`, `Presupuesto: ${d.get('presupuesto')}`,
    ].join('\n');
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const text = build();
    box.querySelector('[data-out]').textContent = text;
    box.querySelector('[data-mail]').href = `mailto:contacto@ticraft.cl?subject=${encodeURIComponent('Consulta de proyecto — ' + new FormData(form).get('nombre'))}&body=${encodeURIComponent(text)}`;
    form.hidden = true;
    brief.hidden = false;
    brief.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  box.querySelector('[data-edit]').addEventListener('click', () => { brief.hidden = true; form.hidden = false; });
  box.querySelector('[data-copy]').addEventListener('click', async (e) => {
    try { await navigator.clipboard.writeText(box.querySelector('[data-out]').textContent); e.target.textContent = 'Copiado ✓'; } catch { e.target.textContent = 'Selecciona y copia manualmente'; }
  });
});
