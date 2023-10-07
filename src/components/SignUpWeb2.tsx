import { saveToken } from "@/util/auth";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

import "../styles/pages/_sign-up.scss";
import "../styles/_button.scss";

import Image from "next/image";
import eyeIcon from "../public/icons/password_eye.svg";
import eyeCrossedIcon from "../public/icons/password_eye_crossed.svg";

import Turnstile, { useTurnstile } from "react-turnstile";

export const SignUpWeb2 = (objectIn: any) => {
  const tier = objectIn.obj1.tier; //TODO:
  const referralIdIn = objectIn.obj1.referralId; //TODO:

  const utm1 = objectIn.obj1.utm1; //TODO:
  const utm2 = objectIn.obj1.utm2; //TODO:
  const utm3 = objectIn.obj1.utm3; //TODO:
  const utm4 = objectIn.obj1.utm4; //TODO:
  const utm5 = objectIn.obj1.utm5; //TODO:

  const turnstile = useTurnstile();

  const router = useRouter();
  const [error, setError] = useState("");

  function isValidEmail(event: any) {
    let em =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return em.test(event);
  }
  function isValidPassword(event: any) {
    let pw = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*_=+-]).{8,}$/;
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

  const [password, setPassword] = useState("");
  const handleChangePassword = (event: any) => {
    setPassword(event.target.value);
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

  let turnstileId = ""; 

  const signUpFunction = async (e: any) => {
    e.preventDefault();
    if (fullname === "") {
      setError("Full name is required");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Email is invalid");
      return;
    }

    if (!isValidPassword(password)) {
      setError(
        "Password must contain at least 8 characters, one uppercase and one lowercase letter, at least one number, at least one character."
      );

      return;
    }
    setError("");

    try {
      if (!email || !fullname || !password) {
        return;
      }

      setSignUpEnabled(false);
      const requestBody = {
        email: email,
        fullname: fullname,
        password: password,
      };
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/signup-web2`,
        requestBody,
        {
          timeout: 5000,
        }
      );

      if(turnstileId){
        try{
          turnstile.remove(turnstileId);
        }catch{}
      }

      setVerificationVisible(true);
      setSignUpEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured.");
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
      setVerificationVisible(false);
      setVerificationResendVisible(false);

      const requestBody = {
        email: email,
      };
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/resend-verification-email`,
        requestBody,
        {
          timeout: 5000,
        }
      );

      setVerificationVisible(true);
      setSignUpEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured.");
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
          timeout: 5000,
        }
      );

      if (response.status == 200) {
        saveToken(JSON.stringify(response.data));
      }

      const referralId = referralIdIn ? `ref=${referralIdIn}` : "";

      let ghlOportunityId = "";

      try{
        const bodyGHL = {
          "email": email,
          "name": fullname,
          "customField":[
            {
              "id": "7wX3z6bw57YafycxC1qL",
              "value": utm1
            },
            {
              "id": "SbX4ToCP4cs8QINGMMpD",
              "value": utm2
            },
            {
              "id": "2HRcstTJAEsoqnzrEui8",
              "value": utm3
            },
            {
              "id": "aOVZbrg0wiBSEPbEvuNE",
              "value": utm4
            },
            {
              "id": "P7RR4ySB4Yf37D7zh9Kx",
              "value": utm5
            }
          ],
        };

        const responseGHL = await axios.post(
          `https://rest.gohighlevel.com/v1/contacts/`,
          bodyGHL,
          { 
            headers: {
              'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJsb2NhdGlvbl9pZCI6IlVoSlRweUU0VG14amF1Vlpadkl6IiwiY29tcGFueV9pZCI6ImhESjdSQ05qcDBrWVREQ2hiZzA4IiwidmVyc2lvbiI6MSwiaWF0IjoxNjk1MjQ1OTgxMzM1LCJzdWIiOiJ1c2VyX2lkIn0.p-gYnljBf8Vd_YEfVkTClCu42JDlDcXXlo8ZZlcaQeA`
              //'Authorization': `Bearer ${process.env.NEXT_PUBLIC_GHL_BEARER}`,
            },
            timeout: 5000
          }
        );
        if(responseGHL.data.contact){
          const responseGHLoppor = await axios.post(
            `https://rest.gohighlevel.com/v1/pipelines/Jp67ptqFVjAzWX1DHxrS/opportunities/`,
            {
              title: 'Sign Up Web2',
              status: 'open',
              contactId: responseGHL.data.contact.id
            },
            { 
              headers: {
                'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJsb2NhdGlvbl9pZCI6IlVoSlRweUU0VG14amF1Vlpadkl6IiwiY29tcGFueV9pZCI6ImhESjdSQ05qcDBrWVREQ2hiZzA4IiwidmVyc2lvbiI6MSwiaWF0IjoxNjk1MjQ1OTgxMzM1LCJzdWIiOiJ1c2VyX2lkIn0.p-gYnljBf8Vd_YEfVkTClCu42JDlDcXXlo8ZZlcaQeA`
                //'Authorization': `Bearer ${process.env.NEXT_PUBLIC_GHL_BEARER}`,
              },
              timeout: 5000
            }
          );
          if(responseGHL.data.id){
            ghlOportunityId = 'oppGhl=' + responseGHL.data.id;
          }
        }
      }catch{}

      if (tier>=0) {
        router.push(`/checkout-fiat?tier=${tier}&${referralId}&${ghlOportunityId}`);
      } else {
        router.push(`/membership?${referralId}&${ghlOportunityId}`);
      }
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured.");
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
          timeout: 5000,
        }
      );

      setSignUpEnabled(true);
      router.push("/sign-in");
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured.");
      }
      setSignUpEnabled(true);
    }
  };

  function verifyCaptchaToken(e: any) {
    e.preventDefault();

    try{
      setSignUpEnabled(false);
      turnstileId = turnstile.render('#captcha-container', {
        sitekey: `${process.env.NEXT_PUBLIC_CAPTCHA_SITEKEY}`,
        theme: 'light',
        callback: async function(token: string) {
            console.log(`Challenge Success ${token}`);

            const captchaStatusResponse = await axios.post(
              `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/verify-captcha`,
              {token: token},
              {
                timeout: 5000,
              }
            );

            const captchaStatus = await captchaStatusResponse.data;

            if (captchaStatus.success) {
              console.log("verification ok")
              signUpFunction(e);
            } else {
              setError("Invalid captcha.")
              setSignUpEnabled(true);
            }
        },
      });
    }catch{
      signUpFunction(e);
    }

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
            placeholder="Full Name"
            className="signin--inputFullname p-2 text-center border  rounded-full w-full placeholder-gray-500 mb-3"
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
            className="signin--inputEmail p-2 text-center border  rounded-3xl w-full placeholder-gray-500 mb-3"
          />
          <div className="singup--web2pw relative">
            <input
              type={passwordVisible ? "text" : "password"}
              id="password"
              name="password"
              onChange={handleChangePassword}
              autoComplete="password"
              disabled={verificationVisible}
              required
              placeholder="Password"
              className="signin--inputPassword p-2 text-center border  rounded-full w-full placeholder-gray-500 mb-3"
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
              className="signin--inputPassword p-2 text-center border mb-4 rounded-full w-full placeholder-gray-500"
            />
          ) : (
            <div className="flex h-6 items-center justify-center gap-x-2 mt-2 mb-2">
              <input
                type="checkbox"
                defaultChecked={isChecked}
                onClick={handleCheckboxChange}
                id="privacy-check"
                name="privacy-check"
                className="h-4 w-4 rounded border-gray-300 text-amber-300 focus:ring-amber-400"
              />
              <label htmlFor="privacy-check" className="font-light text-xs  ">
                I accept{" "}
                <Link
                  href="/terms-and-conditions"
                  className="underline font-semibold hover:text-amber-400"
                  target="_blank"
                >
                  Terms & Conditions
                </Link>
              </label>
            </div>
          )}

          {verificationVisible && verificationResendVisible ? (
            <div className="text-center  text-gray-800 italic text-sm mt-3 mb-5">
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

      <div id="captcha-container" className="p-2" >
        
        </div>
        
          <div className="signup--cta">
            <button
              type="submit"
              onClick={
                verificationVisible ? verifyEmailFunction : verifyCaptchaToken
                //verificationVisible ? verifyEmailFunction : signUpFunction
              }
              className="btn "
              disabled={!(signUpEnabled && isChecked)}
            >
              Create Account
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
