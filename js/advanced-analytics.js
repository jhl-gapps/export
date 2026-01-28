// Advanced Analytics - Charts and Visualizations for NDHI System

// Chart.js default settings
Chart.defaults.font.family = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
Chart.defaults.font.size = 12;

// Generate month labels for predictions
function generateFutureMonths(count = 12) {
    const labels = [];
    const currentDate = new Date();
    
    for (let i = 0; i < count; i++) {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth() + i, 1);
        labels.push(date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' }));
    }
    
    return labels;
}

// 1. PREDICTION CHART - ML-based forecasting
const predictionCtx = document.getElementById('predictionChart');
if (predictionCtx) {
    const futureMonths = generateFutureMonths(12);
    
    new Chart(predictionCtx, {
        type: 'line',
        data: {
            labels: futureMonths,
            datasets: [{
                label: 'Predicted Milk Production',
                data: [18.5, 18.8, 19.2, 19.4, 19.1, 18.9, 18.7, 19.0, 19.3, 19.6, 19.8, 20.1],
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
                fill: true
            }, {
                label: 'Confidence Interval (Upper)',
                data: [19.2, 19.6, 20.1, 20.4, 20.0, 19.8, 19.5, 19.9, 20.3, 20.7, 21.0, 21.4],
                borderColor: 'rgba(59, 130, 246, 0.3)',
                backgroundColor: 'rgba(59, 130, 246, 0.05)',
                borderDash: [5, 5],
                tension: 0.4,
                fill: '-1',
                pointRadius: 0
            }, {
                label: 'Confidence Interval (Lower)',
                data: [17.8, 18.0, 18.3, 18.4, 18.2, 18.0, 17.9, 18.1, 18.3, 18.5, 18.6, 18.8],
                borderColor: 'rgba(59, 130, 246, 0.3)',
                backgroundColor: 'rgba(59, 130, 246, 0.05)',
                borderDash: [5, 5],
                tension: 0.4,
                fill: false,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: '12-Month Milk Production Forecast (ML-Based Prediction)'
                },
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Milk Yield (kg/cow/day)'
                    },
                    beginAtZero: false
                }
            }
        }
    });
}

// 2. ECONOMIC CHART - Profitability analysis
const economicCtx = document.getElementById('economicChart');
if (economicCtx) {
    const last12Months = Array.from({length: 12}, (_, i) => {
        const date = new Date();
        date.setMonth(date.getMonth() - (11 - i));
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
    });
    
    new Chart(economicCtx, {
        type: 'bar',
        data: {
            labels: last12Months,
            datasets: [{
                label: 'Revenue',
                data: [1045000, 1062000, 1098000, 1115000, 1087000, 1125000, 1148000, 1132000, 1156000, 1178000, 1195000, 1210000],
                backgroundColor: 'rgba(34, 197, 94, 0.7)',
                yAxisID: 'y'
            }, {
                label: 'Costs',
                data: [612000, 625000, 638000, 645000, 632000, 652000, 665000, 658000, 672000, 685000, 695000, 705000],
                backgroundColor: 'rgba(239, 68, 68, 0.7)',
                yAxisID: 'y'
            }, {
                label: 'Profit Margin (%)',
                data: [41.4, 41.1, 41.9, 42.1, 41.9, 42.1, 42.1, 41.9, 41.9, 41.8, 41.8, 41.7],
                type: 'line',
                borderColor: '#ff6b35',
                backgroundColor: 'rgba(255, 107, 53, 0.1)',
                yAxisID: 'y1',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Monthly Economic Performance'
                },
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Amount (₱)'
                    },
                    ticks: {
                        callback: function(value) {
                            return '₱' + (value/1000) + 'k';
                        }
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Profit Margin (%)'
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}

// 3. FEED EFFICIENCY CHART
const feedEfficiencyCtx = document.getElementById('feedEfficiencyChart');
if (feedEfficiencyCtx) {
    const scatterData = [];
    
    // Generate realistic feed efficiency data
    for (let i = 0; i < 87; i++) {
        const dmi = 18 + Math.random() * 10; // Dry matter intake
        const milk = dmi * (1.3 + Math.random() * 0.6); // Milk production based on DMI
        scatterData.push({
            x: dmi,
            y: milk,
            r: 5
        });
    }
    
    new Chart(feedEfficiencyCtx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Individual Cow Performance',
                data: scatterData,
                backgroundColor: 'rgba(30, 60, 114, 0.6)',
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Feed Efficiency: Milk Production vs Dry Matter Intake'
                },
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Dry Matter Intake (kg/day)'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Milk Production (kg/day)'
                    }
                }
            }
        }
    });
}

