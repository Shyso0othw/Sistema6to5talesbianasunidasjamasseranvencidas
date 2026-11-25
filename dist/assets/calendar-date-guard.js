(function () {
  function fechaLocalISO(date) {
    var d = date || new Date();
    return (
      d.getFullYear() +
      '-' +
      String(d.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(d.getDate()).padStart(2, '0')
    );
  }

  window.__fechaLocalISO = fechaLocalISO;
  window.__fechaMinimaInput = function () {
    return fechaLocalISO(new Date());
  };
  window.__esFechaPasada = function (value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false;
    return value < fechaLocalISO(new Date());
  };

  var formSelectors = [
    '.cd-form',
    '.mq-personal-formulario',
    '.mq-docente-formulario',
  ];

  function applyMin() {
    var minimo = fechaLocalISO(new Date());
    document.querySelectorAll('input[type="date"]').forEach(function (input) {
      if (!formSelectors.some(function (selector) {
        return input.closest(selector);
      })) return;
      if (input.getAttribute('min') !== minimo) {
        input.setAttribute('min', minimo);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyMin);
  } else {
    applyMin();
  }

  var observer = new MutationObserver(function () {
    applyMin();
  });
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['type', 'class'],
  });

  window.addEventListener('submit', function (event) {
    var form = event.target;
    if (!form || !form.matches || !form.matches(formSelectors.join(','))) return;
    var input = form.querySelector('input[type="date"]');
    if (!input || !input.value) return;
    if (!window.__esFechaPasada(input.value)) return;
    event.preventDefault();
    event.stopPropagation();
    input.setCustomValidity('No se pueden elegir fechas pasadas.');
    input.reportValidity();
  }, true);

  document.addEventListener('input', function (event) {
    var input = event.target;
    if (input && input.matches && input.matches('input[type="date"]')) {
      input.setCustomValidity('');
    }
  }, true);
})();
