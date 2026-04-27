import { Link, useLocation, useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { useAuthStore } from '../store';
import type { LoginRequest } from '../types';
import { login } from '../services';
import { useState } from 'react';
import { loginSchema, type LoginFormValues } from '../schema/auth.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import type { AxiosError } from 'axios';

import '../styles/auth.css';

const LoginPage = () => {
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState<string | null>(null);

  const from =
    (location.state as { from?: Location })?.from?.pathname ?? '/products';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setServerError(null);
    try {
      const response = await login(data as LoginRequest);
      setAuth(response.data.token, {
        uuid: response.data.uuid,
        name: response.data.name,
        lastname: response.data.lastname,
        email: response.data.email,
        role: response.data.role,
        address: response.data.address,
        birthdate: new Date(response.data.birthdate),
        phone: response.data.phone,
      });
      navigate(from, { replace: true });
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message: string }>;
      setServerError(
        axiosError.response?.data?.message || 'Error al iniciar sesión',
      );
    }
  };

  return (
    <div className='auth-page'>
      <div className='auth-card'>
        <h1 className='auth-card__title'>Iniciar sesión</h1>

        {serverError && <p className='auth-card__error'>{serverError}</p>}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className='auth-form'
          noValidate
        >
          <div className='form-group'>
            <label htmlFor='email'>Email</label>
            <input
              id='email'
              type='email'
              placeholder='tu@email.com'
              autoComplete='email'
              className={errors.email ? 'input--error' : ''}
              {...register('email')}
            />
            {errors.email && (
              <span className='field-error'>{errors.email.message}</span>
            )}
          </div>

          <div className='form-group'>
            <label htmlFor='password'>Contraseña</label>
            <input
              id='password'
              type='password'
              placeholder='••••••••'
              autoComplete='current-password'
              className={errors.password ? 'input--error' : ''}
              {...register('password')}
            />
            {errors.password && (
              <span className='field-error'>{errors.password.message}</span>
            )}
          </div>

          <button
            type='submit'
            className='btn btn--primary btn--full'
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>

        <p className='auth-card__footer'>
          ¿No tienes cuenta? <Link to='/register'>Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
};
export default LoginPage;
