import React from 'react';
import { useLoginMode } from '../utils/useLoginMode';
import { useLogin } from '../utils/useLogin';
import { useRegister } from '../utils/useRegister';
import LoginHeader from '../components/LoginHeader';
import LoginFooter from '../components/LoginFooter';
import ModeSelector from '../components/ModeSelector';
import FormMessage from '../components/FormMessage';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';
import styles from '../styles/Login.module.css';

export default function LoginContainer() {
  const { mode, setMode } = useLoginMode('login');
  const login = useLogin();

  const handleAutoLoginFallback = (registeredUsername) => {
    setMode('login');
    login.setUsername(registeredUsername);
  };

  const register = useRegister({ onAutoLoginFailed: handleAutoLoginFallback });

  const handleSelectMode = (newMode) => {
    setMode(newMode);
    login.setErrorMessage('');
    register.setErrorMessage('');
    register.setSuccessMessage('');
  };

  const activeErrorMessage =
    mode === 'login' ? login.errorMessage : register.errorMessage;
  const activeSuccessMessage =
    mode === 'login' ? '' : register.successMessage;

  return (
    <div className={styles.page}>
      {/* Fondo con Wallpaper de Pantalla */}
      <div className={styles.wallpaper}>
        <img
          src="/backgrounds/quintuplets_master.jpg"
          alt="Wallpaper"
          className={styles.wallpaperImage}
        />
        <div className={styles.wallpaperOverlay} />
      </div>

      {/* Tarjeta Central Cuadrada Minimalista */}
      <div className={styles.card}>
        <LoginHeader />

        <ModeSelector mode={mode} onSelectMode={handleSelectMode} />

        <FormMessage type="error" message={activeErrorMessage} />
        <FormMessage type="success" message={activeSuccessMessage} />

        {mode === 'login' ? (
          <LoginForm
            username={login.username}
            onChangeUsername={login.setUsername}
            password={login.password}
            onChangePassword={login.setPassword}
            loading={login.loading}
            onSubmit={login.handleSubmit}
            onSwitchToRegister={() => handleSelectMode('register')}
          />
        ) : (
          <RegisterForm
            username={register.regUsername}
            onChangeUsername={register.setRegUsername}
            email={register.regEmail}
            onChangeEmail={register.setRegEmail}
            password={register.regPassword}
            onChangePassword={register.setRegPassword}
            confirmPassword={register.regConfirmPassword}
            onChangeConfirmPassword={register.setRegConfirmPassword}
            loading={register.loading}
            onSubmit={register.handleSubmit}
            onSwitchToLogin={() => handleSelectMode('login')}
          />
        )}

        <LoginFooter />
      </div>
    </div>
  );
}
