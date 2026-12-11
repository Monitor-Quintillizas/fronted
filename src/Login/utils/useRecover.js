import { useEffect, useRef, useState } from 'react';
import { useRecoverAccountMutation } from '../../services/authApi';
import { validarRecuperacion } from './validaciones';

export const useRecover = ({ onRecoverSuccess } = {}) => {
  const [recoverAccountMutation] = useRecoverAccountMutation();
  const redirectTimerRef = useRef(null);

  const [recUsername, setRecUsername] = useState('');
  const [recEmail, setRecEmail] = useState('');
  const [recNewPassword, setRecNewPassword] = useState('');
  const [recConfirmPassword, setRecConfirmPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const clearPendingRedirect = () => {
    if (redirectTimerRef.current) {
      clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = null;
    }
  };

  useEffect(() => clearPendingRedirect, []);

  const handleSubmit = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    clearPendingRedirect();
    setErrorMessage('');
    setSuccessMessage('');

    const error = validarRecuperacion({
      username: recUsername,
      email: recEmail,
      newPassword: recNewPassword,
      confirmPassword: recConfirmPassword
    });

    if (error) {
      setErrorMessage(error);
      return;
    }

    setLoading(true);

    try {
      const cleanUsername = recUsername.trim();
      const res = await recoverAccountMutation({
        username: cleanUsername,
        email: recEmail.trim(),
        new_password: recNewPassword,
        confirm_password: recConfirmPassword
      }).unwrap();

      if (res && res.ok) {
        const msg = res.mensaje || 'Contraseña actualizada exitosamente. Ya puedes iniciar sesión.';
        setSuccessMessage(msg);
        setRecNewPassword('');
        setRecConfirmPassword('');

        if (onRecoverSuccess) {
          redirectTimerRef.current = setTimeout(() => {
            onRecoverSuccess(res.user?.username || cleanUsername, msg);
          }, 1400);
        }
      } else {
        setErrorMessage(res?.mensaje || 'No se pudo recuperar la cuenta.');
      }
    } catch (err) {
      console.error('Error en recuperación de cuenta:', err);
      const serverMsg =
        err.data?.Error?.Description ||
        err.data?.mensaje ||
        err.response?.data?.mensaje;
      setErrorMessage(serverMsg || 'Error al procesar la recuperación en el backend.');
    } finally {
      setLoading(false);
    }
  };

  return {
    recUsername,
    setRecUsername,
    recEmail,
    setRecEmail,
    recNewPassword,
    setRecNewPassword,
    recConfirmPassword,
    setRecConfirmPassword,
    loading,
    errorMessage,
    setErrorMessage,
    successMessage,
    setSuccessMessage,
    clearPendingRedirect,
    handleSubmit
  };
};
