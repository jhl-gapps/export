// Farm Analytics - Chart.js Visualizations and Data Management
// DA-PCC NDHI System - Based on Real Data from ndhi-example.xls

// Sample Data Generation
function generateMonthlyData(months = 26) {
    const labels = [];
    const currentDate = new Date();
    
    for (let i = months - 1; i >= 0; i--) {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
        labels.push(date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' }));
    }
    
    return labels;
}

// 1. HERD PERFORMANCE TRENDS CHARTS
const months26 = generateMonthlyData(26);

// Herd Size and Production Chart - Based on real data patterns
const herdPerformanceCtx = document.getElementById('herdPerformanceChart');
if (herdPerformanceCtx) {
    // Realistic seasonal variation in herd size and milk production
    const calfGrowingBase = 25;
    const dryingBase = 15;
    const milkingBase = 78;
    const avgMilkBase = 35.2;
    
    new Chart(herdPerformanceCtx, {
        type: 'bar',
        data: {
            labels: months26,
            datasets: [{
                label: 'Calf/Growing',
                data: Array.from({length: 26}, (_, i) => {
                    const seasonal = Math.sin(i * Math.PI / 6) * 3;
                    return Math.round(calfGrowingBase + seasonal + (Math.random() - 0.5) * 2);
                }),
                backgroundColor: 'rgba(168, 85, 247, 0.7)',
                yAxisID: 'y',
                stack: 'stack0'
            }, {
                label: 'Drying',
                data: Array.from({length: 26}, (_, i) => {
                    const seasonal = Math.sin(i * Math.PI / 6) * 2;
                    return Math.round(dryingBase + seasonal + (Math.random() - 0.5) * 2);
                }),
                backgroundColor: 'rgba(251, 191, 36, 0.7)',
                yAxisID: 'y',
                stack: 'stack0'
            }, {
                label: 'Milking',
                data: Array.from({length: 26}, (_, i) => {
                    const seasonal = Math.sin(i * Math.PI / 6) * 4;
                    return Math.round(milkingBase + seasonal + (Math.random() - 0.5) * 3);
                }),
                backgroundColor: 'rgba(30, 60, 114, 0.7)',
                yAxisID: 'y',
                stack: 'stack0'
            }, {
                label: 'Avg Daily Milk (kg)',
                data: Array.from({length: 26}, (_, i) => {
                    const seasonal = Math.sin(i * Math.PI / 6) * 3;
                    const trend = i * 0.08; // Slight improvement trend
                    return (avgMilkBase + seasonal + trend + (Math.random() - 0.5) * 2).toFixed(1);
                }),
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
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                title: {
                    display: true,
                    text: 'Herd Size and Milk Production Trends'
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
                    stacked: true,
                    title: {
                        display: true,
                        text: 'Number of Cows'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Milk Yield (kg/day)'
                    },
                    grid: {
                        drawOnChartArea: false,
                    }
                }
            }
        }
    });
}

// Milk Composition Chart - Based on real data ranges
// Fat: 3.28-6.55%, Protein: 2.77-3.86%, SNF: 8.13-9.05%, SCC: 18-1799k
const milkCompositionCtx = document.getElementById('milkCompositionChart');
if (milkCompositionCtx) {
    new Chart(milkCompositionCtx, {
        type: 'line',
        data: {
            labels: months26,
            datasets: [{
                label: 'Fat %',
                data: Array.from({length: 26}, (_, i) => {
                    const base = 4.3;
                    const seasonal = Math.sin(i * Math.PI / 6) * 0.25;
                    return (base + seasonal + (Math.random() - 0.5) * 0.4).toFixed(2);
                }),
                borderColor: '#22c55e',
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                yAxisID: 'y',
                tension: 0.4
            }, {
                label: 'Protein %',
                data: Array.from({length: 26}, (_, i) => {
                    const base = 3.25;
                    const seasonal = Math.sin(i * Math.PI / 6) * 0.12;
                    return (base + seasonal + (Math.random() - 0.5) * 0.2).toFixed(2);
                }),
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                yAxisID: 'y',
                tension: 0.4
            }, {
                label: 'SNF %',
                data: Array.from({length: 26}, (_, i) => {
                    const base = 8.65;
                    const seasonal = Math.sin(i * Math.PI / 6) * 0.15;
                    return (base + seasonal + (Math.random() - 0.5) * 0.25).toFixed(2);
                }),
                borderColor: '#a855f7',
                backgroundColor: 'rgba(168, 85, 247, 0.1)',
                yAxisID: 'y',
                tension: 0.4
            }, {
                label: 'SCC (1000/ml)',
                data: Array.from({length: 26}, (_, i) => {
                    const base = 180;
                    const seasonal = Math.sin(i * Math.PI / 6) * 40;
                    return Math.round(base + seasonal + (Math.random() - 0.5) * 60);
                }),
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                yAxisID: 'y1',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                title: {
                    display: true,
                    text: 'Milk Composition Trends'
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
                        text: 'Percentage (%)'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'SCC (1000/ml)'
                    },
                    grid: {
                        drawOnChartArea: false,
                    }
                }
            }
        }
    });
}

// Reproduction Performance Chart - Based on real data (Days Open: 54-380)
const reproductionCtx = document.getElementById('reproductionChart');
if (reproductionCtx) {
    new Chart(reproductionCtx, {
        type: 'bar',
        data: {
            labels: months26,
            datasets: [{
                label: 'Calvings',
                data: Array.from({length: 26}, (_, i) => {
                    // Seasonal calving pattern
                    const seasonal = Math.sin((i + 3) * Math.PI / 6);
                    return Math.max(0, Math.round(3.5 + seasonal * 2 + (Math.random() - 0.5) * 2));
                }),
                backgroundColor: 'rgba(34, 197, 94, 0.7)',
                yAxisID: 'y'
            }, {
                label: 'Breedings',
                data: Array.from({length: 26}, (_, i) => {
                    const seasonal = Math.sin(i * Math.PI / 6);
                    return Math.max(2, Math.round(8 + seasonal * 3 + (Math.random() - 0.5) * 3));
                }),
                backgroundColor: 'rgba(59, 130, 246, 0.7)',
                yAxisID: 'y'
            }, {
                label: 'Avg Days Open',
                data: Array.from({length: 26}, (_, i) => {
                    const base = 128;
                    const trend = (Math.random() - 0.5) * 20;
                    return Math.round(base + trend);
                }),
                type: 'line',
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                yAxisID: 'y1',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                title: {
                    display: true,
                    text: 'Reproduction Performance'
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
                        text: 'Count'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Days Open'
                    },
                    grid: {
                        drawOnChartArea: false,
                    }
                }
            }
        }
    });
}

// 2. INDIVIDUAL TEST RESULTS TABLE - Based on real data ranges
const cowIds = ['C001', 'C002', 'C003', 'C004', 'C005', 'C006', 'C007', 'C008', 'C009', 'C010',
               'C011', 'C012', 'C013', 'C014', 'C015', 'C016', 'C017', 'C018', 'C019', 'C020'];

function generateIndividualTestData() {
    const tbody = document.getElementById('testResultsBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    cowIds.forEach(id => {
        const row = tbody.insertRow();
        const parity = Math.floor(1 + Math.random() * 6); // Real range: 1-9
        const dim = Math.floor(34 + Math.random() * 400); // Real range: 34-569
        // Milk production decreases with DIM - lactation curve
        const dimFactor = dim < 60 ? 1 + (dim/60) * 0.3 : 1.3 - ((dim-60)/440) * 0.5;
        const milk = (25 + Math.random() * 15) * dimFactor;
        const fat = (3.3 + Math.random() * 2.0).toFixed(2); // Real range: 3.28-6.55
        const protein = (2.8 + Math.random() * 0.9).toFixed(2); // Real range: 2.77-3.86
        const snf = (8.2 + Math.random() * 0.8).toFixed(2); // Real range: 8.13-9.05
        const scc = Math.floor(21 + Math.random() * 600); // Real range: 18-1799
        const mun = (12 + Math.random() * 7).toFixed(1); // Typical MUN range
        
        row.innerHTML = `
            <td>${id}</td>
            <td>${parity}</td>
            <td>${dim}</td>
            <td>${milk.toFixed(1)}</td>
            <td>${fat}</td>
            <td>${protein}</td>
            <td>${snf}</td>
            <td>${scc}</td>
            <td>${mun}</td>
        `;
    });
}

generateIndividualTestData();

// 3. MILK COMPOSITION ANALYSIS CHARTS

// Parity Distribution - More realistic distribution based on real data
const parityCtx = document.getElementById('parityChart');
if (parityCtx) {
    new Chart(parityCtx, {
        type: 'bar',
        data: {
            labels: ['Parity 1', 'Parity 2', 'Parity 3', 'Parity 4', 'Parity 5+'],
            datasets: [{
                label: 'Number of Cows',
                data: [15, 18, 16, 13, 8],
                backgroundColor: [
                    'rgba(30, 60, 114, 0.7)',
                    'rgba(42, 82, 152, 0.7)',
                    'rgba(59, 130, 246, 0.7)',
                    'rgba(96, 165, 250, 0.7)',
                    'rgba(147, 197, 253, 0.7)'
                ]
            }, {
                label: 'Avg Milk Yield (kg/day)',
                data: [28.5, 36.2, 39.1, 37.8, 35.4],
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
                    text: 'Herd Distribution and Performance by Parity'
                }
            },
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Number of Cows'
                    }
                },
                y1: {
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Milk Yield (kg/day)'
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}

// Milk Yield by DIM - Realistic lactation curve
const milkYieldDIMCtx = document.getElementById('milkYieldDIMChart');
if (milkYieldDIMCtx) {
    const scatterData = [];
    
    for (let i = 0; i < 87; i++) {
        const dim = Math.floor(Math.random() * 500);
        // Realistic lactation curve: peak around 60 days, then gradual decline
        let baseYield;
        if (dim < 60) {
            baseYield = 30 + (dim / 60) * 18; // Rise to peak
        } else {
            baseYield = 48 - ((dim - 60) / 440) * 25; // Gradual decline
        }
        const milk = baseYield + (Math.random() - 0.5) * 10;
        scatterData.push({x: dim, y: Math.max(18, milk)});
    }
    
    new Chart(milkYieldDIMCtx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Individual Cows',
                data: scatterData,
                backgroundColor: 'rgba(30, 60, 114, 0.5)',
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Milk Yield by Days in Milk'
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Days in Milk'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Milk Yield (kg/day)'
                    }
                }
            }
        }
    });
}

