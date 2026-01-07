
import { Dataset, ColumnSchema, DataRow, ChartConfig, ChartDefinition, EDAProfile, ColumnStats, CorrelationMatrix, Industry } from '../types';

const downsample = (data: DataRow[], targetPoints: number = 100): DataRow[] => {
  if (!data || data.length <= targetPoints) return data || [];
  const bucketSize = Math.floor(data.length / targetPoints);
  const sampled: DataRow[] = [];
  for (let i = 0; i < targetPoints; i++) {
    const startIndex = i * bucketSize;
    sampled.push(data[startIndex]);
  }
  return sampled;
};

export const detectIndustry = (columns: ColumnSchema[]): Industry => {
  if (!columns) return 'General';
  const colNames = columns.map(c => c.name.toLowerCase());
  const industryKeywords: Record<Industry, string[]> = {
    'Finance': ['revenue', 'risk', 'transaction', 'balance', 'amount', 'portfolio', 'credit', 'equity'],
    'Retail': ['sales', 'inventory', 'sku', 'order', 'product', 'customer', 'basket', 'discount'],
    'SaaS': ['churn', 'mrr', 'ltv', 'cac', 'subscription', 'cohort', 'retention', 'seats'],
    'Healthcare': ['patient', 'outcome', 'vitals', 'clinical', 'health', 'diagnostics', 'telemetry'],
    'Manufacturing': ['downtime', 'yield', 'machine', 'sensor', 'defect', 'unit', 'maintenance'],
    'General': []
  };

  for (const [industry, keywords] of Object.entries(industryKeywords)) {
    if (keywords.some(k => colNames.some(cn => cn.includes(k)))) return industry as Industry;
  }
  return 'General';
};

