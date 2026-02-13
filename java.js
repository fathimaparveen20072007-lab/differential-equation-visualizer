let chart;

// Euler Method
function eulerMethod(f, y0, h, tmax) {
    let t = 0;
    let y = y0;

    let tValues = [];
    let yValues = [];

    while (t <= tmax) {
        tValues.push(t);
        yValues.push(y);

        y = y + h * f(t, y);
        t = t + h;
    }

    return { tValues, yValues };
}

function solve() {

    const equation = document.getElementById("equationSelect").value;
    const y0 = parseFloat(document.getElementById("y0").value);
    const h = parseFloat(document.getElementById("step").value);
    const tmax = parseFloat(document.getElementById("tmax").value);

    const f = new Function("t", "y", "return " + equation);

    const result = eulerMethod(f, y0, h, tmax);

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(document.getElementById("chart"), {
        type: "line",
        data: {
            labels: result.tValues,
            datasets: [{
                label: "Numerical Solution (Euler Method)",
                data: result.yValues,
                borderColor: "red",
                fill: false,
                tension: 0.2
            }]
        },
        options: {
            scales: {
                x: {
                    title: { display: true, text: "t" }
                },
                y: {
                    title: { display: true, text: "y(t)" }
                }
            }
        }
    });
}