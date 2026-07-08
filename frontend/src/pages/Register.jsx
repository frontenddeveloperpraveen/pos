import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { register, reset } from "../redux/slices/authSlice";

// Password strength check
const isStrongPassword = (password) => {
  if (!password || password.length < 8) return false;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);
  return hasUpper && hasLower && hasNumber && hasSymbol;
};

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    shopName: "",
    phone: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [validationError, setValidationError] = useState("");

  const { name, email, password, confirmPassword, shopName, phone } = formData;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth,
  );

  useEffect(() => {
    if (user || isSuccess) {
      navigate("/dashboard");
      dispatch(reset());
    }
    return () => dispatch(reset());
  }, [user, isSuccess, navigate, dispatch]);

  const onChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setValidationError("");
  };

  const onSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setValidationError("Passwords do not match.");
      return;
    }

    if (!isStrongPassword(password)) {
      setValidationError(
        "Password must be at least 8 characters with uppercase, lowercase, number, and symbol.",
      );
      return;
    }

    dispatch(register({ name, email, password, shopName, phone }));
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* LEFT FORM */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-xl">
          {/* HEADER */}
          <div className="mb-10 text-center">
            <div className=" rounded-lg flex items-center justify-center">
              {/* POS ICON */}
              <img src="/biglogo.png" alt="" width={200} />
            </div>

            <p className="text-gray-500 mt-2">Create your POS account</p>
          </div>

          {/* ERROR */}
          {(isError || validationError) && (
            <div className="mb-6 p-4 rounded-lg border-l-4 border-red-500 bg-red-50">
              <p className="text-sm text-red-600">
                {validationError || message}
              </p>
            </div>
          )}

          {/* FORM */}
          <form onSubmit={onSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Full Name *
                </label>
                <input
                  name="name"
                  value={name}
                  onChange={onChange}
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={onChange}
                  required
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Shop Name
                </label>
                <input
                  name="shopName"
                  value={shopName}
                  onChange={onChange}
                  placeholder="My Store"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Phone Number
                </label>
                <input
                  name="phone"
                  value={phone}
                  onChange={onChange}
                  placeholder="+91 9876543210"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Password *
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={password}
                  onChange={onChange}
                  required
                  placeholder="Min 8 characters"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Confirm Password *
                </label>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={confirmPassword}
                  onChange={onChange}
                  required
                  placeholder="Re-enter password"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white py-3 rounded-lg font-semibold transition disabled:opacity-50"
            >
              {isLoading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          {/* LOGIN LINK */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-emerald-600 font-semibold hover:text-emerald-700"
              >
                Sign In
              </Link>
            </p>
          </div>

          {/* FOOTER */}
          <div className="mt-10 text-center border-t pt-6">
            <p className="text-sm text-gray-500">Developed by</p>
            <p className="font-semibold text-gray-800">Praveen K R</p>
          </div>
        </div>
      </div>

      {/* RIGHT INFO */}
      <div className="flex-1 hidden lg:block bg-gradient-to-br from-emerald-500 via-green-600 to-emerald-700">
        <div className="h-full flex flex-col justify-center p-12 text-white">
          <h2 className="text-4xl font-bold mb-4">Start Billing Smarter</h2>
          <p className="text-white/80 max-w-md mb-8">
            FlowPOS helps you manage billing, inventory, and reports from one
            powerful platform.
          </p>

          <ul className="space-y-4 text-white/90">
            <li>• GST-ready billing</li>
            <li>• Inventory & stock control</li>
            <li>• Secure cloud-based POS</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Register;
