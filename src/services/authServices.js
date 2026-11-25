import axios from 'axios';
import api from './api';

const baseURL = "http://localhost:8080"
function getSession() {
    const token = JSON.parse(sessionStorage.getItem('token'));

    return { token: token }
}

export async function getUser() {
    const browserData = getSession();
    try {
        const response = await api.get(
            `/users/me`,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${browserData.token}`,
                },
            }
        );

        return response.data;
    } catch (error) {
        throw Object.assign(
            new Error(error.response?.statusText || error.message),
            {
                status: error.response?.status,
            }
        );
    }
}

export async function login(authDetails) {
    try {
        const response = await api.post(
            `/auth/login`,
            authDetails,
            {
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        const data = response.data;

        if (!data || typeof data !== "object") {
            throw new Error("Login response did not contain valid JSON");
        }

        if (data.token) {
            sessionStorage.setItem("token", JSON.stringify(data.token));
        }
        return data;
    } catch (error) {
        const message =
            error.response?.data?.detail ||
            error.response?.data?.message ||
            error.response?.data?.error ||
            error.message;

        throw Object.assign(new Error(message), {
            status: error.response?.status,
        });
    }
}

export async function register(authDetails) {
    try {
        const response = await api.post(
            `/auth/signup`,
            authDetails,
            {
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        const data = response.data;
        if (!data || typeof data !== "object") {
            throw Object.assign(new Error(response.statusText), { status: response.status });
        }
        return data;
    } catch (error) {
        const message =
            error.response?.data?.detail ||
            error.response?.data?.message ||
            error.response?.data?.error ||
            error.message;

        throw Object.assign(new Error(message), {
            status: error.response?.status,
        });
    }
    // const requestOption = {
    //     method: 'POST',
    //     headers: { "content-Type": "application/json" },
    //     body: JSON.stringify(authDetails)
    // }

    // const response = await fetch('http://localhost:8080/auth/signup', requestOption);
    // if (!response.ok) {
    //     throw Object.assign(new Error(response.statusText), { status: response.status });
    // }
    // const data = await response.json();
    // return data;
}

export async function getAllFloors() {
    const browserData = getSession();
    try {
        const response = await api.get(
            `/api/v1/floor/all`,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${browserData.token}`,
                },
            }
        );

        return response.data;
    } catch (error) {
        throw Object.assign(
            new Error(error.response?.statusText || error.message),
            {
                status: error.response?.status,
            }
        );
    }

    // const browserData = getSession();
    // const requestOption = {
    //     method: 'GET',
    //     headers: { "content-Type": "application/json", Authorization: `Bearer ${browserData.token}` }
    // }

    // const response = await fetch('http://localhost:8080/api/v1/floor/all', requestOption);
    // if (!response.ok) {
    //     throw Object.assign(new Error(response.statusText), { status: response.status });
    // }
    // const data = await response.json();
    // return data;
}

export async function getParkingSlots() {
    const browserData = getSession();
    try {
        const response = await api.get(
            `/api/v1/parkingslot/all`,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${browserData.token}`,
                },
            }
        );

        return response.data;
    } catch (error) {
        throw Object.assign(
            new Error(error.response?.statusText || error.message),
            {
                status: error.response?.status,
            }
        );
    }

    // const requestOption = {
    //     method: 'GET',
    //     headers: { "content-Type": "application/json", Authorization: `Bearer ${browserData.token}` }
    // }
    // const response = await fetch('http://localhost:8080/api/v1/parkingslot/all', requestOption);
    // if (!response.ok) {
    //     throw Object.assign(new Error(response.statusText), { status: response.status });
    // }
    // const data = await response.json();
    // return data;
}

export async function getAllParkedDetails() {
    const browserData = getSession();
    try {
        const response = await api.get(
            `/api/v1/parkingslot/parked`,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${browserData.token}`,
                },
            }
        );

        return response.data;
    } catch (error) {
        throw Object.assign(
            new Error(error.response?.statusText || error.message),
            {
                status: error.response?.status,
            }
        );
    }

    // const requestOption = {
    //     method: 'GET',
    //     headers: { "content-Type": "application/json", Authorization: `Bearer ${browserData.token}` }
    // }
    // const response = await fetch('http://localhost:8080/api/v1/parkingslot/parked', requestOption);
    // if (!response.ok) {
    //     throw Object.assign(new Error(response.statusText), { status: response.status });
    // }
    // const data = await response.json();
    // return data;
}

