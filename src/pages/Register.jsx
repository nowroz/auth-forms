import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import { useState } from "react";
import auth from "../firebase/firebase.config";
import { Link } from "react-router";
import { LuEye, LuEyeClosed } from "react-icons/lu";

const Register = () => {
  const [error, setError] = useState("");
  const [succeeded, setSucceeded] = useState(false);
  const [showingPassword, setShowingPassword] = useState(false);

  const passwordHiddenIcon = <LuEyeClosed color="#79716B"></LuEyeClosed>;
  const passwordVisibleIcon = <LuEye color="#79716B"></LuEye>;

  const handlePasswordVisibility = () => {
    setShowingPassword(!showingPassword);
  };

  const handleRegister = (event) => {
    event.preventDefault();

    // reset status: error & succeeded
    setError("");
    setSucceeded(false);

    const name = event.target.name.value.trim();
    const email = event.target.email.value.trim();
    const photoURL = event.target.photoURL.value.trim();
    const password = event.target.password.value;
    const hasAcceptedTerms = event.target.terms.checked;

    console.log(
      "Register: ",
      name,
      email,
      photoURL,
      password,
      hasAcceptedTerms,
    );

    if (hasAcceptedTerms === false) {
      setError("Please accept our terms and conditions first.");
      return;
    }

    const passwordPattern =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%&*]).{8,}$/;

    if (passwordPattern.test(password) === false) {
      setError(
        "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character (!@#$%&*).",
      );
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        console.log(userCredential.user);
        event.target.reset();
        setSucceeded(true);

        updateProfile(userCredential.user, {
          displayName: name,
          photoURL: photoURL,
        })
          .then(() => console.log("successfully updated user profile."))
          .catch((error) => setError(error.message));

        sendEmailVerification(userCredential.user).then(() =>
          alert(
            "An email has been sent to you. Please check your email to be verified.",
          ),
        );
      })
      .catch((error) => setError(error.message));
  };

  return (
    <main className="container mx-auto px-4">
      <section>
        <form onSubmit={handleRegister} className="w-[35%] mx-auto">
          <fieldset className="bg-gray-50 border border-slate-300 rounded-xl p-6 flex flex-col gap-6">
            <legend className="text-2xl font-bold text-gray-600">
              Register
            </legend>
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className="text-sm text-gray-500">
                Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Name"
                className="bg-white border border-slate-300 focus:outline-gray-600 rounded-lg px-3 py-2 placeholder:text-base placeholder:text-gray-400"
                autoComplete="true"
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-sm text-gray-500">
                Email
              </label>
              <input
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
              <label htmlFor="photoURL" className="text-sm text-gray-500">
                Photo URL
              </label>
              <input
                id="photoURL"
                type="text"
                name="photoURL"
                placeholder="https://example.com/photo.png"
                className="bg-white border border-slate-300 focus:outline-gray-600 rounded-lg px-3 py-2 placeholder:text-base placeholder:text-gray-400"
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
            <div className="flex items-center gap-1">
              <input
                id="terms"
                type="checkbox"
                name="terms"
                placeholder="https://example.com/photo.png"
                className=""
              />
              <label htmlFor="terms" className="text-sm text-gray-500">
                Accept Terms and Conditions
              </label>
            </div>
            {error && <p className="text-red-500 text-xs">{error}</p>}
            {succeeded && (
              <p className="text-green-500 text-xs">
                Account created successfully
              </p>
            )}
            <button className="px-3 py-2 bg-slate-800 rounded-lg text-white font-bold cursor-pointer shadow shadow-slate-500 active:shadow-none  active:scale-[99%]">
              Register
            </button>
            <div className="flex items-center gap-2">
              <p className="text-sm font-normal">Already have an account?</p>
              <Link className="text-sm font-bold underline" to="/login">
                Login
              </Link>
            </div>
          </fieldset>
        </form>
      </section>
    </main>
  );
};

export default Register;
