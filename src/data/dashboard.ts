

export type MetricChangeType = "up" | "down";

//data to card component type definition
export interface MetricCard {
  id: string;
  label: string;
  value: string;
  change: string;
  changeType: MetricChangeType; //arrow type
  gradient: string;
  icon: string;
}

export interface PieChartData {
  title: string; //title of chart
  labels: string[]; //labels for pie segments
  series: number[]; //data values for pie segments
}

export interface BarSeriesItem {
  name: string;
  data: number[];
}

export interface BarChartData {
  title: string;
  subtitle?: string;
  categories: string[];
  series: BarSeriesItem[];
}

export interface AreaChartSeriesItem {
  name: string;
  data: number[];
}

export interface StatisticsChartData {
  title: string;
  subtitle?: string;
  categories: string[];
  series: AreaChartSeriesItem[];
}

export interface DemographicItem {
  country: string;
  code: string;
  customers: number;
  percentage: number;
  flagSrc: string;
}

/** Region-wise data quality score (choropleth). Use ISO 3166-1 alpha-2 lowercase (e.g. "tz", "ke"). */
export interface RegionDataQuality {
  code: string;    
  name: string;
  score: number;
}

export interface RegionWiseDataQuality {
  title: string;
  scoreRange: [number, number, number]; // e.g. [65, 70, 75] for legend
  regions: RegionDataQuality[];
}

export type DataQualitySeverity = "WARN" | "ERROR";

export interface DataQualityRecord {
  id: number;
  dimension: string;
  errorCount: number;
  totalChecks: number;
  errorRate: number;
  finalScore: number;
  severity: DataQualitySeverity;
  month: string;
  runDate: string;
}

export interface DashboardData {
  metrics: MetricCard[];
  errorsWarningsChart: PieChartData;
  validationRecordsChart: BarChartData;
  /** Second bar chart: Country Code, Customer Id, Email Address */
  validationRecordsChart2: BarChartData;
  regionWiseDataQuality: RegionWiseDataQuality;
}

