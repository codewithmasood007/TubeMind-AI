import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


   const handleGoogleSuccess = async (credentialResponse) => {
        try {
          setLoading(true);
          setError("");

          const response = await fetch(
            "http://localhost:5000/api/auth/google",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              credentials: "include",
              body: JSON.stringify({
                idToken: credentialResponse.credential,
              }),
            },
          );

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.message || "Google login failed.");
          }

          navigate("/dashboard", { replace: true });
        } catch (err) {
          setError(err.message || "Google login failed.");
        } finally {
          setLoading(false);
        }
      };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      navigate("/dashboard", { replace: true });

      // ****

      const profileResponse = await fetch(
        "http://localhost:5000/api/users/profile",
        {
          method: "GET",
          credentials: "include",
        },
      );
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* LEFT PANEL */}
      <div className="hidden md:flex md:w-[45%] bg-[#211B3D] text-white p-10 flex-col justify-between">
        {/* Logo */}
        <div>
          <h2 className="text-2xl font-semibold">◧ TubeMind AI</h2>

          <div className="mt-20">
            <p className="text-xs text-purple-300 mb-6">
              LESS WATCHING. MORE UNDERSTANDING.
            </p>

            <h1 className="text-4xl lg:text-5xl font-semibold leading-tight">
              Your videos.
              <br />
              A little more
              <br />
              understood.
            </h1>

            <p className="text-gray-300 mt-5 leading-relaxed">
              Turn YouTube videos into conversations.
              <br />
              Find the answer, not the timestamp.
            </p>
          </div>

          {/* Example Question Card */}
          <div className="bg-[#322A4B] rounded-xl p-5 mt-12">
            <p className="text-xs text-purple-300 mb-4">A NEW WAY TO LEARN</p>

            <h3 className="font-medium mb-3">
              "What's the key idea in this video?"
            </h3>

            <p className="text-sm text-gray-300 leading-relaxed">
              Start with what you know. Connect new ideas to a clear mental
              model, then test your thinking.
            </p>

            <div className="bg-[#483B65] rounded-md px-3 py-2 mt-5 text-xs w-fit">
              ↗ 04:32 · Source
            </div>
          </div>
        </div>

        <p className="text-xs text-gray-400">
          Watch with curiosity. Leave with clarity.
        </p>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-full md:w-[55%] flex flex-col justify-between p-8 md:p-12">
        {/* Top Navigation */}
        <div className="flex justify-end text-sm gap-2">
          <span className="text-gray-500">New to TubeMind AI?</span>

          <a href="/register" className="text-[#7052df] font-semibold">
            create an account
          </a>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          <div className="w-full max-w-md mx-auto">
            <h1 className="text-3xl font-semibold text-gray-900">
              Good to have
              <br />
              you back.
            </h1>

            <p className="text-sm text-gray-500 mt-3 mb-7">
              Pick up where your curiosity left off.
            </p>

            {/* Google Login */}
            <div className="w-full">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() =>
                  setError("Google login failed. Please try again.")
                }
                text="continue_with"
                shape="rectangular"
                width="100%"
              />
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 my-6">
              <div className="h-px bg-gray-200 flex-1"></div>
              <span className="text-xs text-gray-400">or use email</span>
              <div className="h-px bg-gray-200 flex-1"></div>
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-sm mb-2">Email address</label>

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-violet-500"
              />
            </div>

            {/* Password */}
            <div className="mb-2">
              <label className="block text-sm mb-2">Password</label>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-violet-500"
              />
            </div>
            {/* error*/}
            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#7053DF] text-white rounded-lg py-3
  hover:bg-[#6043CE] transition disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Log in →"}
            </button>

            <p className="text-center text-xs text-gray-400 mt-6">
              Your conversations stay private. Always.
            </p>
          </div>
        </form>

        {/* Footer */}
        <div className="flex justify-between text-xs text-gray-400">
          <span>© 2026 TubeMind AI</span>

          <div className="flex gap-5">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Help</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
