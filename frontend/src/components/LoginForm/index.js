import React, { useState } from 'react';
import '../../css/pages/LoginForm/loginForm.css';
import { useNavigate } from 'react-router-dom';


function LoginForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate(-1);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newError = {};
    if (!formData.email) newError.email = 'Требуется электронная почта';
    if (!formData.password) newError.password = 'Требуется пароль';
    setErrors(newError);

    if (Object.keys(newError).length > 0) return;

    try {
      const res = await fetch('http://127.0.0.1:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('token', data.access_token);
        setSubmitted(true);
        navigate('/');
      } else {
        setMessage(data.message || 'Ошибка входа');
      }
    } catch (err) {
      setMessage('Ошибка сервера');
      console.error(err);
    }
  };

  return (
    <div className='loginForm'>
      <button onClick={handleBackClick} className='buttonStyle'>Назад</button>
      <h2 className='title'>Вход в учетную запись</h2>

      {submitted ? (
        <p className='successMessage'>Вход в систему успешно выполнен!</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className='formGroup'>
            <label className='label'>Адрес электронной почты</label>
            <input
              type='email'
              name='email'
              value={formData.email}
              onChange={handleChange}
              className='input'
            />
            {errors.email && <p className='error'>{errors.email}</p>}
          </div>

          <div className='formGroup'>
            <label className='label'>Пароль</label>
            <input
              type='password'
              name='password'
              value={formData.password}
              onChange={handleChange}
              className='input'
            />
            {errors.password && <p className='error'>{errors.password}</p>}
          </div>

          <button type='submit' className='submitButton'>Войти в систему</button>
          {message && <p className='error'>{message}</p>}
        </form>
      )}
    </div>
  );
}

export default LoginForm;