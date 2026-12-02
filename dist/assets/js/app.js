const stations = [
  { name: "Puerto Princesa", vessels: 634, inspections: 18, users: 12, status: "Online" },
  { name: "El Nido", vessels: 398, inspections: 9, users: 8, status: "Online" },
  { name: "Taytay", vessels: 355, inspections: 6, users: 7, status: "Online" },
  { name: "Coron", vessels: 321, inspections: 8, users: 8, status: "Online" },
  { name: "San Vicente", vessels: 272, inspections: 5, users: 6, status: "Online" },
  { name: "Roxas", vessels: 249, inspections: 4, users: 6, status: "Online" },
  { name: "Brooke's Point", vessels: 237, inspections: 3, users: 5, status: "Online" },
  { name: "Quezon", vessels: 198, inspections: 2, users: 5, status: "Online" },
  { name: "Balabac", vessels: 182, inspections: 2, users: 4, status: "Limited" }
];

const vessels = [
  { id: "VW-PP-01482", name: "M/V Sea Horizon", registration: "PCG-PR-4821", type: "Passenger", station: "Puerto Princesa", status: "Active" },
  { id: "VW-EN-00376", name: "M/V Isla Verde", registration: "PCG-EN-9832", type: "Cargo", station: "El Nido", status: "For review" },
  { id: "VW-CR-00719", name: "M/V Coron Runner", registration: "PCG-CR-0719", type: "RoRo/Cargo", station: "Coron", status: "Active" },
  { id: "VW-SV-00204", name: "M/V San Vicente", registration: "PCG-SV-2204", type: "Passenger", station: "San Vicente", status: "Active" },
  { id: "VW-BL-00182", name: "M/V Balabac Dawn", registration: "PCG-BL-1182", type: "Fishing vessel", station: "Balabac", status: "Inactive" }
];

const inspections = [
  { id: "INSP-2026-184", vessel: "M/V Sea Horizon", station: "Puerto Princesa", inspector: "A. Santos", date: "Nov 24, 2026", status: "Submitted" },
  { id: "INSP-2026-183", vessel: "M/V Coron Runner", station: "Coron", inspector: "J. Rivera", date: "Nov 24, 2026", status: "Draft" },
  { id: "INSP-2026-182", vessel: "M/V Isla Verde", station: "El Nido", inspector: "M. Cruz", date: "Nov 23, 2026", status: "Returned" },
  { id: "INSP-2026-181", vessel: "M/V San Vicente", station: "San Vicente", inspector: "L. Ramos", date: "Nov 23, 2026", status: "Reviewed" }
];

const documents = [
  { vessel: "M/V Isla Verde", type: "Safety Certificate", number: "SC-2025-841", expiry: "Nov 26, 2026", verification: "Verified", status: "Expiring soon" },
  { vessel: "M/V Palawan Star", type: "Certificate of Registry", number: "CVR-39104", expiry: "Dec 1, 2026", verification: "For review", status: "Expiring soon" },
  { vessel: "M/V Kalayaan", type: "Insurance", number: "INS-88219", expiry: "Oct 30, 2026", verification: "For review", status: "Expired" },
  { vessel: "M/V Sea Horizon", type: "Certificate of Registry", number: "CVR-48121", expiry: "Jun 14, 2027", verification: "Verified", status: "Valid" }
];

const operations = [
  { id: "OP-2026-044", vessel: "M/V Sea Horizon", type: "Loading", location: "Puerto Princesa Port", date: "Nov 24, 2026", status: "Draft" },
  { id: "OP-2026-043", vessel: "M/V Coron Runner", type: "Bunkering", location: "Coron Anchorage", date: "Nov 23, 2026", status: "Submitted" },
  { id: "OP-2026-042", vessel: "M/V Isla Verde", type: "Unloading", location: "El Nido Terminal", date: "Nov 22, 2026", status: "Reviewed" }
];

const users = [
  { name: "Demo Regional Administrator", username: "admin", role: "Regional Admin", station: "All authorized stations", status: "Active" },
  { name: "Demo Technical Administrator", username: "technical", role: "IT System Administrator", station: "All authorized stations", status: "Active" },
  { name: "Maria D. Reyes", username: "mdreyes", role: "Station Admin", station: "Puerto Princesa", status: "Active" },
  { name: "Allan P. Santos", username: "apsantos", role: "Inspector Personnel", station: "Puerto Princesa", status: "Active" },
  { name: "Lea M. Ramos", username: "lmramos", role: "Records Officer", station: "San Vicente", status: "Active" },
  { name: "Jose C. Rivera", username: "jcrivera", role: "Inspector Personnel", station: "Coron", status: "Deactivated" }
];

const roles = {
  regional: { label: "Regional Admin", initials: "RA", allStations: true, views: ["dashboard", "vessels", "inspections", "documents", "operations", "notifications", "stations", "reports", "audit", "users"] },
  station: { label: "Station Admin", initials: "SA", views: ["dashboard", "vessels", "inspections", "documents", "operations", "notifications", "stations", "reports", "users"] },
  inspector: { label: "Inspector Personnel", initials: "IP", views: ["dashboard", "vessels", "inspections", "documents", "operations", "notifications"] },
  records: { label: "Records Officer", initials: "RO", views: ["dashboard", "vessels", "documents", "operations", "notifications", "reports"] },
  technical: { label: "IT System Administrator", initials: "IT", allStations: true, views: ["dashboard", "stations", "audit", "backup", "users"] }
};

const viewNames = {
  dashboard: "Dashboard", vessels: "Vessel Registry", inspections: "Inspection Management", documents: "Document Management",
  operations: "Vessel Operations", notifications: "Notifications", stations: "Station Management", reports: "Reports & Analytics",
  audit: "Audit Trail", backup: "Backup & Recovery", users: "User Management"
};

const statusClass = value => {
  const text = value.toLowerCase();
  if (text.includes("non-compliant")) return "status-red";
  if (text.includes("compliant")) return "status-green";
  if (text.includes("finding")) return "status-amber";
  if (text === "inactive") return "status-gray";
  if (text === "deactivated") return "status-red";
  if (["active", "valid", "verified", "reviewed", "online", "successful"].some(x => text.includes(x))) return "status-green";
  if (["expired", "returned", "failed", "deactivated"].some(x => text.includes(x))) return "status-red";
  if (["soon", "limited", "pending", "for review", "submitted"].some(x => text.includes(x))) return "status-amber";
  if (["draft", "inactive"].some(x => text.includes(x))) return "status-gray";
  return "status-blue";
};

const badge = value => `<span class="status ${statusClass(value)}">${value}</span>`;
const pageHeader = (label, title, description, actions = "") => `
  <header class="page-header">
    <div><p class="section-label">${label}</p><h1>${title}</h1><p>${description}</p></div>
    <div class="page-actions">${actions}</div>
  </header>`;

const state = { role: "inspector", station: "Puerto Princesa", view: "dashboard" };
const accessPage = document.querySelector("#accessPage");
const appShell = document.querySelector("#appShell");
const viewContainer = document.querySelector("#viewContainer");
const sidebar = document.querySelector("#sidebar");
const dialog = document.querySelector("#systemDialog");
const toast = document.querySelector("#toast");
let currentDialogAction = "";

function authorizedRows(rows, stationKey = "station") {
  return roles[state.role].allStations ? rows : rows.filter(row => row[stationKey] === state.station);
}


