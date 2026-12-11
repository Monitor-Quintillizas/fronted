import React from 'react';
import { ShieldCheck } from 'lucide-react';
import styles from '../styles/Login.module.css';

export default function LoginFooter() {
  return (
    <div className={styles.footer}>
      <div className={styles.footerContent}>
        <ShieldCheck className={styles.footerIcon} />
        <span>Credenciales por defecto: <strong>admin</strong> / <strong>1234</strong></span>
      </div>
    </div>
  );
}
