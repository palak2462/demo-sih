def calculate_risk(
    objections,
    pending_documents,
    survey_pending,
    approval_delay,
    parcel_conflicts
):

    score = 0


    score += objections * 2

    score += pending_documents * 1.5

    score += survey_pending * 2

    score += approval_delay * 2

    score += parcel_conflicts * 5


    score = min(score, 100)


    if score <= 30:

        level = "LOW"

    elif score <= 60:

        level = "MEDIUM"

    elif score <= 80:

        level = "HIGH"

    else:

        level = "CRITICAL"


    return {
        "score": round(score, 2),
        "level": level
    }