function login(email, password) {
    if(email && password) {
        localStorage.setItem('user_session', JSON.stringify({ email, name: 'Reader' }));
        location.href = 'index.html';
    }
}

function checkSession() {
    return localStorage.getItem('user_session') !== null;
}