 
let processes = [];
let chart;

function addProcess() {

  const process = document.getElementById("process").value;
  const burst = parseInt(document.getElementById("burst").value);
  const priority = parseInt(document.getElementById("priority").value);

  if (!process || isNaN(burst) || isNaN(priority)) {
    alert("Please enter valid details");
    return;
  }

  processes.push({ process, burst, priority });

  alert("Process Added Successfully");

  document.getElementById("process").value = "";
  document.getElementById("burst").value = "";
  document.getElementById("priority").value = "";
}

function display(processList) {

  const table = document.getElementById("tableBody");
  table.innerHTML = "";

  let waiting = 0;
  let totalWT = 0;
  let totalTAT = 0;

  let labels = [];
  let wtData = [];
  let tatData = [];

  processList.forEach((p) => {

    let tat = waiting + p.burst;

    totalWT += waiting;
    totalTAT += tat;

    table.innerHTML += `
      <tr>
        <td>${p.process}</td>
        <td>${p.burst}</td>
        <td>${p.priority}</td>
        <td>${waiting}</td>
        <td>${tat}</td>
      </tr>
    `;

    labels.push(p.process);
    wtData.push(waiting);
    tatData.push(tat);

    waiting += p.burst;
  });

  document.getElementById("avgWT").innerText =
    "Average Waiting Time: " + (totalWT / processList.length).toFixed(2);

  document.getElementById("avgTAT").innerText =
    "Average Turnaround Time: " + (totalTAT / processList.length).toFixed(2);

  drawChart(labels, wtData, tatData);
}

function runFCFS() {
  display(processes);
}

function runSJF() {

  const sorted = [...processes].sort((a, b) => a.burst - b.burst);
  display(sorted);
}

function runPriority() {

  const sorted = [...processes].sort((a, b) => a.priority - b.priority);
  display(sorted);
}

function drawChart(labels, wtData, tatData) {

  const ctx = document.getElementById("chart");

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Waiting Time',
          data: wtData
        },
        {
          label: 'Turnaround Time',
          data: tatData
        }
      ]
    }
  });
}
