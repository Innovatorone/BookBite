
import React, { useState, useEffect } from 'react';
import { useApp } from '../context/Store';
import { Button, Input } from '../components/Shared';
import { BookOpen, X } from 'lucide-react';

export const AuthView: React.FC = () => {
  const { login, signup, guestLogin, t, appConfig, triggerAdminLogin } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  
  // Guest Modal State
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');

  // Admin Tap State
  const [logoTaps, setLogoTaps] = useState(0);

  useEffect(() => {
    if (logoTaps >= 7) {
      triggerAdminLogin();
      setLogoTaps(0);
    }
  }, [logoTaps, triggerAdminLogin]);

  const handleLogoTap = () => {
    setLogoTaps(prev => prev + 1);
    setTimeout(() => setLogoTaps(0), 2000);
  };

  const handleSubmit = () => {
      if (isLogin) {
          login(phone, password);
      } else {
          signup(phone, password, name);
      }
  };

  const handleGuestSubmit = () => {
      if (guestName && guestPhone) {
          guestLogin(guestName, guestPhone);
          setShowGuestModal(false);
      }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-900 flex flex-col items-center justify-center p-6 animate-fade-in w-full relative">
        <div className="mb-8 flex flex-col items-center">
            <div 
                className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center mb-4 shadow-xl shadow-brand-500/30 select-none overflow-hidden cursor-pointer active:scale-95 transition-transform"
                onClick={handleLogoTap}
            >
                {appConfig.appLogoUrl ? (
                    <img src={appConfig.appLogoUrl} className="w-full h-full object-cover" alt="App Logo" />
                ) : (
                    <BookOpen size={32} className="text-white" />
                )}
            </div>
            <h1 className="text-3xl font-bold font-serif text-slate-900 dark:text-white">{appConfig.appName}</h1>
            <p className="text-slate-500 dark:text-slate-400">{appConfig.appSlogan}</p>
        </div>

        <div className="w-full max-w-sm bg-white dark:bg-dark-800 p-6 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700">
            <h2 className="text-xl font-bold mb-6 text-center text-slate-900 dark:text-white">
                {isLogin ? t.signIn : t.signUp}
            </h2>
            
            <div className="flex flex-col gap-4">
                {!isLogin && (
                     <Input 
                        label={t.yourName} 
                        value={name} 
                        onChange={e => setName(e.target.value)} 
                        placeholder={t.yourName}
                     />
                )}
                <Input 
                    label={t.phone} 
                    value={phone} 
                    onChange={e => setPhone(e.target.value)} 
                    placeholder="+998..."
                />
                <Input 
                    label={t.password} 
                    type="password" 
                    value={password} 
                    onChange={e => setPassword(e.target.value)} 
                    placeholder="••••••••"
                />
                
                <Button fullWidth onClick={handleSubmit} className="mt-2">
                    {isLogin ? t.signIn : t.signUp}
                </Button>
            </div>

            <div className="mt-6 flex flex-col gap-4">
                <p className="text-center text-sm text-slate-500">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                    <button 
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-brand-600 font-bold hover:underline"
                    >
                        {isLogin ? t.signUp : t.signIn}
                    </button>
                </p>
            </div>
        </div>

        <button 
            onClick={() => setShowGuestModal(true)}
            className="mt-8 text-slate-500 dark:text-slate-400 font-medium hover:text-brand-600 transition-colors"
        >
            {t.continueGuest}
        </button>

        {/* Guest Modal */}
        {showGuestModal && (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-in">
                <div className="bg-white dark:bg-dark-800 w-full max-w-sm p-6 rounded-2xl shadow-2xl relative">
                    <button onClick={() => setShowGuestModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                        <X size={24} />
                    </button>
                    <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white text-center">{t.continueGuest}</h2>
                    <p className="text-sm text-slate-500 text-center mb-6">Please provide your details to continue.</p>
                    
                    <div className="flex flex-col gap-4">
                        <Input 
                            label={t.yourName} 
                            value={guestName} 
                            onChange={e => setGuestName(e.target.value)} 
                            placeholder={t.yourName}
                        />
                        <Input 
                            label={t.phone} 
                            value={guestPhone} 
                            onChange={e => setGuestPhone(e.target.value)} 
                            placeholder={t.phone}
                        />
                        <Button fullWidth onClick={handleGuestSubmit}>{t.explore}</Button>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};
