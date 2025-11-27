document.addEventListener('DOMContentLoaded', async () => {
    const res = await fetch('/session');
    const data = await res.json();

    if (!data.logged) {
        window.location.href = 'index.html';
        return;
    }

    document.getElementById('welcome').textContent = `Hola, ${data.user}!`;

    document.getElementById('logoutBtn').addEventListener('click', async () => {
        const res = await fetch('/logout');
        const data = await res.json();
        alert(data.message);
        window.location.href = 'index.html';
    });
});