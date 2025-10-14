import { Link } from "react-router";
import { useRef, useState } from "react";
import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import auth from "../firebase/firebase.config";
import { LuEye, LuEyeClosed } from "react-icons/lu";

const Login = () => {
  const [error, setError] = useState("");
  const [showingPassword, setShowingPassword] = useState(false);
  const emailRef = useRef(null);

  const passwordHiddenIcon = <LuEyeClosed color="#79716B"></LuEyeClosed>;
  const passwordVisibleIcon = <LuEye color="#79716B"></LuEye>;

  const handlePasswordVisibility = () => {
    setShowingPassword(!showingPassword);
  };

  const handleForgotPassword = () => {
    // reset error
    setError("");

    const email = emailRef.current.value.trim();
    console.log(email);

    if (!!email === false) {
      setError("Enter email address first.");
      return;
    }

    sendPasswordResetEmail(auth, email)
      .then(() =>
        alert(
          `A password reset link has been sent to your email address (${email}). Please check inbox.`,
        ),
      )
      .catch((error) => setError(error.message));
  };

  const handleLogin = (event) => {
    event.preventDefault();

    // reset status: error
    setError("");

    const email = event.target.email.value.trim();
    const password = event.target.password.value;

    console.log("Login: ", email, password);

    const passwordPattern =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%&*]).{8,}$/;

    if (passwordPattern.test(password) === false) {
      setError(
        "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character (!@#$%&*).",
      );
      return;
    }

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => console.log(userCredential.user))
      .catch((error) => setError(error.message));
  };

  return (
    <main className="container mx-auto px-4">
      <section>
        <form onSubmit={handleLogin} className="w-[35%] mx-auto">
          <fieldset className="bg-gray-50 border border-slate-300 rounded-xl p-6 flex flex-col gap-6">
            <legend className="text-2xl font-bold text-gray-600">Login</legend>
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-sm text-gray-500">
                Email
              </label>
              <input
                ref={emailRef}
                id="email"
                type="email"
                name="email"
                placeholder="Email"
                className="bg-white border border-slate-300 focus:outline-gray-600 rounded-lg px-3 py-2 placeholder:text-base placeholder:text-gray-400"
                autoComplete="true"
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="password" className="text-sm text-gray-500">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showingPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  className="w-full bg-white border border-slate-300 focus:outline-gray-600 rounded-lg pl-3 pr-8 py-2 placeholder:text-base placeholder:text-gray-400"
                  required
                />
                <button
                  onClick={handlePasswordVisibility}
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                  {showingPassword ? passwordVisibleIcon : passwordHiddenIcon}
                </button>
              </div>
            </div>
            <button
              onClick={handleForgotPassword}
              type="button"
              className="w-max underline text-sm cursor-pointer"
            >
              Forgot Password?
            </button>
            {error && <p className="text-red-500 text-xs">{error}</p>}
            {/* {succeeded && ( */}
            {/*   <p className="text-green-500 text-xs"> */}
            {/*     Account created successfully */}
            {/*   </p> */}
            {/* )} */}
            <button className="px-3 py-2 bg-slate-800 rounded-lg text-white font-bold cursor-pointer shadow shadow-slate-500 active:shadow-none  active:scale-[99%]">
              Login
            </button>
            <div className="flex items-center gap-2">
              <p className="text-sm font-normal">Don't have an account?</p>
              <Link className="text-sm font-bold underline" to="/register">
                Register
              </Link>
            </div>
          </fieldset>
        </form>
      </section>
    </main>
  );
};

export default Login;
