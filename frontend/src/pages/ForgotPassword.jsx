import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { requestPasswordReset, reset } from "../redux/slices/authSlice";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoading, isError, isSuccess, message, user } = useSelector(
    (state) => state.auth,
  );

  useEffect(() => {
    if (user) navigate("/dashboard");
    return () => dispatch(reset());
  }, [user, navigate, dispatch]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    dispatch(requestPasswordReset(email));
  };

  return (
    <div className="min-h-screen flex bg-white dark:bg-[rgb(var(--color-bg))]">
      {/* LEFT SECTION */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* LOGO */}
          <div className="mb-10 text-center">
            <div className="mx-auto w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center mb-4">
              {/* POS ICON */}
              <svg
                className="w-7 h-7 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 13h6M9 17h6"
                />
              </svg>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-[rgb(var(--color-text))]">
              FlowPOS
            </h1>
            <p className="text-gray-500 dark:text-[rgb(var(--color-text-secondary))] mt-2">
              Password Recovery
            </p>
          </div>

          {/* MESSAGE */}
          {(isError || isSuccess) && (
            <div
              className={`mb-6 p-4 rounded-lg border-l-4 ${
                isSuccess
                  ? "bg-green-50 border-green-500 text-green-700"
                  : "bg-red-50 border-red-500 text-red-600"
              }`}
            >
              <p className="text-sm font-medium">{message}</p>
            </div>
          )}

          {/* FORM */}
          <form onSubmit={onSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">
                Registered Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@store.com"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Sending link..." : "Send Reset Link"}
            </button>
          </form>

          {/* BACK TO LOGIN */}
          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition"
            >
              ← Back to Login
            </Link>
          </div>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex-1 hidden lg:block relative">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-green-600 to-emerald-700">
          <div className="relative h-full flex flex-col justify-center p-12 text-white">
            <h2 className="text-4xl font-bold mb-4">Secure Access Recovery</h2>
            <p className="text-lg text-white/80 max-w-md mb-8">
              FlowPOS ensures secure password recovery for authorized users.
              Reset links are sent only to registered email addresses.
            </p>

            <ul className="space-y-4 text-white/90">
              <li>• Secure email-based reset</li>
              <li>• Admin-controlled accounts</li>
              <li>• Enterprise-grade authentication</li>
            </ul>

            <div className="mt-auto pt-8 border-t border-white/20">
              <p className="text-white/80 text-sm">Developed by</p>
              <p className="font-semibold">Praveen K R</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