export async function getFloorDetails(floorId) {
    const browserData = getSession();
    try {
        const response = await api.get(
            `/api/v1/parkingslot/${floorId}`,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${browserData.token}`,
                },
            }
        );

        return response.data;
    } catch (error) {
        throw Object.assign(
            new Error(error.response?.statusText || error.message),
            {
                status: error.response?.status,
            }
        );
    }
    // const requestOption = {
    //     method: 'GET',
    //     headers: { "content-Type": "application/json", Authorization: `Bearer ${browserData.token}` }
    // }
    // const response = await fetch(`http://localhost:8080/api/v1/parkingslot/${floorId}`, requestOption);
    // if (!response.ok) {
    //     throw Object.assign(new Error(response.statusText), { status: response.status });
    // }
    // const data = await response.json();
    // return data;
}

export async function addFloor(floorDetails) {
    const browserData = getSession();
    try {
        const { data } = await api.post(
            `/api/v1/floor/add`,
            floorDetails,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${browserData.token}`,
                },
            }
        );

        return data;
    } catch (error) {
        throw new Error(
            error.response?.data?.error ||
            error.response?.data?.message ||
            "Failed to add floor"
        );
    }
}

export async function addNewSlot(slotDetails) {
    const browserData = getSession();
    try {
        const { data } = await api.post(
            `/api/v1/parkingslot`,
            slotDetails,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${browserData.token}`,
                },
            }
        );

        return data;
    } catch (error) {
        throw new Error(
            error.response?.data?.error ||
            error.response?.data?.message ||
            "Failed to add slot"
        );
    }
    // const requestOption = {
    //     method: 'POST',
    //     headers: { "content-Type": "application/json", Authorization: `Bearer ${browserData.token}` },
    //     body: JSON.stringify(slotDetails)
    // }
    // const response = await fetch('http://localhost:8080/api/v1/parkingslot', requestOption);
    // if (!response.ok) {
    //     const errorData = await response.json();
    //     throw new Error(errorData.error);
    // }
    // const data = await response.json();
    // return data;
}

export async function allocateNewSlot(slotDetails) {
    const browserData = getSession();
    try {
        const { data } = await api.post(
            `/api/v1/parkingslot/allocateParking`,
            slotDetails,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${browserData.token}`,
                },
            }
        );

        return data;
    } catch (error) {
        throw new Error(
            error.response?.data?.error ||
            error.response?.data?.message ||
            "Failed to allocate"
        );
    }
    // const requestOption = {
    //     method: 'POST',
    //     headers: { "content-Type": "application/json", Authorization: `Bearer ${browserData.token}` },
    //     body: JSON.stringify(slotDetails)
    // }
    // const response = await fetch('http://localhost:8080/api/v1/parkingslot/allocateParking', requestOption);
    // if (!response.ok) {
    //     const errorData = await response.json();
    //     throw new Error(errorData.error);
    // }
    // const data = await response.json();
    // return data;
}

export async function fetchDailyReport(fromDate, toDate) {
    const browserData = getSession();
    try {
        const response = await api.get(
            `/api/v1/parkingslot/date/${fromDate}/${toDate}`,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${browserData.token}`,
                },
            }
        );

        return response.data;
    } catch (error) {
        throw Object.assign(
            new Error(error.response?.statusText || error.message),
            {
                status: error.response?.status,
            }
        );
    }

    // const requestOption = {
    //     method: 'GET',
    //     headers: { "content-Type": "application/json", Authorization: `Bearer ${browserData.token}` },
    //     // body: JSON.stringify(payloadData)
    // }
    // const response = await fetch(`http://localhost:8080/api/v1/parkingslot/date/${fromDate}/${toDate}`, requestOption);
    // if (!response.ok) {
    //     throw Object.assign(new Error(response.statusText), { status: response.status });
    // }
    // const data = await response.json();
    // return data;
}

export function formatDate(dateValue, format) {
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) {
        return '';
    }

    const pad = (value) => String(value).padStart(2, '0');

    if (format === 'ddMMM') {
        const month = date.toLocaleString('en-US', { month: 'short' });
        return `${pad(date.getDate())}-${month}`;
    }
    else if (format === 'ddMMMyyyy') {
        const month = date.toLocaleString('en-US', { month: 'short' });
        return `${pad(date.getDate())}-${month}-${date.getFullYear()}`;
    }
    else if (format = 'ddMMMyyyyHr') {
        return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}`
    } else {
        return `${pad(date.getDate())}-${pad(date.getMonth() + 1)}-${date.getFullYear()}`
    }
}

export async function checkout(transactionId) {
    const browserData = getSession();
    try {
        const response = await api.put(
            `/api/v1/parkingslot/${transactionId}`,null,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${browserData.token}`,
                },
            }
        );

        return response.data;
    } catch (error) {
        throw Object.assign(
            new Error(error.response?.statusText || error.message),
            {
                status: error.response?.status,
            }
        );
    }

    // const requestOption = {
    //     method: 'PUT',
    //     headers: { "content-Type": "application/json", Authorization: `Bearer ${browserData.token}` }
    // }
    // const response = await fetch(`http://localhost:8080/api/v1/parkingslot/${transactionId}`, requestOption);
    // if (!response.ok) {
    //     const errorData = await response.json();
    //     throw new Error(errorData.error);
    // }
    // const data = await response.json();
    // return data;
}

export async function payment(id, mode) {
    const browserData = getSession();

    try {
        const { data } = await api.post(
            `/api/v1/parkingslot/${id}/payment?paymentMode=${mode}`, null,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${browserData.token}`,
                },
            }
        );

        return data;
    } catch (error) {
        throw new Error(
            error.response?.data?.error ||
            error.response?.data?.message ||
            "Failed to allocate"
        );
    }

    // const requestOption = {
    //     method: 'POST',
    //     headers: { "content-Type": "application/json", Authorization: `Bearer ${browserData.token}` }
    // }
    // const response = await fetch(`http://localhost:8080/api/v1/parkingslot/${id}/payment?paymentMode=${mode}`, requestOption);
    // if (!response.ok) {
    //     const errorData = await response.json();
    //     throw new Error(errorData.error);
    // }
    // const data = await response.json();
    // return data;
}


export function logout() {
    sessionStorage.removeItem("token");
}