// Lucide v0.468.0 icon geometry. See assets/icons/LICENSE-lucide.txt.
const icons={
 ship:'<path d="M12 10.189V14" /><path d="M12 2v3" /><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" /><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76" /><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />',
 home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',
 file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" />',
 clipboard:'<rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="M12 11h4" /><path d="M12 16h4" /><path d="M8 11h.01" /><path d="M8 16h.01" />',
 bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0" /><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />',
 search:'<circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />',
 shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" />',
 clock:'<circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />',
 qr:'<rect width="5" height="5" x="3" y="3" rx="1" /><rect width="5" height="5" x="16" y="3" rx="1" /><rect width="5" height="5" x="3" y="16" rx="1" /><path d="M21 16h-3a2 2 0 0 0-2 2v3" /><path d="M21 21v.01" /><path d="M12 7v3a2 2 0 0 1-2 2H7" /><path d="M3 12h.01" /><path d="M12 3h.01" /><path d="M12 16v.01" /><path d="M16 12h1" /><path d="M21 12v.01" /><path d="M12 21v-1" />',
 chart:'<line x1="18" x2="18" y1="20" y2="10" /><line x1="12" x2="12" y1="20" y2="4" /><line x1="6" x2="6" y1="20" y2="14" />',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />',
 database:'<ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5V19A9 3 0 0 0 21 19V5" /><path d="M3 12A9 3 0 0 0 21 12" />',
 building:'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" /><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" /><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" /><path d="M10 6h4" /><path d="M10 10h4" /><path d="M10 14h4" /><path d="M10 18h4" />',
 operations:'<path d="M8 3 4 7l4 4" /><path d="M4 7h16" /><path d="m16 21 4-4-4-4" /><path d="M20 17H4" />',
 loading:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" />',
 unloading:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" />',
 fuel:'<line x1="3" x2="15" y1="22" y2="22" /><line x1="4" x2="14" y1="9" y2="9" /><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18" /><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5" />',
 checkCircle:'<circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" />',
 alertTriangle:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" />',
 edit:'<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />',
 send:'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" /><path d="m21.854 2.147-10.94 10.939" />',
 inactive:'<circle cx="12" cy="12" r="10" /><line x1="9" x2="15" y1="15" y2="9" />',
 sync:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" />',
 userCheck:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><polyline points="16 11 18 13 22 9" />',
 userX:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><line x1="17" x2="22" y1="8" y2="13" /><line x1="22" x2="17" y1="8" y2="13" />',
 bolt:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />',
 settings:'<line x1="21" x2="14" y1="4" y2="4" /><line x1="10" x2="3" y1="4" y2="4" /><line x1="21" x2="12" y1="12" y2="12" /><line x1="8" x2="3" y1="12" y2="12" /><line x1="21" x2="16" y1="20" y2="20" /><line x1="12" x2="3" y1="20" y2="20" /><line x1="14" x2="14" y1="2" y2="6" /><line x1="8" x2="8" y1="10" y2="14" /><line x1="16" x2="16" y1="18" y2="22" />',
 history:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" />',
 menu:'<line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" />',
 logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" x2="9" y1="12" y2="12" />',
 chevronDown:'<path d="m6 9 6 6 6-6" />',
 arrow:'<path d="m9 18 6-6-6-6" />',
 eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" />'
};
const uiIcon=n=>'<svg class="ui-icon icon-'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(icons[n]||icons.file)+'</svg>';
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function scopedDocuments(){const names=new Set(authorizedRows(vessels).map(v=>v.name));return roles[state.role].allStations?documents:documents.filter(d=>names.has(d.vessel));}
function metric(name,value,detail,tone,icon){return '<article class="metric-card tone-'+tone+'"><div class="metric-top"><span class="metric-symbol">'+uiIcon(icon)+'</span><span class="metric-name">'+name+'</span></div><strong>'+value+'</strong><small>'+detail+'</small></article>';}
function panel(title,icon,body,link){return '<article class="panel"><div class="panel-head"><h2>'+uiIcon(icon)+title+'</h2>'+(link&&roles[state.role].views.includes(link)?'<button class="panel-link" data-view-link="'+link+'">View all '+uiIcon("arrow")+'</button>':'')+'</div>'+body+'</article>';}
function quick(label,icon,attr,value){return '<button class="quick-action" '+attr+'="'+value+'">'+uiIcon(icon)+label+'<span class="quick-arrow">'+uiIcon("arrow")+'</span></button>';}
function moduleSummary(items){return '<section class="module-summary">'+items.map(item=>'<article class="module-summary-item tone-'+item.tone+'"><span class="module-summary-icon">'+uiIcon(item.icon)+'</span><div><strong>'+safe(item.value)+'</strong><span>'+safe(item.label)+'</span></div></article>').join("")+'</section>';}
function modulePage(header,summary,content){return '<section class="module-page">'+header+(summary||"")+content+'</section>';}
function moduleMobileCard(kicker,title,meta,status,action,label){return '<article class="module-mobile-card"><div class="module-mobile-head"><span>'+safe(kicker)+'</span>'+badge(status)+'</div><h3>'+safe(title)+'</h3><p>'+safe(meta)+'</p><button class="module-mobile-action" data-action="'+action+'">'+safe(label)+'</button></article>';}

function regionalAdminDashboard(){
 const adminInspections=[
  {id:"INS-2026-0142",vessel:"M/V Palawan Star",type:"Passenger Vessel",date:"Nov 30, 2026",result:"Compliant"},
  {id:"INS-2026-0141",vessel:"M/T Isla Verde",type:"Tanker",date:"Nov 29, 2026",result:"Compliant"},
  {id:"INS-2026-0140",vessel:"M/V San Vicente",type:"Cargo Vessel",date:"Nov 29, 2026",result:"With Findings"},
  {id:"INS-2026-0139",vessel:"M/V Coron Explorer",type:"Tourist Vessel",date:"Nov 28, 2026",result:"Compliant"},
  {id:"INS-2026-0138",vessel:"M/V El Nido Breeze",type:"Passenger Vessel",date:"Nov 28, 2026",result:"Non-Compliant"}
 ];
 const metricCard=(label,value,tone,icon,trend)=>'<article class="metric-card admin-metric tone-'+tone+'"><div class="metric-top"><span class="metric-symbol">'+uiIcon(icon)+'</span><span class="metric-name">'+label+'</span></div><div class="admin-metric-value"><strong>'+value+'</strong><span class="metric-trend '+(tone==="red"?"trend-red":tone==="amber"?"trend-amber":"trend-green")+'">↑ '+trend+'</span></div></article>';
 const inspectionRows=adminInspections.map(item=>'<tr><td class="primary-cell">'+safe(item.id)+'</td><td class="primary-cell">'+safe(item.vessel)+'</td><td>'+safe(item.type)+'</td><td>'+safe(item.date)+'</td><td>'+badge(item.result)+'</td><td><button class="icon-button" data-view-link="inspections" aria-label="Open '+safe(item.id)+'">'+uiIcon("eye")+'</button></td></tr>').join("");
 const mobileInspectionRows=adminInspections.map(item=>'<article class="mobile-inspection-card"><div class="mobile-inspection-head"><span>'+safe(item.id)+'</span>'+badge(item.result)+'</div><h3>'+safe(item.vessel)+'</h3><p>'+safe(item.type)+'<span aria-hidden="true"> · </span>'+safe(item.date)+'</p><button class="mobile-record-link" data-view-link="inspections">View inspection '+uiIcon("arrow")+'</button></article>').join("");
 const statusGroups=[
  {name:"Active",value:342,percent:"80.1%",color:"#43aa55"},
  {name:"Under Inspection",value:28,percent:"6.6%",color:"#1478e8"},
  {name:"With Findings",value:20,percent:"4.7%",color:"#ffb51b"},
  {name:"Non-Compliant",value:37,percent:"8.7%",color:"#ff4d55"}
 ];
 let statusOffset=0;
 const statusStops=statusGroups.map(group=>{const start=statusOffset;statusOffset+=group.value/427*100;return group.color+" "+start+"% "+statusOffset+"%";}).join(",");
 const notices=[
  {title:"Document Expiring Soon",detail:"The Pollution Prevention Certificate of M/V Coron Explorer will expire in 7 days.",time:"10:24 AM",icon:"alertTriangle",tone:"red"},
  {title:"Inspection Scheduled",detail:"Inspection for M/T Isla Verde is scheduled for Dec 3, 2026 at 9:00 AM.",time:"9:12 AM",icon:"clipboard",tone:"amber"},
  {title:"Clearance Issued",detail:"Environmental Compliance Clearance issued to M/V Palawan Star.",time:"Yesterday, 4:37 PM",icon:"shield",tone:"green"},
  {title:"New Vessel Registration",detail:"M/V Balabac Queen was registered and is ready for initial inspection.",time:"Yesterday, 11:05 AM",icon:"ship",tone:"blue"}
 ];
 return '<div class="dash-header admin-reference-header"><div><p class="section-label">DASHBOARD</p><h1>Welcome, Administrator!</h1><p>System overview of vessel registration, inspections, documents, and clearance records for MEPG – Palawan.</p></div><button class="dashboard-date" type="button" aria-label="Dashboard reporting date">'+uiIcon("clock")+' Nov 30, 2026 '+uiIcon("chevronDown")+'</button></div>'+
  '<section class="metric-grid dash-metrics admin-reference-metrics">'+metricCard("Total Registered<br>Vessels","427","blue","ship","3.1%")+metricCard("Pending<br>Inspections","28","amber","clipboard","12.0%")+metricCard("Expiring<br>Documents","37","red","file","19.4%")+metricCard("Clearance<br>Records","386","green","shield","5.5%")+'</section>'+
  '<section class="dashboard-grid admin-reference-grid"><article class="panel admin-inspections-panel"><div class="panel-head"><h2>'+uiIcon("clipboard")+'Recent Inspections</h2><button class="panel-link" data-view-link="inspections">View All Inspections '+uiIcon("arrow")+'</button></div><div class="table-wrap dash-table"><table class="data-table"><thead><tr><th>Inspection No.</th><th>Vessel Name</th><th>Vessel Type</th><th>Inspection Date</th><th>Result</th><th>Actions</th></tr></thead><tbody>'+inspectionRows+'</tbody></table></div><div class="admin-mobile-inspections">'+mobileInspectionRows+'</div></article>'+
  '<article class="panel admin-status-panel"><div class="panel-head"><h2>'+uiIcon("ship")+'Vessel Status</h2></div><div class="panel-body status-layout"><div class="status-donut" style="background:conic-gradient('+statusStops+')" role="img" aria-label="Demo vessel status distribution"><div class="donut-center"><strong>427</strong><small>Total Vessels</small></div></div><div class="status-legend">'+statusGroups.map(group=>'<div class="legend-row"><span class="legend-dot" style="background:'+group.color+'"></span><span>'+group.name+'</span><strong>'+group.value+' <small>('+group.percent+')</small></strong></div>').join("")+'</div></div></article></section>'+
  '<section class="dash-full admin-notifications"><article class="panel"><div class="panel-head"><h2>'+uiIcon("bell")+'Recent Notifications</h2><button class="panel-link" data-view-link="notifications">View All Notifications '+uiIcon("arrow")+'</button></div><div class="panel-body activity-list">'+notices.map(item=>'<div class="activity-item"><span class="activity-icon tone-'+item.tone+'">'+uiIcon(item.icon)+'</span><div><strong>'+safe(item.title)+'</strong><p>'+safe(item.detail)+'</p></div><time>'+safe(item.time)+'</time></div>').join("")+'</div></article></section>'+
  '<p class="dashboard-note">Thesis prototype · Illustrative sample records only. Not an official PCG system.</p>';
}

