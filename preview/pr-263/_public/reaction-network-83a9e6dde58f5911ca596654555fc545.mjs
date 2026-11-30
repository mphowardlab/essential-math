import Chart from 'https://cdn.jsdelivr.net/npm/chart.js@4/auto/+esm';

// first-order kinetics in a multi-step reaction network
function render({ model, el }) {
    el.insertAdjacentHTML('beforeend', `
    <div class="widget">
      <div class="canvas-container">
        <canvas></canvas>
      </div>
      <label>
        <span class="math"><i>k</i><sub>1</sub> (h<sup>&minus;1</sup>)</span>
        <input type="range" min="0.1" max="1" step="0.01" value="0.36">
        <output></output>
      </label>
      <label>
        <span class="math"><i>k</i><sub>2</sub> (h<sup>&minus;1</sup>)</span>
        <input type="range" min="0.1" max="1" step="0.01" value="0.36">
        <output></output>
      </label>
      <label>
        <span class="math"><i>c</i><sub>A,0</sub> (M)</span>
        <input type="range" min="0" max="2" step="0.1" value="1">
        <output></output>
      </label>
    </div>`);
    const [k1,k2, c0] = el.querySelectorAll('input');

    // time points for plotting curve, every 0.1 from 0 to 10
    const t = Array.from({ length: 101 }, (_, i) => i / 10);

 const chart = new Chart(el.querySelector('canvas'), {
 type: 'line',
 data: {
  labels: t,

  datasets: [
     {
        label: 'c_A',
        borderColor: '#377eb8',
        pointRadius: 0,
     },
    {
        label: 'c_B',
        borderColor: '#e41a1c',
        pointRadius: 0,
     },
    {
         label: 'c_C',
        borderColor: '#4daf4a',
        pointRadius: 0,
    }
]},
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 1.618,
            animation: false,
            events: [],
            plugins: { legend: {display: true, labels: { usePointStyle: true, pointStyle: 'line'}}
},
            scales: {
                x: {
                    type: "linear",
                    min: 0,
                    max: 10,
                    ticks: { stepSize: 2 },
                    grid: { drawTicks: false },
                    title: { display: true, text: 'time (h)' },
                },
                y: {
                    type: "linear",
                    min: 0,
                    max: 2,
                    ticks: { stepSize: 0.5 },
                    grid: { drawTicks: false },
                    title: { display: true, text: 'concentration (M)' },
                },
            },
        },
    });

    
function update() {

 // Analytical solution cA(t) = cA0 exp(-k1 t)

 chart.data.datasets[0].data = t.map((ti) =>
  c0.value * Math.exp(-k1.value * ti)
 );

 // Handle k1 = k2 separately because of discontinuity (cA isn't affected).
 // Solutions below were found using L'Hospital's rule to take the limit as k2 -> k1.

 if (Math.abs(k2.value - k1.value) < 1e-6) {

  // cB(t) = cA0*k*t*exp(-k*t)

  chart.data.datasets[1].data = t.map((ti) =>
   c0.value * k1.value * ti * Math.exp(-k1.value * ti)
  );

  // cC(t) = cA0[1 - (1 + k*t)exp(-k*t)]

  chart.data.datasets[2].data = t.map((ti) =>
   c0.value * (1 - (1 + k1.value*ti)*Math.exp(-k1.value*ti))
  );
 }

 else {

  // cB(t) = cA0(k1/(k2-k1))[exp(-k1 t) - exp(-k2 t)]

  chart.data.datasets[1].data = t.map((ti) =>
   c0.value *
   (k1.value/(k2.value-k1.value)) *
   (Math.exp(-k1.value*ti) - Math.exp(-k2.value*ti))
  );

  // cC(t) = cA0[1 - (k2 exp(-k1 t) - k1 exp(-k2 t))/(k2-k1)]

  chart.data.datasets[2].data = t.map((ti) =>
   c0.value *
   (1 - (k2.value*Math.exp(-k1.value*ti) - k1.value*Math.exp(-k2.value*ti)) / (k2.value-k1.value)
   ));
 }

 chart.update();
 k1.nextElementSibling.value = k1.value;
 k2.nextElementSibling.value = k2.value;
 c0.nextElementSibling.value = c0.value;

}

    k1.oninput = k2.oninput = c0.oninput = update;
    update();


    return () => chart.destroy();
}

export default { render };