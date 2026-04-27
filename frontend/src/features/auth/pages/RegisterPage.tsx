import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router';
import { registerSchema, type RegisterFormValues } from '../schema/auth.schema';
import { useAuthStore } from '../store';
import { registerUser } from '../services';
import type { RegisterRequest } from '../types';
import type { AxiosError } from 'axios';

const RegisterPage = () => {
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setServerError(null);
    try {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { birthdate, confirmPassword, ...payload } = data;
      const response = await registerUser({
        ...payload,
        role: 'USER',
        birthdate: new Date(birthdate),
      } as RegisterRequest);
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
      navigate('/login', { replace: true });
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message: string }>;
      setServerError(
        axiosError.response?.data?.message ?? 'Error al registrarse',
      );
    }
  };

  return (
    <div className='auth-page'>
      <div className='auth-card'>
        <h1 className='auth-card__title'>Crear cuenta</h1>

        {serverError && <p className='auth-card__error'>{serverError}</p>}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className='auth-form'
          noValidate
        >
          {/* Datos personales */}
          <div className='form-section'>
            <span className='form-section__label'>Datos personales</span>

            <div className='form-row'>
              <div className='form-group'>
                <label htmlFor='name'>Nombre</label>
                <input
                  id='name'
                  type='text'
                  placeholder='Juan'
                  autoComplete='given-name'
                  className={errors.name ? 'input--error' : ''}
                  {...register('name')}
                />
                {errors.name && (
                  <span className='field-error'>{errors.name.message}</span>
                )}
              </div>

              <div className='form-group'>
                <label htmlFor='lastname'>Apellido</label>
                <input
                  id='lastname'
                  type='text'
                  placeholder='Pérez'
                  autoComplete='family-name'
                  className={errors.lastname ? 'input--error' : ''}
                  {...register('lastname')}
                />
                {errors.lastname && (
                  <span className='field-error'>{errors.lastname.message}</span>
                )}
              </div>

              <div className='form-group'>
                <label htmlFor='address'>Dirección de envío</label>
                <input
                  id='address'
                  type='text'
                  placeholder='Calle Falsa 123'
                  autoComplete='street-address'
                  className={errors.address ? 'input--error' : ''}
                  {...register('address')}
                />
                {errors.address && (
                  <span className='field-error'>{errors.address.message}</span>
                )}
              </div>

              <div className='form-group'>
                <label htmlFor='birthdate'>Fecha de nacimiento</label>
                <input
                  id='birthdate'
                  type='date'
                  autoComplete='bday'
                  className={errors.birthdate ? 'input--error' : ''}
                  {...register('birthdate')}
                />
                {errors.birthdate && (
                  <span className='field-error'>
                    {errors.birthdate.message}
                  </span>
                )}
              </div>

              <div className='form-group'>
                <label htmlFor='phone'>Teléfono</label>
                <input
                  id='phone'
                  type='tel'
                  placeholder='555-1234'
                  autoComplete='tel'
                  className={errors.phone ? 'input--error' : ''}
                  {...register('phone')}
                />
                {errors.phone && (
                  <span className='field-error'>{errors.phone.message}</span>
                )}
              </div>
            </div>
          </div>

          {/* Cuenta */}
          <div className='form-section'>
            <span className='form-section__label'>Cuenta</span>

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
                autoComplete='new-password'
                className={errors.password ? 'input--error' : ''}
                {...register('password')}
              />
              {errors.password && (
                <span className='field-error'>{errors.password.message}</span>
              )}
            </div>

            <div className='form-group'>
              <label htmlFor='confirmPassword'>Confirmar contraseña</label>
              <input
                id='confirmPassword'
                type='password'
                placeholder='••••••••'
                autoComplete='new-password'
                className={errors.confirmPassword ? 'input--error' : ''}
                {...register('confirmPassword')}
              />
              {errors.confirmPassword && (
                <span className='field-error'>
                  {errors.confirmPassword.message}
                </span>
              )}
            </div>
          </div>

          <button
            type='submit'
            className='btn btn--primary btn--full'
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>
        </form>

        <p className='auth-card__footer'>
          ¿Ya tienes cuenta? <Link to='/login'>Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
};
export default RegisterPage;