function inspectorDashboard(){
 const queue=[
  {id:"INSP-2026-184",vessel:"M/V Sea Horizon",type:"Routine",schedule:"Today · 9:30 AM",status:"Submitted",priority:"For review"},
  {id:"INSP-2026-188",vessel:"M/V Puerto Princesa Bay",type:"Document verification",schedule:"Today · 1:30 PM",status:"Draft",priority:"Continue draft"},
  {id:"INSP-2026-179",vessel:"M/V Honda Bay Explorer",type:"Follow-up",schedule:"Dec 2 · 10:00 AM",status:"Returned",priority:"Needs correction"},
  {id:"INSP-2026-191",vessel:"M/V Palawan Voyager",type:"Routine",schedule:"Dec 3 · 8:00 AM",status:"Scheduled",priority:"Upcoming"}
 ];
 const metrics='<section class="metric-grid dash-metrics inspector-metrics">'+
  metric("Assigned Inspections",queue.length,"Current inspection workload","blue","clipboard")+
  metric("Due Today",queue.filter(item=>item.schedule.startsWith("Today")).length,"Scheduled for today","amber","clock")+
  metric("Draft / Returned",queue.filter(item=>["Draft","Returned"].includes(item.status)).length,"Requires inspector action","red","edit")+
  metric("Completed This Month",12,"Submitted inspection records","green","checkCircle")+'</section>';
 const rows=queue.map(item=>'<tr><td class="primary-cell">'+safe(item.id)+'</td><td class="primary-cell">'+safe(item.vessel)+'<span class="secondary-line">'+safe(item.type)+'</span></td><td>'+safe(item.schedule)+'</td><td>'+badge(item.status)+'</td><td><button class="row-action" data-action="view-inspection">Open</button></td></tr>').join("");
 const mobileRows=queue.map(item=>'<article class="role-mobile-card"><div class="role-mobile-head"><span>'+safe(item.id)+'</span>'+badge(item.status)+'</div><h3>'+safe(item.vessel)+'</h3><p>'+safe(item.type)+' · '+safe(item.schedule)+'</p><button class="mobile-record-link" data-action="view-inspection">'+safe(item.priority)+' '+uiIcon("arrow")+'</button></article>').join("");
 const alerts=[
  {title:"Inspection returned",detail:"INSP-2026-179 · Add the missing starboard evidence photo.",tone:"red",icon:"edit"},
  {title:"Certificate expires in 7 days",detail:"M/V Sea Horizon · Safety Certificate requires verification.",tone:"amber",icon:"bell"},
  {title:"Schedule confirmed",detail:"M/V Puerto Princesa Bay · Today at 1:30 PM.",tone:"green",icon:"clock"}
 ];
 return '<section class="inspector-banner"><div class="banner-copy"><p class="role-eyebrow">PUERTO PRINCESA STATION</p><h2>Good day, Inspector Santos</h2><p>Review your assigned vessels, complete inspection drafts, and submit factual findings with approved evidence.</p></div></section>'+
  metrics+
  '<section class="role-dashboard-grid"><article class="panel role-queue-panel"><div class="panel-head"><div><h2>'+uiIcon("clipboard")+'My Inspection Queue</h2><p>Assigned records within your station scope</p></div><button class="panel-link" data-view-link="inspections">View all '+uiIcon("arrow")+'</button></div><div class="dash-table role-table"><table class="data-table"><thead><tr><th>Inspection ID</th><th>Vessel / Type</th><th>Schedule</th><th>Status</th><th>Action</th></tr></thead><tbody>'+rows+'</tbody></table></div><div class="role-mobile-records">'+mobileRows+'</div></article>'+
  '<div class="role-side-column">'+
   panel("Quick Actions","bolt",'<div class="panel-body quick-actions">'+quick("Start New Inspection","clipboard","data-action","new-inspection")+quick("Search Vessel Registry","search","data-view-link","vessels")+quick("QR Code Lookup (Demo)","qr","data-action","qr-lookup")+quick("Review Documents","file","data-view-link","documents")+'</div>')+
   panel("Inspector Alerts","bell",'<div class="panel-body activity-list">'+alerts.map(item=>'<div class="activity-item"><span class="activity-icon tone-'+item.tone+'">'+uiIcon(item.icon)+'</span><div><strong>'+safe(item.title)+'</strong><p>'+safe(item.detail)+'</p></div></div>').join("")+'</div>',"notifications")+
  '</div></section><p class="dashboard-note">Thesis prototype · Illustrative Puerto Princesa station records only. Final permissions are enforced by the backend.</p>';
}

function stationAdminDashboard(){
 const station=stations.find(item=>item.name===state.station)||stations[0];
 const reviewQueue=[
  {id:"INSP-2026-184",vessel:"M/V Sea Horizon",submittedBy:"A. Santos",submitted:"Today · 9:42 AM",status:"Submitted"},
  {id:"DOC-2026-093",vessel:"M/V Puerto Princesa Bay",submittedBy:"R. Mendoza",submitted:"Today · 8:18 AM",status:"For review"},
  {id:"INSP-2026-179",vessel:"M/V Honda Bay Explorer",submittedBy:"A. Santos",submitted:"Yesterday · 3:20 PM",status:"Returned"},
  {id:"VES-2026-051",vessel:"M/V Palawan Voyager",submittedBy:"L. de Guzman",submitted:"Yesterday · 1:05 PM",status:"For review"}
 ];
 const personnel=[
  {name:"Allan P. Santos",role:"Inspector Personnel",status:"On duty"},
  {name:"Ramon T. Mendoza",role:"Records Officer",status:"On duty"},
  {name:"Liza C. de Guzman",role:"Inspector Personnel",status:"Field assignment"}
 ];
 const metricCard=(label,value,tone,icon,detail)=>'<article class="metric-card station-metric tone-'+tone+'"><div class="metric-top"><span class="metric-symbol">'+uiIcon(icon)+'</span><span class="metric-name">'+label+'</span></div><strong>'+value+'</strong><small>'+detail+'</small></article>';
 const rows=reviewQueue.map(item=>'<tr><td class="primary-cell">'+safe(item.id)+'</td><td class="primary-cell">'+safe(item.vessel)+'</td><td>'+safe(item.submittedBy)+'</td><td>'+safe(item.submitted)+'</td><td>'+badge(item.status)+'</td><td><button class="row-action" data-action="view-inspection">Review</button></td></tr>').join("");
 const mobileRows=reviewQueue.map(item=>'<article class="role-mobile-card"><div class="role-mobile-head"><span>'+safe(item.id)+'</span>'+badge(item.status)+'</div><h3>'+safe(item.vessel)+'</h3><p>Submitted by '+safe(item.submittedBy)+' · '+safe(item.submitted)+'</p><button class="mobile-record-link" data-action="view-inspection">Open submission '+uiIcon("arrow")+'</button></article>').join("");
 const activities=[
  {title:"Inspection submitted",detail:"A. Santos submitted INSP-2026-184 for internal review.",time:"9:42 AM",tone:"blue",icon:"clipboard"},
  {title:"Document uploaded",detail:"A new Safety Certificate was added to M/V Puerto Princesa Bay.",time:"8:18 AM",tone:"green",icon:"file"},
  {title:"Expiry alert",detail:"Three station documents will expire within 30 days.",time:"Yesterday",tone:"amber",icon:"bell"}
 ];
 return '<div class="dash-header station-admin-header"><div><p class="section-label">STATION DASHBOARD</p><h1>Welcome, Station Administrator!</h1><p>'+safe(state.station)+' Station · Review submissions, personnel assignments, and station record alerts.</p></div><button class="dashboard-date" type="button">'+uiIcon("clock")+' Dec 1, 2026 '+uiIcon("chevronDown")+'</button></div>'+
  '<section class="metric-grid dash-metrics station-admin-metrics">'+metricCard("Registered Vessels",station.vessels,"blue","ship","Station registry records")+metricCard("Inspections This Month",station.inspections,"green","clipboard","Completed and in progress")+metricCard("Pending Review",reviewQueue.filter(item=>["Submitted","For review"].includes(item.status)).length,"amber","eye","Requires administrator action")+metricCard("Active Personnel",station.users,"blue","userCheck","Assigned station accounts")+'</section>'+
  '<section class="role-dashboard-grid station-dashboard-grid"><article class="panel role-queue-panel"><div class="panel-head"><div><h2>'+uiIcon("clipboard")+'Station Review Queue</h2><p>Recent submissions from authorized personnel</p></div><button class="panel-link" data-view-link="inspections">View inspections '+uiIcon("arrow")+'</button></div><div class="dash-table role-table"><table class="data-table"><thead><tr><th>Record ID</th><th>Vessel</th><th>Submitted by</th><th>Submitted</th><th>Status</th><th>Action</th></tr></thead><tbody>'+rows+'</tbody></table></div><div class="role-mobile-records">'+mobileRows+'</div></article>'+
  '<div class="role-side-column"><article class="panel"><div class="panel-head"><div><h2>'+uiIcon("users")+'Station Personnel</h2><p>Current duty status</p></div><button class="panel-link" data-view-link="users">Manage '+uiIcon("arrow")+'</button></div><div class="panel-body personnel-list">'+personnel.map(item=>'<div class="personnel-item"><span class="personnel-avatar">'+item.name.split(" ").slice(0,2).map(part=>part[0]).join("")+'</span><div><strong>'+safe(item.name)+'</strong><p>'+safe(item.role)+'</p></div><span class="duty-status">'+safe(item.status)+'</span></div>').join("")+'</div></article>'+panel("Quick Actions","bolt",'<div class="panel-body quick-actions">'+quick("Register Vessel","ship","data-action","new-vessel")+quick("Add Personnel Account","users","data-action","new-user")+quick("Review Documents","file","data-view-link","documents")+quick("Generate Station Report","chart","data-view-link","reports")+'</div>')+'</div></section>'+
  '<section class="dash-full station-activity"><article class="panel"><div class="panel-head"><h2>'+uiIcon("bell")+'Recent Station Activity</h2><button class="panel-link" data-view-link="notifications">View notifications '+uiIcon("arrow")+'</button></div><div class="panel-body activity-list">'+activities.map(item=>'<div class="activity-item"><span class="activity-icon tone-'+item.tone+'">'+uiIcon(item.icon)+'</span><div><strong>'+safe(item.title)+'</strong><p>'+safe(item.detail)+'</p></div><time>'+safe(item.time)+'</time></div>').join("")+'</div></article></section><p class="dashboard-note">Thesis prototype · Illustrative '+safe(state.station)+' station records only. Final role and station checks are enforced by the backend.</p>';
}

