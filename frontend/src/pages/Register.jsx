import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

function Register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [loading, setLoading] = useState(false);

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
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Google registration failed.");
    }

    navigate("/dashboard", { replace: true });
  } catch (err) {
    setError(err.message || "Google registration failed.");
  } finally {
    setLoading(false);
  }
};

  const validateForm = () => {
    if (!username.trim() || !email.trim() || !password.trim()) {
      setError("All fields are required.");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return false;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return false;
    }

    setError("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);
      setError("");

      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          username,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      console.log("Registration successful:", data);

      setSuccess("Account created successfully! Welcome to Framewise.");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* LEFT PANEL */}
      <div className="w-full md:w-[44.5%] min-h-[500px] md:min-h-screen bg-[#211b3b] text-white px-10 py-9 flex flex-col justify-between">
        {/* Logo */}
        <div className="text-xl font-semibold tracking-wide">▣ TubeMind AI</div>

        {/* Main Content */}
        <div className="my-12">
          <p className="text-[9px] text-[#c5b8f5] uppercase mb-6">
            Less watching. More understanding.
          </p>

          <h1 className="text-4xl lg:text-[40px] font-semibold leading-[1.4] tracking-tight">
            Your videos.
            <br />
            A little more
            <br />
            understood.
          </h1>

          <p className="text-sm text-[#c3bed1] mt-4 leading-5">
            Turn YouTube videos into conversations.
            <br />
            Find the answer, not the timestamp.
          </p>

          {/* Example Card */}
          <div className="mt-12 bg-[#302946] rounded-xl p-5 max-w-[380px]">
            <p className="text-[9px] text-[#c5b8f5] mb-4">
              ↗ A NEW WAY TO LEARN
            </p>

            <h3 className="text-xs font-medium mb-3">
              “What's the key idea in this video?”
            </h3>

            <p className="text-xs text-[#c3bed1] leading-5">
              Start with what you know. Connect new ideas to a clear mental
              model, then test your thinking.
            </p>

            <div className="mt-5 bg-[#45385f] rounded-md px-3 py-2 w-fit">
              <p className="text-[9px] text-[#ddd6ed]">↗ 04:32 · Source</p>
            </div>
          </div>
        </div>

        {/* Left Footer */}
        <p className="text-[10px] text-[#aaa2bd]">
          Watch with curiosity. Leave with clarity.
        </p>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-full md:w-[55.5%] min-h-screen bg-white px-6 sm:px-12 py-9 flex flex-col">
        {/* Top Navigation */}
        <div className="flex justify-center md:justify-end items-center gap-6 text-[10px]">
          <span className="text-gray-500">Already have an account?</span>

          <a href="/login" className="text-[#7052df] font-semibold">
            Log in
          </a>
        </div>

        {/* Registration Form Area */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-[320px]">
            <form onSubmit={handleSubmit}>
              <h2 className="text-[28px] font-semibold text-[#252536] leading-tight">
                Make room for
                <br />
                your next big idea.
              </h2>

              <p className="text-[10px] text-gray-500 mt-3">
                Create your account. Your first conversation is on us.
              </p>

              {/* Google Button */}
              <div className="w-full mt-6">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() =>
                    setError("Google registration failed. Please try again.")
                  }
                  text="signup_with"
                  shape="rectangular"
                  width="100%"
                />
              </div>

              {/* Divider */}
              <div className="flex items-center gap-2 my-5">
                <div className="flex-1 h-px bg-gray-300"></div>
                <span className="text-[9px] text-gray-400">or use email</span>
                <div className="flex-1 h-px bg-gray-300"></div>
              </div>

              {/* Full Name */}
              <div className="mb-3">
                <label className="block text-[10px] font-medium mb-2">
                  Full name
                </label>

                <input
                  type="text"
                  placeholder="Alex Morgan"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setSuccess("");
                  }}
                  className="w-full h-9 px-3 border border-[#e5e5ee] rounded-md text-[10px] outline-none focus:border-[#7052df]"
                />
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="block text-[10px] font-medium mb-2">
                  Email address
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSuccess("");
                  }}
                  className="w-full h-9 px-3 border border-[#e5e5ee] rounded-md text-[10px] outline-none focus:border-[#7052df]"
                />
              </div>

              {/* Password */}
              <div className="mb-3">
                <label className="block text-[10px] font-medium mb-2">
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setSuccess("");
                  }}
                  className="w-full h-9 px-3 border border-[#e5e5ee] rounded-md text-[10px] outline-none focus:border-[#7052df]"
                />

                <p className="text-[9px] text-gray-400 mt-2">
                  Use at least 8 characters.
                </p>
              </div>

              {error && <p className="text-red-500 text-xs mb-2">{error}</p>}

              {success && (
                <p className="text-green-600 text-xs mb-3">{success}</p>
              )}

              {/* Create Account */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-9 bg-[#7052df] hover:bg-[#6043cd] text-white rounded-lg text-[10px] font-semibold mt-1 disabled:opacity-50"
              >
                {loading ? "Creating account..." : "Create account →"}
              </button>
            </form>

            {/* Terms */}
            <p className="text-[9px] text-gray-400 mt-4 leading-4">
              By continuing, you agree to our Terms of Service and Privacy
              Policy.
            </p>
          </div>
        </div>

        {/* Right Footer */}
        <div className="flex justify-between items-center text-[9px] text-gray-400 mt-8">
          <span>© 2026 TubeMind AI</span>

          <div className="flex gap-4">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Help</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