// SCC by DIM - Real range: 18-1799
const sccDIMCtx = document.getElementById('sccDIMChart');
if (sccDIMCtx) {
    const sccScatterData = [];
    
    for (let i = 0; i < 87; i++) {
        const dim = Math.floor(Math.random() * 500);
        // SCC tends to increase with DIM
        const baseSCC = 80 + (dim / 500) * 150;
        const variation = Math.random() * 200;
        const scc = baseSCC + variation;
        sccScatterData.push({x: dim, y: Math.max(20, Math.min(600, scc))});
    }
    
    new Chart(sccDIMCtx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Individual Cows',
                data: sccScatterData,
                backgroundColor: 'rgba(239, 68, 68, 0.5)',
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Somatic Cell Count by Days in Milk'
                },
                annotation: {
                    annotations: {
                        line1: {
                            type: 'line',
                            yMin: 200,
                            yMax: 200,
                            borderColor: 'rgb(255, 99, 132)',
                            borderWidth: 2,
                            borderDash: [5, 5],
                            label: {
                                content: 'Threshold: 200,000',
                                enabled: true
                            }
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Days in Milk'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'SCC (1000 cells/ml)'
                    }
                }
            }
        }
    });
}

// Fat % by DIM - Real range: 3.28-6.55%
const fatDIMCtx = document.getElementById('fatDIMChart');
if (fatDIMCtx) {
    const fatScatterData = [];
    
    for (let i = 0; i < 87; i++) {
        const dim = Math.floor(Math.random() * 500);
        // Fat % tends to increase slightly with DIM
        const baseFat = 4.0 + (dim / 500) * 0.8;
        const fat = baseFat + (Math.random() - 0.5) * 1.2;
        fatScatterData.push({x: dim, y: Math.max(3.3, Math.min(6.5, fat))});
    }
    
    new Chart(fatDIMCtx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Individual Cows',
                data: fatScatterData,
                backgroundColor: 'rgba(34, 197, 94, 0.5)',
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Fat Percentage by Days in Milk'
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Days in Milk'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Fat %'
                    }
                }
            }
        }
    });
}