function dashboardView(){
 const role=roles[state.role], inspector=state.role==="inspector", technical=state.role==="technical", vs=authorizedRows(vessels), ins=authorizedRows(inspections), ds=scopedDocuments();
 if(state.role==="regional")return regionalAdminDashboard();
 if(state.role==="station")return stationAdminDashboard();
 if(state.role==="inspector")return inspectorDashboard();
 const header='<div class="dash-header"><div><p class="section-label">DASHBOARD</p><h1>'+(inspector?"Inspector Dashboard":technical?"Technical Dashboard":state.role==="records"?"Welcome, Records Officer!":"Welcome, Administrator!")+'</h1><p>'+safe(role.allStations?"All authorized stations":state.station+" Station")+' · System overview of vessel records, inspections and documents</p></div><span class="demo-label">Thesis prototype · Sample data</span></div>';
 const banner=inspector?'<section class="inspector-banner"><div class="banner-copy"><h2>Welcome, Inspector!</h2><p>Retrieve vessel information, conduct digital inspections and review document status.</p></div><svg class="banner-art" viewBox="0 0 480 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="#6fa5c2" d="M0 90 70 34 120 62 190 9 270 72 350 30 480 86V140H0Z"/><path fill="#1c527e" d="M0 92 95 61 150 85 235 43 315 84 420 55 480 81V140H0Z"/><path fill="#15517e" d="M0 98H480V140H0Z"/><g transform="translate(300 55)"><path fill="#f4f8fc" d="M0 43h149l-17 16H20z"/><path fill="#d7e6f4" d="M35 43V23h67v20M55 23V8h27v15"/><path fill="#244b72" d="M41 28h15v10H41zm21 0h15v10H62zm21 0h13v10H83z"/><path stroke="#fff" d="M69 8V0"/></g></svg></section>':'';
 if(technical)return header+'<section class="metric-grid dash-metrics">'+metric("Participating stations",stations.length,"Sample station directory","blue","building")+metric("Online stations",stations.filter(s=>s.status==="Online").length,"Sample connectivity","green","checkCircle")+metric("Backup","Demo","No backup executed","amber","database")+metric("Audit","Demo","Sample history","red","history")+'</section>'+panel("Technical workspace","settings",'<div class="panel-body quick-actions">'+quick("Backup & recovery","database","data-view-link","backup")+quick("Audit trail","history","data-view-link","audit")+quick("Stations","building","data-view-link","stations")+'</div>');
 const registered=metric(inspector?"Vessels Monitored":"Total Registered Vessels",vs.length,"Sample registry records","blue","ship");
 const reviewed=metric(inspector?"Inspection Records":"Reviewed Inspections",inspector?ins.length:ins.filter(i=>i.status==="Reviewed").length,"Sample inspection history","green","checkCircle");
 const pending=metric(inspector?"Pending Reports":"Pending Inspections",ins.filter(i=>i.status!=="Reviewed").length,"Draft, submitted or returned","amber","clipboard");
 const expiring=metric(inspector?"Document Alerts":"Expiring / Expired Documents",ds.filter(d=>d.status!=="Valid").length,"Expired or expiring soon","red","file");
 const metrics='<section class="metric-grid dash-metrics">'+registered+(inspector?reviewed+pending+expiring:pending+expiring+reviewed)+'</section>';
 const rows=ins.map(i=>'<tr><td class="primary-cell">'+safe(i.vessel)+'<span class="secondary-line">'+safe(i.id)+'</span></td><td>'+safe(i.date)+'</td><td>'+safe(role.allStations?i.station:i.inspector)+'</td><td>'+badge(i.status)+'</td><td><button class="icon-button" data-view-link="inspections" aria-label="Open inspections">'+uiIcon("eye")+'</button></td></tr>').join("");
 const table=panel("Recent inspections","clipboard",'<div class="table-wrap dash-table"><table class="data-table"><thead><tr><th>Vessel / ID</th><th>Date</th><th>'+(role.allStations?"Station":"Inspector")+'</th><th>Status</th><th>Action</th></tr></thead><tbody>'+(rows||'<tr><td colspan="5">No sample inspections in this scope.</td></tr>')+'</tbody></table></div>',"inspections");
 const search=panel("Vessel search","ship",'<div class="panel-body"><form id="dashSearchForm" class="dash-search-form"><input name="query" aria-label="Vessel search" placeholder="Vessel name, registration or ID" required><button class="button button-primary">Search</button></form></div>');
 const actions=panel("Quick actions","bolt",'<div class="panel-body quick-actions">'+(inspector?quick("QR Code Lookup (Demo)","qr","data-action","qr-lookup")+quick("New Inspection","clipboard","data-action","new-inspection"):'')+quick("Search Vessel","search","data-view-link","vessels")+quick("Review Documents","file","data-view-link","documents")+(role.views.includes("reports")?quick("Generate report","chart","data-view-link","reports"):'')+'</div>');
 const groups=[["Active","#25955b"],["For review","#e5a322"],["Inactive","#899bb2"]].map(([name,color])=>({name,color,n:vs.filter(v=>v.status===name).length}));let offset=0;const stops=groups.map(g=>{const x=offset;offset+=vs.length?g.n/vs.length*100:0;return g.color+" "+x+"% "+offset+"%";}).join(",");
 const chart=panel("Vessel status","ship",'<div class="panel-body status-layout"><div class="status-donut" style="background:'+(vs.length?"conic-gradient("+stops+")":"#e4ebf3")+'" role="img" aria-label="Sample vessel status distribution"><div class="donut-center"><strong>'+vs.length+'</strong><small>Total vessels</small></div></div><div class="status-legend">'+groups.map(g=>'<div class="legend-row"><span class="legend-dot" style="background:'+g.color+'"></span><span>'+g.name+'</span><strong>'+g.n+'</strong></div>').join("")+'</div></div>',"vessels");
 const alerts=[...ds.filter(d=>d.status!=="Valid").map(d=>({title:d.status==="Expired"?"Document expired":"Document renewal reminder",detail:d.vessel+" · "+d.type+" · "+d.expiry,icon:"file",tone:d.status==="Expired"?"red":"amber"})),...ins.filter(i=>i.status==="Submitted"||i.status==="Returned").map(i=>({title:i.status==="Returned"?"Inspection returned":"Inspection awaiting review",detail:i.vessel+" · "+i.id,icon:"clipboard",tone:"amber"}))];
 const notices=panel("Recent notifications","bell",'<div class="panel-body activity-list">'+(alerts.map(r=>'<div class="activity-item"><span class="activity-icon tone-'+r.tone+'">'+uiIcon(r.icon)+'</span><div><strong>'+safe(r.title)+'</strong><p>'+safe(r.detail)+'</p></div><span class="small muted">Sample</span></div>').join("")||'<p class="small muted">No sample alerts in this workspace.</p>')+'</div>',"notifications");
 return header+banner+metrics+'<section class="dashboard-grid"><div class="dash-column">'+table+(inspector?search:"")+'</div><div class="dash-column">'+(inspector?actions+notices:chart)+'</div></section>'+(!inspector?'<section class="dash-full">'+notices+'</section>':'')+'<p class="dashboard-note">Thesis prototype · Illustrative sample records only. Not an official PCG system.</p>';
}
function vesselsView() {
  const scoped = authorizedRows(vessels);
  const rows = scoped.map(v => `<tr><td class="primary-cell">${v.name}<span class="secondary-line">${v.id}</span></td><td>${v.registration}</td><td>${v.type}</td><td>${v.station}</td><td>${badge(v.status)}</td><td><button class="row-action" data-action="view-vessel">Open record</button></td></tr>`).join("");
  const mobileRows=scoped.map(v=>moduleMobileCard(v.id,v.name,`${v.registration} · ${v.type} · ${v.station}`,v.status,"view-vessel","Open vessel record")).join("");
  const canRegister = ["station", "records"].includes(state.role);
  const summary=moduleSummary([
    {label:"Authorized vessels",value:scoped.length,tone:"blue",icon:"ship"},
    {label:"Active",value:scoped.filter(v=>v.status==="Active").length,tone:"green",icon:"checkCircle"},
    {label:"For review",value:scoped.filter(v=>v.status==="For review").length,tone:"amber",icon:"eye"},
    {label:"Inactive",value:scoped.filter(v=>v.status==="Inactive").length,tone:"gray",icon:"inactive"}
  ]);
  const content=`<article class="module-surface"><div class="toolbar module-toolbar"><div class="toolbar-group"><label class="toolbar-search">${uiIcon("search")}<input id="tableSearch" placeholder="Search name, registration, or VesselWatch ID" /></label><select aria-label="Filter by vessel type"><option>All vessel types</option><option>Passenger</option><option>Cargo</option><option>Tanker</option><option>Fishing vessel</option></select><select aria-label="Filter by status"><option>All statuses</option><option>Active</option><option>For review</option><option>Inactive</option></select></div><span class="record-count">${scoped.length} sample records</span></div>
    <div class="table-wrap module-table-wrap"><table class="data-table"><thead><tr><th>Vessel / ID</th><th>Official registration</th><th>Type</th><th>Responsible station</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows || `<tr><td colspan="6"><div class="empty-state"><h3>No authorized vessels</h3><p>No sample records are available for the selected station.</p></div></td></tr>`}</tbody></table></div><div class="module-mobile-list">${mobileRows}</div></article>`;
  return modulePage(pageHeader("VESSEL REGISTRY", "Vessel Profiles", "Find vessel identities, registration details, status, and station ownership within your authorized scope.", canRegister ? `<button class="button button-primary" data-action="new-vessel">Register vessel</button>` : ""),summary,content);
}