// 4. GENETIC PROGRESS CHART
const geneticProgressCtx = document.getElementById('geneticProgressChart');
if (geneticProgressCtx) {
    const years = [];
    for (let i = 10; i >= 0; i--) {
        years.push((2026 - i).toString());
    }
    
    new Chart(geneticProgressCtx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [{
                label: 'Your Farm Genetic Merit',
                data: [100, 104, 109, 114, 118, 123, 128, 133, 137, 140, 142],
                borderColor: '#1e3c72',
                backgroundColor: 'rgba(30, 60, 114, 0.1)',
                tension: 0.4,
                fill: true
            }, {
                label: 'National Average',
                data: [100, 102, 104, 107, 110, 113, 116, 120, 123, 126, 128],
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                tension: 0.4,
                fill: false,
                borderDash: [5, 5]
            }, {
                label: 'Top 10% Average',
                data: [100, 106, 112, 119, 126, 133, 140, 147, 153, 158, 162],
                borderColor: '#22c55e',
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                tension: 0.4,
                fill: false,
                borderDash: [3, 3]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Genetic Merit Progress (10-Year Trend)'
                },
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Genetic Merit Index (Base Year 2016 = 100)'
                    },
                    beginAtZero: false
                }
            }
        }
    });
}

// 5. HEALTH CHART - Disease incidence tracking
const healthCtx = document.getElementById('healthChart');
if (healthCtx) {
    const last12Months = Array.from({length: 12}, (_, i) => {
        const date = new Date();
        date.setMonth(date.getMonth() - (11 - i));
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
    });
    
    new Chart(healthCtx, {
        type: 'bar',
        data: {
            labels: last12Months,
            datasets: [{
                label: 'Mastitis Cases',
                data: [3, 2, 4, 3, 2, 2, 1, 2, 3, 2, 1, 2],
                backgroundColor: 'rgba(239, 68, 68, 0.7)',
                stack: 'stack0'
            }, {
                label: 'Metabolic Disorders',
                data: [1, 2, 1, 0, 1, 1, 2, 1, 0, 1, 1, 0],
                backgroundColor: 'rgba(251, 191, 36, 0.7)',
                stack: 'stack0'
            }, {
                label: 'Reproductive Issues',
                data: [2, 1, 2, 3, 2, 1, 1, 2, 2, 1, 2, 1],
                backgroundColor: 'rgba(168, 85, 247, 0.7)',
                stack: 'stack0'
            }, {
                label: 'Herd Health Score',
                data: [88, 90, 87, 89, 91, 92, 93, 91, 90, 92, 93, 92],
                type: 'line',
                borderColor: '#22c55e',
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                yAxisID: 'y1',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Herd Health Monitoring'
                },
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    stacked: true,
                    title: {
                        display: true,
                        text: 'Number of Cases'
                    }
                },
                y1: {
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Health Score (0-100)'
                    },
                    grid: {
                        drawOnChartArea: false
                    },
                    min: 80,
                    max: 100
                }
            }
        }
    });
}

// 6. SUSTAINABILITY CHART
const sustainabilityCtx = document.getElementById('sustainabilityChart');
if (sustainabilityCtx) {
    new Chart(sustainabilityCtx, {
        type: 'radar',
        data: {
            labels: ['Carbon Footprint', 'Water Efficiency', 'Waste Management', 'Energy Use', 'Biodiversity', 'Animal Welfare'],
            datasets: [{
                label: 'Your Farm',
                data: [82, 75, 85, 68, 72, 92],
                borderColor: '#1e3c72',
                backgroundColor: 'rgba(30, 60, 114, 0.2)',
                pointBackgroundColor: '#1e3c72',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#1e3c72'
            }, {
                label: 'Industry Best Practice',
                data: [92, 88, 90, 85, 82, 95],
                borderColor: '#22c55e',
                backgroundColor: 'rgba(34, 197, 94, 0.2)',
                pointBackgroundColor: '#22c55e',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#22c55e',
                borderDash: [5, 5]
            }, {
                label: 'National Average',
                data: [65, 62, 70, 58, 60, 75],
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                pointBackgroundColor: '#ef4444',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#ef4444',
                borderDash: [3, 3]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Sustainability Performance Radar'
                },
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20
                    }
                }
            }
        }
    });
}

// Filter change handlers
document.getElementById('farmFilter')?.addEventListener('change', function() {
    console.log('Farm filter changed to:', this.value);
    // In a real application, this would reload data
});

document.getElementById('periodFilter')?.addEventListener('change', function() {
    console.log('Period filter changed to:', this.value);
    // In a real application, this would reload data
});

document.getElementById('metricFilter')?.addEventListener('change', function() {
    console.log('Metric filter changed to:', this.value);
    // In a real application, this would reload data
});
