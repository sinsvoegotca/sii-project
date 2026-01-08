from pydantic import BaseModel

class UserRequest(BaseModel):
    max_price: int
    min_internet: int
    min_minutes: int
