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


const icons={ship:'<path d="M3 16l9-4 9 4-3 5H6zM6 15V7h12v8M10 7V3h4v4"/>',home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6"/>',clipboard:'<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 5V3h6v2M9 11h6M9 15h6"/>',bell:'<path d="M5 17h14l-2-4V9a5 5 0 0 0-10 0v4zM10 20h4"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8 12l3 3 5-6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',qr:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h4v4h-7z"/>',chart:'<path d="M4 3v18h17M8 16v-5m5 5V6m5 10v-8"/>',users:'<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v2"/>',database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',building:'<path d="M3 21h18M6 21V4h12v17M9 8h1m4 0h1M9 12h1m4 0h1"/>',arrow:'<path d="m9 6 6 6-6 6"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'};
const uiIcon=n=>'<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[n]||icons.file)+'</svg>';
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function scopedDocuments(){const names=new Set(authorizedRows(vessels).map(v=>v.name));return roles[state.role].allStations?documents:documents.filter(d=>names.has(d.vessel));}
function metric(name,value,detail,tone,icon){return '<article class="metric-card tone-'+tone+'"><div class="metric-top"><span class="metric-symbol">'+uiIcon(icon)+'</span><span class="metric-name">'+name+'</span></div><strong>'+value+'</strong><small>'+detail+'</small></article>';}
function panel(title,icon,body,link){return '<article class="panel"><div class="panel-head"><h2>'+uiIcon(icon)+title+'</h2>'+(link&&roles[state.role].views.includes(link)?'<button class="panel-link" data-view-link="'+link+'">View all '+uiIcon("arrow")+'</button>':'')+'</div>'+body+'</article>';}
function quick(label,icon,attr,value){return '<button class="quick-action" '+attr+'="'+value+'">'+uiIcon(icon)+label+'<span class="quick-arrow">'+uiIcon("arrow")+'</span></button>';}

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
  {title:"Document Expiring Soon",detail:"The Pollution Prevention Certificate of M/V Coron Explorer will expire in 7 days.",time:"10:24 AM",icon:"file",tone:"red"},
  {title:"Inspection Scheduled",detail:"Inspection for M/T Isla Verde is scheduled for Dec 3, 2026 at 9:00 AM.",time:"9:12 AM",icon:"clipboard",tone:"amber"},
  {title:"Clearance Issued",detail:"Environmental Compliance Clearance issued to M/V Palawan Star.",time:"Yesterday, 4:37 PM",icon:"shield",tone:"green"},
  {title:"New Vessel Registration",detail:"M/V Balabac Queen was registered and is ready for initial inspection.",time:"Yesterday, 11:05 AM",icon:"users",tone:"blue"}
 ];
 return '<div class="dash-header admin-reference-header"><div><p class="section-label">DASHBOARD</p><h1>Welcome, Administrator!</h1><p>System overview of vessel registration, inspections, documents, and clearance records for MEPG – Palawan.</p></div><button class="dashboard-date" type="button" aria-label="Dashboard reporting date">'+uiIcon("clock")+' Nov 30, 2026 <span>⌄</span></button></div>'+
  '<section class="metric-grid dash-metrics admin-reference-metrics">'+metricCard("Total Registered<br>Vessels","427","blue","ship","3.1%")+metricCard("Pending<br>Inspections","28","amber","clipboard","12.0%")+metricCard("Expiring<br>Documents","37","red","file","19.4%")+metricCard("Clearance<br>Records","386","green","shield","5.5%")+'</section>'+
  '<section class="dashboard-grid admin-reference-grid"><article class="panel admin-inspections-panel"><div class="panel-head"><h2>'+uiIcon("clipboard")+'Recent Inspections</h2><button class="panel-link" data-view-link="inspections">View All Inspections '+uiIcon("arrow")+'</button></div><div class="table-wrap dash-table"><table class="data-table"><thead><tr><th>Inspection No.</th><th>Vessel Name</th><th>Vessel Type</th><th>Inspection Date</th><th>Result</th><th>Actions</th></tr></thead><tbody>'+inspectionRows+'</tbody></table></div><div class="admin-mobile-inspections">'+mobileInspectionRows+'</div></article>'+
  '<article class="panel admin-status-panel"><div class="panel-head"><h2>'+uiIcon("ship")+'Vessel Status</h2></div><div class="panel-body status-layout"><div class="status-donut" style="background:conic-gradient('+statusStops+')" role="img" aria-label="Demo vessel status distribution"><div class="donut-center"><strong>427</strong><small>Total Vessels</small></div></div><div class="status-legend">'+statusGroups.map(group=>'<div class="legend-row"><span class="legend-dot" style="background:'+group.color+'"></span><span>'+group.name+'</span><strong>'+group.value+' <small>('+group.percent+')</small></strong></div>').join("")+'</div></div></article></section>'+
  '<section class="dash-full admin-notifications"><article class="panel"><div class="panel-head"><h2>'+uiIcon("bell")+'Recent Notifications</h2><button class="panel-link" data-view-link="notifications">View All Notifications '+uiIcon("arrow")+'</button></div><div class="panel-body activity-list">'+notices.map(item=>'<div class="activity-item"><span class="activity-icon tone-'+item.tone+'">'+uiIcon(item.icon)+'</span><div><strong>'+safe(item.title)+'</strong><p>'+safe(item.detail)+'</p></div><time>'+safe(item.time)+'</time></div>').join("")+'</div></article></section>'+
  '<p class="dashboard-note">Thesis prototype · Illustrative sample records only. Not an official PCG system.</p>';
}

