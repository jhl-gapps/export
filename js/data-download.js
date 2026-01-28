// Data Download Functions for NDHI System

// Generate sample data based on dataset type
function generateSampleData(datasetType, rowCount = 1000) {
    const data = [];
    const cowIds = Array.from({length: 100}, (_, i) => `C${String(i + 1).padStart(3, '0')}`);
    const sires = ['208HO00328', '208HO00320', '11HO10928', '11HO10661', '208HO00329', '208HO00554'];
    
    for (let i = 0; i < rowCount; i++) {
        const cowId = cowIds[Math.floor(Math.random() * cowIds.length)];
        const date = new Date(2025, 0, 1 + Math.floor(Math.random() * 390));
        const dateStr = date.toISOString().split('T')[0];
        
        let row;
        
        switch(datasetType) {
            case 'herd-performance':
                row = {
                    'Date': dateStr,
                    'Lactating Cows': Math.floor(75 + Math.random() * 20),
                    'Milking Cows': Math.floor(70 + Math.random() * 15),
                    'Dry Cows': Math.floor(10 + Math.random() * 10),
                    'Avg Milk (kg/day)': (32 + Math.random() * 10).toFixed(1),
                    'Avg Fat (%)': (3.8 + Math.random() * 1.5).toFixed(2),
                    'Avg Protein (%)': (3.0 + Math.random() * 0.8).toFixed(2),
                    'Avg SCC (1000/ml)': Math.floor(120 + Math.random() * 200)
                };
                break;
                
            case 'test-results':
                row = {
                    'Cow ID': cowId,
                    'Date': dateStr,
                    'Parity': Math.floor(1 + Math.random() * 6),
                    'DIM': Math.floor(34 + Math.random() * 400),
                    'Milk (kg)': (20 + Math.random() * 25).toFixed(1),
                    'Fat (%)': (3.3 + Math.random() * 3.0).toFixed(2),
                    'Protein (%)': (2.8 + Math.random() * 1.0).toFixed(2),
                    'SNF (%)': (8.2 + Math.random() * 0.8).toFixed(2),
                    'SCC (1000/ml)': Math.floor(20 + Math.random() * 600),
                    'MUN (mg/dL)': (12 + Math.random() * 7).toFixed(1)
                };
                break;
                
            case 'breeding':
                row = {
                    'Cow ID': cowId,
                    'Breeding Date': dateStr,
                    'Sire': sires[Math.floor(Math.random() * sires.length)],
                    'Breeding Method': Math.random() > 0.5 ? 'AI' : 'Natural',
                    'Technician': `Tech${Math.floor(1 + Math.random() * 5)}`,
                    'Days Open': Math.floor(60 + Math.random() * 200),
                    'Service Number': Math.floor(1 + Math.random() * 5),
                    'Pregnancy Status': Math.random() > 0.3 ? 'Pregnant' : 'Open',
                    'Expected Calving': new Date(date.getTime() + 280 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
                };
                break;
                
            case 'health':
                const diseases = ['Mastitis', 'Ketosis', 'Milk Fever', 'Lameness', 'Metritis', 'Pneumonia'];
                row = {
                    'Cow ID': cowId,
                    'Event Date': dateStr,
                    'Event Type': diseases[Math.floor(Math.random() * diseases.length)],
                    'Severity': ['Mild', 'Moderate', 'Severe'][Math.floor(Math.random() * 3)],
                    'Treatment': 'Treatment administered',
                    'Veterinarian': `Dr. ${['Santos', 'Cruz', 'Reyes', 'Garcia'][Math.floor(Math.random() * 4)]}`,
                    'Cost (₱)': Math.floor(500 + Math.random() * 3000),
                    'Recovery Date': new Date(date.getTime() + Math.floor(3 + Math.random() * 10) * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
                };
                break;
                
            case 'economic':
                row = {
                    'Month': dateStr.substring(0, 7),
                    'Milk Revenue (₱)': Math.floor(900000 + Math.random() * 400000),
                    'Feed Cost (₱)': Math.floor(500000 + Math.random() * 200000),
                    'Labor Cost (₱)': Math.floor(80000 + Math.random() * 30000),
                    'Veterinary Cost (₱)': Math.floor(15000 + Math.random() * 20000),
                    'Utilities (₱)': Math.floor(20000 + Math.random() * 10000),
                    'Other Expenses (₱)': Math.floor(30000 + Math.random() * 20000),
                    'Total Revenue (₱)': Math.floor(950000 + Math.random() * 450000),
                    'Total Cost (₱)': Math.floor(650000 + Math.random() * 250000),
                    'Profit (₱)': Math.floor(300000 + Math.random() * 200000)
                };
                break;
                
            case 'genetic':
                row = {
                    'Animal ID': cowId,
                    'Animal Type': Math.random() > 0.1 ? 'Cow' : 'Bull',
                    'Birth Date': new Date(2018, Math.floor(Math.random() * 12), Math.floor(1 + Math.random() * 28)).toISOString().split('T')[0],
                    'Sire': sires[Math.floor(Math.random() * sires.length)],
                    'Dam': `C${String(Math.floor(1 + Math.random() * 100)).padStart(3, '0')}`,
                    'Milk BV': (Math.random() * 2000 - 500).toFixed(0),
                    'Fat BV': (Math.random() * 1.0 - 0.2).toFixed(2),
                    'Protein BV': (Math.random() * 0.8 - 0.15).toFixed(2),
                    'Type Score': Math.floor(75 + Math.random() * 20),
                    'Reliability (%)': Math.floor(65 + Math.random() * 30)
                };
                break;
                
            case 'feed':
                row = {
                    'Date': dateStr,
                    'Cow Group': ['Lactating', 'Dry', 'Heifers'][Math.floor(Math.random() * 3)],
                    'Feed Type': ['TMR', 'Concentrate', 'Forage', 'Silage'][Math.floor(Math.random() * 4)],
                    'Amount (kg)': (100 + Math.random() * 500).toFixed(1),
                    'Cost per kg (₱)': (15 + Math.random() * 20).toFixed(2),
                    'Total Cost (₱)': (2000 + Math.random() * 8000).toFixed(2),
                    'DMI per Cow (kg)': (18 + Math.random() * 10).toFixed(1),
                    'Feed Efficiency': (1.1 + Math.random() * 0.8).toFixed(2)
                };
                break;
                
            default:
                row = {
                    'Cow ID': cowId,
                    'Date': dateStr,
                    'Value': Math.random() * 100
                };
        }
        
        data.push(row);
    }
    
    return data;
}

// Convert data to CSV format
function convertToCSV(data) {
    if (data.length === 0) return '';
    
    const headers = Object.keys(data[0]);
    const csvRows = [];
    
    // Add headers
    csvRows.push(headers.join(','));
    
    // Add data rows
    for (const row of data) {
        const values = headers.map(header => {
            const value = row[header];
            // Escape values containing commas or quotes
            if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
                return `"${value.replace(/"/g, '""')}"`;
            }
            return value;
        });
        csvRows.push(values.join(','));
    }
    
    return csvRows.join('\n');
}

// Convert data to Excel-compatible format (CSV with BOM for Excel)
function convertToExcel(data) {
    const csv = convertToCSV(data);
    // Add BOM for Excel UTF-8 recognition
    return '\uFEFF' + csv;
}

// Download file
function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
}

