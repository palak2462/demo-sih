import {
    AlertTriangle,
    ArrowUpRight,
    CheckCircle2,
    ChevronRight,
    CircleDashed,
    FileText,
    LockKeyhole,
    Map,
    MapPinned,
    Sprout,
} from "lucide-react";

const documents = [
    ["Record of Rights", "Verified", "verified"],
    ["Mutation document", "Under verification", "review"],
    ["Encumbrance certificate", "Document missing", "missing"],
    ["Compensation record", "Verified", "verified"],
];

const lifecycle = ["Identified", "Under Survey", "Notification Issued", "Objection Period", "Award Determination", "Compensation", "Possession", "Acquisition Completed"];

function Parcels() {
    return (
        <div className="parcel-page">
            <div className="parcel-hero">
                <div>
                    <span className="section-label">PARCEL INTELLIGENCE / LIVE RECORD</span>
                    <h1>Parcel at a glance.<br /><em>Every fact in context.</em></h1>
                    <p>Search, verify and move this land record through the acquisition lifecycle with one trusted view.</p>
                </div>
                <div className="parcel-identity"><span>PARCEL ID</span><strong>UP-GZB-004281</strong><small>Last verified 24 Aug 2026, 10:42</small></div>
            </div>

            <div className="parcel-toolbar"><div className="parcel-breadcrumb"><MapPinned size={15} /> Ghaziabad / Dadri / Khera village <ChevronRight size={14} /> <b>Khasra 184/2</b></div><button className="parcel-action"><Map size={15} /> Open GIS layers</button></div>

            <div className="parcel-layout">
                <main>
                    <section className="parcel-panel parcel-facts">
                        <div className="parcel-panel-heading"><div><span className="section-label">01 / BASIC INFORMATION</span><h2>Land record</h2></div><span className="record-badge"><CheckCircle2 size={13} /> Verified record</span></div>
                        <div className="facts-grid"><div><span>Khasra / survey number</span><b>184/2</b></div><div><span>Area / land size</span><b>2.84 Ha</b></div><div><span>Land type</span><b>Agricultural</b></div><div><span>Current land use</span><b>Multi-crop farming</b></div><div><span>State</span><b>Uttar Pradesh</b></div><div><span>District / tehsil</span><b>Ghaziabad / Dadri</b></div><div><span>Village</span><b>Khera</b></div><div><span>GIS coordinates</span><b>28.5684° N, 77.5981° E</b></div></div>
                    </section>

                    <section className="parcel-panel lifecycle-panel">
                        <div className="parcel-panel-heading"><div><span className="section-label">02 / LEGAL & ACQUISITION STATUS</span><h2>Acquisition journey</h2></div><span className="case-id">Case LA-2026-00984</span></div>
                        <div className="lifecycle-line">{lifecycle.map((step, index) => <div className={index < 3 ? "done" : index === 3 ? "current" : ""} key={step}><span>{index < 3 ? <CheckCircle2 size={14} /> : index === 3 ? <CircleDashed size={14} /> : index + 1}</span><small>{step}</small></div>)}</div>
                        <div className="legal-grid"><div><span>Project ID</span><b>ACQ-DEL-024</b></div><div><span>Notification</span><b>UP/LA/2026/1842</b></div><div><span>Notification date</span><b>18 Mar 2026</b></div><div><span>Objection status</span><b className="amber-text">2 pending</b></div><div><span>Hearing status</span><b>Scheduled · 04 Sep</b></div><div><span>Court-case status</span><b className="green-text">No active case</b></div></div>
                    </section>

                    <section className="parcel-panel compensation-panel"><div className="parcel-panel-heading"><div><span className="section-label">03 / AI-ASSISTED VALUATION</span><h2>Compensation estimate</h2></div><span className="ai-tag">AI reviewed · 92% confidence</span></div><div className="valuation-grid"><div><span>Market / reference value</span><b>₹18,50,000</b></div><div><span>Circle / guideline rate</span><b>₹6,50,000</b></div><div><span>Estimated land value</span><b>₹18,50,000</b></div><div><span>Crop + structure value</span><b>₹3,70,000</b></div></div><div className="valuation-total"><span>Estimated compensation</span><strong>₹22,20,000</strong><div><small>Paid ₹15,00,000</small><small>Pending <b>₹7,20,000</b></small></div></div></section>

                    <section className="parcel-panel agriculture-panel"><div className="parcel-panel-heading"><div><span className="section-label">04 / LAND & AGRICULTURE</span><h2>What is on this parcel?</h2></div><Sprout size={20} className="green-icon" /></div><div className="agri-grid"><div><span>Primary crop</span><b>Wheat · Kharif rice</b></div><div><span>Irrigation</span><b>Tube well available</b></div><div><span>Soil type</span><b>Alluvial loam</b></div><div><span>Crops per year</span><b>2 cycles</b></div><div><span>Estimated yield</span><b>4.2 tonnes / Ha</b></div><div><span>Assets mapped</span><b>12 trees · 1 well · 1 shed</b></div></div></section>
                </main>

                <aside>
                    <section className="map-preview"><div className="map-label"><Map size={15} /> GIS PARCEL VIEW <span>Live</span></div><div className="map-canvas"><div className="road road-one" /><div className="road road-two" /><div className="river" /><div className="parcel-shape"><span>184/2</span></div><div className="map-pin"><MapPinned size={17} /></div><small>Satellite + cadastral</small></div><div className="map-legend"><span><i className="available" /> Available</span><span><i className="acquiring" /> Under acquisition</span><span><i className="disputed" /> Disputed</span></div></section>
                    <section className="parcel-panel ownership-panel"><div className="parcel-panel-heading"><div><span className="section-label">05 / OWNERSHIP</span><h2>Access controlled</h2></div><LockKeyhole size={17} /></div><div className="protected-data"><LockKeyhole size={16} /><div><b>Protected personal information</b><p>Owner names and contact details are visible to authorized officers only.</p></div></div><div className="owner-facts"><span>Ownership status <b>Joint ownership</b></span><span>Co-owners <b>3 registered</b></span><span>Mutation status <b className="amber-text">In review</b></span><span>Ownership history <b>4 records</b></span></div></section>
                    <section className="parcel-panel documents-panel"><div className="parcel-panel-heading"><div><span className="section-label">06 / DOCUMENTS</span><h2>Evidence locker</h2></div><FileText size={17} /></div>{documents.map(([name, status, tone]) => <div className="document-row" key={name}><FileText size={15} /><div><b>{name}</b><small className={tone}>{status}</small></div><ArrowUpRight size={14} /></div>)}<button className="document-button">View document history <ArrowUpRight size={14} /></button></section>
                    <section className="parcel-alert"><AlertTriangle size={17} /><div><b>Action required</b><p>Resolve 2 objections before the award review milestone.</p></div></section>
                </aside>
            </div>
        </div>
    );
}

export default Parcels;
