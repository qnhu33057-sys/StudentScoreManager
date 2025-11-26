document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    if(data.token){
        localStorage.setItem('token', data.token);
        if(data.role === 'admin') window.location = 'admin.html';
        else if(data.role === 'teacher') window.location = 'teacher.html';
        else window.location = 'student.html';
    } else alert(data.error);
});