type WorkflowIcon = 'api' | 'services' | 'database' | 'calendar' | 'screen' | 'search' | 'map' | 'package' | 'clock' | 'person' | 'cloud' | 'layers'
type DemoStep = { label: string; description: string }
type WorkflowStep = DemoStep & { icon: WorkflowIcon; title: string; detail: string }

export type ProjectDemoSpec =
  | { theme: 'carbell' | 'promotion' | 'sales'; steps: readonly DemoStep[] }
  | { theme: 'erp' | 'booking' | 'retrieval' | 'location' | 'sync' | 'belongings'; steps: readonly WorkflowStep[] }

export const projectDemos: Record<string, ProjectDemoSpec | undefined> = {
  carbell: {
    theme: 'carbell',
    steps: [
      { label: 'Find the QR tag', description: 'A visitor spots the CarBell tag on a parked car.' },
      { label: 'Scan with a phone', description: 'The visitor scans the tag and can request an alert for the vehicle owner.' },
      { label: 'Notify the owner', description: 'The owner receives a parking alert without sharing their phone number.' },
    ],
  },
  'erp-and-promotion-engine': {
    theme: 'promotion',
    steps: [
      { label: 'Receive a basket', description: 'The engine receives the basket with its products and quantities.' },
      { label: 'Evaluate the rule', description: 'It checks the basket against promotion criteria, such as eligible products and a minimum quantity.' },
      { label: 'Apply the promotion', description: 'The eligible promotion is applied and the result is synchronized through the API.' },
    ],
  },
  salesassist: {
    theme: 'sales',
    steps: [
      { label: 'Take an order', description: 'A field sales rep records the products and quantities for a retailer.' },
      { label: 'Deliver the order', description: 'The order moves from dispatch to delivery at the retailer.' },
      { label: 'Review the reports', description: 'The sales team reviews order and delivery activity in a sales report.' },
    ],
  },
  'erp-evolution': {
    theme: 'erp',
    steps: [
      { label: 'Make an ERP request', description: 'A request enters the ERP system through its API layer.', icon: 'api', title: 'API request', detail: 'FastEndpoints' },
      { label: 'Process in a service', description: 'The relevant service handles the business operation.', icon: 'services', title: 'ERP services', detail: '.NET Aspire' },
      { label: 'Store and audit', description: 'The system stores ERP data and records system activity through audit logging.', icon: 'database', title: 'Data & audit', detail: 'PostgreSQL' },
    ],
  },
  'aro-digital': {
    theme: 'booking',
    steps: [
      { label: 'Choose stay dates', description: 'A guest selects dates in the React booking experience.', icon: 'calendar', title: 'Guest selects dates', detail: 'React booking' },
      { label: 'Create a booking', description: 'The booking experience passes the request to the .NET platform.', icon: 'api', title: 'Booking request', detail: '.NET API' },
      { label: 'View the reservation', description: 'Hotel staff can work with bookings through the Blazor administration interface.', icon: 'screen', title: 'Staff dashboard', detail: 'Blazor admin' },
    ],
  },
  'ai-workout-logger': {
    theme: 'retrieval',
    steps: [
      { label: 'Ingest training notes', description: 'The prototype breaks Markdown training documents into searchable chunks.', icon: 'layers', title: 'Training notes', detail: 'Markdown chunks' },
      { label: 'Index the embeddings', description: 'Text embeddings are generated and indexed for similarity search in Qdrant.', icon: 'database', title: 'Vector index', detail: 'Qdrant' },
      { label: 'Retrieve passages', description: 'A training question retrieves similar passages. The prototype was tested locally with Ollama models.', icon: 'search', title: 'Relevant passages', detail: 'Local retrieval' },
    ],
  },
  kulcha: {
    theme: 'location',
    steps: [
      { label: 'Locate the user', description: 'The location-discovery app uses the user’s location to find nearby places.', icon: 'map', title: 'User location', detail: 'Location input' },
      { label: 'Load nearby places', description: 'The app retrieves relevant nearby places using its AWS-backed services.', icon: 'cloud', title: 'Nearby search', detail: 'AWS services' },
      { label: 'Show the results', description: 'The optimized flow presents nearby results with improved load times and location accuracy.', icon: 'search', title: 'Places nearby', detail: 'Location results' },
    ],
  },
  'nestle-sales-tools': {
    theme: 'sync',
    steps: [
      { label: 'Capture sales data', description: 'Sales orders enter the internal sales and distribution workflow.', icon: 'package', title: 'Sales orders', detail: 'Internal sales tool' },
      { label: 'Synchronize orders', description: 'The Web API automates order synchronization between systems.', icon: 'api', title: 'Order sync', detail: 'Web API' },
      { label: 'Manage claims online', description: 'A separate web portal replaces the spreadsheet-based claims workflow.', icon: 'screen', title: 'Claims portal', detail: 'Spreadsheet to web' },
    ],
  },
  belongly: {
    theme: 'belongings',
    steps: [
      { label: 'Record an item', description: 'Add a personal item and save where it’s stored on the device.', icon: 'package', title: 'Item location', detail: 'On-device record' },
      { label: 'Log a loan', description: 'Record who borrowed the item so you can track it later.', icon: 'person', title: 'Item lent out', detail: 'Borrower recorded' },
      { label: 'Check its history', description: 'See the item’s location and lending history from local storage.', icon: 'clock', title: 'Lending history', detail: 'Local-first storage' },
    ],
  },
}
