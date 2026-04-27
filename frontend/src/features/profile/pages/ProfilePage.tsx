import { useAuthStore } from '~/features/auth/store';
import '../styles/profile.css';
import { dateFormat } from '~/features/shared/utils';

const ProfilePage = () => {
  const { user } = useAuthStore();

  if (!user) return null;

  const formattedBirthdate = dateFormat(user.birthdate);

  return (
    <div className='profile-page'>
      <h1 className='profile-page__title'>Mi perfil</h1>

      <div className='profile-card'>
        <div className='profile-card__avatar'>
          {user.name.charAt(0).toUpperCase()}
        </div>

        <div className='profile-card__info'>
          <div className='profile-field'>
            <span className='profile-field__label'>Nombre</span>
            <span className='profile-field__value'>{user.name}</span>
          </div>

          <div className='profile-field'>
            <span className='profile-field__label'>Apellido</span>
            <span className='profile-field__value'>{user.lastname}</span>
          </div>

          <div className='profile-field'>
            <span className='profile-field__label'>Direccion de envio</span>
            <span className='profile-field__value'>{user.address}</span>
          </div>

          <div className='profile-field'>
            <span className='profile-field__label'>Fecha de nacimiento</span>
            <span className='profile-field__value'>{formattedBirthdate}</span>
          </div>

          <div className='profile-field'>
            <span className='profile-field__label'>Telefono</span>
            <span className='profile-field__value'>{user.phone}</span>
          </div>

          <div className='profile-field'>
            <span className='profile-field__label'>Email</span>
            <span className='profile-field__value'>{user.email}</span>
          </div>

          
        </div>
      </div>
    </div>
  );
};
export default ProfilePage;
