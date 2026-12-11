const inputCantidad = document.getElementById('cantidad-nis');
const btnGenerar = document.getElementById('btn-generar-cajas');
const contenedorInputs = document.getElementById('contenedor-inputs-nis');
const btnCalcularSuma = document.getElementById('btn-calcular-suma');
const errorSuma = document.getElementById('error-suma');
const resultadoBox = document.getElementById('resultado-suma-box');
const valorSumaSpan = document.getElementById('valor-suma-nis');
const explicacionDiv = document.getElementById('explicacion-suma');
const loaderOverlay = document.getElementById('loader-overlay');

btnGenerar.addEventListener('click', () => {
  errorSuma.textContent = '';
  resultadoBox.classList.add('hidden');
  contenedorInputs.innerHTML = '';

  const n = parseInt(inputCantidad.value, 10);

  if (isNaN(n) || n < 2 || n > 20) {
    errorSuma.textContent = 'Ingresa una cantidad válida entre 2 y 20 elementos.';
    btnCalcularSuma.classList.add('hidden');
    return;
  }

  for (let i = 1; i <= n; i++) {
    const row = document.createElement('div');
    row.className = 'nis-item';
    row.innerHTML = `
      <label for="nis-${i}">NIS${i}:</label>
      <input type="number" step="any" id="nis-${i}" class="nis-value-input" placeholder="Valor en dB (Ej: 65)">
    `;
    contenedorInputs.appendChild(row);
  }

  btnCalcularSuma.classList.remove('hidden');
});

btnCalcularSuma.addEventListener('click', () => {
  errorSuma.textContent = '';
  resultadoBox.classList.add('hidden');

  const inputs = document.querySelectorAll('.nis-value-input');
  const valores = [];

  for (let i = 0; i < inputs.length; i++) {
    const val = parseFloat(inputs[i].value);
    if (isNaN(val)) {
      errorSuma.textContent = `Por favor, completa el campo NIS${i + 1} con un número válido.`;
      return;
    }
    valores.push(val);
  }

  loaderOverlay.classList.remove('hidden');

  setTimeout(() => {
    loaderOverlay.classList.add('hidden');

    // Suma logarítmica: NIS_total = 10 * log10( sum(10^(NIS_i / 10)) )
    let sumaPotencias = 0;
    const desglose = valores.map(db => {
      const potencia = Math.pow(10, db / 10);
      sumaPotencias += potencia;
      return `10^{${db}/10}`;
    });

    const nisTotal = 10 * Math.log10(sumaPotencias);
    valorSumaSpan.textContent = nisTotal.toFixed(2);

    explicacionDiv.innerHTML = `
      <p><strong>Fórmula de suma energética:</strong> $\\beta_{total} = 10 \\cdot \\log_{10}\\left(\\sum_{i=1}^{n} 10^{\\beta_i / 10}\\right)$</p>
      <p>• <strong>Valores ingresados:</strong> ${valores.map(v => v + ' dB').join(', ')}</p>
      <p>• <strong>Relación energética total:</strong> $${desglose.join(' + ')} = ${sumaPotencias.toExponential(3)}$</p>
      <p>• <strong>Resultado final:</strong> $10 \\cdot \\log_{10}(${sumaPotencias.toExponential(3)}) = \\mathbf{${nisTotal.toFixed(2)}\\text{ dB}}$</p>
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