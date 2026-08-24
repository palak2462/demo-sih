import {
    LayoutDashboard,
    FolderKanban,
    Map,
    Wheat,
    Workflow,
    Bell,
    FileText,
    ClipboardCheck,
    IndianRupee,
    AlertTriangle,
    Trophy,
    Home,
    Users,
    Smartphone,
    MessageSquareWarning,
    Brain,
    BarChart3,
    TimerReset,
    ScanSearch,
    Lightbulb,
    FileBarChart,
    Globe2,
    Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const sections = [
    {
        label: "Workspace",
        items: [
            ["Command Center", "/", LayoutDashboard],
            ["Projects", "/projects", FolderKanban],
            ["Land Parcels", "/parcels", Wheat],
            ["GIS Intelligence", "/gis", Map],
        ],
    },
    {
        label: "Acquisition",
        items: [
            ["Workflow", "/workflow", Workflow],
            ["Notifications", "/notifications", Bell],
            ["Objections & Hearings", "/objections", AlertTriangle],
            ["Awards", "/awards", Trophy],
            ["Compensation", "/compensation", IndianRupee],
            ["Possession", "/possession", Home],
            ["R&R", "/r-and-r", Users],
        ],
    },
    {
        label: "Operations",
        items: [
            ["Documents", "/documents", FileText],
            ["Field Verification", "/field-verification", Smartphone],
            ["Grievances", "/grievances", MessageSquareWarning],
            ["Approvals", "/approvals", ClipboardCheck],
            ["Analytics", "/analytics", BarChart3],
            ["Reports", "/reports", FileBarChart],
        ],
    },
    {
        label: "Intelligence",
        items: [
            ["Risk Intelligence", "/risk-intelligence", AlertTriangle],
            ["Delay Prediction", "/delay-prediction", TimerReset],
            ["AI Decision Support", "/ai", Brain],
            ["Anomaly Detection", "/anomaly-detection", ScanSearch],
            ["What-If Simulation", "/what-if-simulation", Lightbulb],
            ["Smart Alerts", "/smart-alerts", Bell],
        ],
    },
    {
        label: "Access",
        items: [
            ["Public Portal", "/public-portal", Globe2],
            ["Administration", "/administration", Settings],
        ],
    },
];

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-mark" aria-label="AquiSmart logo"><span>A</span></div>
                <div>
                    <strong>AquiSmart</strong>
                    <span>Land acquisition OS</span>
                </div>
            </div>

            <nav className="sidebar-nav" aria-label="Primary navigation">
                {sections.map((section) => (
                    <div className="nav-section" key={section.label}>
                        <span className="nav-section-label">{section.label}</span>
                        {section.items.map(([name, path, Icon]) => (
                            <NavLink
                                className={({ isActive }) =>
                                    `nav-item${isActive ? " active" : ""}`
                                }
                                end={path === "/"}
                                key={path}
                                to={path}
                            >
                                <Icon size={16} strokeWidth={1.8} />
                                <span>{name}</span>
                            </NavLink>
                        ))}
                    </div>
                ))}
            </nav>
        </aside>
    );
}

export default Sidebar;