// Fat:Protein Ratio - Based on real data ranges
const fatProteinRatioCtx = document.getElementById('fatProteinRatioChart');
if (fatProteinRatioCtx) {
    const ratioData = [];
    
    for (let i = 0; i < 87; i++) {
        const protein = 2.8 + Math.random() * 1.0; // 2.77-3.86 real range
        const fat = 3.3 + Math.random() * 3.0 + (protein - 3.2) * 0.8; // Correlation with protein
        ratioData.push({x: protein, y: Math.min(6.5, Math.max(3.3, fat))});
    }
    
    new Chart(fatProteinRatioCtx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Cow Samples',
                data: ratioData,
                backgroundColor: 'rgba(59, 130, 246, 0.5)',
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Fat vs Protein Relationship'
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Protein %'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Fat %'
                    }
                }
            }
        }
    });
}

// MUN:Protein Ratio
const munProteinRatioCtx = document.getElementById('munProteinRatioChart');
if (munProteinRatioCtx) {
    const munRatioData = [];
    
    for (let i = 0; i < 87; i++) {
        const protein = 2.8 + Math.random() * 1.0;
        const mun = 12 + Math.random() * 7;
        munRatioData.push({x: protein, y: mun});
    }
    
    new Chart(munProteinRatioCtx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Cow Samples',
                data: munRatioData,
                backgroundColor: 'rgba(168, 85, 247, 0.5)',
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'MUN vs Protein Relationship'
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Protein %'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'MUN (mg/dL)'
                    }
                }
            }
        }
    });
}

