const inputNis1 = document.getElementById('nis-inicial');
const inputNis2 = document.getElementById('nis-final');
const inputD1 = document.getElementById('dist-inicial');
const btnCalcularDist = document.getElementById('btn-calcular-dist');
const errorDist = document.getElementById('error-dist');
const resultadoBox = document.getElementById('resultado-dist-box');
const spanD2 = document.getElementById('valor-d2');
const spanDeltaD = document.getElementById('valor-delta-d');
const explicacionDiv = document.getElementById('explicacion-dist');
const loaderOverlay = document.getElementById('loader-overlay');

btnCalcularDist.addEventListener('click', () => {
  errorDist.textContent = '';
  resultadoBox.classList.add('hidden');

  const beta1 = parseFloat(inputNis1.value);
  const beta2 = parseFloat(inputNis2.value);
  const d1 = parseFloat(inputD1.value);

  if (isNaN(beta1) || isNaN(beta2) || isNaN(d1)) {
    errorDist.textContent = 'Por favor, completa los tres campos con valores numéricos.';
    return;
  }

  if (d1 <= 0) {
    errorDist.textContent = 'La distancia inicial (d₁) debe ser mayor que 0 metros.';
    return;
  }

  loaderOverlay.classList.remove('hidden');

  setTimeout(() => {
    loaderOverlay.classList.add('hidden');

    // Fórmula: beta2 - beta1 = 20 * log10(d1 / d2)
    // Despejando d2: d2 = d1 * 10^((beta1 - beta2) / 20)
    const diferenciaNis = beta1 - beta2;
    const d2 = d1 * Math.pow(10, diferenciaNis / 20);
    const variacion = d2 - d1;

    spanD2.textContent = d2.toFixed(2);
    const signo = variacion >= 0 ? '+' : '';
    spanDeltaD.textContent = `${signo}${variacion.toFixed(2)}`;

    const movimientoTexto = variacion > 0 
      ? `La fuente (o el oyente) se <strong>alejó</strong> ${variacion.toFixed(2)} m respecto a la posición inicial.` 
      : variacion < 0 
        ? `La fuente (o el oyente) se <strong>acercó</strong> ${Math.abs(variacion).toFixed(2)} m respecto a la posición inicial.`
        : `No hubo desplazamiento (la distancia se mantuvo igual).`;

      explicacionDiv.innerHTML = `
      <p><strong>Fórmula despejada:</strong> $d_2 = d_1 \\cdot 10^{(\\beta_1 - \\beta_2)/20}$</p>
      <p>• <strong>Diferencia de nivel ($\\beta_1 - \\beta_2$):</strong> ${beta1} dB - ${beta2} dB = ${diferenciaNis.toFixed(2)} dB</p>
      <p>• <strong>Cálculo de $d_2$:</strong> $${d1}\\text{ m} \\cdot 10^{${diferenciaNis.toFixed(2)}/20} = \\mathbf{${d2.toFixed(2)}\\text{ m}}$$</p>
      <p>• <strong>Variación ($\\Delta d = d_2 - d_1$):</strong> $${d2.toFixed(2)}\\text{ m} - ${d1}\\text{ m} = \\mathbf{${signo}${variacion.toFixed(2)}\\text{ m}}$$</p>
      <p>${movimientoTexto}</p>
    `;
    resultadoBox.classList.remove('hidden');
    renderizarMathJax(resultadoBox);
  }, 1300);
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