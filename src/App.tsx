/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import SplashView from './components/SplashView';
import PortalView from './components/PortalView';
import LoginView from './components/LoginView';
import RegisterView from './components/RegisterView';
import ForgotPasswordView from './components/ForgotPasswordView';
import DashboardView from './components/DashboardView';
import { UserAccount, ScreenType } from './types';
import { DEFAULT_RECIPIENT_USER } from './data';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('splash');
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);

  // Simple state machine helpers
  const handleNextFromSplash = () => {
    setCurrentScreen('portal');
  };

  const handlePortalLogin = () => {
    setCurrentScreen('login');
  };

  const handlePortalRegister = () => {
    setCurrentScreen('register');
  };

  const handleLoginSuccess = (user: UserAccount) => {
    setCurrentUser(user);
    setCurrentScreen('home');
  };

  const handleRegisterSuccess = (user: UserAccount) => {
    setCurrentUser(user);
    setCurrentScreen('home');
    alert(`Pendaftaran Akun ${user.firstName} Berhasil! Masuk ke Dashboard Utama.`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentScreen('portal');
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 flex items-center justify-center font-sans antialiased text-slate-900 overflow-hidden relative selection:bg-sky-500 selection:text-white">
      {/* Decorative full ambient background that looks spectacular */}
      <div className="absolute inset-0 bg-radial-at-bl from-slate-950 via-slate-900 to-sky-950 opacity-90 select-none pointer-events-none" />
      
      {/* Subtle organic rotating back lights */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-sky-500/10 blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute -bottom-45 -right-45 w-[450px] h-[450px] bg-cyan-600/10 rounded-full blur-3xl pointer-events-none animate-pulse" />


      {/* Main simulated device frame layout representing a real high-fidelity smartphone design */}
      <div 
        className="relative w-full max-w-sm h-full max-h-screen md:max-h-[880px] md:h-[840px] md:rounded-[40px] md:border-[12px] md:border-slate-800 md:shadow-2xl overflow-hidden bg-white flex flex-col justify-between z-10"
        id="device-frame"
      >
        {/* Dynamic Screen Router */}
        {currentScreen === 'splash' && (
          <SplashView onNext={handleNextFromSplash} />
        )}

        {currentScreen === 'portal' && (
          <PortalView onLogin={handlePortalLogin} onRegister={handlePortalRegister} />
        )}

        {currentScreen === 'login' && (
          <LoginView
            onBack={() => setCurrentScreen('portal')}
            onLoginSuccess={handleLoginSuccess}
            onGoToRegister={() => setCurrentScreen('register')}
            onGoToForgotPassword={() => setCurrentScreen('forgot_password')}
          />
        )}

        {currentScreen === 'register' && (
          <RegisterView
            onBack={() => setCurrentScreen('portal')}
            onRegisterSuccess={handleRegisterSuccess}
          />
        )}

        {currentScreen === 'forgot_password' && (
          <ForgotPasswordView onBack={() => setCurrentScreen('login')} />
        )}

        {currentScreen === 'home' && currentUser && (
          <DashboardView currentUser={currentUser} onLogout={handleLogout} />
        )}
      </div>
    </div>
  );
}