// 4. MANAGEMENT SCHEDULE

// Generate Calving Schedule - Using real sire codes from data
function generateCalvingSchedule() {
    const tbody = document.getElementById('calvingScheduleBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    const sires = ['208HO00328', '208HO00320', '11HO10928', '11HO10661', '208HO00329', '208HO00554'];
    
    for (let i = 0; i < 8; i++) {
        const row = tbody.insertRow();
        const cowId = cowIds[Math.floor(Math.random() * cowIds.length)];
        const parity = Math.floor(1 + Math.random() * 5);
        const daysUntil = Math.floor(5 + Math.random() * 55);
        const expectedDate = new Date();
        expectedDate.setDate(expectedDate.getDate() + daysUntil);
        const sire = sires[Math.floor(Math.random() * sires.length)];
        
        row.innerHTML = `
            <td>${cowId}</td>
            <td>${parity}</td>
            <td>${expectedDate.toLocaleDateString('en-US')}</td>
            <td>${daysUntil}</td>
            <td>${sire}</td>
        `;
    }
}

// Generate Dry-off Schedule
function generateDryoffSchedule() {
    const tbody = document.getElementById('dryoffScheduleBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    for (let i = 0; i < 6; i++) {
        const row = tbody.insertRow();
        const cowId = cowIds[Math.floor(Math.random() * cowIds.length)];
        const parity = Math.floor(2 + Math.random() * 4);
        const currentDIM = Math.floor(240 + Math.random() * 80);
        const daysUntil = 305 - currentDIM;
        const expectedDate = new Date();
        expectedDate.setDate(expectedDate.getDate() + daysUntil);
        
        row.innerHTML = `
            <td>${cowId}</td>
            <td>${parity}</td>
            <td>${currentDIM}</td>
            <td>${expectedDate.toLocaleDateString('en-US')}</td>
            <td>${daysUntil}</td>
        `;
    }
}

generateCalvingSchedule();
generateDryoffSchedule();

// Management Schedule Chart
const managementScheduleCtx = document.getElementById('managementScheduleChart');
if (managementScheduleCtx) {
    const next6Months = Array.from({length: 6}, (_, i) => {
        const date = new Date();
        date.setMonth(date.getMonth() + i);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
    });
    
    new Chart(managementScheduleCtx, {
        type: 'bar',
        data: {
            labels: next6Months,
            datasets: [{
                label: 'Expected Calvings',
                data: [8, 12, 7, 10, 9, 11],
                backgroundColor: 'rgba(34, 197, 94, 0.7)'
            }, {
                label: 'Expected Dry-offs',
                data: [6, 8, 5, 7, 6, 9],
                backgroundColor: 'rgba(251, 191, 36, 0.7)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: '6-Month Herd Management Forecast'
                }
            },
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Number of Cows'
                    },
                    beginAtZero: true
                }
            }
        }
    });
}

