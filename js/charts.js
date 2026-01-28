// Chart.js configuration
Chart.defaults.font.family = "'Avenir LT Std', 'Avenir', 'Helvetica Neue', sans-serif";
Chart.defaults.font.size = 12;

// Milk Production Chart
const milkProductionCtx = document.getElementById('milkProductionChart').getContext('2d');
new Chart(milkProductionCtx, {
    type: 'line',
    data: {
        labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
        datasets: [{
            label: 'Liters per Lactation',
            data: [1200, 1245, 1298, 1356, 1402, 1465, 1512, 1578, 1624, 1668, 1704],
            borderColor: '#002456',
            backgroundColor: 'rgba(0, 36, 86, 0.1)',
            tension: 0.4,
            fill: true,
            pointRadius: 4,
            pointHoverRadius: 6
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.parsed.y + ' liters';
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: false,
                min: 1000,
                ticks: {
                    callback: function(value) {
                        return value + ' L';
                    }
                }
            }
        }
    }
});

// Genetic Merit Chart
const geneticMeritCtx = document.getElementById('geneticMeritChart').getContext('2d');
new Chart(geneticMeritCtx, {
    type: 'bar',
    data: {
        labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
        datasets: [{
            label: 'RBV Index',
            data: [100, 104, 109, 114, 118, 123, 127, 131, 134, 136, 138],
            backgroundColor: '#FFDD00',
            borderColor: '#003974',
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return 'Index: ' + context.parsed.y;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: false,
                min: 90,
                max: 150
            }
        }
    }
});

// Participation Growth Chart
const participationCtx = document.getElementById('participationChart').getContext('2d');
new Chart(participationCtx, {
    type: 'line',
    data: {
        labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
        datasets: [{
            label: 'Number of Farms',
            data: [488, 542, 612, 698, 765, 834, 920, 1015, 1102, 1186, 1250],
            borderColor: '#003974',
            backgroundColor: 'rgba(0, 57, 116, 0.1)',
            tension: 0.4,
            fill: true,
            pointRadius: 4,
            pointHoverRadius: 6
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: { legend: { display: false } },
        scales: {
            y: {
                beginAtZero: false,
                min: 400,
                ticks: {
                    callback: function(value) {
                        return value + ' farms';
                    }
                }
            }
        }
    }
});

// Milk Quality Chart
const milkQualityCtx = document.getElementById('milkQualityChart').getContext('2d');
new Chart(milkQualityCtx, {
    type: 'line',
    data: {
        labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
        datasets: [{
            label: 'Milk Fat %',
            data: [5.8, 5.9, 6.0, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.65, 6.7],
            borderColor: '#002456',
            backgroundColor: 'rgba(0, 36, 86, 0.1)',
            tension: 0.4,
            pointRadius: 4,
            pointHoverRadius: 6
        }, {
            label: 'Protein %',
            data: [3.9, 4.0, 4.05, 4.1, 4.15, 4.2, 4.25, 4.3, 4.35, 4.38, 4.4],
            borderColor: '#FFDD00',
            backgroundColor: 'rgba(255, 221, 0, 0.1)',
            tension: 0.4,
            pointRadius: 4,
            pointHoverRadius: 6
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: true,
                position: 'bottom'
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.dataset.label + ': ' + context.parsed.y + '%';
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: false,
                min: 3.5,
                max: 7.0,
                ticks: {
                    callback: function(value) {
                        return value + '%';
                    }
                }
            }
        }
    }
});
