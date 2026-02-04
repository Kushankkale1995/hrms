import re

def validate_employee_id(employee_id: str) -> bool:
    """Simple validation: 3-50 chars, alnum, hyphen or underscore."""
    return bool(re.match(r'^[A-Za-z0-9_-]{3,50}$', employee_id))


def validate_status(status: str) -> bool:
    return status.lower() in {"present", "absent"}