// 5. BREEDING PERFORMANCE

// Breeding Performance Chart - Based on real Days Open range: 54-380
const breedingPerformanceCtx = document.getElementById('breedingPerformanceChart');
if (breedingPerformanceCtx) {
    const last12Months = Array.from({length: 12}, (_, i) => {
        const date = new Date();
        date.setMonth(date.getMonth() - (11 - i));
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
    });
    
    new Chart(breedingPerformanceCtx, {
        type: 'line',
        data: {
            labels: last12Months,
            datasets: [{
                label: 'Days Open (avg)',
                data: Array.from({length: 12}, (_, i) => {
                    const base = 128;
                    const trend = -i * 1.5; // Slight improvement trend
                    return Math.round(base + trend + (Math.random() - 0.5) * 25);
                }),
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                yAxisID: 'y',
                tension: 0.4
            }, {
                label: 'Services per Conception',
                data: Array.from({length: 12}, (_, i) => {
                    const base = 2.2;
                    const trend = -i * 0.03;
                    return (base + trend + (Math.random() - 0.5) * 0.6).toFixed(1);
                }),
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                yAxisID: 'y1',
                tension: 0.4
            }, {
                label: 'Conception Rate (%)',
                data: Array.from({length: 12}, (_, i) => {
                    const base = 58;
                    const trend = i * 0.8;
                    return Math.round(base + trend + (Math.random() - 0.5) * 8);
                }),
                borderColor: '#22c55e',
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                yAxisID: 'y2',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                title: {
                    display: true,
                    text: 'Breeding Performance Trends (12 Months)'
                }
            },
            scales: {
                y: {
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Days Open'
                    }
                },
                y1: {
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Services/Conception'
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                },
                y2: {
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Conception Rate (%)'
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}

// Generate Breeding Records - Using real sire codes
function generateBreedingRecords() {
    const tbody = document.getElementById('breedingRecordsBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    const sires = ['208HO00328', '208HO00320', '11HO10928', '11HO10661', '208HO00329', '208HO00554'];
    
    for (let i = 0; i < 15; i++) {
        const row = tbody.insertRow();
        const cowId = cowIds[Math.floor(Math.random() * cowIds.length)];
        const parity = Math.floor(1 + Math.random() * 6);
        const daysAgo = Math.floor(25 + Math.random() * 150);
        const breedingDate = new Date();
        breedingDate.setDate(breedingDate.getDate() - daysAgo);
        const sire = sires[Math.floor(Math.random() * sires.length)];
        const daysOpen = Math.floor(60 + Math.random() * 150); // Real range: 54-380
        const breedingCount = Math.floor(1 + Math.random() * 5);
        
        const expectedHeat = new Date();
        expectedHeat.setDate(expectedHeat.getDate() + (21 - (daysAgo % 21)));
        
        const expectedDry = new Date();
        expectedDry.setDate(expectedDry.getDate() + (280 - daysAgo - 60));
        
        const expectedCalving = new Date();
        expectedCalving.setDate(expectedCalving.getDate() + (280 - daysAgo));
        
        row.innerHTML = `
            <td>${cowId}</td>
            <td>${parity}</td>
            <td>${breedingDate.toLocaleDateString('en-US')}</td>
            <td>${sire}</td>
            <td>${daysOpen}</td>
            <td>${breedingCount}</td>
            <td>${expectedHeat.toLocaleDateString('en-US')}</td>
            <td>${expectedDry.toLocaleDateString('en-US')}</td>
            <td>${expectedCalving.toLocaleDateString('en-US')}</td>
        `;
    }
}

generateBreedingRecords();

// Tab Switching Function
function switchTab(tabName) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Remove active class from all buttons
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => btn.classList.remove('active'));
    
    // Show selected tab content
    const selectedTab = document.getElementById(tabName + '-tab');
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

// Form Submit Handler
document.getElementById('reportForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Report generation feature will be implemented with backend integration.');
});

// Month Selector Handler
document.getElementById('monthSelector')?.addEventListener('change', function() {
    generateIndividualTestData();
});