function dashboardView(){
 const role=roles[state.role], inspector=state.role==="inspector", technical=state.role==="technical", vs=authorizedRows(vessels), ins=authorizedRows(inspections), ds=scopedDocuments();
 if(state.role==="regional")return regionalAdminDashboard();
 const header='<div class="dash-header"><div><p class="section-label">DASHBOARD</p><h1>'+(inspector?"Inspector Dashboard":technical?"Technical Dashboard":state.role==="records"?"Welcome, Records Officer!":"Welcome, Administrator!")+'</h1><p>'+safe(role.allStations?"All authorized stations":state.station+" Station")+' · System overview of vessel records, inspections and documents</p></div><span class="demo-label">Thesis prototype · Sample data</span></div>';
 const banner=inspector?'<section class="inspector-banner"><div class="banner-copy"><h2>Welcome, Inspector!</h2><p>Retrieve vessel information, conduct digital inspections and review document status.</p></div><svg class="banner-art" viewBox="0 0 480 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="#6fa5c2" d="M0 90 70 34 120 62 190 9 270 72 350 30 480 86V140H0Z"/><path fill="#1c527e" d="M0 92 95 61 150 85 235 43 315 84 420 55 480 81V140H0Z"/><path fill="#15517e" d="M0 98H480V140H0Z"/><g transform="translate(300 55)"><path fill="#f4f8fc" d="M0 43h149l-17 16H20z"/><path fill="#d7e6f4" d="M35 43V23h67v20M55 23V8h27v15"/><path fill="#244b72" d="M41 28h15v10H41zm21 0h15v10H62zm21 0h13v10H83z"/><path stroke="#fff" d="M69 8V0"/></g></svg></section>':'';
 if(technical)return header+'<section class="metric-grid dash-metrics">'+metric("Participating stations",stations.length,"Sample station directory","blue","building")+metric("Online stations",stations.filter(s=>s.status==="Online").length,"Sample connectivity","green","shield")+metric("Backup","Demo","No backup executed","amber","database")+metric("Audit","Demo","Sample history","red","clipboard")+'</section>'+panel("Technical workspace","shield",'<div class="panel-body quick-actions">'+quick("Backup & recovery","database","data-view-link","backup")+quick("Audit trail","clipboard","data-view-link","audit")+quick("Stations","building","data-view-link","stations")+'</div>');
 const registered=metric(inspector?"Vessels Monitored":"Total Registered Vessels",vs.length,"Sample registry records","blue","ship");
 const reviewed=metric(inspector?"Inspection Records":"Reviewed Inspections",inspector?ins.length:ins.filter(i=>i.status==="Reviewed").length,"Sample inspection history","green","shield");
 const pending=metric(inspector?"Pending Reports":"Pending Inspections",ins.filter(i=>i.status!=="Reviewed").length,"Draft, submitted or returned","amber","clipboard");
 const expiring=metric(inspector?"Document Alerts":"Expiring / Expired Documents",ds.filter(d=>d.status!=="Valid").length,"Expired or expiring soon","red","file");
 const metrics='<section class="metric-grid dash-metrics">'+registered+(inspector?reviewed+pending+expiring:pending+expiring+reviewed)+'</section>';
 const rows=ins.map(i=>'<tr><td class="primary-cell">'+safe(i.vessel)+'<span class="secondary-line">'+safe(i.id)+'</span></td><td>'+safe(i.date)+'</td><td>'+safe(role.allStations?i.station:i.inspector)+'</td><td>'+badge(i.status)+'</td><td><button class="icon-button" data-view-link="inspections" aria-label="Open inspections">'+uiIcon("eye")+'</button></td></tr>').join("");
 const table=panel("Recent inspections","clipboard",'<div class="table-wrap dash-table"><table class="data-table"><thead><tr><th>Vessel / ID</th><th>Date</th><th>'+(role.allStations?"Station":"Inspector")+'</th><th>Status</th><th>Action</th></tr></thead><tbody>'+(rows||'<tr><td colspan="5">No sample inspections in this scope.</td></tr>')+'</tbody></table></div>',"inspections");
 const search=panel("Vessel search","ship",'<div class="panel-body"><form id="dashSearchForm" class="dash-search-form"><input name="query" aria-label="Vessel search" placeholder="Vessel name, registration or ID" required><button class="button button-primary">Search</button></form></div>');
 const actions=panel("Quick actions","shield",'<div class="panel-body quick-actions">'+(inspector?quick("QR Code Lookup (Demo)","qr","data-action","qr-lookup")+quick("New Inspection","clipboard","data-action","new-inspection"):'')+quick("Search Vessel","search","data-view-link","vessels")+quick("Review Documents","file","data-view-link","documents")+(role.views.includes("reports")?quick("Generate report","chart","data-view-link","reports"):'')+'</div>');
 const groups=[["Active","#25955b"],["For review","#e5a322"],["Inactive","#899bb2"]].map(([name,color])=>({name,color,n:vs.filter(v=>v.status===name).length}));let offset=0;const stops=groups.map(g=>{const x=offset;offset+=vs.length?g.n/vs.length*100:0;return g.color+" "+x+"% "+offset+"%";}).join(",");
 const chart=panel("Vessel status","ship",'<div class="panel-body status-layout"><div class="status-donut" style="background:'+(vs.length?"conic-gradient("+stops+")":"#e4ebf3")+'" role="img" aria-label="Sample vessel status distribution"><div class="donut-center"><strong>'+vs.length+'</strong><small>Total vessels</small></div></div><div class="status-legend">'+groups.map(g=>'<div class="legend-row"><span class="legend-dot" style="background:'+g.color+'"></span><span>'+g.name+'</span><strong>'+g.n+'</strong></div>').join("")+'</div></div>',"vessels");
 const alerts=[...ds.filter(d=>d.status!=="Valid").map(d=>({title:d.status==="Expired"?"Document expired":"Document renewal reminder",detail:d.vessel+" · "+d.type+" · "+d.expiry,icon:"file",tone:d.status==="Expired"?"red":"amber"})),...ins.filter(i=>i.status==="Submitted"||i.status==="Returned").map(i=>({title:i.status==="Returned"?"Inspection returned":"Inspection awaiting review",detail:i.vessel+" · "+i.id,icon:"clipboard",tone:"amber"}))];
 const notices=panel("Recent notifications","bell",'<div class="panel-body activity-list">'+(alerts.map(r=>'<div class="activity-item"><span class="activity-icon tone-'+r.tone+'">'+uiIcon(r.icon)+'</span><div><strong>'+safe(r.title)+'</strong><p>'+safe(r.detail)+'</p></div><span class="small muted">Sample</span></div>').join("")||'<p class="small muted">No sample alerts in this workspace.</p>')+'</div>',"notifications");
 return header+banner+metrics+'<section class="dashboard-grid"><div class="dash-column">'+table+(inspector?search:"")+'</div><div class="dash-column">'+(inspector?actions+notices:chart)+'</div></section>'+(!inspector?'<section class="dash-full">'+notices+'</section>':'')+'<p class="dashboard-note">Thesis prototype · Illustrative sample records only. Not an official PCG system.</p>';
}
function vesselsView() {
  const rows = authorizedRows(vessels).map(v => `<tr><td class="primary-cell">${v.name}<span class="secondary-line">${v.id}</span></td><td>${v.registration}</td><td>${v.type}</td><td>${v.station}</td><td>${badge(v.status)}</td><td><button class="row-action" data-action="view-vessel">Open record</button></td></tr>`).join("");
  const canRegister = ["station", "records"].includes(state.role);
  return `${pageHeader("MODULE 3", "Vessel Registry", "Search, register, and maintain authorized vessel profiles and their complete record history.", canRegister ? `<button class="button button-primary" data-action="new-vessel">Register vessel</button>` : "")}
    <div class="toolbar"><div class="toolbar-group"><input id="tableSearch" placeholder="Search vessel name, registration, or ID" /><select><option>All vessel types</option><option>Passenger</option><option>Cargo</option><option>Tanker</option><option>Fishing vessel</option></select><select><option>All statuses</option><option>Active</option><option>For review</option><option>Inactive</option></select></div><span class="small muted">${authorizedRows(vessels).length} sample records</span></div>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Vessel / ID</th><th>Official registration</th><th>Type</th><th>Responsible station</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows || `<tr><td colspan="6"><div class="empty-state"><h3>No authorized vessels</h3><p>No sample records are available for the selected station.</p></div></td></tr>`}</tbody></table></div>`;
}

