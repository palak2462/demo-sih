import { Layers3, Map, MapPinned, Search, SlidersHorizontal, Sparkles } from "lucide-react";

const layers = [
    ["Acquisition parcels", "acquisition"],
    ["Project boundaries", "project"],
    ["Roads & railways", "transport"],
    ["Villages & utilities", "village"],
];

function GISMap() {
    return (
        <div className="gis-page">
            <div className="gis-hero">
                <div>
                    <span className="section-label">LAYER 2 / GEOSPATIAL INTELLIGENCE</span>
                    <h1>See the land<br /><em>behind every decision.</em></h1>
                    <p>Aquismart Geospatial Intelligence brings parcels, projects and spatial risk into one living map.</p>
                </div>
                <div className="gis-hero-mark"><Map size={31} /><span>GIS<br />INTELLIGENCE</span></div>
            </div>
            <div className="gis-toolbar">
                <div className="gis-search"><Search size={15} /><span>Search parcel, village or project</span></div>
                <button><Layers3 size={15} /> Layers</button>
                <button><SlidersHorizontal size={15} /> Filters</button>
                <span className="gis-sync"><span /> Data sync ready</span>
            </div>
            <div className="gis-stats">
                <div><span>Mapped parcels</span><strong>11,832</strong><small>Across 18 districts</small></div>
                <div><span>Spatial coverage</span><strong>24,860 Ha</strong><small>97.2% data quality</small></div>
                <div><span>Conflicts detected</span><strong className="gis-danger">3</strong><small>Require review</small></div>
                <div><span>Active layers</span><strong>08</strong><small>Of 12 available</small></div>
            </div>
            <div className="gis-workspace">
                <section className="gis-map-card">
                    <div className="gis-map-header"><div><span className="section-label">NATIONAL PARCEL VIEW</span><h2>GIS Map Coming Soon</h2></div><span className="gis-preview-badge"><Sparkles size={12} /> Preview mode</span></div>
                    <div className="gis-canvas">
                        <div className="gis-grid-lines" /><div className="gis-water gis-water-one" /><div className="gis-water gis-water-two" /><div className="gis-road gis-road-one" /><div className="gis-road gis-road-two" />
                        <div className="gis-boundary gis-boundary-one"><span>ACQ-DEL-024</span></div><div className="gis-boundary gis-boundary-two"><span>ACQ-UP-018</span></div><div className="gis-boundary gis-boundary-three"><span>ACQ-MRT-009</span></div>
                        <div className="gis-map-pin pin-one"><MapPinned size={14} /></div><div className="gis-map-pin pin-two"><MapPinned size={14} /></div>
                        <div className="gis-center-message"><Map size={23} /><strong>GIS Map Coming Soon</strong><span>Interactive parcel intelligence is being prepared for national rollout.</span></div><div className="gis-scale">N <i /> 10 km</div>
                    </div>
                    <div className="gis-legend"><span><i className="legend-available" /> Available</span><span><i className="legend-acquisition" /> Under acquisition</span><span><i className="legend-acquired" /> Acquired</span><span><i className="legend-disputed" /> Disputed</span><span><i className="legend-government" /> Government land</span></div>
                </section>
                <aside className="gis-side-panel">
                    <div className="gis-side-heading"><div><span className="section-label">MAP LAYERS</span><h2>Build your view</h2></div><Layers3 size={18} /></div>
                    <div className="gis-layer-list">{layers.map(([name, tone], index) => <label key={name}><input type="checkbox" defaultChecked={index < 2} /><span className={`layer-swatch ${tone}`} /><b>{name}</b><small>{index < 2 ? "Visible" : "Hidden"}</small></label>)}</div>
                    <div className="gis-coming-note"><Sparkles size={16} /><div><b>Spatial intelligence is next</b><p>Explore cadastral maps, project corridors, nearby villages, utilities and AI conflict zones in the full release.</p></div></div>
                </aside>
            </div>
        </div>
    );
}

export default GISMap;
