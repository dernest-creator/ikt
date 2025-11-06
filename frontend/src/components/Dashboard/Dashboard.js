import React from 'react';

function Dashboard() {
    const token = localStorage.getItem('token');

    return (
        <div>
            <h2>Добро пожаловать в панель управления</h2>
            <p>Ваш токен: {token}</p>

            {token ? (
                <p>Пожалуйста, войдите в систему, чтобы получить доступ к панели управления.</p>
            ) : ( null
            )}
        </div>
    );
}

export default Dashboard;