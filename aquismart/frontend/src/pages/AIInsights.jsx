// import { useState } from "react";
// import API from "../services/api";

// const response = await API.get("/projects");

// console.log(response.data);
import { useState } from "react";

import API from "../services/api";


function AIInsights() {

    const [result, setResult] = useState(null);


    const analyzeProject = async () => {

        const response = await API.post(
            "/ai/risk",
            {
                objections: 14,

                pending_documents: 27,

                survey_pending: 8,

                approval_delay: 6,

                parcel_conflicts: 3
            }
        );


        setResult(
            response.data.prediction
        );

    };


    return (

        <div>

            <h1>
                AI Decision Support
            </h1>


            <button
                onClick={analyzeProject}
            >
                Analyze Project
            </button>


            {result && (

                <div>

                    <h2>
                        Risk Score
                    </h2>

                    <h3>
                        {result.score}/100
                    </h3>

                    <p>
                        Risk Level:
                        {result.level}
                    </p>

                </div>

            )}

        </div>

    );

}


export default AIInsights;