function inspectionsView() {
  const scoped=authorizedRows(inspections);
  const rows = scoped.map(i => `<tr><td class="primary-cell">${i.id}</td><td class="primary-cell">${i.vessel}</td><td>${i.inspector}</td><td>${i.station}</td><td>${i.date}</td><td>${badge(i.status)}</td><td><button class="row-action" data-action="view-inspection">Open details</button></td></tr>`).join("");
  const mobileRows=scoped.map(i=>moduleMobileCard(i.id,i.vessel,`${i.date} · ${i.inspector} · ${i.station}`,i.status,"view-inspection","Open inspection details")).join("");
  const canCreate = state.role === "inspector";
  const summary=moduleSummary([
    {label:"Inspection records",value:scoped.length,tone:"blue",icon:"clipboard"},
    {label:"Draft",value:scoped.filter(i=>i.status==="Draft").length,tone:"gray",icon:"edit"},
    {label:"Submitted",value:scoped.filter(i=>i.status==="Submitted").length,tone:"amber",icon:"send"},
    {label:"Reviewed",value:scoped.filter(i=>i.status==="Reviewed").length,tone:"green",icon:"checkCircle"}
  ]);
  const content=`<article class="module-surface"><div class="toolbar module-toolbar"><div class="toolbar-group"><label class="toolbar-search">${uiIcon("search")}<input placeholder="Search inspection ID or vessel" /></label><select aria-label="Filter by workflow status"><option>All workflow statuses</option><option>Draft</option><option>Submitted</option><option>Reviewed</option><option>Returned</option></select></div><span class="record-count">Workflow-controlled records</span></div>
    <div class="table-wrap module-table-wrap"><table class="data-table"><thead><tr><th>Inspection ID</th><th>Vessel</th><th>Inspector</th><th>Station</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows}</tbody></table></div><div class="module-mobile-list">${mobileRows}</div></article>`;
  return modulePage(pageHeader("INSPECTION MANAGEMENT", "Inspection Records", "Track each inspection from draft through internal review while preserving its responsible inspector and station context.", canCreate ? `<button class="button button-primary" data-action="new-inspection">New inspection</button>` : ""),summary,content);
}

function documentsView() {
  const scoped=scopedDocuments();
  const rows = scoped.map(d => `<tr><td class="primary-cell">${d.vessel}<span class="secondary-line">${d.number}</span></td><td>${d.type}</td><td>${d.expiry}</td><td>${badge(d.verification)}</td><td>${badge(d.status)}</td><td><button class="row-action" data-action="view-document">Open document</button></td></tr>`).join("");
  const mobileRows=scoped.map(d=>moduleMobileCard(d.number,d.vessel,`${d.type} · Expires ${d.expiry}`,d.status,"view-document","Open document record")).join("");
  const canUpload=["station","records","inspector"].includes(state.role);
  const summary=moduleSummary([
    {label:"Authorized documents",value:scoped.length,tone:"blue",icon:"file"},
    {label:"Verified",value:scoped.filter(d=>d.verification==="Verified").length,tone:"green",icon:"checkCircle"},
    {label:"Expiring soon",value:scoped.filter(d=>d.status==="Expiring soon").length,tone:"amber",icon:"clock"},
    {label:"Expired",value:scoped.filter(d=>d.status==="Expired").length,tone:"red",icon:"alertTriangle"}
  ]);
  const content=`<article class="module-surface"><div class="toolbar module-toolbar"><div class="toolbar-group"><label class="toolbar-search">${uiIcon("search")}<input placeholder="Search vessel, document type, or number" /></label><select aria-label="Filter by document type"><option>All document types</option><option>Certificate of Registry</option><option>Safety Certificate</option><option>Insurance</option></select><select aria-label="Filter by validity"><option>All validity statuses</option><option>Valid</option><option>Expiring soon</option><option>Expired</option></select></div><span class="record-count">Private file access is audited</span></div>
    <div class="table-wrap module-table-wrap"><table class="data-table"><thead><tr><th>Vessel / Document no.</th><th>Document type</th><th>Expiration</th><th>Verification</th><th>Validity</th><th>Action</th></tr></thead><tbody>${rows}</tbody></table></div><div class="module-mobile-list">${mobileRows}</div></article>`;
  return modulePage(pageHeader("DOCUMENT MANAGEMENT", "Vessel Documents", "Review approved vessel documents, verification state, validity dates, and protected file history.", canUpload?`<button class="button button-primary" data-action="upload-document">Upload document</button>`:""),summary,content);
}

function operationsView() {
  const scoped=authorizedRows(operations);
  const rows = scoped.map(o => `<tr><td class="primary-cell">${o.id}</td><td class="primary-cell">${o.vessel}</td><td>${o.type}</td><td>${o.location}</td><td>${o.date}</td><td>${badge(o.status)}</td><td><button class="row-action" data-action="view-operation">Open record</button></td></tr>`).join("");
  const mobileRows=scoped.map(o=>moduleMobileCard(o.id,o.vessel,`${o.type} · ${o.location} · ${o.date}`,o.status,"view-operation","Open operation record")).join("");
  const summary=moduleSummary([
    {label:"Operation records",value:scoped.length,tone:"blue",icon:"operations"},
    {label:"Loading",value:scoped.filter(o=>o.type==="Loading").length,tone:"green",icon:"loading"},
    {label:"Unloading",value:scoped.filter(o=>o.type==="Unloading").length,tone:"amber",icon:"unloading"},
    {label:"Bunkering",value:scoped.filter(o=>o.type==="Bunkering").length,tone:"blue",icon:"fuel"}
  ]);
  const types=`<section class="operation-type-grid"><article class="operation-type-card"><span class="operation-type-icon tone-blue">${uiIcon("operations")}</span><div><h3>Loading / Unloading</h3><p>Capture product, volume, terminal, schedule, representative, and approved supporting documents.</p></div><button class="button button-secondary" data-action="new-loading">Create record</button></article><article class="operation-type-card"><span class="operation-type-icon tone-amber">${uiIcon("fuel")}</span><div><h3>Bunkering</h3><p>Capture POL product, volume, location, schedule, CVR, SDS, and the approved bunkering plan.</p></div><button class="button button-secondary" data-action="new-bunkering">Create record</button></article></section>`;
  const content=types+`<article class="module-surface"><div class="module-section-head"><div><h2>Recent operation records</h2><p>Records remain linked to the correct vessel and responsible station.</p></div><span class="record-count">${scoped.length} records in scope</span></div><div class="table-wrap module-table-wrap"><table class="data-table"><thead><tr><th>Record ID</th><th>Vessel</th><th>Operation</th><th>Location</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows}</tbody></table></div><div class="module-mobile-list">${mobileRows}</div></article>`;
  return modulePage(pageHeader("VESSEL OPERATIONS", "Loading, Unloading & Bunkering", "Create and monitor operational notifications attached to authorized vessel profiles.", `<button class="button button-secondary" data-action="new-loading">Loading / unloading</button><button class="button button-primary" data-action="new-bunkering">New bunkering record</button>`),summary,content);
}