export const dataQualityRecords: DataQualityRecord[] = [
  {
    id: 1,
    dimension: "Validity",
    errorCount: 7,
    totalChecks: 100,
    errorRate: 7,
    finalScore: 93,
    severity: "ERROR",
    month: "July",
    runDate: "2026-07-03",
  },
  {
    id: 2,
    dimension: "Accuracy",
    errorCount: 24,
    totalChecks: 100,
    errorRate: 24,
    finalScore: 76,
    severity: "ERROR",
    month: "July",
    runDate: "2026-07-03",
  },
  {
    id: 3,
    dimension: "Completeness",
    errorCount: 1,
    totalChecks: 200,
    errorRate: 0.5,
    finalScore: 99.5,
    severity: "ERROR",
    month: "July",
    runDate: "2026-07-03",
  },
  {
    id: 4,
    dimension: "Consistency",
    errorCount: 2,
    totalChecks: 100,
    errorRate: 2,
    finalScore: 98,
    severity: "WARN",
    month: "July",
    runDate: "2026-07-03",
  },
  {
    id: 5,
    dimension: "Validity",
    errorCount: 22,
    totalChecks: 200,
    errorRate: 11,
    finalScore: 89,
    severity: "WARN",
    month: "July",
    runDate: "2026-07-03",
  },
  {
    id: 6,
    dimension: "Accuracy",
    errorCount: 15,
    totalChecks: 150,
    errorRate: 10,
    finalScore: 90,
    severity: "WARN",
    month: "June",
    runDate: "2026-06-18",
  },
  {
    id: 7,
    dimension: "Completeness",
    errorCount: 4,
    totalChecks: 120,
    errorRate: 3.3,
    finalScore: 96.7,
    severity: "ERROR",
    month: "June",
    runDate: "2026-06-18",
  },
  {
    id: 8,
    dimension: "Accuracy",
    errorCount: 11,
    totalChecks: 140,
    errorRate: 7.9,
    finalScore: 92.1,
    severity: "WARN",
    month: "February",
    runDate: "2026-02-03",
  },
  {
    id: 9,
    dimension: "Validity",
    errorCount: 19,
    totalChecks: 160,
    errorRate: 11.9,
    finalScore: 88.1,
    severity: "ERROR",
    month: "February",
    runDate: "2026-02-03",
  },
  {
    id: 10,
    dimension: "Completeness",
    errorCount: 6,
    totalChecks: 180,
    errorRate: 3.3,
    finalScore: 96.7,
    severity: "WARN",
    month: "February",
    runDate: "2026-02-03",
  },
  {
    id: 11,
    dimension: "Consistency",
    errorCount: 3,
    totalChecks: 120,
    errorRate: 2.5,
    finalScore: 97.5,
    severity: "ERROR",
    month: "February",
    runDate: "2026-02-03",
  },
  {
    id: 12,
    dimension: "Uniqueness",
    errorCount: 5,
    totalChecks: 200,
    errorRate: 2.5,
    finalScore: 97.5,
    severity: "WARN",
    month: "February",
    runDate: "2026-02-03",
  },
  {
    id: 13,
    dimension: "Validity",
    errorCount: 12,
    totalChecks: 180,
    errorRate: 6.7,
    finalScore: 93.3,
    severity: "WARN",
    month: "March",
    runDate: "2025-03-21",
  },
  {
    id: 14,
    dimension: "Accuracy",
    errorCount: 9,
    totalChecks: 140,
    errorRate: 6.4,
    finalScore: 93.6,
    severity: "ERROR",
    month: "March",
    runDate: "2025-03-21",
  },
  {
    id: 15,
    dimension: "Completeness",
    errorCount: 5,
    totalChecks: 160,
    errorRate: 3.1,
    finalScore: 96.9,
    severity: "WARN",
    month: "January",
    runDate: "2025-01-12",
  },
   { id: 16, dimension: "Accuracy", errorCount: 8, totalChecks: 150, errorRate: 5.3, finalScore: 94.7, severity: "WARN", month: "January", runDate: "2025-01-10" },
  { id: 17, dimension: "Completeness", errorCount: 14, totalChecks: 180, errorRate: 7.8, finalScore: 92.2, severity: "ERROR", month: "January", runDate: "2025-01-18" },
  { id: 18, dimension: "Validity", errorCount: 6, totalChecks: 200, errorRate: 3.0, finalScore: 97.0, severity: "WARN", month: "February", runDate: "2025-02-05" },
  { id: 19, dimension: "Uniqueness", errorCount: 11, totalChecks: 160, errorRate: 6.9, finalScore: 93.1, severity: "ERROR", month: "February", runDate: "2025-02-14" },
  { id: 20, dimension: "Consistency", errorCount: 4, totalChecks: 140, errorRate: 2.9, finalScore: 97.1, severity: "WARN", month: "March", runDate: "2025-03-02" },

  { id: 21, dimension: "Accuracy", errorCount: 13, totalChecks: 190, errorRate: 6.8, finalScore: 93.2, severity: "ERROR", month: "March", runDate: "2025-03-11" },
  { id: 22, dimension: "Completeness", errorCount: 7, totalChecks: 170, errorRate: 4.1, finalScore: 95.9, severity: "WARN", month: "April", runDate: "2025-04-03" },
  { id: 23, dimension: "Validity", errorCount: 15, totalChecks: 210, errorRate: 7.1, finalScore: 92.9, severity: "ERROR", month: "April", runDate: "2025-04-15" },
  { id: 24, dimension: "Uniqueness", errorCount: 5, totalChecks: 155, errorRate: 3.2, finalScore: 96.8, severity: "WARN", month: "May", runDate: "2025-05-01" },
  { id: 25, dimension: "Consistency", errorCount: 10, totalChecks: 180, errorRate: 5.6, finalScore: 94.4, severity: "WARN", month: "May", runDate: "2025-05-12" },

  { id: 26, dimension: "Accuracy", errorCount: 16, totalChecks: 220, errorRate: 7.3, finalScore: 92.7, severity: "ERROR", month: "June", runDate: "2025-06-04" },
  { id: 27, dimension: "Completeness", errorCount: 6, totalChecks: 160, errorRate: 3.8, finalScore: 96.2, severity: "WARN", month: "June", runDate: "2025-06-16" },
  { id: 28, dimension: "Validity", errorCount: 12, totalChecks: 175, errorRate: 6.9, finalScore: 93.1, severity: "ERROR", month: "July", runDate: "2025-07-06" },
  { id: 29, dimension: "Uniqueness", errorCount: 4, totalChecks: 145, errorRate: 2.8, finalScore: 97.2, severity: "WARN", month: "July", runDate: "2025-07-19" },
  { id: 30, dimension: "Consistency", errorCount: 9, totalChecks: 165, errorRate: 5.5, finalScore: 94.5, severity: "WARN", month: "August", runDate: "2025-08-02" },

  { id: 111, dimension: "Validity", errorCount: 14, totalChecks: 205, errorRate: 6.8, finalScore: 93.2, severity: "ERROR", month: "October", runDate: "2025-10-12" },
  { id: 112, dimension: "Uniqueness", errorCount: 6, totalChecks: 170, errorRate: 3.5, finalScore: 96.5, severity: "WARN", month: "November", runDate: "2025-11-04" },
  { id: 113, dimension: "Accuracy", errorCount: 11, totalChecks: 185, errorRate: 5.9, finalScore: 94.1, severity: "WARN", month: "November", runDate: "2025-11-18" },
  { id: 114, dimension: "Completeness", errorCount: 17, totalChecks: 230, errorRate: 7.4, finalScore: 92.6, severity: "ERROR", month: "December", runDate: "2025-12-06" },
  { id: 115, dimension: "Consistency", errorCount: 5, totalChecks: 150, errorRate: 3.3, finalScore: 96.7, severity: "WARN", month: "December", runDate: "2025-12-20" },
];
///dashboard data as demo
export const dashboardData: DashboardData = {
  metrics: [
    {
      id: "overall-dq",
      label: "Overall DQ",
      value: "05 Oct 2023",
      change: "11.01%",
      changeType: "up",
      gradient: "from-blue-900 to-indigo-900",
      icon: "check-circle",
    },
    {
      id: "accuracy",
      label: "Accuracy",
      value: "15 Nov 2023",
      change: "9.05%",
      changeType: "down",
      gradient: "from-green-900 to-emerald-900",
      icon: "alert",
    },
    {
      id: "completeness",
      label: "Completeness",
      value: "20 Dec 2023",
      change: "9.05%",
      changeType: "down",
      gradient: "from-purple-900 to-pink-900",
      icon: "file",
    },
    {
      id: "validity",
      label: "Validity",
      value: "10 Jan 2024",
      change: "9.05%",
      changeType: "down",
      gradient: "from-orange-900 to-amber-900",
      icon: "box-line",
    },
    {
      id: "data-integrity",
      label: "Data Integrity",
      value: "25 Feb 2024",
      change: "9.05%",
      changeType: "down",
      gradient: "from-rose-900 to-red-900",
      icon: "box-line",
    },
    {
      id: "total-rows",
      label: "Total Row Processed",
      value: "18 Mar 2024",
      change: "9.05%",
      changeType: "down",
      gradient: "from-cyan-900 to-blue-900",
      icon: "envelope",
    },
  ],
  errorsWarningsChart: {
    title: "Errors & Warnings",
    labels: ["Errors", "Warnings"],
    series: [4295, 3581],
  },
  validationRecordsChart: {
  title: "Warning Distributions",
  subtitle: "Monthly Data Quality Warnings by Field",
  categories: ["January","February","March","April","May","June","July","August","September","October","November","December"],
  series: [
    { name: "Date Of Birth", data: [12000,15000,18000,22000,25000,28000,30000,32000,28000,25000,20000,18000] },
    { name: "Email Address", data: [18000,20000,22000,24000,26000,28000,30000,28000,26000,24000,22000,20000] },
    { name: "First Name", data: [10000,12000,14000,16000,18000,20000,22000,24000,20000,18000,16000,14000] },
    { name: "Last Name", data: [9000,11000,13000,15000,17000,19000,21000,23000,20000,18000,16000,14000] },
    { name: "Phone Number", data: [8000,10000,12000,14000,16000,18000,20000,22000,19000,17000,15000,13000] },
    { name: "Address Line 1", data: [15000,17000,19000,21000,23000,25000,27000,29000,26000,24000,22000,20000] },
    { name: "Address Line 2", data: [6000,8000,10000,12000,14000,16000,18000,20000,17000,15000,13000,11000] },
    { name: "City", data: [7000,9000,11000,13000,15000,17000,19000,21000,18000,16000,14000,12000] },
    { name: "State", data: [5000,7000,9000,11000,13000,15000,17000,19000,16000,14000,12000,10000] },
    { name: "Country", data: [4000,6000,8000,10000,12000,14000,16000,18000,16000,14000,12000,10000] },
    { name: "Postal Code", data: [6000,7000,8000,9000,10000,11000,12000,13000,12000,11000,10000,9000] },
    { name: "Customer ID", data: [11000,13000,15000,17000,19000,21000,23000,25000,22000,20000,18000,16000] },
    { name: "Account Number", data: [9000,10000,12000,14000,16000,18000,20000,22000,20000,18000,16000,14000] },
    { name: "Transaction ID", data: [14000,16000,18000,20000,22000,24000,26000,28000,25000,23000,21000,19000] },
    { name: "Transaction Date", data: [8000,10000,12000,14000,16000,18000,20000,22000,20000,18000,16000,14000] },
    { name: "Payment Method", data: [6000,8000,10000,12000,14000,16000,18000,20000,18000,16000,14000,12000] },
    { name: "Currency Code", data: [5000,6000,7000,8000,9000,10000,11000,12000,11000,10000,9000,8000] },
    { name: "Device ID", data: [4000,6000,8000,10000,12000,14000,16000,18000,16000,14000,12000,10000] },
    { name: "IP Address", data: [7000,9000,11000,13000,15000,17000,19000,21000,19000,17000,15000,13000] },
    { name: "Browser", data: [5000,7000,9000,11000,13000,15000,17000,19000,17000,15000,13000,11000] },
    { name: "Operating System", data: [6000,8000,10000,12000,14000,16000,18000,20000,18000,16000,14000,12000] },
    { name: "Login Time", data: [9000,11000,13000,15000,17000,19000,21000,23000,21000,19000,17000,15000] },
    { name: "Logout Time", data: [7000,9000,11000,13000,15000,17000,19000,21000,19000,17000,15000,13000] },
    { name: "Registration Date", data: [4000,5000,6000,7000,8000,9000,10000,11000,10000,9000,8000,7000] },
    { name: "Last Updated", data: [10000,12000,14000,16000,18000,20000,22000,24000,22000,20000,18000,16000] },
  ],
},

 validationRecordsChart2: {
  title: "Error Distributions",
  subtitle: "High Severity Data Errors by Field",
  categories: ["January","February","March","April","May","June","July","August","September","October","November","December"],
  series: [
    { name: "Country Code", data: [5200,5400,5800,6200,6500,6800,7200,7500,7100,6700,6400,6000] },
    { name: "Customer ID", data: [8100,8400,8800,9200,9600,10000,10400,10800,10200,9800,9400,9000] },
    { name: "Email Address", data: [18000,20000,22000,24000,26000,28000,30000,28000,26000,24000,22000,20000] },
    { name: "Phone Number", data: [9000,11000,13000,15000,17000,19000,21000,23000,20000,18000,16000,14000] },
    { name: "Account Number", data: [7000,8000,9000,10000,11000,12000,13000,14000,13000,12000,11000,10000] },
    { name: "Postal Code", data: [4000,5000,6000,7000,8000,9000,10000,11000,10000,9000,8000,7000] },
    { name: "Address Line 1", data: [12000,14000,16e000,18000,20000,22000,24000,26000,23000,21000,19000,17000] },
    { name: "City", data: [6000,7000,8000,9000,10000,11000,12000,13000,12000,11000,10000,9000] },
    { name: "State", data: [5000,6000,7000,8000,9000,10000,11000,12000,11000,10000,9000,8000] },
    { name: "Country", data: [3000,4000,5000,6000,7000,8000,9000,10000,9000,8000,7000,6000] },
    { name: "Date Of Birth", data: [10000,12000,14000,16000,18000,20000,22000,24000,21000,19000,17000,15000] },
    { name: "Registration Date", data: [2000,3000,4000,5000,6000,7000,8000,9000,8000,7000,6000,5000] },
    { name: "Transaction ID", data: [13000,15000,17000,19000,21000,23000,25000,27000,24000,22000,20000,18000] },
    { name: "Transaction Date", data: [8000,9000,10000,11000,12000,13000,14000,15000,14000,13000,12000,11000] },
    { name: "Payment Method", data: [6000,7000,8000,9000,10000,11000,12000,13000,12000,11000,10000,9000] },
    { name: "Currency Code", data: [5000,6000,7000,8000,9000,10000,11000,12000,11000,10000,9000,8000] },
    { name: "Device ID", data: [4000,5000,6000,7000,8000,9000,10000,11000,10000,9000,8000,7000] },
    { name: "IP Address", data: [7000,8000,9000,10000,11000,12000,13000,14000,13000,12000,11000,10000] },
    { name: "Browser", data: [6000,7000,8000,9000,10000,11000,12000,13000,12000,11000,10000,9000] },
    { name: "Operating System", data: [7000,8000,9000,10000,11000,12000,13000,14000,13000,12000,11000,10000] },
    { name: "Login Time", data: [9000,10000,11000,12000,13000,14000,15000,16000,15000,14000,13000,12000] },
    { name: "Logout Time", data: [7000,8000,9000,10000,11000,12000,13000,14000,13000,12000,11000,10000] },
    { name: "Session ID", data: [11000,13000,15000,17000,19000,21000,23000,25000,22000,20000,18000,16000] },
    { name: "Last Updated", data: [10000,12000,14000,16000,18000,20000,22000,24000,22000,20000,18000,16000] },
    { name: "Data Source", data: [3000,4000,5000,6000,7000,8000,9000,10000,9000,8000,7000,6000] },
  ],
},

  regionWiseDataQuality: {
    title: "Region wise data Quality",
    scoreRange: [65, 70, 75],
    regions: [
      { code: "tz", name: "Tanzania", score: 65 },
      { code: "ke", name: "Kenya", score: 75 },
      { code: "ug", name: "Uganda", score: 70 },
      { code: "cd", name: "Democratic Republic of the Congo", score: 68 },
      { code: "et", name: "Ethiopia", score: 72 },
      { code: "zw", name: "Zimbabwe", score: 66 },
      { code: "zm", name: "Zambia", score: 69 },
      { code: "mw", name: "Malawi", score: 71 },
    ],
  },
};
