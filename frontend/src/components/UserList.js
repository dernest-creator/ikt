// import React, { useState, useEffect } from 'react';
// import { userAPI } from '../api';

// function UserList() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const loadUsers = async () => {
//     try {
//       setLoading(true);
//       const response = await userAPI.getUsers();
//       setUsers(response.data);
//     } catch (error) {
//       console.error('Ошибка загрузки:', error);
//       alert('Ошибка загрузки пользователей');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadUsers();
//   }, []);

//   if (loading) return <div>Загрузка...</div>;

//   return (
//     <div>
//       <h2>Пользователи</h2>
//       <button onClick={loadUsers}>Обновить</button>
//       {users.map(user => (
//         <div key={user.id} style={{border: '1px solid #ccc', margin: '10px', padding: '10px'}}>
//           <strong>{user.name}</strong> - {user.email}
//         </div>
//       ))}
//     </div>
//   );
// }

// export default UserList;