function notificationsView() {
  const notices=[
    {type:"Document",title:"Safety Certificate expires in 2 days",detail:"M/V Isla Verde · Document validity alert",time:"10 min",tone:"amber",icon:"file",unread:true},
    {type:"Inspection",title:"Inspection submitted for review",detail:"M/V Sea Horizon · INSP-2026-184",time:"32 min",tone:"blue",icon:"clipboard",unread:true},
    {type:"Inspection",title:"Inspection returned for correction",detail:"M/V Isla Verde · Add the missing evidence photo",time:"1 hr",tone:"red",icon:"clipboard",unread:true},
    {type:"Document",title:"Insurance document has expired",detail:"M/V Kalayaan · Verification required",time:"Yesterday",tone:"red",icon:"alertTriangle",unread:true},
    {type:"System",title:"Station records synchronized",detail:`${state.station} · Latest authorized record refresh`,time:"Yesterday",tone:"green",icon:"sync",unread:true}
  ];
  const summary=moduleSummary([
    {label:"Unread",value:notices.filter(n=>n.unread).length,tone:"blue",icon:"bell"},
    {label:"Document alerts",value:notices.filter(n=>n.type==="Document").length,tone:"amber",icon:"file"},
    {label:"Inspection updates",value:notices.filter(n=>n.type==="Inspection").length,tone:"red",icon:"clipboard"},
    {label:"System updates",value:notices.filter(n=>n.type==="System").length,tone:"green",icon:"sync"}
  ]);
  const feed=notices.map(item=>`<article class="notification-card ${item.unread?"is-unread":""}"><span class="notification-icon tone-${item.tone}">${uiIcon(item.icon)}</span><div><div class="notification-meta"><span>${safe(item.type)}</span><time>${safe(item.time)}</time></div><h3>${safe(item.title)}</h3><p>${safe(item.detail)}</p></div><button class="notification-more" type="button" aria-label="Notification options">•••</button></article>`).join("");
  const content=`<article class="module-surface notification-surface"><div class="toolbar module-toolbar"><div class="notification-tabs"><button class="is-active">All</button><button>Unread</button><button>Documents</button><button>Inspections</button></div><select aria-label="Notification period"><option>Most recent</option><option>Last 7 days</option><option>Last 30 days</option></select></div><div class="notification-feed">${feed}</div></article>`;
  return modulePage(pageHeader("NOTIFICATIONS", "Updates & Alerts", "Review document validity warnings, workflow updates, and system notices within your authorized scope.", `<button class="button button-secondary" data-action="mark-all-read">Mark all as read</button>`),summary,content);
}

function stationsView() {
  const scoped = roles[state.role].allStations ? stations : stations.filter(s => s.name === state.station);
  const cards = scoped.map(s => `<article class="station-card polished-station-card"><div class="station-card-head"><span class="station-icon">${uiIcon("building")}</span><div><h3>${s.name}</h3><p>MEPG participating station</p></div>${badge(s.status)}</div><div class="station-stats"><div><strong>${s.vessels}</strong><span>Registered vessels</span></div><div><strong>${s.users}</strong><span>Personnel accounts</span></div><div><strong>${s.inspections}</strong><span>Inspections this month</span></div><div><strong>Today</strong><span>Latest synchronization</span></div></div><div class="station-card-footer"><span>Authorized station profile</span><button class="row-action" data-action="view-station">Open station</button></div></article>`).join("");
  const summary=moduleSummary([
    {label:"Stations in scope",value:scoped.length,tone:"blue",icon:"building"},
    {label:"Online",value:scoped.filter(s=>s.status==="Online").length,tone:"green",icon:"checkCircle"},
    {label:"Limited",value:scoped.filter(s=>s.status==="Limited").length,tone:"amber",icon:"alertTriangle"},
    {label:"Personnel",value:scoped.reduce((sum,s)=>sum+s.users,0),tone:"blue",icon:"users"}
  ]);
  return modulePage(pageHeader("STATION MANAGEMENT", "Participating Stations", "Review station profiles, assigned personnel, inspection activity, and current operational status.", state.role === "regional" ? `<button class="button button-primary" data-action="new-station">Add station</button>` : ""),summary,`<section class="station-grid polished-station-grid">${cards}</section>`);
}

function reportsView() {
  const reportCards=[
    {title:"Vessel Registry Report",detail:"Active and inactive vessel records by station, vessel type, and registration status.",meta:"Updated today",icon:"ship",tone:"blue"},
    {title:"Inspection Summary",detail:"Inspection totals and workflow status by date, responsible station, and assigned personnel.",meta:"Updated today",icon:"clipboard",tone:"green"},
    {title:"Document Validity Report",detail:"Valid, expiring, and expired documents by approved type and responsible station.",meta:"3 current alerts",icon:"file",tone:"amber"},
    {title:"Station Activity Report",detail:"Authorized summary of vessel, inspection, personnel, and document activity for the selected station.",meta:roles[state.role].allStations?"Regional scope":state.station,icon:"chart",tone:"blue"}
  ];
  const cards=reportCards.map(item=>`<article class="report-card"><span class="report-icon tone-${item.tone}">${uiIcon(item.icon)}</span><div><h3>${safe(item.title)}</h3><p>${safe(item.detail)}</p></div><div class="report-card-footer"><span>${safe(item.meta)}</span><button class="button button-secondary" data-action="run-report">Generate report</button></div></article>`).join("");
  const summary=moduleSummary([
    {label:"Report templates",value:reportCards.length,tone:"blue",icon:"chart"},
    {label:"Vessel records",value:authorizedRows(vessels).length,tone:"green",icon:"ship"},
    {label:"Inspection records",value:authorizedRows(inspections).length,tone:"amber",icon:"clipboard"},
    {label:"Document alerts",value:scopedDocuments().filter(d=>d.status!=="Valid").length,tone:"red",icon:"alertTriangle"}
  ]);
  return modulePage(pageHeader("REPORTS & ANALYTICS", "Operational Reports", "Generate authorized summaries using the current role and station scope. Exports remain subject to backend permission checks.", `<button class="button button-secondary" data-action="export-csv">Export CSV</button><button class="button button-primary" data-action="export-pdf">Export PDF</button>`),summary,`<section class="report-grid">${cards}</section>`);
}

function auditView() {
  const events = [
    ["Nov 24, 2026 09:42", "A. Santos", "INSPECTION_SUBMIT", "INSP-2026-184", "Puerto Princesa"],
    ["Nov 24, 2026 09:18", "M. Cruz", "DOCUMENT_REVIEW", "SC-2025-841", "El Nido"],
    ["Nov 24, 2026 08:35", "J. Rivera", "OPERATION_CREATE", "OP-2026-043", "Coron"],
    ["Nov 23, 2026 16:12", "System", "BACKUP_SUCCESS", "BACKUP-1123", "Technical"],
    ["Nov 23, 2026 15:44", "L. Ramos", "VESSEL_UPDATE", "VW-SV-00204", "San Vicente"]
  ];
  const rows=events.map(r => `<tr><td>${r[0]}</td><td class="primary-cell">${r[1]}</td><td><code>${r[2]}</code></td><td>${r[3]}</td><td>${r[4]}</td><td><button class="row-action" data-action="view-audit">Details</button></td></tr>`).join("");
  const mobileRows=events.map(r=>moduleMobileCard(r[2],r[1],`${r[0]} · ${r[3]} · ${r[4]}`,"Reviewed","view-audit","View protected event")).join("");
  const summary=moduleSummary([{label:"Recent events",value:events.length,tone:"blue",icon:"history"},{label:"Record changes",value:3,tone:"green",icon:"edit"},{label:"System events",value:1,tone:"amber",icon:"database"},{label:"Protected log",value:"Read-only",tone:"blue",icon:"shield"}]);
  const content=`<article class="module-surface"><div class="toolbar module-toolbar"><div class="toolbar-group"><label class="toolbar-search">${uiIcon("search")}<input placeholder="Search actor, action, or resource" /></label><select aria-label="Filter audit actions"><option>All actions</option><option>Login and logout</option><option>Record changes</option><option>Document access</option><option>Backup events</option></select></div><span class="record-count">Read-only protected history</span></div><div class="table-wrap module-table-wrap"><table class="data-table"><thead><tr><th>Timestamp</th><th>Actor</th><th>Action</th><th>Resource</th><th>Station context</th><th>Details</th></tr></thead><tbody>${rows}</tbody></table></div><div class="module-mobile-list">${mobileRows}</div></article>`;
  return modulePage(pageHeader("AUDIT TRAIL", "Protected Activity History", "Review material record access, creation, modification, upload, and system events without altering the historical log."),summary,content);
}

