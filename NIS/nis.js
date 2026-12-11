const ejemplos = [
  { fuente: 'Umbral de audición humana', db: '0 dB', intensidad: '10⁻¹² W/m²' },
  { fuente: 'Susurro suave / Estudio de grabación', db: '20 dB', intensidad: '10⁻¹⁰ W/m²' },
  { fuente: 'Biblioteca tranquila', db: '40 dB', intensidad: '10⁻⁸ W/m²' },
  { fuente: 'Conversación normal a 1 metro', db: '60 dB', intensidad: '10⁻⁶ W/m²' },
  { fuente: 'Tráfico urbano intenso', db: '80 dB', intensidad: '10⁻⁴ W/m²' },
  { fuente: 'Concierto de rock / Taladro eléctrico', db: '110 dB', intensidad: '10⁻¹ W/m²' },
  { fuente: 'Umbral del dolor', db: '120 dB', intensidad: '1 W/m²' }
];

const contenedor = document.getElementById('lista-ejemplos');

ejemplos.forEach(item => {
  const div = document.createElement('div');
  div.className = 'example-row';
  div.innerHTML = `
    <div>
      <strong>${item.fuente}</strong>
      <p class="hint" style="margin:0;">Intensidad: ${item.intensidad}</p>
    </div>
    <span class="example-db">${item.db}</span>
  `;
  contenedor.appendChild(div);
});