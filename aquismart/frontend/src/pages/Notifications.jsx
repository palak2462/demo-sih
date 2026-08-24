import {
    AlertTriangle,
    ArrowUpRight,
    Bell,
    CalendarClock,
    CheckCircle2,
    ChevronDown,
    CircleAlert,
    FileText,
    MapPinned,
    Search,
    ShieldAlert,
    WalletCards,
} from "lucide-react";

const categories = ["All", "Urgent", "Legal Notices", "Land Acquisition", "Compensation", "Documents", "Court / Dispute", "Ownership", "GIS / Survey", "AI Alerts", "System"];
const notifications = [
    { icon: WalletCards, tone: "urgent", label: "HIGH PRIORITY · COMPENSATION", title: "Compensation approval required", text: "Award amount of ₹22.4 Lakh is ready for officer approval.", meta: "Parcel AQ-2026-00124 · 2 hours ago", action: "Take action" },
    { icon: ShieldAlert, tone: "legal", label: "LEGAL NOTICE · OBJECTION", title: "Objection hearing scheduled", text: "Hearing for Khasra No. 124/2 is scheduled for tomorrow at 11:00 AM.", meta: "Delhi–Meerut Infrastructure Project · Tomorrow", action: "View details" },
    { icon: AlertTriangle, tone: "ai", label: "AI RISK ALERT · HIGH", title: "Possible ownership mismatch detected", text: "Multiple ownership records and a missing mutation document need review.", meta: "Parcel AQ-2026-00131 · 3 hours ago", action: "Investigate" },
    { icon: FileText, tone: "document", label: "DOCUMENTS · VERIFICATION", title: "Ownership document needs re-upload", text: "The uploaded scan does not meet verification quality requirements.", meta: "Khasra No. 184/2 · 5 hours ago", action: "Review document" },
];

function Notifications() {
    return (
        <div className="notifications-page">
            <div className="notifications-hero"><div><span className="section-label">LAYER 1 / DIGITAL GOVERNANCE</span><h1>Nothing important<br /><em>gets lost in the queue.</em></h1><p>Statutory notices, deadlines, documents and AI signals, routed to the right people at the right time.</p></div><div className="notification-bell"><Bell size={27} /><strong>12</strong><span>unread alerts</span></div></div>

            <div className="notification-summary"><div className="summary-urgent"><CircleAlert size={18} /><span>Urgent<strong>08</strong><small>Needs action now</small></span></div><div className="summary-pending"><CalendarClock size={18} /><span>Pending<strong>24</strong><small>Awaiting response</small></span></div><div className="summary-complete"><CheckCircle2 size={18} /><span>Completed<strong>156</strong><small>Resolved this month</small></span></div><div className="summary-total"><Bell size={18} /><span>Total notifications<strong>188</strong><small>Across 18 districts</small></span></div></div>

            <div className="notification-tools"><div className="notification-search"><Search size={15} /><input placeholder="Search ID, Khasra, parcel, project or owner" aria-label="Search notifications" /></div><button>Category <ChevronDown size={13} /></button><button>Priority <ChevronDown size={13} /></button><button>Status <ChevronDown size={13} /></button><button>District <ChevronDown size={13} /></button></div>
            <div className="notification-tabs">{categories.map((category, index) => <button className={index === 0 ? "selected" : ""} key={category}>{category}</button>)}</div>

            <div className="notification-layout"><main><div className="notification-section-heading"><div><span className="section-label">INBOX / 12 UNREAD</span><h2>Action center</h2></div><span className="notification-sync"><span /> Updated just now</span></div>{notifications.map(({ icon: Icon, tone, label, title, text, meta, action }) => <article className={`notification-card ${tone}`} key={title}><div className="notification-icon"><Icon size={18} /></div><div className="notification-content"><span className="notification-label">{label}</span><h3>{title}</h3><p>{text}</p><small>{meta}</small></div><button className="notification-action">{action} <ArrowUpRight size={14} /></button></article>)}</main><aside><section className="deadline-panel"><div className="notification-section-heading"><div><span className="section-label">DEADLINE RADAR</span><h2>Coming up</h2></div><CalendarClock size={18} /></div><div className="deadline-item danger"><span>02</span><div><b>Objection deadline</b><small>Khasra 124/2 · 2 days left</small></div><ArrowUpRight size={14} /></div><div className="deadline-item warning"><span>04</span><div><b>Hearing date</b><small>ACQ-DEL-024 · 11:00 AM</small></div><ArrowUpRight size={14} /></div><div className="deadline-item neutral"><span>08</span><div><b>Document verification</b><small>AQ-2026-00118 · 6 days left</small></div><ArrowUpRight size={14} /></div></section><section className="timeline-panel"><div className="notification-section-heading"><div><span className="section-label">PARCEL TIMELINE</span><h2>AQ-2026-00124</h2></div><MapPinned size={18} /></div><div className="notification-timeline"><div><span /><small>24 Aug 2026</small><b>Compensation approved</b></div><div><span /><small>20 Aug 2026</small><b>Documents verified</b></div><div><span /><small>17 Aug 2026</small><b>Objection submitted</b></div><div><span /><small>10 Aug 2026</small><b>Notification issued</b></div></div></section></aside></div>
        </div>
    );
}

export default Notifications;
