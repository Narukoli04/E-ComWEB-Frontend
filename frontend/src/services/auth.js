export const getToken = () => localStorage.getItem('token');

export const getUserInfo = () => {
  const email = localStorage.getItem('email');
  const name = localStorage.getItem('name');
  return { email, name };
};

export const setAuthData = (token, email, name) => {
  localStorage.setItem('token', token);
  localStorage.setItem('email', email);
  localStorage.setItem('name', name);
};

export const clearAuthData = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('email');
  localStorage.removeItem('name');
};

export const isAuthenticated = () => {
  return !!getToken();
};
