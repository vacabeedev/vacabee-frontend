import { getTapfClickId, removeTapfClickId, saveToken } from "@/util/auth";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

import "../styles/pages/_sign-up.scss";

import Image from "next/image";
import eyeIcon from "../public/icons/password_eye.svg";
import eyeCrossedIcon from "../public/icons/password_eye_crossed.svg";

import Turnstile, { useTurnstile } from "react-turnstile";
import { createGhlContact } from "@/util/ghl";
import { TurnstileIdWrapper, getVerifyCaptchaToken } from "@/captcha";

export const SignUpWeb2 = (objectIn: any) => {
  const tier = objectIn.obj1.tier; //TODO:
  const referralIdIn = objectIn.obj1.referralId; //TODO:

  const utm1 = objectIn.obj1.utm1; //TODO:
  const utm2 = objectIn.obj1.utm2; //TODO:
  const utm3 = objectIn.obj1.utm3; //TODO:
  const utm4 = objectIn.obj1.utm4; //TODO:
  const utm5 = objectIn.obj1.utm5; //TODO:
  const discountCode = objectIn.obj1.discountCode;

  const turnstile = useTurnstile();

  const router = useRouter();
  const [error, setError] = useState("");

  function isValidEmail(event: any) {
    let em =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return em.test(event);
  }
  function isValidPassword(event: any) {
    let pw = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[.!@#$%^&*_=+-]).{8,}$/m;
    return pw.test(event);
  }

  const [email, setEmail] = useState("");
  const handleChangeEmail = (event: any) => {
    setEmail(event.target.value);
  };

  const [emailPassword, setEmailPassword] = useState("");
  const handleChangeEmailPassword = (event: any) => {
    setEmailPassword(event.target.value);
  };
  const [passwordVisible, setPasswordVisible] = useState(false);
  const handleOnClickPassword = (event: any) => {
    setPasswordVisible(!passwordVisible);
  };

  const [fullname, setFullname] = useState("");
  const handleChangeFullname = (event: any) => {
    setFullname(event.target.value);
  };
  const [lastname, setLastname] = useState("");
  const handleChangeLastname = (event: any) => {
    setLastname(event.target.value);
  };

  const [password, setPassword] = useState("");
  const handleChangePassword = (event: any) => {
    setPassword(event.target.value);
  };

  const [passwordVerification, setPasswordVerification] = useState("");
  const handleChangePasswordVerification = (event: any) => {
    setPasswordVerification(event.target.value);
  };

  const [verificationcode, setVerificationCode] = useState("");
  const handleChangeVerification = (event: any) => {
    setVerificationCode(event.target.value);
  };

  const [forgotPassword, setForgotPassword] = useState(false);
  const handleForgotPassword = (event: any) => {
    setForgotPassword(true);
  };
  const handleForgotPasswordOff = (event: any) => {
    setForgotPassword(false);
  };

  const [isChecked, setCheckbox] = useState(false);

  const handleCheckboxChange = () => {
    setCheckbox(!isChecked);
  };

  const [verificationVisible, setVerificationVisible] = useState(false);
  const [verificationResendVisible, setVerificationResendVisible] =
    useState(true);

  const [signUpEnabled, setSignUpEnabled] = useState(true);

  const turnstileIdWrapper: TurnstileIdWrapper = {
    turnstileId: "",
  };

  const signUpFunction = async (e: any) => {
    e.preventDefault();
    if (fullname === "") {
      setError("First name is required");
      setSignUpEnabled(true);
      return;
    }
    if (lastname === "") {
      setError("Last name is required");
      setSignUpEnabled(true);
      return;
    }
    if (!isValidEmail(email)) {
      setError("Email is invalid");
      setSignUpEnabled(true);
      return;
    }

    if (!isValidPassword(password)) {
      setError(
        "Password must contain at least 8 characters, one uppercase and one lowercase letter, at least one number, at least one character."
      );
      setSignUpEnabled(true);
      return;
    }
    setError("");

    try {
      if (!email || !fullname || !password || !lastname) {
        setSignUpEnabled(true);
        return;
      }

      setSignUpEnabled(false);
      const requestBody = {
        email: email,
        // fullname: fullname,
        firstname: fullname,
        lastname: lastname,
        password: password,
        referral: referralIdIn,
        tapf_click_id: getTapfClickId(),
      };
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/signup-web2`,
        requestBody,
        {
          timeout: 15000,
        }
      );

      removeTapfClickId();

      setVerificationVisible(true);
      setSignUpEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured. Please try again.");
      }
      setSignUpEnabled(true);
    }
  };

  const resendVerificationFunction = async (e: any) => {
    e.preventDefault();

    if (!isValidEmail(email)) {
      setError("Email is invalid");
      return;
    }

    setError("");

    try {
      setSignUpEnabled(false);
      setPasswordVisible(false);
      setVerificationVisible(false);
      setVerificationResendVisible(false);

      const requestBody = {
        email: email,
      };
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/resend-verification-email`,
        requestBody,
        {
          timeout: 15000,
        }
      );

      setVerificationVisible(true);
      setSignUpEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured. Please try again.");
      }
      setSignUpEnabled(true);
    }
  };

  const verifyEmailFunction = async (e: any) => {
    e.preventDefault();
    try {
      setSignUpEnabled(false);

      const requestBody = {
        email: email,
        emailVerificationCode: verificationcode,
      };

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/verify-email`,
        requestBody,
        {
          timeout: 15000,
        }
      );

      if (response.status == 200) {
        saveToken(JSON.stringify(response.data));
      }

      const referralId = referralIdIn ? `ref=${referralIdIn}` : "";

      let ghlOportunityId = "";

      try {
        await createGhlContact(utm1, utm2, utm3, utm4, utm5);
      } catch {}

      if (tier >= 0) {
        router.push(
          `/checkout?tier=${tier}&discountCode=${discountCode}&type=MEMBERSHIP&${referralId}&${ghlOportunityId}`
        );
      } else {
        router.push(`/checkout?${referralId}&discountCode=${discountCode}&type=MEMBERSHIP&tier=0`);
      }
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured. Please try again.");
      }
      setSignUpEnabled(true);
    }
  };

  const resetPasswordFunction = async (e: any) => {
    e.preventDefault();

    try {
      if (!emailPassword) {
        return;
      }

      setSignUpEnabled(false);
      const requestBody = {
        email: emailPassword,
      };
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/reset-password-request-web2`,
        requestBody,
        {
          timeout: 15000,
        }
      );

      setSignUpEnabled(true);
      router.push("/sign-in");
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured. Please try again.");
      }
      setSignUpEnabled(true);
    }
  };

  const implementationVerifyCaptchaToken = getVerifyCaptchaToken(
    setSignUpEnabled,
    setError,
    signUpFunction,
    turnstile,
    turnstileIdWrapper,
    process.env.NEXT_PUBLIC_ENABLE_CAPTCHA == "true"
  );

  function verifyCaptchaToken(e: any) {
    e.preventDefault();

    if (password != passwordVerification) {
      setError("Passwords do not match.");
      return;
    }

    setPasswordVisible(false);
    implementationVerifyCaptchaToken(e);
  }

  if (!forgotPassword) {
    return (
      <div className="signup--web2  mx-auto">
        <form>
          <input
            type="text"
            id="full-name"
            name="fullname"
            onChange={handleChangeFullname}
            autoComplete="text"
            disabled={verificationVisible}
            required
            placeholder="First name"
            className="signup--inputName  p-2  w-full placeholder-gray-500"
          />
          <input 
            type="text"
            id="last-name"
            name="lastname"
            onChange={handleChangeLastname}
            autoComplete="text"
            disabled={verificationVisible}
            required
            placeholder="Last name"
            className="signup--inputName  p-2  w-full placeholder-gray-500"
          />
          <input
            type="email"
            id="email-address"
            name="email"
            onChange={handleChangeEmail}
            autoComplete="email"
            disabled={verificationVisible}
            required
            placeholder="Your email"
            className="signup--inputEmail  p-2  w-full placeholder-gray-500"
          />
          <div className="signup--web2pw relative">
            <input
              type={passwordVisible ? "text" : "password"}
              id="password"
              name="password"
              onChange={handleChangePassword}
              autoComplete="password"
              disabled={verificationVisible}
              required
              placeholder="Password"
              className="signup--inputPassword p-2  w-full placeholder-gray-500  "
            />

            <i
              style={{
                cursor: "pointer",
                marginLeft: "-35px",
                position: "absolute",
                top: "8px",
              }}
              onMouseDown={handleOnClickPassword}
            >
              <Image
                className="mx-auto"
                style={{ display: "inline-block" }}
                src={passwordVisible ? eyeIcon : eyeCrossedIcon}
                width={23}
                height={20}
                alt="eye"
              />
            </i>
          </div>

          <div className="singup--web2pw relative">
            <input
              type={passwordVisible ? "text" : "password"}
              id="password-verification"
              name="passwordVerification"
              onChange={handleChangePasswordVerification}
              disabled={verificationVisible}
              required
              placeholder="Confirm Your Password"
              className="signup--inputPassword p-2 w-full placeholder-gray-500"
            />

            <i
              style={{
                cursor: "pointer",
                marginLeft: "-35px",
                position: "absolute",
                top: "8px",
              }}
              onMouseDown={handleOnClickPassword}
            >
              <Image
                className="mx-auto"
                style={{ display: "inline-block" }}
                src={passwordVisible ? eyeIcon : eyeCrossedIcon}
                width={23}
                height={20}
                alt="eye"
              />
            </i>
          </div>

          {verificationVisible ? (
            <input
              type="text"
              id="verification-code"
              name="verification"
              onChange={handleChangeVerification}
              required
              placeholder="Email Verification Code"
              className="signup--inputPassword p-2  w-full placeholder-gray-500"
            />
          ) : (
            <>
            <div className="signup--createText">
              <p>Create a password adventure! Your secret code must be a mighty 8 characters long. Avoid recycling old passwords or choosing weak, easy-to-crack codes. Let&apos;s keep your account superhero strong!</p>
            </div>
            <div className="signup--checkBox flex ">
              <input
                type="checkbox"
                defaultChecked={isChecked}
                onClick={handleCheckboxChange}
                id="privacy-check"
                name="privacy-check"
                className="h-4 w-4 rounded border-gray-300 text-amber-300 focus:ring-amber-400"
              />
             <label className="signup--checkLabel pl-2"> High-five for responsibility! <br />  By checking the <Link href={'/terms-and-conditions'}><span>&apos;I agree to Terms and Conditions&apos;</span></Link> box, you&apos;re not just hitting &apos;OK&apos;, you&apos;re embarking on a journey of trust and understanding. Here&apos;s to a harmonious agreement!</label>

              {/* <label htmlFor="privacy-check" className="font-light text-xs  ">
                I accept{" "}
                <Link
                  href="/terms-and-conditions"
                  className="underline font-semibold hover:text-amber-400"
                >
                  Terms & Conditions
                </Link>
              </label> */}
            </div>
            </>
          )}

          {verificationVisible && verificationResendVisible ? (
            <div className="text-center  text-white italic text-sm mt-3 mb-2">
              <a
                className="text-link"
                onClick={resendVerificationFunction}
                style={{ cursor: "pointer" }}
              >
                Resend email
              </a>
            </div>
          ) : null}

          {error && (
            <p className="text-rose-600 pb-4 text-sm text-center">{error}</p>
          )}

          <div id="captcha-container" className="px-2 pb-2"></div>

          <div className="signup--cta flex justify-center">
            <button
              type="submit"
              onClick={
                verificationVisible ? verifyEmailFunction : verifyCaptchaToken
                //verificationVisible ? verifyEmailFunction : signUpFunction
              }
              className="signup--btn "
              disabled={!(signUpEnabled && isChecked)}
            >
              Create My Account
            </button>
          </div>
        </form>
      </div>
    );
  } else {
    return (
      <div className="signup--web2 w-1/2 mx-auto">
        <form>
          <input
            type="email"
            id="email-address"
            name="emailPassword"
            onChange={handleChangeEmailPassword}
            autoComplete="email"
            disabled={verificationVisible}
            required
            placeholder="Your email"
            className="signin--inputEmail p-2 text-center border  rounded-full w-full placeholder-gray-500 mb-3"
          />

          <div className="signup--cta">
            <button
              type="submit"
              onClick={resetPasswordFunction}
              className="btn "
              disabled={!signUpEnabled}
            >
              Reset Password
            </button>
          </div>

          <div className="text-center  text-gray-800 italic text-sm mt-3 mb-5">
            <a onClick={handleForgotPasswordOff} style={{ cursor: "pointer" }}>
              Go back
            </a>
          </div>
        </form>
      </div>
    );
  }
};
