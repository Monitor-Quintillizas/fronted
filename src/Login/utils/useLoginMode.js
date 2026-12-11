import { useState } from 'react';

export const useLoginMode = (initialMode = 'login') => {
  const [mode, setMode] = useState(initialMode);

  const switchToLogin = () => setMode('login');
  const switchToRegister = () => setMode('register');
  const switchToRecover = () => setMode('recover');

  return {
    mode,
    setMode,
    switchToLogin,
    switchToRegister,
    switchToRecover
  };
};