export const performEDA = (rows: DataRow[], columns: ColumnSchema[], industry: Industry): EDAProfile => {
  if (!rows || rows.length === 0) {
    return { summary: [], correlations: { columns: [], values: [] }, rowCount: 0, dataHealthScore: 0, industry };
  }
  
  let totalOutliers = 0;
  let constantColumns = 0;

  const summary: ColumnStats[] = columns.map(col => {
    const values = rows.map(r => r[col.name]).filter(v => v !== null && v !== undefined && v !== '');
    const numValues = values.filter(v => typeof v === 'number') as number[];
    const missing = rows.length - values.length;
    const uniqueCount = new Set(values).size;
    
    if (uniqueCount <= 1 && rows.length > 1) constantColumns++;

    let stats: Partial<ColumnStats> = {};
    if (col.type === 'number' && numValues.length > 0) {
      const sorted = [...numValues].sort((a, b) => a - b);
      const mean = numValues.reduce((a, b) => a + b, 0) / numValues.length;
      const median = sorted[Math.floor(sorted.length / 2)];
      const squaredDiffs = numValues.map(v => Math.pow(v - mean, 2));
      const std = Math.sqrt(squaredDiffs.reduce((a, b) => a + b, 0) / numValues.length);
      
      const outliers = numValues.filter(v => Math.abs((v - mean) / (std || 1)) > 3).length;
      totalOutliers += outliers;

      stats = { 
        mean,
        median,
        std,
        min: Math.min(...numValues), 
        max: Math.max(...numValues) 
      };
    }

    // Top Values for categorical/profiling
    const counts: Record<string, number> = {};
    values.forEach(v => {
      const key = String(v);
      counts[key] = (counts[key] || 0) + 1;
    });
    const topValues = Object.entries(counts)
      .map(([value, count]) => ({ value, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    return { 
      name: col.name, 
      type: col.type, 
      count: values.length, 
      missing, 
      unique: uniqueCount, 
      topValues,
      ...stats 
    } as ColumnStats;
  });

  const totalCells = rows.length * columns.length;
  const totalMissing = summary.reduce((acc, col) => acc + col.missing, 0);
  const completenessScore = Math.max(0, 100 - (totalMissing / totalCells * 100));

  const seenRows = new Set();
  let duplicates = 0;
  rows.forEach(r => {
    const s = JSON.stringify(r);
    if (seenRows.has(s)) duplicates++;
    else seenRows.add(s);
  });
  const uniquenessScore = Math.max(0, 100 - (duplicates / rows.length * 100));
  const signalScore = Math.max(0, 100 - (constantColumns / columns.length * 100));
  const outlierRatio = totalOutliers / totalCells;
  const integrityScore = Math.max(0, 100 - (outlierRatio * 2000));

  const dataHealthScore = Math.round(
    (completenessScore * 0.4) + 
    (uniquenessScore * 0.2) + 
    (signalScore * 0.2) + 
    (integrityScore * 0.2)
  );

  return { 
    summary, 
    correlations: { columns: [], values: [] }, 
    rowCount: rows.length, 
    dataHealthScore: Math.min(100, Math.max(0, dataHealthScore)), 
    industry 
  };
};

export const parseCSV = (csvText: string, fileName: string, userId: string = 'system'): Dataset => {
  const lines = (csvText || '').trim().split('\n');
  if (lines.length < 2) throw new Error("File is empty or invalid");

  const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
  const rows: DataRow[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim().replace(/^"|"$/g, ''));
    if (values.length === headers.length) {
      const row: DataRow = {};
      headers.forEach((h, index) => {
        const val = values[index];
        const numVal = parseFloat(val);
        row[h] = !isNaN(numVal) && val !== '' ? numVal : val;
      });
      rows.push(row);
    }
  }

  const columns: ColumnSchema[] = headers.map(header => {
    const sampleSize = Math.min(rows.length, 50);
    const sampleValues = rows.slice(0, sampleSize).map(r => r[header]);
    const numberCount = sampleValues.filter(v => typeof v === 'number').length;
    const type = numberCount > sampleValues.length * 0.8 ? 'number' : 'string';
    
    let min, max;
    if (type === 'number') {
      const nums = rows.map(r => r[header] as number).filter(n => typeof n === 'number');
      min = nums.length ? Math.min(...nums) : 0;
      max = nums.length ? Math.max(...nums) : 0;
    }
    return { name: header, type, min, max, uniqueValues: new Set(sampleValues).size };
  });

  const industry = detectIndustry(columns);
  const metadata = performEDA(rows, columns, industry);

  return { 
    id: crypto.randomUUID(),
    name: fileName, 
    rows, 
    columns,
    ownerId: userId,
    workspaceId: 'ws_default',
    isEncrypted: true,
    industry,
    version: 1,
    label: 'Raw Ingestion',
    metadata
  };
};

export const applyDataTransformation = (dataset: Dataset, action: string, params: any = {}): Dataset => {
  if (!dataset || !dataset.rows) return dataset;
  let newRows = dataset.rows.map(r => ({...r})); 
  let newCols = dataset.columns.map(c => ({...c}));
  let newLabel = dataset.label;

  try {
    switch (action) {
      case 'CLEAN_DATA':
      case 'CLEAN_COMPREHENSIVE':
        const uniqueSet = new Set();
        newRows = newRows.filter(row => {
          const stringified = JSON.stringify(row);
          if (uniqueSet.has(stringified)) return false;
          uniqueSet.add(stringified);
          const values = Object.values(row);
          const nulls = values.filter(v => v === null || v === '' || v === undefined).length;
          return (nulls / values.length) < 0.3;
        });
        newRows = newRows.map(row => {
          const cleaned: DataRow = {};
          Object.keys(row).forEach(key => {
            const val = row[key];
            if (typeof val === 'string') cleaned[key] = val.trim();
            else cleaned[key] = val;
          });
          return cleaned;
        });
        newLabel = 'Neural Optimized';
        break;

      case 'REMOVE_DUPLICATES':
        const seen = new Set();
        newRows = newRows.filter(row => {
          const key = JSON.stringify(row);
          return seen.has(key) ? false : seen.add(key);
        });
        newLabel = 'Deduplicated';
        break;

      case 'REMOVE_NULLS':
      case 'FIX_MISSING':
        newRows = newRows.filter(row => !Object.values(row).some(v => v === null || v === '' || v === undefined));
        newLabel = 'Pruned (Strict)';
        break;

      case 'RENAME_COLUMN':
        if (params.oldName && params.newName) {
          newRows = newRows.map(r => {
            const { [params.oldName]: val, ...rest } = r;
            return { ...rest, [params.newName]: val };
          });
          newCols = newCols.map(c => c.name === params.oldName ? { ...c, name: params.newName } : c);
          newLabel = 'Refined Schema';
        }
        break;

      case 'DROP_COLUMN':
        if (params.column) {
          newRows = newRows.map(r => {
            const { [params.column]: _, ...rest } = r;
            return rest;
          });
          newCols = newCols.filter(c => c.name !== params.column);
          newLabel = `Dropped: ${params.column}`;
        }
        break;

      default:
        newLabel = 'Manual Transformation';
    }
  } catch (err) {
    console.error("Transformation Error", err);
    return dataset; 
  }

  const industry = dataset.industry || 'General';
  const metadata = performEDA(newRows, newCols, industry);

  const { executiveSummary, insights, customWidgets, customReports, ...baseDataset } = dataset;

  return { 
    ...baseDataset, 
    rows: newRows, 
    columns: newCols, 
    version: dataset.version + 1,
    label: newLabel,
    metadata,
    customWidgets,
    customReports
  };
};

/**
 * EXPORT TO CSV
 */
export const exportToCSV = (dataset: Dataset, customRows?: DataRow[], fileNameSuffix?: string) => {
  if (!dataset || !dataset.columns) return;
  const rowsToExport = customRows || dataset.rows;
  if (!rowsToExport.length) return;

  try {
    const headers = dataset.columns.map(c => c.name).join(',');
    const rows = rowsToExport.map(row => 
      dataset.columns.map(c => {
        const val = row[c.name];
        return typeof val === 'string' ? `"${val.replace(/"/g, '""')}"` : val;
      }).join(',')
    ).join('\n');
    const blob = new Blob([headers + "\n" + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const name = fileNameSuffix ? `${dataset.name.replace('.csv', '')}_${fileNameSuffix}` : `${dataset.name.replace('.csv', '')}_v${dataset.version}`;
    link.download = `visiongrid_${name}.csv`;
    link.click();
  } catch (err) {
    console.error("CSV Export Failed", err);
  }
};

/**
 * EXPORT TO JSON
 */
export const exportToJSON = (dataset: Dataset, customRows?: DataRow[], fileNameSuffix?: string) => {
  const rowsToExport = customRows || dataset.rows;
  if (!rowsToExport.length) return;

  try {
    const data = JSON.stringify(rowsToExport, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const name = fileNameSuffix ? `${dataset.name.replace('.csv', '')}_${fileNameSuffix}` : `${dataset.name.replace('.csv', '')}_v${dataset.version}`;
    link.download = `visiongrid_${name}.json`;
    link.click();
  } catch (err) {
    console.error("JSON Export Failed", err);
  }
};

/**
 * EXPORT TO EXCEL (XML Format)
 */
export const exportToExcel = (dataset: Dataset, customRows?: DataRow[], fileNameSuffix?: string) => {
  if (!dataset || !dataset.columns) return;
  const rowsToExport = customRows || dataset.rows;
  if (!rowsToExport.length) return;

  try {
    let xml = '<?xml version="1.0"?><?mso-application progid="Excel.Sheet"?>';
    xml += '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" ';
    xml += 'xmlns:o="urn:schemas-microsoft-com:office:office" ';
    xml += 'xmlns:x="urn:schemas-microsoft-com:office:excel" ';
    xml += 'xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet" ';
    xml += 'xmlns:html="http://www.w3.org/TR/REC-html40">';
    xml += '<Worksheet ss:Name="Sheet1"><Table>';
    
    // Headers
    xml += '<Row>';
    dataset.columns.forEach(col => {
      xml += `<Cell><Data ss:Type="String">${col.name}</Data></Cell>`;
    });
    xml += '</Row>';
    
    // Data
    rowsToExport.forEach(row => {
      xml += '<Row>';
      dataset.columns.forEach(col => {
        const val = row[col.name];
        const type = typeof val === 'number' ? 'Number' : 'String';
        xml += `<Cell><Data ss:Type="${type}">${val ?? ''}</Data></Cell>`;
      });
      xml += '</Row>';
    });
    
    xml += '</Table></Worksheet></Workbook>';
    
    const blob = new Blob([xml], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const name = fileNameSuffix ? `${dataset.name.replace('.csv', '')}_${fileNameSuffix}` : `${dataset.name.replace('.csv', '')}_v${dataset.version}`;
    link.download = `visiongrid_${name}.xls`;
    link.click();
  } catch (err) {
    console.error("Excel Export Failed", err);
  }
};

/**
 * Analyzes the dataset schema and suggests relevant chart types.
 * Recommends lines for time-series, bars for categorical, and scatter for numeric synergy.
 */
export const suggestChartsFromSchema = (columns: ColumnSchema[]): ChartConfig[] => {
  const suggestions: ChartConfig[] = [];
  const numCols = columns.filter(c => c.type === 'number');
  const catCols = columns.filter(c => c.type === 'string');
  const dateCols = columns.filter(c => c.type === 'date');

  // 1. Time-Series (Line Chart)
  // Check for explicit date type or common naming conventions
  const timeKey = dateCols.length > 0 
    ? dateCols[0].name 
    : catCols.find(c => ['date', 'time', 'year', 'month', 'day', 'timestamp'].some(k => c.name.toLowerCase().includes(k)))?.name;

  if (timeKey && numCols.length > 0) {
    suggestions.push({
      type: 'line',
      xKey: timeKey,
      yKeys: [numCols[0].name],
      title: `${numCols[0].name} Progression`,
      description: `Longitudinal analysis of ${numCols[0].name} relative to ${timeKey}.`,
      businessMeaning: 'Identifies growth trajectories and seasonal momentum.',
      actionableTakeaway: 'Execute a simulation to model future variance based on current velocity.',
      eli5: 'This line shows how your important numbers are changing over time.',
      trust: { status: 'Exploratory', confidence: 'Medium' }
    });
  }

  // 2. Categorical Comparison (Bar Chart)
  if (catCols.length > 0 && numCols.length > 0) {
    suggestions.push({
      type: 'bar',
      xKey: catCols[0].name,
      yKeys: [numCols[0].name],
      title: `${numCols[0].name} by ${catCols[0].name}`,
      description: `Comparative distribution of ${numCols[0].name} across ${catCols[0].name} segments.`,
      businessMeaning: 'Identifies high-performing segments vs. operational bottlenecks.',
      actionableTakeaway: 'Focus resource allocation on the top-performing categorical drivers.',
      eli5: 'These bars help you see which group has the highest values at a glance.',
      trust: { status: 'Exploratory', confidence: 'High' }
    });
  }

  // 3. Numeric Synergy (Scatter Chart)
  if (numCols.length >= 2) {
    suggestions.push({
      type: 'scatter',
      xKey: numCols[0].name,
      yKeys: [numCols[1].name],
      title: `${numCols[0].name} vs ${numCols[1].name} Correlation`,
      description: `Analyzing the logical dependency between ${numCols[0].name} and ${numCols[1].name}.`,
      businessMeaning: 'Determines if changes in one metric drive predictable outcomes in another.',
      actionableTakeaway: 'Identify if these metrics are redundant or if they provide distinct strategic signals.',
      eli5: 'Each dot is a story. If they form a line, these two metrics are best friends!',
      trust: { status: 'Exploratory', confidence: 'Medium' }
    });
  }

  // 4. Composition (Pie Chart)
  if (catCols.length > 0 && numCols.length > 0) {
    suggestions.push({
      type: 'pie',
      xKey: catCols[0].name,
      yKeys: [numCols[0].name],
      title: `Composition of ${numCols[0].name}`,
      description: `Share of total ${numCols[0].name} divided by ${catCols[0].name}.`,
      businessMeaning: 'Reveals market share or resource concentration within specific segments.',
      actionableTakeaway: 'Check for over-concentration risks in single-entity nodes.',
      eli5: 'See how the big cake is shared between different groups.',
      trust: { status: 'Exploratory', confidence: 'High' }
    });
  }

  return suggestions;
};

export const generateSmartChartConfigs = (dataset: Dataset, eda?: EDAProfile): ChartDefinition[] => {
  if (!dataset || !dataset.columns || dataset.rows.length === 0) return [];
  const numCols = dataset.columns.filter(c => c.type === 'number');
  const catCols = dataset.columns.filter(c => c.type === 'string');
  const charts: ChartDefinition[] = [];

  const health = eda?.dataHealthScore ?? dataset.metadata.dataHealthScore;
  const trust = {
    status: (health > 90 ? 'Verified' : health > 70 ? 'Exploratory' : 'Caution') as any,
    confidence: (health > 80 ? 'High' : health > 50 ? 'Medium' : 'Low') as any
  };

  if (numCols.length === 0) return charts;

  if (catCols.length > 0) {
    charts.push({
      config: {
        type: 'bar', xKey: catCols[0].name, yKeys: [numCols[0].name], title: 'Segment Contribution',
        description: `Distribution across ${catCols[0].name}.`,
        businessMeaning: 'Identifies which business segments are the heavy hitters.',
        actionableTakeaway: 'Execute a Predictive Forecast to determine if this growth is sustainable.',
        eli5: 'Look at the tall towers! These are the groups that are helping the most.',
        trust
      },
      data: dataset.rows.slice(0, 15)
    });
  }

  if (numCols.length >= 2) {
    charts.push({
      config: {
        type: 'scatter', xKey: numCols[0].name, yKeys: [numCols[1].name], title: 'Metric Synergy',
        description: `Correlation between ${numCols[0].name} and ${numCols[1].name}.`,
        businessMeaning: 'Reveals hidden relationships. If dots form a line, these metrics are tightly linked.',
        actionableTakeaway: 'Apply Outlier Filtering to ensure noise isn\'t skewing your relationship strength.',
        eli5: 'Each dot is a story. If they all walk together in a line, they are best friends!',
        trust
      },
      data: downsample(dataset.rows, 200) 
    });
  }

  return charts;
};

export const generateForecast = (data: DataRow[], xKey: string, yKey: string, horizon: number = 12): DataRow[] => {
  if (!data || data.length < 2) return [];
  
  const values = data.map(r => Number(r[yKey])).filter(v => !isNaN(v));
  if (values.length < 2) return [];

  const n = values.length;
  let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
  for (let i = 0; i < n; i++) {
    sumX += i;
    sumY += values[i];
    sumXY += i * values[i];
    sumXX += i * i;
  }
  
  const denominator = (n * sumXX - sumX * sumX);
  if (denominator === 0) return [];
  
  const slope = (n * sumXY - sumX * sumY) / denominator;
  const intercept = (sumY - slope * sumX) / n;

  const forecast: DataRow[] = [];
  
  for (let i = 1; i <= horizon; i++) {
    const projectedIndex = n + i - 1;
    const projectedValue = slope * projectedIndex + intercept;
    forecast.push({
      [xKey]: `F${i}`,
      [yKey]: Math.max(0, projectedValue),
      type: 'forecast'
    });
  }
  
  return forecast;
};
