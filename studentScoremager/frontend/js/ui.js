// Render bảng điểm
function renderScores(tbodySelector, scores, role='teacher'){
    const tbody = document.querySelector(tbodySelector);
    tbody.innerHTML = '';
    scores.forEach(s => {
        let actions = '';
        if(role === 'teacher'){
            actions = `<button onclick="onEditScore('${s._id}','${s.subject}',${s.score})">Edit</button>
                       <button onclick="onDeleteScore('${s._id}')">Delete</button>`;
        } else if(role === 'admin'){
            actions = `<button onclick="onDeleteScore('${s._id}')">Delete</button>`;
        }

        tbody.innerHTML += `<tr>
            <td>${s.studentId.fullname}</td>
            ${role !== 'student' ? `<td>${s.teacherId ? s.teacherId.fullname : ''}</td>` : ''}
            <td>${s.subject}</td>
            <td>${s.score}</td>
            <td>${actions}</td>
        </tr>`;
    });
}

// Render bảng users (admin)
function renderUsers(tbodySelector, users){
    const tbody = document.querySelector(tbodySelector);
    tbody.innerHTML = '';
    users.forEach(u => {
        tbody.innerHTML += `<tr>
            <td>${u.username}</td>
            <td>${u.fullname}</td>
            <td>${u.email}</td>
            <td>${u.role}</td>
            <td><button onclick="onDeleteUser('${u._id}')">Delete</button></td>
        </tr>`;
    });
}

// Render dashboard thống kê
function renderDashboard(totalUsers, avgScore){
    document.getElementById('totalUsers').innerText = totalUsers;
    document.getElementById('avgScore').innerText = avgScore;
}