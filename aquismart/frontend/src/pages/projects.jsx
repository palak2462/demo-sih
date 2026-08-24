import {
    ArrowUpRight,
    CalendarDays,
    ChevronDown,
    CircleAlert,
    FolderKanban,
    MapPinned,
    Plus,
    Search,
    Users,
} from "lucide-react";

const projects = [
    { name: "Delhi Expressway", code: "ACQ-DEL-024", district: "Ghaziabad", land: "1,250 Ha", families: "8,420", progress: 78, status: "In Progress", tone: "warning", milestone: "Award declaration", date: "12 Sep 2026", agency: "NHAI", route: "RFCTLARR Act", budget: "₹8,420 Cr", documents: "86%" },
    { name: "Eastern Freight Corridor", code: "ACQ-UP-018", district: "Bulandshahr", land: "890 Ha", families: "5,180", progress: 64, status: "In Progress", tone: "warning", milestone: "Compensation review", date: "28 Sep 2026", agency: "DFCCIL", route: "Railways Act", budget: "₹4,180 Cr", documents: "78%" },
    { name: "Regional Railway Expansion", code: "ACQ-MRT-009", district: "Meerut", land: "640 Ha", families: "3,960", progress: 91, status: "Near Completion", tone: "success", milestone: "Final possession", date: "04 Sep 2026", agency: "UPRVUNL", route: "RFCTLARR Act", budget: "₹2,960 Cr", documents: "98%" },
    { name: "Industrial Corridor", code: "ACQ-HAP-031", district: "Hapur", land: "1,420 Ha", families: "9,740", progress: 52, status: "At Risk", tone: "danger", milestone: "Resolve objections", date: "19 Aug 2026", agency: "NICDC", route: "RFCTLARR Act", budget: "₹10,740 Cr", documents: "61%" },
];

function Projects() {
    return (
        <div className="portfolio-page">
            <header className="portfolio-hero">
                <div><span className="section-label">PORTFOLIO CONTROL ROOM / 248 PROJECTS</span><h1>Build momentum across every project.</h1><p>See where acquisition is moving, where decisions are waiting, and which districts need intervention.</p></div>
                <button className="portfolio-primary"><Plus size={16} /> New project</button>
            </header>

            <div className="portfolio-toolbar"><div className="portfolio-search"><Search size={15} /><input placeholder="Search project, district or code" aria-label="Search projects" /></div><button>All states <ChevronDown size={14} /></button><button>All statuses <ChevronDown size={14} /></button><span>248 projects <small>updated 8 min ago</small></span></div>

            <div className="portfolio-stats"><div><span>Total portfolio</span><strong>₹42,680 Cr</strong><small>Estimated compensation</small></div><div><span>Land pipeline</span><strong>24,860 Ha</strong><small>Across 18 districts</small></div><div><span>On track</span><strong className="portfolio-green">184</strong><small>74% of all projects</small></div><div><span>Needs action</span><strong className="portfolio-red">19</strong><small>AI priority projects</small></div></div>

            <section className="district-momentum"><div className="momentum-intro"><span className="section-label">DISTRICT MOMENTUM</span><h2>Where the work is moving</h2><p>Live pulse across the most active acquisition zones.</p></div><div className="momentum-zone"><span>Ghaziabad</span><b>42 projects</b><i><em style={{ width: "86%" }} /></i><small>86% on track</small></div><div className="momentum-zone"><span>Bulandshahr</span><b>31 projects</b><i><em style={{ width: "68%" }} /></i><small>68% on track</small></div><div className="momentum-zone"><span>Meerut</span><b>27 projects</b><i><em style={{ width: "91%" }} /></i><small>91% on track</small></div><div className="momentum-total"><strong>18</strong><span>districts<br />connected</span><ArrowUpRight size={15} /></div></section>

            <div className="portfolio-heading"><div><span className="section-label">ACTIVE PORTFOLIO</span><h2>Acquisition projects</h2></div><span>Grid view <b /></span></div>
            <div className="portfolio-cards">{projects.map((project, index) => <article className={`portfolio-card ${project.tone} ${index === 0 ? "featured-project" : ""}`} key={project.code}><div className="portfolio-card-top"><span>{project.code}</span><b><i /> {project.status}</b></div>{index === 0 && <span className="featured-label">Portfolio focus</span>}<h3>{project.name}</h3><p className="portfolio-location"><MapPinned size={14} /> {project.district} district</p><div className="portfolio-context"><div><small>Implementing agency</small><strong>{project.agency}</strong></div><div><small>Legal route</small><strong>{project.route}</strong></div></div><div className="portfolio-progress-label"><span>Lifecycle progress</span><strong>{project.progress}%</strong></div><div className="portfolio-progress"><i style={{ width: `${project.progress}%` }} /></div><div className="portfolio-details"><div><small>Land required</small><strong>{project.land}</strong></div><div><small>Affected families</small><strong><Users size={13} /> {project.families}</strong></div></div><div className="portfolio-next"><CalendarDays size={14} /><div><small>Next milestone</small><strong>{project.milestone}</strong><span>{project.date}</span></div>{project.tone === "danger" && <CircleAlert size={16} />}</div><div className="portfolio-readiness"><span>Document readiness <b>{project.documents}</b></span><i><em style={{ width: project.documents }} /></i><small>Est. value {project.budget}</small></div><button className="portfolio-open">Open project <ArrowUpRight size={15} /></button></article>)}</div>
        </div>
    );
}

export default Projects;
