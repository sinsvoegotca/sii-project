import {DecisionResult } from "./types";

export interface UserRequest {
    max_price: number;
    min_internet: number;
    min_minutes: number;
}

export async function getDecision(data: UserRequest): Promise<DecisionResult[]> {
    const response = await fetch("http://localhost:8000/decision", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    return response.json();
}
