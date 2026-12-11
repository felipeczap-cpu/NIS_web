const inputIntensidad = document.getElementById('intensidad-input');
const btnPotencia = document.getElementById('btn-potencia');
const btnCalcular = document.getElementById('btn-calcular-nis');
const errorMsg = document.getElementById('error-msg');
const resultadoBox = document.getElementById('resultado-box');
const valorNisSpan = document.getElementById('valor-nis');
const explicacionNisDiv = document.getElementById('explicacion-nis');
const loaderOverlay = document.getElementById('loader-overlay');

// Botón auxiliar para insertar x10^()
btnPotencia.addEventListener('click', () => {
  const actual = inputIntensidad.value.trim();
  if (actual === '') {
    inputIntensidad.value = '1x10^(';
  } else {
    inputIntensidad.value += 'x10^(';
  }
  inputIntensidad.focus();
});

// Función para interpretar expresiones como "2.5x10^(-6)" o "10^-12"
function parsearIntensidad(texto) {
  let limpio = texto.replace(/\s+/g, '').toLowerCase();
  // Reemplazar "x10^" o "*10^" por "e"
  limpio = limpio.replace(/(x|\*)10\^/g, 'e');
  // Si empieza directamente con "10^", convertir a "1e"
  if (limpio.startsWith('10^')) {
    limpio = '1e' + limpio.slice(3);
  }
  // Quitar paréntesis alrededor del exponente
  limpio = limpio.replace(/[()]/g, '');
  return Number(limpio);
}

function mostrarLoaderYResultado(callback) {
  loaderOverlay.classList.remove('hidden');
  setTimeout(() => {
    loaderOverlay.classList.add('hidden');
    callback();
  }, 1300);
}

btnCalcular.addEventListener('click', () => {
  errorMsg.textContent = '';
  resultadoBox.classList.add('hidden');

  const rawValue = inputIntensidad.value;
  if (!rawValue.trim()) {
    errorMsg.textContent = 'Por favor, ingresa un valor de intensidad sonora.';
    return;
  }

  const intensidad = parsearIntensidad(rawValue);
  const I0 = 1e-12; // Umbral de audición

  if (isNaN(intensidad) || intensidad <= 0) {
    errorMsg.textContent = 'Formato inválido. Ejemplo válido: 1x10^(-6) o 0.0001';
    return;
  }

  // Validación del rango audible: 10^-12 W/m^2 hasta 1 W/m^2
  if (intensidad < 1e-12 || intensidad > 1) {
    errorMsg.textContent = 'El valor debe estar dentro del rango audible humano: entre 10⁻¹² W/m² y 1 W/m².';
    return;
  }

  mostrarLoaderYResultado(() => {
    const nis = 10 * Math.log10(intensidad / I0);
    valorNisSpan.textContent = nis.toFixed(2);

    explicacionNisDiv.innerHTML = `
      <p><strong>Fórmula utilizada:</strong> $\\beta = 10 \\cdot \\log_{10}\\left(\\frac{I}{I_0}\\right)$</p>
      <p>• <strong>Intensidad ingresada ($I$):</strong> ${intensidad.toExponential(2)} W/m²</p>
      <p>• <strong>Intensidad de referencia ($I_0$):</strong> $1 \\times 10^{-12}$ W/m² (umbral de audición)</p>
      <p>• <strong>Cálculo:</strong> $10 \\cdot \\log_{10}(${(intensidad / I0).toExponential(2)}) = \\mathbf{${nis.toFixed(2)}\\text{ dB}}$</p>
    `;
    resultadoBox.classList.remove('hidden');
    renderizarMathJax(resultadoBox);

    function renderizarMathJax(contenedor, intentos = 0) {
  if (window.MathJax && typeof window.MathJax.typesetPromise === 'function') {
    window.MathJax.typesetClear([contenedor]);
    window.MathJax.typesetPromise([contenedor]).catch((err) => {
      console.error('Error en MathJax:', err);
    });
  } else if (intentos < 20) {
    // Reintenta cada 100 ms hasta 2 segundos si aún está cargando el script
    setTimeout(() => renderizarMathJax(contenedor, intentos + 1), 100);
  }
}
  });
});