// Main download function
function downloadData(datasetType, format) {
    console.log(`Downloading ${datasetType} as ${format}`);
    
    // Show loading indicator
    const originalContent = event.target.innerHTML;
    event.target.innerHTML = '⏳ Preparing...';
    event.target.disabled = true;
    
    // Simulate data generation delay
    setTimeout(() => {
        // Generate sample data
        let rowCount;
        switch(datasetType) {
            case 'herd-performance':
                rowCount = 2262;
                break;
            case 'test-results':
                rowCount = 5000;
                break;
            case 'breeding':
                rowCount = 1500;
                break;
            case 'health':
                rowCount = 850;
                break;
            case 'economic':
                rowCount = 312;
                break;
            case 'genetic':
                rowCount = 450;
                break;
            case 'feed':
                rowCount = 780;
                break;
            case 'complete':
                rowCount = 10000;
                break;
            default:
                rowCount = 1000;
        }
        
        const data = generateSampleData(datasetType, rowCount);
        
        // Get current date for filename
        const now = new Date();
        const dateStr = now.toISOString().split('T')[0];
        
        // Generate filename
        const farmName = document.getElementById('farmSelect').value;
        const filename = `NDHI_${datasetType}_${farmName}_${dateStr}`;
        
        // Convert and download based on format
        if (format === 'excel') {
            const content = convertToExcel(data);
            downloadFile(content, `${filename}.csv`, 'text/csv;charset=utf-8;');
        } else if (format === 'csv') {
            const content = convertToCSV(data);
            downloadFile(content, `${filename}.csv`, 'text/csv;charset=utf-8;');
        }
        
        // Reset button
        event.target.innerHTML = originalContent;
        event.target.disabled = false;
        
        // Show success message
        alert(`Successfully downloaded ${rowCount} records as ${format.toUpperCase()}`);
        
        // Update download history (in a real app, this would be saved to server)
        addToDownloadHistory(datasetType, format);
    }, 500);
}

