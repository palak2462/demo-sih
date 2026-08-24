import {
    ArrowRight,
    CheckCircle2,
    Clock3,
    FileCheck2,
    Flag,
    Gavel,
    MapPinned,
    ShieldCheck,
    TimerReset,
} from "lucide-react";

const stages = [
    ["01", "Proposal", "248 cases", "done"],
    ["02", "Notification", "226 issued", "done"],
    ["03", "Survey & valuation", "198 active", "active"],
    ["04", "Objections", "32 pending", "active"],
    ["05", "Award", "76 ready", "next"],
    ["06", "Compensation", "61% complete", "next"],
    ["07", "Possession", "44 scheduled", "next"],
];

const queue = [
    ["Delhi Expressway", "Award declaration", "Due in 4 days", "warning", "ACQ-DEL-024"],
    ["Industrial Corridor", "Objection hearing", "Overdue by 5 days", "danger", "ACQ-HAP-031"],
    ["Regional Railway Expansion", "Possession checklist", "Due tomorrow", "success", "ACQ-MRT-009"],
];

function Workflow() {
    return (
        <div className="workflow-page">
            <div className="workflow-hero">
                <div><span className="section-label">LAYER 1 / DIGITAL GOVERNANCE</span><h1>Move every case<br /><em>with certainty.</em></h1><p>One accountable workflow from proposal to possession, with every decision, document and deadline in view.</p></div>
                <div className="workflow-hero-stat"><strong>82%</strong><span>portfolio journey complete</span><div><i /></div></div>
            </div>

            <div className="workflow-stats"><div><CheckCircle2 size={17} /><span>Milestones completed<strong>1,284</strong></span></div><div><Clock3 size={17} /><span>Tasks due this week<strong>47</strong></span></div><div><TimerReset size={17} /><span>Average cycle time<strong>142 days</strong></span></div><div><Flag size={17} /><span>Escalations open<strong className="workflow-danger">06</strong></span></div></div>

            <section className="workflow-panel lifecycle-workflow"><div className="workflow-heading"><div><span className="section-label">ACQUISITION LIFECYCLE</span><h2>Where every project stands</h2></div><button className="workflow-button">View SLA calendar <ArrowRight size={14} /></button></div><div className="workflow-stages">{stages.map(([number, name, count, state], index) => <div className={`workflow-stage ${state}`} key={name}><div className="stage-number">{state === "done" ? <CheckCircle2 size={15} /> : number}</div><b>{name}</b><small>{count}</small>{index < stages.length - 1 && <span className="stage-connector" />}</div>)}</div></section>

            <div className="workflow-grid">
                <section className="workflow-panel task-panel"><div className="workflow-heading"><div><span className="section-label">ACTION QUEUE</span><h2>Next best actions</h2></div><span className="queue-count">06 escalated</span></div>{queue.map(([project, task, due, tone, code]) => <div className="workflow-task" key={code}><div className={`task-icon ${tone}`}>{tone === "danger" ? <Gavel size={16} /> : tone === "success" ? <ShieldCheck size={16} /> : <FileCheck2 size={16} />}</div><div><span>{code} · {project}</span><b>{task}</b><small>{due}</small></div><ArrowRight size={15} /></div>)}</section>
                <section className="workflow-panel readiness-panel"><div className="workflow-heading"><div><span className="section-label">CONTROL CHECK</span><h2>Workflow readiness</h2></div><ShieldCheck size={18} /></div><div className="readiness-score"><strong>94</strong><span>/100<br />healthy</span></div><div className="readiness-line"><span style={{ width: "94%" }} /></div><div className="readiness-list"><div><MapPinned size={14} /><span>GIS evidence linked</span><b>98%</b></div><div><FileCheck2 size={14} /><span>Documents verified</span><b>91%</b></div><div><ShieldCheck size={14} /><span>Audit coverage</span><b>100%</b></div></div></section>
            </div>
        </div>
    );
}

export default Workflow;
