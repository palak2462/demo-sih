from fastapi import APIRouter

router = APIRouter()


@router.get("/")
def get_parcels():

    return {
        "success": True,
        "message": "Parcel API is working",
        "data": []
    }


@router.get("/{parcel_id}")
def get_parcel(parcel_id: int):

    return {
        "success": True,
        "parcel_id": parcel_id
    }


@router.post("/")
def create_parcel(parcel: dict):

    return {
        "success": True,
        "message": "Parcel created successfully",
        "data": parcel
    }