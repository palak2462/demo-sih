# from fastapi import APIRouter

# router = APIRouter()


# @router.get("/")
# def ai_status():

#     return {
#         "success": True,
#         "message": "Aquismart AI service is running"
#     }
from fastapi import APIRouter

from app.ai.risk import calculate_risk


router = APIRouter()


@router.post("/risk")


def project_risk(data: dict):

    result = calculate_risk(

        objections=data.get(
            "objections",
            0
        ),

        pending_documents=data.get(
            "pending_documents",
            0
        ),

        survey_pending=data.get(
            "survey_pending",
            0
        ),

        approval_delay=data.get(
            "approval_delay",
            0
        ),

        parcel_conflicts=data.get(
            "parcel_conflicts",
            0
        )

    )


    return {

        "success": True,

        "prediction": result

    }