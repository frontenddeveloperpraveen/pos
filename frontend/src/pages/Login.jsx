import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login, reset } from "../redux/slices/authSlice";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const { email, password } = formData;

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth,
  );

  useEffect(() => {
    if (isSuccess || user) {
      navigate("/dashboard");
    }
    return () => dispatch(reset());
  }, [user, isSuccess, navigate, dispatch]);

  const onChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    dispatch(login(formData));
  };

  return (
    <div className="min-h-screen flex bg-white dark:bg-[rgb(var(--color-bg))]">
      {/* LEFT SIDE */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* LOGO */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className=" rounded-lg flex items-center justify-center">
                {/* POS ICON */}
                <img src="/biglogo.png" alt="" />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 dark:text-[rgb(var(--color-text))] mb-2">
              Welcome to FlowPOS
            </h2>
            <p className="text-gray-500 dark:text-[rgb(var(--color-text-secondary))]">
              Inventory Management & Point of Sale System
            </p>
          </div>

          {/* ERROR */}
          {isError && (
            <div className="mb-6 p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/10 rounded-lg">
              <p className="text-red-600 dark:text-red-300 text-sm">
                {message}
              </p>
            </div>
          )}

          {/* FORM */}
          <form onSubmit={onSubmit} className="space-y-6">
            {/* EMAIL */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Business Email
              </label>
              <input
                type="email"
                name="email"
                value={email}
                onChange={onChange}
                required
                placeholder="admin@store.com"
                className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-semibold">Password</label>

                <button
                  type="button"
                  onClick={() => navigate("/forgot-password")}
                  className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={password}
                  onChange={onChange}
                  required
                  placeholder="Enter password"
                  className="w-full px-4 py-3 pr-12 rounded-lg border focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition"
            >
              {isLoading ? "Logging in..." : "Login to Dashboard"}
            </button>

            <p className="text-center text-sm text-gray-500">
              Authorized users only. Contact administrator for access.
            </p>
          </form>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 hidden lg:block relative">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-green-600 to-emerald-700">
          <div className="relative h-full flex flex-col justify-center p-12 text-white">
            <h2 className="text-4xl font-bold mb-4">Smart Billing.</h2>
            <h2 className="text-4xl font-bold mb-6">
              Simple Inventory Control.
            </h2>

            <p className="text-lg text-white/80 max-w-md mb-12">
              FlowPOS is a complete Point of Sale and Inventory Management
              solution designed for retail stores, supermarkets, and businesses.
            </p>

            {/* FEATURES */}
            <div className="space-y-6 mb-auto">
              <div>
                <h4 className="font-semibold">POS Billing</h4>
                <p className="text-white/70 text-sm">
                  Fast billing with barcode scanning and invoices
                </p>
              </div>
              <div>
                <h4 className="font-semibold">Inventory Tracking</h4>
                <p className="text-white/70 text-sm">
                  Real-time stock monitoring and updates
                </p>
              </div>
              <div>
                <h4 className="font-semibold">Sales Reports</h4>
                <p className="text-white/70 text-sm">
                  Daily, monthly sales and profit insights
                </p>
              </div>
            </div>

            {/* DEVELOPED BY */}
            <div className="pt-8 border-t border-white/20">
              <p className="text-white/80 text-sm">Developed by</p>
              <p className="text-white font-semibold">Praveen K R</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
