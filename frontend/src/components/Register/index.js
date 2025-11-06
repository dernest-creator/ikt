import React, { useState } from 'react';
import '../../css/pages/RegistrationForm/registration.css';
import { useNavigate } from 'react-router-dom';

function Registration() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState('');

  const handleBackClick = () => {
    navigate(-1);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.username.trim()) {
      errors.username = 'Имя пользователя обязательно';
    }
    if (!formData.email.trim()) {
      errors.email = 'Требуется электронная почта';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Электронный адрес недействителен';
    }
    if (!formData.password) {
      errors.password = 'Требуется пароль';
    } else if (formData.password.length < 6) {
      errors.password = 'Пароль должен содержать не менее 6 символов';
    }
    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Пароли не совпадают';
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      const res = await fetch('http://127.0.0.1:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setSubmitted(true);
        setMessage('Регистрация прошла успешно!');
        setTimeout(() => navigate('/'), 2000);
      } else {
        setMessage(data.message || 'Ошибка при регистрации');
      }
    } catch (err) {
      setMessage('Ошибка соединения с сервером');
      console.error(err);
    }
  };

  return (
    <div className='registrationForm'>
      <button onClick={handleBackClick} className='buttonStyle'>
        Назад
      </button>

      <h2 className='title'>Регистрация</h2>

      {submitted ? (
        <p className='successMessage'>{message}</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className='formGroup'>
            <label className='label'>Имя пользователя</label>
            <input
              type='text'
              name='username'
              value={formData.username}
              onChange={handleChange}
              className='input'
            />
            {errors.username && <p className='error'>{errors.username}</p>}
          </div>

          <div className='formGroup'>
            <label className='label'>Электронная почта</label>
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

          <div className='formGroup'>
            <label className='label'>Подтвердите пароль</label>
            <input
              type='password'
              name='confirmPassword'
              value={formData.confirmPassword}
              onChange={handleChange}
              className='input'
            />
            {errors.confirmPassword && (
              <p className='error'>{errors.confirmPassword}</p>
            )}
          </div>

          <button type='submit' className='submitButton'>
            Зарегистрироваться
          </button>

          {message && <p className='error'>{message}</p>}
        </form>
      )}
    </div>
  );
}

export default Registration;