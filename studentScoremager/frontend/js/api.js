const API_URL = 'http://localhost:5000/api';
const token = localStorage.getItem('token');

async function apiGet(endpoint){
    const res = await fetch(`${API_URL}${endpoint}`, {
        headers: { 'Authorization': 'Bearer ' + token }
    });
    return await res.json();
}

async function apiPost(endpoint, data){
    const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 
            'Content-Type':'application/json',
            'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify(data)
    });
    return await res.json();
}

async function apiPut(endpoint, data){
    const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'PUT',
        headers: { 
            'Content-Type':'application/json',
            'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify(data)
    });
    return await res.json();
}

async function apiDelete(endpoint){
    const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'DELETE',
        headers: { 'Authorization': 'Bearer ' + token }
    });
    return await res.json();
}