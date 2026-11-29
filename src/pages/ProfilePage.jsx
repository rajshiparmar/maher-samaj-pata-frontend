import React, { useState } from 'react';
import { ShieldCheck, UserCog, LogOut } from 'lucide-react';
import { ROLE_META } from '../constants/roles.js';

export default function ProfilePage({
  currentUser,
  currentRole,
  roleMeta,
  members,
  notify,
  onLogin,
  onRegister,
  onSendOtp,
  onResetPasswordOtp,
  onLogout,
  onRoleChange
}) {
  const [authTab, setAuthTab] = useState('login');
  const [loginForm, setLoginForm] = useState({ phone: '', password: '' });
  const [regForm, setRegForm] = useState({
    name: '',
    phone: '',
    email: '',
    village: 'પાતા',
    password: ''
  });
  const [forgotForm, setForgotForm] = useState({
    phone: '',
    otp: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    await onLogin({
      phone: loginForm.phone.trim(),
      password: loginForm.password
    });
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    const ok = await onRegister({
      name: regForm.name.trim(),
      phone: regForm.phone.trim(),
      email: regForm.email.trim(),
      village: regForm.village.trim() || 'પાતા',
      password: regForm.password
    });
    if (ok) {
      setRegForm({ name: '', phone: '', email: '', village: 'પાતા', password: '' });
    }
  };

  const handleSendOtpSubmit = async (e) => {
    e.preventDefault();
    const res = await onSendOtp({ phone: forgotForm.phone.trim() });
    if (res) {
      setOtpSent(true);
      if (res.demoOtp) setGeneratedOtp(res.demoOtp);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    if (!forgotForm.otp || forgotForm.otp.trim().length !== 6) {
      notify('કૃપા કરીને ૬ અંકનો સાચો OTP દાખલ કરો.', 'error');
      return;
    }
    if (forgotForm.newPassword.length < 6) {
      notify('નવો પાસવર્ડ ઓછામાં ઓછા ૬ અક્ષરનો રાખો.', 'error');
      return;
    }
    if (forgotForm.newPassword !== forgotForm.confirmPassword) {
      notify('નવો પાસવર્ડ અને કન્ફર્મ પાસવર્ડ સરખા નથી.', 'error');
      return;
    }

    const ok = await onResetPasswordOtp({
      phone: forgotForm.phone.trim(),
      otp: forgotForm.otp.trim(),
      newPassword: forgotForm.newPassword
    });
    if (ok) {
      setForgotForm({ phone: '', otp: '', newPassword: '', confirmPassword: '' });
      setOtpSent(false);
      setGeneratedOtp('');
      setAuthTab('login');
    }
  };

  if (!currentUser) {
    return (
      <div className="px-4 pt-4">
        <div className="space-y-4">
          <div className="bg-white/95 p-1.5 rounded-2xl border border-[#E5D8C3] grid grid-cols-2 gap-1 shadow-sm">
            <button
              onClick={() => setAuthTab('login')}
              className={
                'py-2 rounded-xl text-xs font-extrabold ' +
                (authTab === 'login' || authTab === 'forgot'
                  ? 'bg-[#1C222B] text-[#F3D299]'
                  : 'text-[#252D3A]')
              }
            >
              લૉગિન કરો
            </button>
            <button
              onClick={() => setAuthTab('register')}
              className={
                'py-2 rounded-xl text-xs font-extrabold ' +
                (authTab === 'register' ? 'bg-[#1C222B] text-[#F3D299]' : 'text-[#252D3A]')
              }
            >
              નવું રજીસ્ટ્રેશન
            </button>
          </div>

          {authTab === 'login' && (
            <form
              onSubmit={handleLoginSubmit}
              className="bg-white/95 rounded-2xl p-4 border border-[#E5D8C3] shadow-sm space-y-3"
            >
              <div className="text-center pb-1">
                <h3 className="text-base font-extrabold">સમાજ પોર્ટલમાં સ્વાગત છે</h3>
                <p className="text-xs text-[#252D3A]/70">તમારા મોબાઈલ નંબર અને પાસવર્ડ વડે લૉગિન કરો</p>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">મોબાઈલ નંબર (૧૦ અંક) *</label>
                <input
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  maxLength={10}
                  placeholder="9876543210"
                  value={loginForm.phone}
                  onChange={(e) => setLoginForm({ ...loginForm, phone: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-semibold tracking-wider"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold">પાસવર્ડ *</label>
                  <button
                    type="button"
                    onClick={() => setAuthTab('forgot')}
                    className="text-[11px] font-bold text-[#8F6118] hover:underline"
                  >
                    પાસવર્ડ ભૂલી ગયા છો?
                  </button>
                </div>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#D49A3A] to-[#B67F24] text-[#13171E] font-extrabold text-xs shadow-md"
              >
                લૉગિન કરો
              </button>
            </form>
          )}

          {authTab === 'forgot' && (
            <form
              onSubmit={otpSent ? handleForgotSubmit : handleSendOtpSubmit}
              className="bg-white/95 rounded-2xl p-4 border border-[#E5D8C3] shadow-sm space-y-3"
            >
              <div className="text-center pb-1">
                <h3 className="text-base font-extrabold">મોબાઈલ OTP દ્વારા પાસવર્ડ રીસેટ</h3>
                <p className="text-xs text-[#252D3A]/70">
                  {otpSent
                    ? 'તમારા મોબાઈલ પર આવેલ ૬ અંકનો OTP અને નવો પાસવર્ડ દાખલ કરો'
                    : 'OTP મેળવવા તમારો નોંધાયેલ ૧૦ અંકનો મોબાઈલ નંબર દાખલ કરો'}
                </p>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">નોંધાયેલ મોબાઈલ નંબર *</label>
                <input
                  type="tel"
                  required
                  disabled={otpSent}
                  pattern="[0-9]{10}"
                  maxLength={10}
                  placeholder="9876543210"
                  value={forgotForm.phone}
                  onChange={(e) => setForgotForm({ ...forgotForm, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-semibold tracking-wider disabled:opacity-60"
                />
              </div>

              {!otpSent ? (
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#D49A3A] to-[#B67F24] text-[#13171E] font-extrabold text-xs shadow-md"
                >
                  OTP મોકલો
                </button>
              ) : (
                <>
                  {generatedOtp && (
                    <div className="px-3 py-2 rounded-xl bg-amber-50 border border-amber-300 text-[11px] font-bold text-amber-900 text-center">
                      તમારો ૬ અંકનો OTP:{' '}
                      <span className="tracking-widest text-sm font-extrabold">{generatedOtp}</span>
                    </div>
                  )}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-bold">૬ અંકનો OTP દાખલ કરો *</label>
                      <button
                        type="button"
                        onClick={handleSendOtpSubmit}
                        className="text-[11px] font-bold text-[#8F6118] hover:underline"
                      >
                        ફરીથી OTP મોકલો
                      </button>
                    </div>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      pattern="[0-9]{6}"
                      placeholder="123456"
                      value={forgotForm.otp}
                      onChange={(e) => setForgotForm({ ...forgotForm, otp: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-extrabold tracking-widest text-center"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">નવો પાસવર્ડ (ઓછામાં ઓછા ૬ અક્ષર) *</label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      placeholder="••••••••"
                      value={forgotForm.newPassword}
                      onChange={(e) => setForgotForm({ ...forgotForm, newPassword: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">નવો પાસવર્ડ ફરીથી લખો *</label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      placeholder="••••••••"
                      value={forgotForm.confirmPassword}
                      onChange={(e) =>
                        setForgotForm({ ...forgotForm, confirmPassword: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#D49A3A] to-[#B67F24] text-[#13171E] font-extrabold text-xs shadow-md"
                  >
                    OTP ચકાસો અને પાસવર્ડ બદલો
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => {
                  setOtpSent(false);
                  setGeneratedOtp('');
                  setAuthTab('login');
                }}
                className="w-full py-2 rounded-xl bg-[#F3ECE0] text-[#1C222B] font-bold text-xs"
              >
                પાછા લૉગિન પર જાઓ
              </button>
            </form>
          )}

          {authTab === 'register' && (
            <form
              onSubmit={handleRegisterSubmit}
              className="bg-white/95 rounded-2xl p-4 border border-[#E5D8C3] shadow-sm space-y-3"
            >
              <div className="text-center pb-1">
                <h3 className="text-base font-extrabold">નવા સભ્યનું રજીસ્ટ્રેશન</h3>
                <p className="text-xs text-[#252D3A]/70">
                  નવા સભ્યને પ્રારંભમાં "સામાન્ય સભ્ય" નો દરજ્જો મળશે
                </p>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">પૂરું નામ *</label>
                <input
                  type="text"
                  required
                  placeholder="દા.ત. વિજયભાઈ માલદેભાઈ મોઢવાડિયા"
                  value={regForm.name}
                  onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold mb-1">મોબાઈલ નંબર *</label>
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    maxLength={10}
                    placeholder="9876543210"
                    value={regForm.phone}
                    onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">ગામ *</label>
                  <input
                    type="text"
                    required
                    value={regForm.village}
                    onChange={(e) => setRegForm({ ...regForm, village: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Gmail / ઈમેલ એડ્રેસ (વૈકલ્પિક)</label>
                <input
                  type="email"
                  placeholder="name@gmail.com"
                  value={regForm.email}
                  onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">પાસવર્ડ (ઓછામાં ઓછા ૬ અક્ષર) *</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="••••••••"
                  value={regForm.password}
                  onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#D49A3A] to-[#B67F24] text-[#13171E] font-extrabold text-xs shadow-md"
              >
                ખાતું બનાવો અને જોડાઓ
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 pt-4">
      <div className="space-y-4 pb-6">
        <div className="bg-gradient-to-r from-[#1C222B] to-[#27303E] rounded-2xl p-4 text-[#FBF8F1] border border-[#D49A3A]/40 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E5B45B] to-[#B67F24] text-[#13171E] font-extrabold text-xl flex items-center justify-center shrink-0">
              {(currentUser.name || 'મ').charAt(0)}
            </div>
            <div className="min-w-0">
              {roleMeta && (
                <span
                  className={
                    'inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border mb-1 ' +
                    roleMeta.badgeClass
                  }
                >
                  {roleMeta.label} ({currentRole})
                </span>
              )}
              <h3 className="text-base font-extrabold text-white truncate">{currentUser.name}</h3>
              <p className="text-xs text-[#E5D8C3] truncate">
                {currentUser.email || `મોબાઈલ: ${currentUser.phone}`}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-white/10 text-xs">
            <div>
              <p className="text-[10px] text-[#E5D8C3]/70">ગામ</p>
              <p className="font-bold">{currentUser.village}</p>
            </div>
            <div>
              <p className="text-[10px] text-[#E5D8C3]/70">મોબાઈલ</p>
              <p className="font-bold">{currentUser.phone}</p>
            </div>
          </div>
        </div>

        {roleMeta && (
          <div className="bg-white/95 rounded-2xl p-4 border border-[#E5D8C3] shadow-sm">
            <h4 className="text-xs font-extrabold mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              હોદ્દા મુજબ અધિકારો ({currentRole})
            </h4>
            <ul className="space-y-1.5 text-xs">
              {roleMeta.permissions.map((perm, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>{perm}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {(currentRole === 'ADMIN' || currentRole === 'COMMITTEE') && (
          <div className="bg-white/95 rounded-2xl p-4 border border-[#D49A3A]/50 shadow-sm">
            <div className="flex items-center justify-between mb-2.5">
              <h4 className="text-xs font-extrabold flex items-center gap-1.5">
                <UserCog className="w-4 h-4 text-[#B67F24]" />
                {currentRole === 'ADMIN'
                  ? 'પ્રમુખ પેનલ: કમિટી / સમાજ સભ્ય હોદ્દો આપો-દૂર કરો'
                  : 'કમિટી પેનલ: સમાજ સભ્ય હોદ્દો આપો-દૂર કરો'}
              </h4>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                RBAC
              </span>
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {members
                .filter((m) =>
                  currentRole === 'ADMIN'
                    ? m.role !== 'ADMIN'
                    : m.role === 'NORMAL' || m.role === 'MEMBER'
                )
                .map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between gap-2 p-2 rounded-xl bg-[#FDFBF7] border border-[#F3ECE0]"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold truncate">{m.name}</p>
                      <p className="text-[10px] text-[#252D3A]/60">
                        {ROLE_META[m.role]?.label} • {m.village}
                      </p>
                    </div>
                    <select
                      value={m.role}
                      onChange={(e) => onRoleChange(m, e.target.value)}
                      className="px-2 py-1 rounded-lg border border-[#E5D8C3] bg-white text-[11px] font-bold"
                    >
                      <option value="NORMAL">સામાન્ય સભ્ય</option>
                      <option value="MEMBER">સમાજ સભ્ય</option>
                      {currentRole === 'ADMIN' && <option value="COMMITTEE">કમિટી સભ્ય</option>}
                    </select>
                  </div>
                ))}
            </div>
          </div>
        )}

        <button
          onClick={onLogout}
          className="w-full py-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-extrabold text-xs flex items-center justify-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          લોગઆઉટ કરો
        </button>
      </div>
    </div>
  );
}