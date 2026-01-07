export interface DocPage {
  id: string;
  title: string;
  category: string;
  slug: string;
  content: string;
  description: string;
}

export const DOCS_DATA: DocPage[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    category: 'Introduction',
    slug: 'getting-started',
    description: 'Learn how to set up VisionGrid AI and start your first analysis.',
    content: `
      <h2>Welcome to VisionGrid AI</h2>
      <p>VisionGrid AI is a high-fidelity data intelligence platform designed to transform raw datasets into narrated, interactive executive experiences. This guide will walk you through your first 5 minutes on the platform.</p>
      
      <h3>01. Initial Setup & Identity</h3>
      <p>Before launching your first workspace, ensure your identity is synchronized with the platform:</p>
      <ul>
        <li><strong>Authorized Login:</strong> Access the platform via your enterprise SSO or secure token. VisionGrid utilizes zero-trust architecture, meaning your session is isolated and encrypted.</li>
        <li><strong>API Integration:</strong> If you are using advanced neural features, ensure your <code>process.env.API_KEY</code> is correctly configured in your environment to allow communication with the Strategic Core.</li>
      </ul>

      <h3>02. Your First Data Ingestion</h3>
      <p>VisionGrid is designed to handle "noisy" real-world data. To begin your first ingestion cycle:</p>
      <ol>
        <li>Navigate to the <strong>Workspace Hero</strong>.</li>
        <li>Drag and drop any <code>.csv</code> file (up to 500MB).</li>
        <li>Our <strong>Neural Ingestion Engine</strong> will automatically detect your schema, identify column types (Numeric, Categorical, Temporal), and calculate an initial <strong>Integrity Score</strong>.</li>
      </ol>

      <div class="bg-indigo-500/10 border border-indigo-500/30 rounded-xl p-6 my-8">
        <h4 class="text-indigo-400 font-bold mb-2 uppercase text-xs tracking-widest">PROTOCOL NOTE</h4>
        <p class="text-sm text-slate-400">VisionGrid uses an <strong>Atomic Buffer System</strong>. Your data is ingested into an ephemeral memory layer first, allowing you to preview transformations without altering the original source file.</p>
      </div>

      <h3>03. Navigating the Interface</h3>
      <p>The VisionGrid command center is divided into four primary specialized hubs:</p>
      <ul>
        <li><strong>Strategic Hub (Overview):</strong> Your high-level cockpit. This view summarizes data health, primary value drivers, and AI-generated executive insights.</li>
        <li><strong>Simulation Lab (Predictive):</strong> A "What-If" environment. Adjust variables like market demand or operational cost to see projected impacts on your KPIs.</li>
        <li><strong>Decision Roadmap:</strong> Orchestrate your data lifecycle. Edit tasks, set logical prerequisites, and track the execution protocol of your analytical nodes.</li>
        <li><strong>Automation Studio (Data):</strong> The technical engine room. View the raw authoritative buffer, perform manual SQL/Python overrides, and export verified payloads.</li>
      </ul>

      <h3>04. Neural Narration</h3>
      <p>One of the most powerful features of VisionGrid is the <strong>Audio Strategy Feed</strong>. Click the 'Audio Strategy' button on any dashboard to have the AI synthesize a spoken brief of your data's most critical shifts, allowing for eyes-busy intelligence consumption.</p>
    `
  },
  {
    id: 'uploading-data',
    title: 'Uploading Data',
    category: 'Core Features',
    slug: 'uploading-data',
    description: 'A deep dive into our data ingestion pipeline and supported formats.',
    content: `
      <h2>Data Ingestion Pipeline</h2>
      <p>Our ingestion engine is built for speed and error-tolerance. When you upload a file, VisionGrid AI performs several operations in parallel:</p>
      
      <ul>
        <li><strong>Schema Detection:</strong> Identifying numeric, categorical, and date-based columns.</li>
        <li><strong>Health Scoring:</strong> Scanning for null values, duplicates, and outliers.</li>
        <li><strong>Normalization:</strong> Cleaning string white-space and standardizing date formats.</li>
      </ul>

      <h3>Supported Formats</h3>
      <table class="w-full text-left text-sm border-collapse my-6">
        <thead class="bg-slate-800 text-slate-300">
          <tr><th class="p-3">Format</th><th class="p-3">Extension</th><th class="p-3">Max Size</th></tr>
        </thead>
        <tbody class="text-slate-400">
          <tr class="border-b border-slate-800"><td class="p-3">Comma Separated</td><td class="p-3">.csv</td><td class="p-3">500MB</td></tr>
          <tr class="border-b border-slate-800"><td class="p-3">Excel Sheets</td><td class="p-3">.xlsx</td><td class="p-3">100MB</td></tr>
          <tr><td class="p-3">JSON Objects</td><td class="p-3">.json</td><td class="p-3">200MB</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: 'visualization-engine',
    title: 'Visualization Engine',
    category: 'Core Features',
    slug: 'visualization-engine',
    description: 'Understanding how raw data maps to cinematic charts.',
    content: `
      <h2>Cinematic Data Visuals</h2>
      <p>VisionGrid AI doesn't just show charts; it builds a visual story. Our engine uses smart mapping to select the most appropriate visualization type based on your data distribution.</p>
      
      <h3>Available Chart Types</h3>
      <ul>
        <li><strong>Area & Line:</strong> Best for time-series and momentum tracking.</li>
        <li><strong>Violin & Box Plots:</strong> Ideal for distribution density and outlier spotting.</li>
        <li><strong>Correlation Matrix:</strong> A heatmap showing the strength of relationships between variables.</li>
        <li><strong>Radar Charts:</strong> Compare multiple entities across 5+ metrics simultaneously.</li>
      </ul>

      <h3>Exporting Visuals</h3>
      <p>Every widget supports one-click export to high-fidelity PNG or SVG formats, suitable for executive board decks.</p>
    `
  },
  {
    id: 'ai-copilot',
    title: 'AI Copilot',
    category: 'Core Features',
    slug: 'ai-copilot',
    description: 'How to use our conversational AI to automate your analysis.',
    content: `
      <h2>The Neural Core</h2>
      <p>The AI Copilot is your 24/7 dedicated data scientist. Powered by Gemini, it has full context of your dataset's schema and statistical profile.</p>
      
      <h3>Key Commands</h3>
      <p>You can interact with the Copilot using natural language. Try these prompts:</p>
      <pre class="bg-slate-950 p-4 rounded-lg border border-slate-800 text-cyan-400 font-mono text-sm my-4">
"Explain the correlation between revenue and churn."
"Clean up all null values in the regional sales column."
"Predict our growth for the next 12 months."
"Explain what this scatter plot is showing me."</pre>
    `
  },
  {
    id: 'api-reference',
    title: 'API Reference',
    category: 'Technical',
    slug: 'api-reference',
    description: 'Technical documentation for integrating VisionGrid AI into your stack.',
    content: `
      <h2>VisionGrid Core API (v2)</h2>
      <p>Our REST API allows you to programmatically trigger data ingestion and retrieve AI-generated insights.</p>
      
      <h3>Authentication</h3>
      <p>All requests must include your Bearer Token in the authorization header.</p>
      <pre class="bg-slate-950 p-4 rounded-lg border border-slate-800 text-slate-300 font-mono text-sm my-4">
curl -X POST https://api.visiongrid.ai/v2/ingest \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -F "file=@sales_data.csv"</pre>

      <h3>Endpoints</h3>
      <ul>
        <li><code>POST /v2/ingest</code>: Upload a new dataset.</li>
        <li><code>GET /v2/analysis/{job_id}</code>: Poll for analysis status.</li>
        <li><code>GET /v2/insights/{job_id}</code>: Retrieve structured JSON insights.</li>
      </ul>
    `
  },
  {
    id: 'error-handling',
    title: 'Error Handling',
    category: 'Technical',
    slug: 'error-handling',
    description: 'How to resolve common ingestion and analysis errors.',
    content: `
      <h2>System Errors & Resolution</h2>
      <p>While VisionGrid is error-tolerant, certain data inconsistencies may require manual intervention.</p>
      
      <h3>Common Error Codes</h3>
      <ul>
        <li><strong>ERR_SCHEMA_MISMATCH:</strong> Occurs when columns vary within a single CSV file.</li>
        <li><strong>ERR_NULL_OVERFLOW:</strong> Triggered when >90% of a column contains missing values.</li>
        <li><strong>ERR_AUTH_EXPIRED:</strong> Your session token has expired. Re-login to continue.</li>
      </ul>

      <div class="bg-rose-500/10 border border-rose-500/20 rounded-xl p-6 my-8">
        <h4 class="text-rose-400 font-bold mb-2">DEBUG MODE</h4>
        <p class="text-sm text-slate-400">If you encounter recurring issues, enable "Debug Mode" in settings to see raw engine logs.</p>
      </div>
    `
  }
];