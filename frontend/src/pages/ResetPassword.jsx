import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { performPasswordReset, reset } from "../redux/slices/authSlice";

const isStrongPassword = (password) => {
  if (!password || password.length < 8) return false;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);
  return hasUpper && hasLower && hasNumber && hasSymbol;
};

const ResetPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { isLoading, isError, isSuccess, message, user } = useSelector(
    (state) => state.auth,
  );

  const params = new URLSearchParams(location.search);
  const [email] = useState(params.get("email") || "");
  const [token] = useState(params.get("token") || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    if (user) navigate("/dashboard");
    return () => dispatch(reset());
  }, [user, navigate, dispatch]);

  const onSubmit = (e) => {
    e.preventDefault();
    setValidationError("");

    if (!token || !email) {
      setValidationError("Reset link is invalid. Please request a new one.");
      return;
    }

    if (password !== confirmPassword) {
      setValidationError("Passwords do not match.");
      return;
    }

    if (!isStrongPassword(password)) {
      setValidationError(
        "Password must be at least 8 characters and include uppercase, lowercase, number, and symbol.",
      );
      return;
    }

    dispatch(performPasswordReset({ token, email, password }));
  };

  useEffect(() => {
    if (isSuccess) {
      const t = setTimeout(() => navigate("/login"), 1500);
      return () => clearTimeout(t);
    }
  }, [isSuccess, navigate]);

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
              Reset Account Password
            </p>
          </div>

          {/* MESSAGE */}
          {(validationError || isError || isSuccess) && (
            <div
              className={`mb-6 p-4 rounded-lg border-l-4 ${
                validationError
                  ? "bg-yellow-50 border-yellow-500 text-yellow-700"
                  : isSuccess
                    ? "bg-green-50 border-green-500 text-green-700"
                    : "bg-red-50 border-red-500 text-red-600"
              }`}
            >
              <p className="text-sm font-medium">
                {validationError || message}
              </p>
            </div>
          )}

          {/* FORM */}
          <form onSubmit={onSubmit} className="space-y-6">
            {/* NEW PASSWORD */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Minimum 8 characters"
                  className="w-full px-4 py-3 pr-12 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  placeholder="Re-enter password"
                  className="w-full px-4 py-3 pr-12 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Resetting..." : "Reset Password"}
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
            <h2 className="text-4xl font-bold mb-4">Secure Password Update</h2>
            <p className="text-lg text-white/80 max-w-md mb-8">
              Create a strong password to keep your FlowPOS account secure.
              Password updates apply immediately after confirmation.
            </p>

            <ul className="space-y-4 text-white/90">
              <li>• Strong password enforcement</li>
              <li>• Secure token-based verification</li>
              <li>• Enterprise-grade security</li>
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

export default ResetPassword;
