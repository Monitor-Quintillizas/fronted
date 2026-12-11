import React, { useState } from 'react';
import { useLoginMode } from '../utils/useLoginMode';
import { useLogin } from '../utils/useLogin';
import { useRegister } from '../utils/useRegister';
import { useRecover } from '../utils/useRecover';
import LoginHeader from '../components/LoginHeader';
import LoginFooter from '../components/LoginFooter';
import ModeSelector from '../components/ModeSelector';
import FormMessage from '../components/FormMessage';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';
import RecoverForm from '../components/RecoverForm';
import styles from '../styles/Login.module.css';

export default function LoginContainer() {
  const { mode, setMode } = useLoginMode('login');
  const login = useLogin();
  const [loginNotice, setLoginNotice] = useState('');

  const handleAutoLoginFallback = (registeredUsername) => {
    setMode('login');
    login.setUsername(registeredUsername);
  };

  const handleRecoverSuccess = (recoveredUsername, message) => {
    setMode('login');
    login.setUsername(recoveredUsername);
    login.setPassword('');
    login.setErrorMessage('');
    setLoginNotice(message);
  };

  const register = useRegister({ onAutoLoginFailed: handleAutoLoginFallback });
  const recover = useRecover({ onRecoverSuccess: handleRecoverSuccess });

  const handleSelectMode = (newMode) => {
    recover.clearPendingRedirect();
    setMode(newMode);
    setLoginNotice('');
    login.setErrorMessage('');
    register.setErrorMessage('');
    register.setSuccessMessage('');
    recover.setErrorMessage('');
    recover.setSuccessMessage('');
  };

  const activeErrorMessage =
    mode === 'login'
      ? login.errorMessage
      : mode === 'register'
        ? register.errorMessage
        : recover.errorMessage;

  const activeSuccessMessage =
    mode === 'login'
      ? loginNotice
      : mode === 'register'
        ? register.successMessage
        : recover.successMessage;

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

        {mode === 'login' && (
          <LoginForm
            username={login.username}
            onChangeUsername={(val) => {
              setLoginNotice('');
              login.setUsername(val);
            }}
            password={login.password}
            onChangePassword={(val) => {
              setLoginNotice('');
              login.setPassword(val);
            }}
            loading={login.loading}
            onSubmit={login.handleSubmit}
            onSwitchToRegister={() => handleSelectMode('register')}
            onSwitchToRecover={() => handleSelectMode('recover')}
          />
        )}

        {mode === 'register' && (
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

        {mode === 'recover' && (
          <RecoverForm
            username={recover.recUsername}
            onChangeUsername={recover.setRecUsername}
            email={recover.recEmail}
            onChangeEmail={recover.setRecEmail}
            newPassword={recover.recNewPassword}
            onChangeNewPassword={recover.setRecNewPassword}
            confirmPassword={recover.recConfirmPassword}
            onChangeConfirmPassword={recover.setRecConfirmPassword}
            loading={recover.loading}
            onSubmit={recover.handleSubmit}
            onSwitchToLogin={() => handleSelectMode('login')}
          />
        )}

        <LoginFooter />
      </div>
    </div>
  );
}