function backupView() {
  return `${pageHeader("MODULE 10", "Backup & Recovery", "Monitor protected database and file backups and document restoration-test results.", `<button class="button button-primary" data-action="run-backup">Run test backup</button>`)}
    <section class="metric-grid"><article class="metric-card success"><span class="metric-name">Latest database backup</span><strong>Successful</strong><small>Nov 24, 2026 · 02:00</small></article><article class="metric-card success"><span class="metric-name">Latest file backup</span><strong>Successful</strong><small>Nov 24, 2026 · 02:25</small></article><article class="metric-card"><span class="metric-name">Proposed RPO</span><strong>24 hrs</strong><small>Pending stakeholder confirmation</small></article><article class="metric-card"><span class="metric-name">Proposed RTO</span><strong>4 hrs</strong><small>Must be measured in a restore test</small></article></section>
    <article class="panel"><div class="panel-head"><div><h2>Backup history</h2><p>Sample technical records</p></div></div><div class="table-wrap" style="border:0"><table class="data-table"><thead><tr><th>Backup ID</th><th>Type</th><th>Started</th><th>Size</th><th>Location</th><th>Status</th></tr></thead><tbody><tr><td class="primary-cell">BACKUP-1124-DB</td><td>PostgreSQL</td><td>Nov 24, 02:00</td><td>1.8 GB</td><td>Encrypted off-site</td><td>${badge("Successful")}</td></tr><tr><td class="primary-cell">BACKUP-1124-FS</td><td>Documents & evidence</td><td>Nov 24, 02:25</td><td>18.4 GB</td><td>Encrypted off-site</td><td>${badge("Successful")}</td></tr><tr><td class="primary-cell">RESTORE-1101</td><td>Restoration test</td><td>Nov 1, 09:00</td><td>Test dataset</td><td>Isolated test environment</td><td>${badge("Reviewed")}</td></tr></tbody></table></div></article>`;
}

function usersView() {
  const scoped = roles[state.role].allStations ? users : users.filter(u => u.station === state.station);
  const rows = scoped.map(u => `<tr><td class="primary-cell">${u.name}<span class="secondary-line">${u.username}</span></td><td>${u.role}</td><td>${u.station}</td><td>${badge(u.status)}</td><td><button class="row-action" data-action="edit-user">Manage account</button></td></tr>`).join("");
  const mobileRows=scoped.map(u=>moduleMobileCard(u.username,u.name,`${u.role} · ${u.station}`,u.status,"edit-user","Manage personnel account")).join("");
  const summary=moduleSummary([
    {label:"Accounts in scope",value:scoped.length,tone:"blue",icon:"users"},
    {label:"Active",value:scoped.filter(u=>u.status==="Active").length,tone:"green",icon:"userCheck"},
    {label:"Inspectors",value:scoped.filter(u=>u.role==="Inspector Personnel").length,tone:"amber",icon:"clipboard"},
    {label:"Deactivated",value:scoped.filter(u=>u.status==="Deactivated").length,tone:"red",icon:"userX"}
  ]);
  const content=`<article class="module-surface"><div class="toolbar module-toolbar"><div class="toolbar-group"><label class="toolbar-search">${uiIcon("search")}<input placeholder="Search personnel name or username" /></label><select aria-label="Filter by user role"><option>All roles</option><option>Station Admin</option><option>Inspector Personnel</option><option>Records Officer</option></select><select aria-label="Filter by account status"><option>All account statuses</option><option>Active</option><option>Deactivated</option></select></div><span class="record-count">Unique accounts only</span></div><div class="table-wrap module-table-wrap"><table class="data-table"><thead><tr><th>Personnel / Username</th><th>Role</th><th>Station</th><th>Account status</th><th>Action</th></tr></thead><tbody>${rows}</tbody></table></div><div class="module-mobile-list">${mobileRows}</div></article>`;
  return modulePage(pageHeader("USER MANAGEMENT", "Personnel Accounts", "Create, assign, update, and deactivate authorized personnel accounts within your permitted station scope.", `<button class="button button-primary" data-action="new-user">Add account</button>`),summary,content);
}

const renderers = { dashboard: dashboardView, vessels: vesselsView, inspections: inspectionsView, documents: documentsView, operations: operationsView, notifications: notificationsView, stations: stationsView, reports: reportsView, audit: auditView, backup: backupView, users: usersView };

function renderView(view) {
  if (!roles[state.role].views.includes(view)) view = "dashboard";
  state.view = view;
  appShell.classList.toggle("inspector-dashboard",state.role==="inspector");
  appShell.classList.toggle("admin-dashboard",["regional","station","records"].includes(state.role));
  appShell.classList.toggle("regional-admin-dashboard",state.role==="regional");
  appShell.classList.toggle("station-admin-dashboard",state.role==="station");
  const title=document.querySelector("#currentViewLabel");
  title.textContent=view==="dashboard"?(state.role==="inspector"?"Inspector Dashboard":state.role==="station"?"Station Dashboard":"MEPG VesselWatch"):viewNames[view];
  document.querySelector("#inspectorSubtitle").textContent=view==="dashboard"&&state.role==="inspector"?"Conduct inspections, verify vessel information, and manage inspection records.":"";
  document.querySelector("#globalSearch").parentElement.classList.toggle("is-hidden",!roles[state.role].views.includes("vessels") || (state.role==="inspector"&&view==="dashboard"));
  document.querySelector(".brand-description").classList.toggle("is-hidden",view!=="dashboard");
  document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("is-active", item.dataset.view === view));
  viewContainer.innerHTML = renderers[view]();
  viewContainer.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
  sidebar.classList.remove("is-open");
}

function applyRole() {
  const role = roles[state.role];
  document.querySelector("#accountInitials").textContent = role.initials;
  document.querySelector("#accountRole").textContent = role.label;
  document.querySelector("#topbarInitials").textContent = role.initials;
  document.querySelector("#topbarRoleText").textContent = ["regional","station"].includes(state.role)?"Administrator":state.role==="inspector"?"Inspector":role.label;
  document.querySelector("#accountStation").textContent = role.allStations ? "All authorized stations" : `${state.station} Station`;
  const navIconNames={dashboard:"home",vessels:"ship",inspections:"clipboard",documents:"file",operations:"operations",notifications:"bell",stations:"building",reports:"chart",audit:"history",backup:"database",users:"users"};
  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.toggle("is-hidden", !role.views.includes(item.dataset.view));
    const marker=item.querySelector("span");
    if(marker)marker.innerHTML=uiIcon(navIconNames[item.dataset.view]||"file");
  });
  renderView("dashboard");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function formField(label, control, full = false) {
  return `<label class="field${full ? " full" : ""}">${label}${control}</label>`;
}

const stationOptions = stations.map(s => `<option>${s.name}</option>`).join("");
const vesselOptions = () => authorizedRows(vessels).map(v => `<option>${v.name} · ${v.id}</option>`).join("");