function inspectionsView() {
  const rows = authorizedRows(inspections).map(i => `<tr><td class="primary-cell">${i.id}</td><td>${i.vessel}</td><td>${i.inspector}</td><td>${i.station}</td><td>${i.date}</td><td>${badge(i.status)}</td><td><button class="row-action" data-action="view-inspection">Review details</button></td></tr>`).join("");
  const canCreate = state.role === "inspector";
  return `${pageHeader("MODULE 4", "Inspection Management", "Inspection records follow the Draft, Submitted, Reviewed, or Returned workflow. Review is internal documentation review only.", canCreate ? `<button class="button button-primary" data-action="new-inspection">New inspection</button>` : "")}
    <div class="toolbar"><div class="toolbar-group"><input placeholder="Search inspection or vessel" /><select><option>All workflow statuses</option><option>Draft</option><option>Submitted</option><option>Reviewed</option><option>Returned</option></select></div><span class="small muted">Workflow-controlled records</span></div>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Inspection ID</th><th>Vessel</th><th>Inspector</th><th>Station</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function documentsView() {
  const rows = scopedDocuments().map(d => `<tr><td class="primary-cell">${d.vessel}<span class="secondary-line">${d.number}</span></td><td>${d.type}</td><td>${d.expiry}</td><td>${badge(d.verification)}</td><td>${badge(d.status)}</td><td><button class="row-action" data-action="view-document">Open document</button></td></tr>`).join("");
  return `${pageHeader("MODULE 5", "Document Management", "Maintain approved vessel documents, validity dates, verification status, file access, and version history.", `<button class="button button-primary" data-action="upload-document">Upload document</button>`)}
    <div class="toolbar"><div class="toolbar-group"><input placeholder="Search vessel, document type, or number" /><select><option>All document types</option><option>Certificate of Registry</option><option>Safety Certificate</option><option>Insurance</option></select><select><option>All validity statuses</option><option>Valid</option><option>Expiring soon</option><option>Expired</option></select></div></div>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Vessel / Document no.</th><th>Document type</th><th>Expiration</th><th>Verification</th><th>Validity</th><th>Action</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function operationsView() {
  const rows = authorizedRows(operations).map(o => `<tr><td class="primary-cell">${o.id}</td><td>${o.vessel}</td><td>${o.type}</td><td>${o.location}</td><td>${o.date}</td><td>${badge(o.status)}</td><td><button class="row-action" data-action="view-operation">Open record</button></td></tr>`).join("");
  return `${pageHeader("SUPPORTING RECORDS", "Vessel Operations", "Loading, unloading, and bunkering notifications remain attached to the correct vessel profile.", `<button class="button button-secondary" data-action="new-loading">Loading / unloading</button><button class="button button-primary" data-action="new-bunkering">Bunkering</button>`)}
    <section class="module-cards" style="margin-bottom:16px"><article class="module-card"><h3>Loading / Unloading</h3><p>Product, volume, terminal, destination, schedule, representative, and supporting documents.</p><div class="module-card-footer"><span class="status status-blue">Operation record</span><button class="row-action" data-action="new-loading">Create draft</button></div></article><article class="module-card"><h3>Bunkering</h3><p>POL product, volume, location, schedule, representative, CVR, SDS, and bunkering plan.</p><div class="module-card-footer"><span class="status status-blue">Operation record</span><button class="row-action" data-action="new-bunkering">Create draft</button></div></article></section>
    <div class="table-wrap" style="border-top:1px solid var(--gray-200);border-radius:7px"><table class="data-table"><thead><tr><th>Record ID</th><th>Vessel</th><th>Operation</th><th>Location</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function notificationsView() {
  return `${pageHeader("MODULE 6", "Notifications", "Review document validity alerts, pending submissions, and returned records in your authorized scope.", `<button class="button button-secondary" data-action="mark-all-read">Mark all as read</button>`)}
    <article class="panel"><div class="panel-head"><div><h2>Notification inbox</h2><p>5 unread sample notifications</p></div><select><option>All notifications</option><option>Unread</option><option>Document alerts</option><option>Review workflow</option></select></div><div class="panel-body activity-list">
      <div class="activity-item"><span class="activity-icon">DC</span><div><strong>Safety Certificate expires in 2 days</strong><p>M/V Isla Verde · Document validity alert</p></div><time>10 min</time></div>
      <div class="activity-item"><span class="activity-icon">IN</span><div><strong>Inspection submitted for review</strong><p>M/V Sea Horizon · INSP-2026-184</p></div><time>32 min</time></div>
      <div class="activity-item"><span class="activity-icon">RT</span><div><strong>Inspection returned for correction</strong><p>M/V Isla Verde · Add missing evidence</p></div><time>1 hr</time></div>
      <div class="activity-item"><span class="activity-icon">DC</span><div><strong>Insurance document has expired</strong><p>M/V Kalayaan · Verification required</p></div><time>Yesterday</time></div>
      <div class="activity-item"><span class="activity-icon">BK</span><div><strong>Daily backup completed</strong><p>Database and approved file storage</p></div><time>Yesterday</time></div>
    </div></article>`;
}

function stationsView() {
  const scoped = roles[state.role].allStations ? stations : stations.filter(s => s.name === state.station);
  const cards = scoped.map(s => `<article class="station-card"><div class="station-card-head"><div><h3>${s.name}</h3><p>MEPG participating station</p></div>${badge(s.status)}</div><div class="station-stats"><div><strong>${s.vessels}</strong><span>Vessels</span></div><div><strong>${s.users}</strong><span>Personnel</span></div><div><strong>${s.inspections}</strong><span>Inspections this month</span></div><div><strong>Today</strong><span>Latest sync</span></div></div></article>`).join("");
  return `${pageHeader("MODULE 7", "Station Management", "Maintain participating station profiles, personnel assignments, and authorized station statistics.", state.role === "regional" ? `<button class="button button-primary" data-action="new-station">Add station</button>` : "")}
    <section class="station-grid">${cards}</section>`;
}

function reportsView() {
  return `${pageHeader("MODULE 8", "Reports & Analytics", "Generate authorized vessel, inspection, document validity, and consolidated reports using approved filters.", `<button class="button button-secondary" data-action="export-csv">Export CSV</button><button class="button button-primary" data-action="export-pdf">Export PDF</button>`)}
    <section class="module-cards"><article class="module-card"><h3>Vessel Registry Report</h3><p>Active and inactive vessel records by station, vessel type, and registration status.</p><div class="module-card-footer"><span class="small muted">Updated today</span><button class="row-action" data-action="run-report">Generate</button></div></article><article class="module-card"><h3>Inspection Summary</h3><p>Inspection totals and workflow status by date, responsible station, and assigned personnel.</p><div class="module-card-footer"><span class="small muted">Updated today</span><button class="row-action" data-action="run-report">Generate</button></div></article><article class="module-card"><h3>Document Validity Report</h3><p>Valid, expiring, and expired documents by approved type and responsible station.</p><div class="module-card-footer"><span class="small muted">34 alerts</span><button class="row-action" data-action="run-report">Generate</button></div></article><article class="module-card"><h3>Consolidated Regional Report</h3><p>Authorized summary across all participating stations. Regional access is required.</p><div class="module-card-footer"><span class="small muted">Regional scope</span><button class="row-action" data-action="run-report">Generate</button></div></article></section>`;
}

function auditView() {
  const rows = [
    ["Nov 24, 2026 09:42", "A. Santos", "INSPECTION_SUBMIT", "INSP-2026-184", "Puerto Princesa"],
    ["Nov 24, 2026 09:18", "M. Cruz", "DOCUMENT_REVIEW", "SC-2025-841", "El Nido"],
    ["Nov 24, 2026 08:35", "J. Rivera", "OPERATION_CREATE", "OP-2026-043", "Coron"],
    ["Nov 23, 2026 16:12", "System", "BACKUP_SUCCESS", "BACKUP-1123", "Technical"],
    ["Nov 23, 2026 15:44", "L. Ramos", "VESSEL_UPDATE", "VW-SV-00204", "San Vicente"]
  ].map(r => `<tr><td>${r[0]}</td><td class="primary-cell">${r[1]}</td><td><code>${r[2]}</code></td><td>${r[3]}</td><td>${r[4]}</td><td><button class="row-action" data-action="view-audit">Details</button></td></tr>`).join("");
  return `${pageHeader("MODULE 9", "Audit Trail", "Protected history of material record access, creation, modification, uploads, and system events.")}
    <div class="toolbar"><div class="toolbar-group"><input placeholder="Search user, action, or resource" /><select><option>All actions</option><option>Login and logout</option><option>Record changes</option><option>Document access</option><option>Backup events</option></select></div></div>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Timestamp</th><th>Actor</th><th>Action</th><th>Resource</th><th>Station context</th><th>Action</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function backupView() {
  return `${pageHeader("MODULE 10", "Backup & Recovery", "Monitor protected database and file backups and document restoration-test results.", `<button class="button button-primary" data-action="run-backup">Run test backup</button>`)}
    <section class="metric-grid"><article class="metric-card success"><span class="metric-name">Latest database backup</span><strong>Successful</strong><small>Nov 24, 2026 · 02:00</small></article><article class="metric-card success"><span class="metric-name">Latest file backup</span><strong>Successful</strong><small>Nov 24, 2026 · 02:25</small></article><article class="metric-card"><span class="metric-name">Proposed RPO</span><strong>24 hrs</strong><small>Pending stakeholder confirmation</small></article><article class="metric-card"><span class="metric-name">Proposed RTO</span><strong>4 hrs</strong><small>Must be measured in a restore test</small></article></section>
    <article class="panel"><div class="panel-head"><div><h2>Backup history</h2><p>Sample technical records</p></div></div><div class="table-wrap" style="border:0"><table class="data-table"><thead><tr><th>Backup ID</th><th>Type</th><th>Started</th><th>Size</th><th>Location</th><th>Status</th></tr></thead><tbody><tr><td class="primary-cell">BACKUP-1124-DB</td><td>PostgreSQL</td><td>Nov 24, 02:00</td><td>1.8 GB</td><td>Encrypted off-site</td><td>${badge("Successful")}</td></tr><tr><td class="primary-cell">BACKUP-1124-FS</td><td>Documents & evidence</td><td>Nov 24, 02:25</td><td>18.4 GB</td><td>Encrypted off-site</td><td>${badge("Successful")}</td></tr><tr><td class="primary-cell">RESTORE-1101</td><td>Restoration test</td><td>Nov 1, 09:00</td><td>Test dataset</td><td>Isolated test environment</td><td>${badge("Reviewed")}</td></tr></tbody></table></div></article>`;
}

function usersView() {
  const scoped = roles[state.role].allStations ? users : users.filter(u => u.station === state.station);
  const rows = scoped.map(u => `<tr><td class="primary-cell">${u.name}<span class="secondary-line">${u.username}</span></td><td>${u.role}</td><td>${u.station}</td><td>${badge(u.status)}</td><td><button class="row-action" data-action="edit-user">Manage account</button></td></tr>`).join("");
  return `${pageHeader("MODULE 1", "User Management", "Create, update, deactivate, and assign authorized personnel accounts to roles and stations.", `<button class="button button-primary" data-action="new-user">Add account</button>`)}
    <div class="toolbar"><div class="toolbar-group"><input placeholder="Search name or username" /><select><option>All roles</option><option>Station Admin</option><option>Inspector Personnel</option><option>Records Officer</option></select></div></div>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Personnel / Username</th><th>Role</th><th>Station</th><th>Account status</th><th>Action</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

const renderers = { dashboard: dashboardView, vessels: vesselsView, inspections: inspectionsView, documents: documentsView, operations: operationsView, notifications: notificationsView, stations: stationsView, reports: reportsView, audit: auditView, backup: backupView, users: usersView };

function renderView(view) {
  if (!roles[state.role].views.includes(view)) view = "dashboard";
  state.view = view;
  appShell.classList.toggle("inspector-dashboard",state.role==="inspector");
  appShell.classList.toggle("admin-dashboard",["regional","station","records"].includes(state.role));
  appShell.classList.toggle("regional-admin-dashboard",state.role==="regional");
  const title=document.querySelector("#currentViewLabel");
  title.textContent=view==="dashboard"?(state.role==="inspector"?"Inspector Dashboard":"MEPG VesselWatch"):viewNames[view];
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
  const navIconNames={dashboard:"home",vessels:"ship",inspections:"clipboard",documents:"file",operations:"clock",notifications:"bell",stations:"building",reports:"chart",audit:"clipboard",backup:"database",users:"users"};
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
const navIcons={dashboard:"home",vessels:"ship",inspections:"clipboard",documents:"file",operations:"ship",notifications:"bell",stations:"building",reports:"chart",audit:"shield",backup:"database",users:"users"};
document.querySelectorAll(".nav-item").forEach(b=>{const i=b.querySelector("span");if(i)i.innerHTML=uiIcon(navIcons[b.dataset.view]);});
document.querySelector(".global-search span").innerHTML=uiIcon("search");
document.querySelector(".notification-button").innerHTML=uiIcon("bell")+'<span class="notice-dot"></span>';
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
    refresh: "Dashboard data refreshed.", "mark-all-read": "All sample notifications marked as read.", "export-csv": "CSV export will be generated by the backend.", "export-pdf": "PDF export will be generated by the backend.", "run-report": "Sample report prepared for review.", "run-backup": "Test backup request recorded for the technical administrator.", "view-vessel": "Vessel profile detail view is queued for the next build.", "view-inspection": "Inspection workflow detail opened in the full implementation.", "view-document": "Authorized document preview requires private backend storage.", "view-operation": "Operation detail opened in the full implementation.", "view-audit": "Protected audit detail is read-only.", "edit-user": "Account management requires backend authentication."
  };
  showToast(messages[action] || "Action recorded in the prototype.");
});

dialog.addEventListener("close", () => {
  if (dialog.returnValue === "save") showToast(`${document.querySelector("#dialogTitle").textContent} saved as a local prototype draft.`);
  currentDialogAction = "";
});
