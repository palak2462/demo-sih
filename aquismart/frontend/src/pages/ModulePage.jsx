import { ArrowUpRight, CheckCircle2, CircleDashed } from "lucide-react";

function ModulePage({ title, description }) {
    return (
        <div className="module-page">
            <div className="module-header">
                <div>
                    <span className="section-label">ACQUISMART WORKSPACE</span>
                    <h1>{title}</h1>
                    <p>{description}</p>
                </div>
                <button className="primary-button">
                    Open workspace <ArrowUpRight size={16} />
                </button>
            </div>

            <div className="module-summary-grid">
                <div className="module-panel">
                    <span className="section-label">MODULE STATUS</span>
                    <h2>Ready for your data</h2>
                    <p>Connect this workspace to live acquisition records to begin tracking activity.</p>
                </div>
                <div className="module-panel module-checklist">
                    <div><CheckCircle2 size={18} /><span>Workspace configured</span></div>
                    <div><CircleDashed size={18} /><span>Awaiting live records</span></div>
                    <div><CircleDashed size={18} /><span>Next review pending</span></div>
                </div>
            </div>
        </div>
    );
}

export default ModulePage;