import { useAuthStore } from '~/features/auth/store';
import './navbar.css';
import { useCartStore } from '~/features/cart/store/cartStore';
import { Link, NavLink, useNavigate } from 'react-router';
import { useState } from 'react';

const Navbar = () => {
  const { user, token, logout } = useAuthStore();
  const itemCount = useCartStore((s) => s.itemCount());
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const closeMenu = () => setMenuOpen(false);

  const isAdmin = user?.role === 'ADMIN';
  const isUser = user?.role === 'USER';

  return (
    <nav className='navbar'>
      <Link to='/products' className='navbar__brand' onClick={closeMenu}>
        CoffeeShop
      </Link>

      <button
        className='navbar__hamburger'
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label='Toggle menu'
      >
        <span />
        <span />
        <span />
      </button>

      {/* Links */}
      <div className={`navbar__menu ${menuOpen ? 'navbar__menu--open' : ''}`}>
        <div className='navbar__links'>
          {!isAdmin && (
            <NavLink to='/products' onClick={closeMenu}>
              Productos
            </NavLink>
          )}

          {isUser && (
            <NavLink to='/orders' onClick={closeMenu}>
              Mis pedidos
            </NavLink>
          )}

          {isAdmin && (
            <>
              <NavLink to='/admin/users' onClick={closeMenu}>
                Usuarios
              </NavLink>
              <NavLink to='/admin/products' onClick={closeMenu}>
                Productos
              </NavLink>
              <NavLink to='/admin/orders' onClick={closeMenu}>
                Órdenes
              </NavLink>
            </>
          )}
        </div>

        <div className='navbar__actions'>
          {!isAdmin && (
            <Link to='/cart' className='navbar__cart' onClick={closeMenu}>
              <CartIcon />
              {itemCount > 0 && (
                <span className='navbar__badge'>{itemCount}</span>
              )}
            </Link>
          )}

          {!token && (
            <>
              <NavLink
                to='/login'
                onClick={closeMenu}
                className='btn btn--ghost'
              >
                Iniciar sesión
              </NavLink>
              <NavLink
                to='/register'
                onClick={closeMenu}
                className='btn btn--primary'
              >
                Registrarse
              </NavLink>
            </>
          )}

          {token && (
            <div className='navbar__user'>
              {isUser && (
                <NavLink
                  to='/profile'
                  onClick={closeMenu}
                  className='navbar__user-name'
                >
                  {user.name}
                </NavLink>
              )}
              {isAdmin && (
                <span className='navbar__user-name'>{user?.name}</span>
              )}
              <button onClick={handleLogout} className='btn btn--ghost'>
                Salir
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;

const CartIcon = () => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width='22'
    height='22'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='2'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    <circle cx='9' cy='21' r='1' />
    <circle cx='20' cy='21' r='1' />
    <path d='M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6' />
  </svg>
);
