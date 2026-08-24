import {
    FolderKanban,
    Map,
    IndianRupee,
    FileCheck2,
    AlertTriangle,
    Brain,
    ArrowUpRight,
    Clock3,
    CheckCircle2,
    MapPinned,
    FileText,
    ClipboardCheck,
    ShieldCheck,
    Layers3,
    Database,
    TrendingUp,
} from "lucide-react";
import { useState } from "react";
import API from "../services/api";

function Dashboard() {
    const [showProjectForm, setShowProjectForm] = useState(false);
    const [selectedLayer, setSelectedLayer] = useState(null);
    const [projectForm, setProjectForm] = useState({ name: "", district: "", land_area: "", agency: "" });
    const [successMessage, setSuccessMessage] = useState("");
    const [createdProject, setCreatedProject] = useState(null);

    const layerDetails = {
        governance: {
            title: "Digital Governance",
            description: "Workflows, approvals, roles and audit history.",
            status: "94% on track",
            details: ["32 approvals waiting for review", "100% audit coverage on active projects", "5 stakeholder roles configured"],
        },
        geospatial: {
            title: "Geospatial Intelligence",
            description: "Parcels, cadastral maps and spatial conflicts.",
            status: "11,832 Ha mapped",
            details: ["18 districts connected", "3 parcel conflicts need review", "97.2% boundary data quality"],
        },
        data: {
            title: "Data Intelligence",
            description: "Dashboards, data quality and anomaly detection.",
            status: "97.2% quality",
            details: ["4,821 documents indexed", "19 anomalies detected this month", "12 live executive dashboards"],
        },
        ai: {
            title: "AI Decision Support",
            description: "Predictions, explainability and recommendations.",
            status: "19 active alerts",
            details: ["6 high-risk projects", "92% average model confidence", "14 recommendations awaiting action"],
        },
    };

    const submitProject = async (event) => {
        event.preventDefault();
        try {
            const response = await API.post("/projects/", projectForm);
            setSuccessMessage(response.data.message || "Project added successfully");
            setCreatedProject(response.data.data);
            setShowProjectForm(false);
            setProjectForm({ name: "", district: "", land_area: "", agency: "" });
            window.setTimeout(() => setSuccessMessage(""), 4000);
        } catch {
            setSuccessMessage("Project could not be added. Please start the backend and try again.");
            window.setTimeout(() => setSuccessMessage(""), 5000);
        }
    };

    const projects = [
        {
            name: "Delhi Expressway",
            district: "Ghaziabad",
            land: "1,250 Ha",
            progress: "78%",
            status: "In Progress",
            className: "warning",
        },
        {
            name: "Eastern Freight Corridor",
            district: "Bulandshahr",
            land: "890 Ha",
            progress: "64%",
            status: "In Progress",
            className: "warning",
        },
        {
            name: "Regional Railway Expansion",
            district: "Meerut",
            land: "640 Ha",
            progress: "91%",
            status: "Near Completion",
            className: "success",
        },
        {
            name: "Industrial Corridor",
            district: "Hapur",
            land: "1,420 Ha",
            progress: "52%",
            status: "At Risk",
            className: "danger",
        },
    ];

    return (
        <div className="dashboard">

            {/* PAGE HEADER */}

            <div className="page-header">

                <div>
                    <div className="heading-kicker">
                        <span className="heading-pulse" />
                        <span className="section-label">AQUISMART COMMAND CENTER</span>
                        <span className="heading-date">24 AUG 2026 / NATIONAL VIEW</span>
                    </div>

                    <h1>
                        From proposal to possession,
                        <em> keep every hectare moving.</em>
                    </h1>

                    <p>
                        Monitor acquisition projects, land parcels,
                        approvals, compensation and AI-driven risks.
                    </p>
                </div>

                <button className="primary-button" onClick={() => setShowProjectForm(true)}>
                    <span className="button-plus">+</span>
                    New Acquisition Project
                </button>

            </div>

            <div className="platform-overview">
                <div className="overview-heading">
                    <div>
                        <span className="section-label">NATIONAL LAND ACQUISITION OS</span>
                        <h2>One system. Every stakeholder.</h2>
                    </div>
                    <span className="live-indicator"><span /> Live national view</span>
                </div>
                <div className="layer-grid">
                    <button className="layer-card governance-layer" onClick={() => setSelectedLayer(layerDetails.governance)}>
                        <div className="layer-icon"><ShieldCheck size={20} /></div>
                        <div><span>Layer 1</span><h3>Digital Governance</h3><p>Workflows, approvals, roles and audit history.</p></div>
                        <strong>94% on track</strong>
                    </button>
                    <button className="layer-card geo-layer" onClick={() => setSelectedLayer(layerDetails.geospatial)}>
                        <div className="layer-icon"><Layers3 size={20} /></div>
                        <div><span>Layer 2</span><h3>Geospatial Intelligence</h3><p>Parcels, cadastral maps and spatial conflicts.</p></div>
                        <strong>11,832 Ha mapped</strong>
                    </button>
                    <button className="layer-card data-layer" onClick={() => setSelectedLayer(layerDetails.data)}>
                        <div className="layer-icon"><Database size={20} /></div>
                        <div><span>Layer 3</span><h3>Data Intelligence</h3><p>Dashboards, data quality and anomaly detection.</p></div>
                        <strong>97.2% quality</strong>
                    </button>
                    <button className="layer-card ai-layer" onClick={() => setSelectedLayer(layerDetails.ai)}>
                        <div className="layer-icon"><Brain size={20} /></div>
                        <div><span>Layer 4</span><h3>AI Decision Support</h3><p>Predictions, explainability and recommendations.</p></div>
                        <strong>19 active alerts</strong>
                    </button>
                </div>
            </div>

            <div className="national-strip">
                <div><span>Area notified</span><strong>18,450 Ha</strong><small><TrendingUp size={12} /> 12.8% this quarter</small></div>
                <div><span>Compensation paid</span><strong>₹6,782 Cr</strong><small><TrendingUp size={12} /> 9.8% this year</small></div>
                <div><span>Affected families</span><strong>42,680</strong><small>Across 18 districts</small></div>
                <div><span>Possession complete</span><strong>61%</strong><small>8,921 Ha handed over</small></div>
            </div>

            {successMessage && <div className={`dashboard-toast${successMessage.includes("could not") ? " error" : ""}`} role="status"><CheckCircle2 size={17} /> {successMessage}</div>}

            {createdProject && <div className="dashboard-modal-backdrop" onClick={() => setCreatedProject(null)}><section className="dashboard-modal created-project-modal" onClick={(event) => event.stopPropagation()}><div className="modal-heading"><div><span className="section-label">PROJECT CREATED</span><h2>{createdProject.name}</h2></div><button type="button" className="modal-close" onClick={() => setCreatedProject(null)}>×</button></div><div className="created-project-badge"><CheckCircle2 size={17} /> Project added successfully</div><div className="created-project-grid"><div><span>Acquisition code</span><b>{createdProject.code}</b></div><div><span>Status</span><b>{createdProject.status}</b></div><div><span>District</span><b>{createdProject.district}</b></div><div><span>Agency</span><b>{createdProject.agency}</b></div><div><span>Land area</span><b>{createdProject.land_area}</b></div><div><span>Progress</span><b>{createdProject.progress}%</b></div></div><div className="internet-result"><MapPinned size={16} /><div><b>Public location data</b>{createdProject.internet_data?.lookup_status === "found" ? <><span>{createdProject.internet_data.display_name}</span><small>Coordinates: {createdProject.internet_data.latitude}, {createdProject.internet_data.longitude}</small></> : <span>District lookup unavailable. Project was saved successfully.</span>}<small>Source: {createdProject.internet_data?.source}</small></div></div><button className="modal-submit" onClick={() => setCreatedProject(null)}>Done <ArrowUpRight size={15} /></button></section></div>}

            {showProjectForm && <div className="dashboard-modal-backdrop" onClick={() => setShowProjectForm(false)}><form className="dashboard-modal" onClick={(event) => event.stopPropagation()} onSubmit={submitProject}><div className="modal-heading"><div><span className="section-label">NEW ACQUISITION</span><h2>Create project</h2></div><button type="button" className="modal-close" onClick={() => setShowProjectForm(false)}>×</button></div><p>Add the first project details to your national workspace.</p><label>Project name<input required value={projectForm.name} onChange={(event) => setProjectForm({ ...projectForm, name: event.target.value })} placeholder="e.g. Delhi Expressway" /></label><label>District<input required value={projectForm.district} onChange={(event) => setProjectForm({ ...projectForm, district: event.target.value })} placeholder="e.g. Ghaziabad" /></label><div className="modal-fields"><label>Land area<input required value={projectForm.land_area} onChange={(event) => setProjectForm({ ...projectForm, land_area: event.target.value })} placeholder="e.g. 1,250 Ha" /></label><label>Agency<input required value={projectForm.agency} onChange={(event) => setProjectForm({ ...projectForm, agency: event.target.value })} placeholder="e.g. NHAI" /></label></div><button className="modal-submit" type="submit">Add project <ArrowUpRight size={15} /></button></form></div>}

            {selectedLayer && <div className="dashboard-modal-backdrop" onClick={() => setSelectedLayer(null)}><section className="dashboard-modal layer-modal" onClick={(event) => event.stopPropagation()}><div className="modal-heading"><div><span className="section-label">AQUISMART PLATFORM LAYER</span><h2>{selectedLayer.title}</h2></div><button type="button" className="modal-close" onClick={() => setSelectedLayer(null)}>×</button></div><p>{selectedLayer.description}</p><div className="layer-modal-status">{selectedLayer.status}</div><div className="layer-modal-list">{selectedLayer.details.map((detail) => <div key={detail}><CheckCircle2 size={15} /> {detail}</div>)}</div><button className="modal-submit" onClick={() => setSelectedLayer(null)}>Close details <ArrowUpRight size={15} /></button></section></div>}

            <div className="blueprint-grid">
                <div className="blueprint-panel">
                    <span className="section-label">SCOPE OF STUDY</span>
                    <h2>End-to-end acquisition lifecycle</h2>
                    <div className="blueprint-table">
                        <div><span>Coverage</span><strong>National</strong><small>All States & Union Territories</small></div>
                        <div><span>Stakeholders</span><strong>5 tiers</strong><small>Ministries, states, districts, LRAs, PIAs</small></div>
                        <div><span>Lifecycle</span><strong>Proposal to possession</strong><small>Notifications, awards, R&R and handover</small></div>
                        <div><span>Governance</span><strong>Secure & interoperable</strong><small>RBAC, audit, APIs and version history</small></div>
                    </div>
                </div>
                <div className="blueprint-panel technology-panel">
                    <span className="section-label">SUGGESTED TECHNOLOGY</span>
                    <h2>Components built to scale</h2>
                    <div className="tech-tags">
                        <span>React + PWA</span><span>FastAPI</span><span>PostgreSQL + PostGIS</span><span>MapLibre GIS</span><span>Object storage</span><span>ML services</span><span>REST APIs</span><span>SSO + RBAC</span>
                    </div>
                    <p>API-first services connect land records, cadastral maps and government portals while keeping a complete audit trail.</p>
                </div>
            </div>


            {/* STATISTICS */}

            <div className="stats-grid">

                <div className="stat-card">

                    <div className="stat-card-top">

                        <div className="stat-icon">
                            <FolderKanban size={22} />
                        </div>

                        <span className="trend">
                            +12.4%
                        </span>

                    </div>

                    <div className="stat-value">
                        248
                    </div>

                    <div className="stat-title">
                        Total Projects
                    </div>

                    <div className="stat-subtitle">
                        Across 18 districts
                    </div>

                    <div className="district-pulse" aria-label="Project distribution across districts">
                        <div className="district-bars">
                            <span style={{ height: "42%" }} />
                            <span style={{ height: "68%" }} />
                            <span style={{ height: "54%" }} />
                            <span style={{ height: "86%" }} />
                            <span style={{ height: "63%" }} />
                            <span style={{ height: "96%" }} />
                            <span style={{ height: "75%" }} />
                            <span style={{ height: "48%" }} />
                        </div>
                        <small>District spread <b>+4.6%</b></small>
                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-card-top">

                        <div className="stat-icon">
                            <FileCheck2 size={22} />
                        </div>

                        <span className="trend">
                            +8.2%
                        </span>

                    </div>

                    <div className="stat-value">
                        137
                    </div>

                    <div className="stat-title">
                        Active Acquisitions
                    </div>

                    <div className="stat-subtitle">
                        Currently in progress
                    </div>

                    <div className="acquisition-track" aria-label="Acquisition stages">
                        <span className="track-line" />
                        <span className="track-step complete" />
                        <span className="track-step complete" />
                        <span className="track-step current" />
                        <span className="track-step" />
                        <small>Survey stage <b>64%</b></small>
                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-card-top">

                        <div className="stat-icon">
                            <Map size={22} />
                        </div>

                        <span className="trend">
                            +15.7%
                        </span>

                    </div>

                    <div className="stat-value">
                        11,832
                    </div>

                    <div className="stat-title">
                        Land Acquired
                    </div>

                    <div className="stat-subtitle">
                        Hectares acquired
                    </div>

                    <div className="land-meter" aria-label="Land acquisition meter">
                        <div><span style={{ width: "72%" }} /></div>
                        <small><b>72%</b> of notified land secured</small>
                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-card-top">

                        <div className="stat-icon">
                            <IndianRupee size={22} />
                        </div>

                        <span className="trend">
                            +9.8%
                        </span>

                    </div>

                    <div className="stat-value">
                        ₹6,782 Cr
                    </div>

                    <div className="stat-title">
                        Compensation
                    </div>

                    <div className="stat-subtitle">
                        Disbursed this year
                    </div>

                    <div className="compensation-ring" aria-label="Compensation disbursement progress">
                        <div><strong>68%</strong><small>paid</small></div>
                    </div>

                </div>

            </div>


            {/* MAIN DASHBOARD */}

            <div className="dashboard-grid">

                {/* ACQUISITION PROGRESS */}

                <div className="progress-card">

                    <div className="card-header">

                        <div>

                            <span className="section-label">
                                ACQUISITION PROGRESS
                            </span>

                            <h2>
                                Overall Progress
                            </h2>

                        </div>

                        <div className="progress-status">
                            <span className="percentage">82%</span>
                            <small><span /> On schedule</small>
                        </div>

                    </div>


                    <div className="large-progress">

                        <div
                            className="large-progress-fill"
                            style={{
                                width: "82%",
                            }}
                        ></div>

                    </div>

                    <div className="progress-caption"><span>Project journey</span><b>Next checkpoint: Compensation review</b></div>

                    <div className="stage-grid">

                        <div className="stage">

                            <CheckCircle2 size={18} />

                            <span>
                                Notification
                            </span>

                            <strong>
                                100%
                            </strong>

                        </div>


                        <div className="stage">

                            <CheckCircle2 size={18} />

                            <span>
                                Survey
                            </span>

                            <strong>
                                94%
                            </strong>

                        </div>


                        <div className="stage">

                            <Clock3 size={18} />

                            <span>
                                Compensation
                            </span>

                            <strong>
                                76%
                            </strong>

                        </div>


                        <div className="stage">

                            <Clock3 size={18} />

                            <span>
                                Possession
                            </span>

                            <strong>
                                61%
                            </strong>

                        </div>

                    </div>

                </div>


                {/* AI RISK */}

                <div className="risk-card">

                    <div className="risk-header">

                        <div>

                            <span className="section-label">
                                AI DECISION SUPPORT
                            </span>

                            <h2>
                                Acquisition Risk
                            </h2>

                        </div>

                        <div className="ai-icon">
                            <Brain size={22} />
                        </div>

                    </div>


                    <div className="risk-score-area">

                        <div className="risk-score">

                            <strong>
                                78
                            </strong>

                            <span>
                                /100
                            </span>

                        </div>


                        <div className="risk-level">

                            <AlertTriangle size={16} />

                            HIGH RISK

                        </div>

                    </div>


                    <div className="risk-progress">

                        <div
                            className="risk-progress-fill"
                            style={{
                                width: "78%",
                            }}
                        ></div>

                    </div>


                    <p className="risk-description">

                        AI analysis indicates potential delays
                        caused by objections, document issues
                        and parcel conflicts.

                    </p>

                    <div className="explainability">
                        <div className="explainability-heading"><span>Why this score?</span><b>Explainable AI</b></div>
                        <div className="factor-bar"><span>Objections</span><i><b style={{ width: "74%" }} /></i><strong>74%</strong></div>
                        <div className="factor-bar"><span>Documents</span><i><b style={{ width: "58%" }} /></i><strong>58%</strong></div>
                        <div className="factor-bar"><span>Parcel conflicts</span><i><b style={{ width: "36%" }} /></i><strong>36%</strong></div>
                    </div>

                    <div className="risk-factors">

                        <div>

                            <span>
                                Pending objections
                            </span>

                            <strong>
                                14
                            </strong>

                        </div>


                        <div>

                            <span>
                                Document issues
                            </span>

                            <strong>
                                27%
                            </strong>

                        </div>


                        <div>

                            <span>
                                Parcel conflicts
                            </span>

                            <strong>
                                3
                            </strong>

                        </div>

                    </div>


                    <button className="ai-action">

                        View AI Analysis

                        <ArrowUpRight size={16} />

                    </button>

                </div>

            </div>


            {/* PROJECT MONITORING */}

            <div className="projects-card">

                <div className="card-header">

                    <div>

                        <span className="section-label">
                            PROJECT MONITORING
                        </span>

                        <h2>
                            Recent Acquisition Projects
                        </h2>

                    </div>


                    <button className="text-button">

                        View All

                        <ArrowUpRight size={16} />

                    </button>

                </div>


                <div className="project-table">

                    <div className="table-row table-header">

                        <span>
                            Project
                        </span>

                        <span>
                            District
                        </span>

                        <span>
                            Land
                        </span>

                        <span>
                            Progress
                        </span>

                        <span>
                            Status
                        </span>

                    </div>


                    {projects.map((project) => (

                        <div
                            className="table-row"
                            key={project.name}
                        >

                            <span className="project-name">
                                {project.name}
                            </span>

                            <span>
                                {project.district}
                            </span>

                            <span>
                                {project.land}
                            </span>

                            <span>
                                {project.progress}
                            </span>

                            <span
                                className={`status ${project.className}`}
                            >
                                {project.status}
                            </span>

                        </div>

                    ))}

                </div>

            </div>

            <div className="operational-pulse">
                <div className="pulse-title">
                    <span className="section-label">COMMAND CENTER PULSE</span>
                    <h2>What needs attention today</h2>
                </div>
                <div className="pulse-item"><span className="pulse-dot amber" /><div><strong>32 approvals</strong><small>Awaiting district review</small></div><ArrowUpRight size={15} /></div>
                <div className="pulse-item"><span className="pulse-dot blue" /><div><strong>18 parcels</strong><small>Need field verification</small></div><ArrowUpRight size={15} /></div>
                <div className="pulse-item"><span className="pulse-dot red" /><div><strong>3 conflicts</strong><small>AI flagged for action</small></div><ArrowUpRight size={15} /></div>
            </div>


            {/* QUICK INSIGHTS */}

            <div className="bottom-grid">

                <div className="mini-card approvals-mini">

                    <div className="mini-icon">
                        <ClipboardCheck size={20} />
                    </div>

                    <div>

                        <span>
                            Pending Approvals
                        </span>

                        <strong>
                            32
                        </strong>

                        <small className="mini-detail"><b>8 urgent</b> · 24 in queue</small>

                    </div>

                    <ArrowUpRight size={17} />

                </div>


                <div className="mini-card parcels-mini">

                    <div className="mini-icon">
                        <MapPinned size={20} />
                    </div>

                    <div>

                        <span>
                            Active Parcels
                        </span>

                        <strong>
                            11,832
                        </strong>

                        <small className="mini-detail"><b>72%</b> verified this month</small>

                    </div>

                    <ArrowUpRight size={17} />

                </div>


                <div className="mini-card documents-mini">

                    <div className="mini-icon">
                        <FileText size={20} />
                    </div>

                    <div>

                        <span>
                            Documents
                        </span>

                        <strong>
                            4,821
                        </strong>

                        <small className="mini-detail"><b>94%</b> compliance ready</small>

                    </div>

                    <ArrowUpRight size={17} />

                </div>


                <div className="mini-card alerts-mini">

                    <div className="mini-icon">
                        <Brain size={20} />
                    </div>

                    <div>

                        <span>
                            AI Alerts
                        </span>

                        <strong>
                            19
                        </strong>

                        <small className="mini-detail"><b>3 high priority</b> · AI triage</small>

                    </div>

                    <ArrowUpRight size={17} />

                </div>

            </div>

        </div>
    );
}

export default Dashboard;