function Approvals() {
    return (
        <div style={{ padding: "30px" }}>
            <h1>Approval Workflow</h1>

            <p>
                Track and manage land acquisition
                approvals.
            </p>

            <div
                style={{
                    marginTop: "25px",
                    padding: "25px",
                    background: "white",
                    borderRadius: "12px"
                }}
            >
                <h2>Pending Approvals</h2>

                <p>🟡 Project Proposal — Pending</p>
                <p>🟡 Survey Verification — Pending</p>
                <p>🟢 Land Notification — Approved</p>
                <p>🟡 Compensation Award — Pending</p>
            </div>
        </div>
    );
}

export default Approvals;