// Download template
function downloadTemplate(templateType, format) {
    console.log(`Downloading template ${templateType} as ${format}`);
    
    let headers;
    
    switch(templateType) {
        case 'milk-recording':
            headers = ['Cow ID', 'Date', 'Parity', 'DIM', 'Milk (kg)', 'Fat (%)', 'Protein (%)', 'SNF (%)', 'SCC (1000/ml)', 'MUN (mg/dL)'];
            break;
        case 'breeding':
            headers = ['Cow ID', 'Breeding Date', 'Sire', 'Breeding Method', 'Technician', 'Service Number'];
            break;
        case 'health':
            headers = ['Cow ID', 'Event Date', 'Event Type', 'Severity', 'Treatment', 'Veterinarian', 'Cost (₱)'];
            break;
        default:
            headers = ['Field1', 'Field2', 'Field3'];
    }
    
    // Create template with headers only
    const template = headers.join(',') + '\n';
    const filename = `NDHI_Template_${templateType}_${new Date().toISOString().split('T')[0]}`;
    
    if (format === 'excel') {
        downloadFile('\uFEFF' + template, `${filename}.csv`, 'text/csv;charset=utf-8;');
    } else {
        downloadFile(template, `${filename}.csv`, 'text/csv;charset=utf-8;');
    }
    
    alert(`Template downloaded successfully`);
}

// Download again from history
function downloadAgain(datasetType, format) {
    downloadData(datasetType, format);
}

// Add to download history
function addToDownloadHistory(datasetType, format) {
    const historyDiv = document.getElementById('downloadHistory');
    const now = new Date();
    const timeStr = now.toLocaleString('en-US', { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit',
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
    });
    
    const datasetNames = {
        'herd-performance': 'Herd Performance Data',
        'test-results': 'Individual Test Results',
        'breeding': 'Breeding Records',
        'health': 'Health Records',
        'economic': 'Economic Data',
        'genetic': 'Genetic Evaluations',
        'feed': 'Feed Records',
        'complete': 'Complete Database Export'
    };
    
    const historyItem = document.createElement('div');
    historyItem.className = 'history-item';
    historyItem.innerHTML = `
        <div>
            <strong>${datasetNames[datasetType] || datasetType}</strong> - ${format.toUpperCase()}
            <div style="font-size: 0.85rem; color: #666;">${timeStr}</div>
        </div>
        <button class="format-btn ${format === 'excel' ? 'excel-btn' : 'csv-btn'}" 
                style="padding: 6px 12px; font-size: 0.85rem;" 
                onclick="downloadAgain('${datasetType}', '${format}')">
            Download Again
        </button>
    `;
    
    // Add to top of history
    if (historyDiv.firstChild) {
        historyDiv.insertBefore(historyItem, historyDiv.firstChild);
    } else {
        historyDiv.appendChild(historyItem);
    }
    
    // Keep only last 10 items
    while (historyDiv.children.length > 10) {
        historyDiv.removeChild(historyDiv.lastChild);
    }
}

// Filter change handlers
document.getElementById('farmSelect')?.addEventListener('change', function() {
    console.log('Farm filter changed to:', this.value);
});

document.getElementById('dateFrom')?.addEventListener('change', function() {
    console.log('Date from changed to:', this.value);
});

document.getElementById('dateTo')?.addEventListener('change', function() {
    console.log('Date to changed to:', this.value);
});
