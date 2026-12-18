import { useState } from 'react';
import { Eye, EyeOff, QrCode } from 'lucide-react';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setNotice('Please enter your email and password.');
      return;
    }
    setNotice('Portal sign-in is restricted to registered centre members.');
  };

  return (
    <div className="container py-16">
      <div className="mx-auto max-w-sm">
        <h1 className="sr-only">Login</h1>
        <form onSubmit={handleSubmit} className="oe_login_form">
          <div className="mb-4">
            <label htmlFor="login" className="block mb-2 font-medium">
              Email
            </label>
            <input
              type="text"
              placeholder="Enter your email"
              name="login"
              id="login"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-control"
              required
              autoCapitalize="off"
              autoComplete="username"
            />
          </div>

          <div className="mb-4">
            <div className="flex justify-between items-start mb-2">
              <label htmlFor="password" className="font-medium">
                Password
              </label>
              <a
                href="#reset"
                onClick={(e) => {
                  e.preventDefault();
                  setNotice('Please contact iconicspawellnesscentre@gmail.com for password assistance.');
                }}
                className="text-sm underline"
              >
                Reset Password
              </a>
            </div>
            <div className="flex items-stretch">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                name="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control rounded-r-none"
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Toggle password visibility"
                className="px-3 border border-l-0 border-gray-200 rounded-r bg-white text-gray-700"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {notice && (
            <p className="text-sm text-gray-700 bg-gray-100 rounded px-3 py-2 mb-4">
              {notice}
            </p>
          )}

          <div className="text-center grid mb-2 pt-2">
            <button type="submit" className="btn btn-primary w-full">
              Log in
            </button>
            <em className="block my-4 text-sm text-center text-muted">- or -</em>
            <button
              type="button"
              onClick={() => setNotice('Passkey authentication requires an existing member account.')}
              className="flex items-center justify-center gap-2 py-2 px-4 border border-gray-200 rounded text-sm hover:bg-gray-50"
            >
              <QrCode size={16} />
              <span>Use a Passkey</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