function openDialog(action) {
  const forms = {
    "new-vessel": { kicker: "VESSEL REGISTRY", title: "Register vessel record", save: "Save vessel draft", body: `<div class="form-grid">${formField("Vessel name", `<input required placeholder="Official vessel name" />`)}${formField("Official registration number", `<input required placeholder="Registration number" />`)}${formField("Vessel type", `<select><option>Passenger</option><option>Cargo</option><option>Tanker</option><option>Fishing vessel</option><option>Other</option></select>`)}${formField("Responsible station", `<select>${stationOptions}</select>`)}${formField("Owner / operator", `<input placeholder="Approved owner or operator" />`)}${formField("Home port", `<input placeholder="Home port" />`)}</div>` },
    "new-inspection": { kicker: "INSPECTION MANAGEMENT", title: "Create inspection draft", save: "Save inspection draft", body: `<div class="form-grid">${formField("Registered vessel", `<select>${vesselOptions()}</select>`, true)}${formField("Inspection date", `<input type="date" />`)}${formField("Inspection type", `<select><option>Routine</option><option>Document verification</option><option>Follow-up</option></select>`)}${formField("Findings and observations", `<textarea placeholder="Record factual observations"></textarea>`, true)}${formField("Approved evidence", `<input type="file" multiple /><small>Prototype only. Production must validate file type, size, and access.</small>`, true)}</div>` },
    "upload-document": { kicker: "DOCUMENT MANAGEMENT", title: "Upload vessel document", save: "Save document draft", body: `<div class="form-grid">${formField("Registered vessel", `<select>${vesselOptions()}</select>`, true)}${formField("Document type", `<select><option>Certificate of Vessel Registry</option><option>Safety Certificate</option><option>Insurance</option><option>Other approved type</option></select>`)}${formField("Document number", `<input placeholder="Document number" />`)}${formField("Issue date", `<input type="date" />`)}${formField("Expiration date", `<input type="date" />`)}${formField("Private file", `<input type="file" /><small>Version history is required when renewed.</small>`, true)}</div>` },
    "new-loading": { kicker: "VESSEL OPERATIONS", title: "Loading / unloading notification", save: "Save operation draft", body: operationForm("loading") },
    "new-bunkering": { kicker: "VESSEL OPERATIONS", title: "Bunkering notification", save: "Save operation draft", body: operationForm("bunkering") },
    "new-user": { kicker: "USER MANAGEMENT", title: "Create personnel account", save: "Save account", body: `<div class="form-grid">${formField("Full name", `<input placeholder="Personnel full name" />`)}${formField("Username", `<input placeholder="Unique username" />`)}${formField("Role", `<select><option>Station Admin</option><option>Inspector Personnel</option><option>Records Officer</option></select>`)}${formField("Assigned station", `<select>${stationOptions}</select>`)}${formField("Account status", `<select><option>Active</option><option>Deactivated</option></select>`)}${formField("Temporary password", `<input type="password" placeholder="Set securely in backend" />`)}</div>` },
    "new-station": { kicker: "STATION MANAGEMENT", title: "Add participating station", save: "Save station", body: `<div class="form-grid">${formField("Station name", `<input placeholder="Official station name" />`)}${formField("Station status", `<select><option>Active</option><option>Inactive</option></select>`)}${formField("Station location", `<input placeholder="Approved location" />`, true)}</div>` }
  };
  const config = forms[action];
  if (!config) return;
  currentDialogAction = action;
  document.querySelector("#dialogKicker").textContent = config.kicker;
  document.querySelector("#dialogTitle").textContent = config.title;
  document.querySelector("#dialogBody").innerHTML = config.body;
  document.querySelector("#dialogSaveButton").textContent = config.save;
  dialog.showModal();
}

function operationForm(type) {
  const isBunkering = type === "bunkering";
  const docs = isBunkering
    ? ["Certificate of Vessel Registry", "POL purchase order or bunkering plan", "Product Safety Data Sheet", "Notification form"]
    : ["Certificate of Vessel Registry", "Product Safety Data Sheet", "Bill of Lading / Cargo Manifest", "Notification form"];
  return `<div class="form-grid">${formField("Registered vessel", `<select>${vesselOptions()}</select>`, true)}${formField("Operation location", `<input placeholder="Port, depot, terminal, or anchorage" />`)}${formField("Operation date", `<input type="date" />`)}${formField(isBunkering ? "POL product" : "Product name", `<input placeholder="Approved product name" />`)}${formField("Volume in liters", `<input type="number" min="0" placeholder="0" />`)}${formField("Vessel master / authorized representative", `<input placeholder="Full name" />`, true)}<div class="field full">Required document checklist<div class="checklist">${docs.map(d => `<label><input type="checkbox" /> ${d}</label>`).join("")}</div></div></div>`;
}

// Public demo credentials only; never use this client-side mechanism in production.
const demoAliases = Object.freeze({ inspector: "apsantos", station: "mdreyes", records: "lmramos" });
function resolveDemoAccount(username, password) {
  if (password !== "demo123") return null;
  const entered = String(username).trim().toLowerCase();
  const canonical = Object.hasOwn(demoAliases, entered) ? demoAliases[entered] : entered;
  const account = users.find(u => u.username.toLowerCase() === canonical && u.status === "Active");
  if (!account) return null;
  const role = Object.keys(roles).find(key => roles[key].label === account.role);
  if (!role || (!roles[role].allStations && !stations.some(s => s.name === account.station))) return null;
  return { role, station: account.station };
}

const accessForm = document.querySelector("#accessForm");
const accessError = document.querySelector("#accessError");
const passwordInput = document.querySelector("#accessPassword");
const passwordToggle = document.querySelector("#passwordToggle");
function clearAccessError() {
  accessError.hidden = true;
  accessError.textContent = "";
}
function setPasswordVisibility(visible) {
  passwordInput.type = visible ? "text" : "password";
  passwordToggle.setAttribute("aria-pressed", String(visible));
  passwordToggle.setAttribute("aria-label", visible ? "Hide password" : "Show password");
}
passwordToggle.addEventListener("click", () => {
  setPasswordVisibility(passwordInput.type === "password");
  passwordInput.focus();
});
accessForm.addEventListener("input", clearAccessError);
accessForm.addEventListener("submit", event => {
  event.preventDefault();
  clearAccessError();
  const account = resolveDemoAccount(document.querySelector("#accessUsername").value, passwordInput.value);
  passwordInput.value = "";
  setPasswordVisibility(false);
  if (!account) {
    accessError.textContent = "Invalid demo credentials or inactive account.";
    accessError.hidden = false;
    passwordInput.focus();
    return;
  }
  state.role = account.role;
  state.station = account.station;
  accessPage.classList.add("is-hidden");
  appShell.classList.remove("is-hidden");
  applyRole();
  showToast("Signed in as " + roles[state.role].label + ".");
});

document.querySelectorAll(".nav-item").forEach(item => item.addEventListener("click", () => renderView(item.dataset.view)));
document.querySelector("#menuButton").addEventListener("click", () => sidebar.classList.toggle("is-open"));
document.querySelector("#signOutButton").addEventListener("click", () => {
  appShell.classList.add("is-hidden");
  accessPage.classList.remove("is-hidden");
  sidebar.classList.remove("is-open");
  accessForm.reset();
  setPasswordVisibility(false);
  clearAccessError();
  viewContainer.innerHTML = "";
  document.querySelector("#globalSearch").value = "";
  document.querySelector("#accessUsername").focus();
});

document.querySelector("[data-open-view='notifications']").addEventListener("click", () => renderView("notifications"));

function filterVessels(q){viewContainer.querySelectorAll(".data-table tbody tr").forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(q.trim().toLowerCase()));}
function searchVessels(q){if(!roles[state.role].views.includes("vessels"))return showToast("Vessel access is not assigned to this demo role.");renderView("vessels");const field=document.querySelector("#tableSearch");if(field){field.value=q;filterVessels(q);}}
document.querySelector("#globalSearch").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();searchVessels(e.target.value);}});
viewContainer.addEventListener("submit",e=>{if(e.target.id==="dashSearchForm"){e.preventDefault();searchVessels(e.target.elements.query.value);}});
viewContainer.addEventListener("input",e=>{if(e.target.id==="tableSearch")filterVessels(e.target.value);});
const navIcons={dashboard:"home",vessels:"ship",inspections:"clipboard",documents:"file",operations:"operations",notifications:"bell",stations:"building",reports:"chart",audit:"history",backup:"database",users:"users"};
document.querySelectorAll(".nav-item").forEach(b=>{const i=b.querySelector("span");if(i)i.innerHTML=uiIcon(navIcons[b.dataset.view]);});
document.querySelector(".global-search span").innerHTML=uiIcon("search");
document.querySelector(".notification-button").innerHTML=uiIcon("bell")+'<span class="notice-dot"></span>';
document.querySelector("#menuButton").innerHTML=uiIcon("menu");
document.querySelector("#signOutButton").innerHTML=uiIcon("logout");
const accountChevron=document.querySelector("#topbarAccount>span:last-child");
if(accountChevron)accountChevron.innerHTML=uiIcon("chevronDown");
document.querySelector("#topbarAccount").addEventListener("click",()=>document.querySelector("#signOutButton").click());
viewContainer.addEventListener("click", event => {
  const viewLink = event.target.closest("[data-view-link]");
  if (viewLink) return renderView(viewLink.dataset.viewLink);
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;
  const action = actionButton.dataset.action;
  if(action==="qr-lookup"){const q=window.prompt("Enter sample VesselWatch identifier (camera scanning is not implemented)");if(q)searchVessels(q);return;}
  if (["new-vessel", "new-inspection", "upload-document", "new-loading", "new-bunkering", "new-user", "new-station"].includes(action)) return openDialog(action);
  const messages = {
    refresh: "Dashboard data refreshed.", "mark-all-read": "All sample notifications marked as read.", "export-csv": "CSV export will be generated by the backend.", "export-pdf": "PDF export will be generated by the backend.", "run-report": "Sample report prepared for review.", "run-backup": "Test backup request recorded for the technical administrator.", "view-vessel": "Vessel profile detail view is queued for the next build.", "view-inspection": "Inspection workflow detail opened in the full implementation.", "view-document": "Authorized document preview requires private backend storage.", "view-operation": "Operation detail opened in the full implementation.", "view-station": "Station profile details are queued for the next build.", "view-audit": "Protected audit detail is read-only.", "edit-user": "Account management requires backend authentication."
  };
  showToast(messages[action] || "Action recorded in the prototype.");
});

dialog.addEventListener("close", () => {
  if (dialog.returnValue === "save") showToast(`${document.querySelector("#dialogTitle").textContent} saved as a local prototype draft.`);
  currentDialogAction = "";
});
