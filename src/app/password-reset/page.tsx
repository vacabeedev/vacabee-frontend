"use client";
import "../../styles/pages/_settings-page.scss";
import "../../styles/pages/_sign-in.scss";
import "../../styles/_button.scss";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import Link from "next/link";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

import Image from "next/image";
import eyeIcon from "../../public/icons/password_eye.svg";
import eyeCrossedIcon from "../../public/icons/password_eye_crossed.svg";

export default function PasswordReset(params: any) {
  const passwordResetCode =
    params && params.searchParams && params.searchParams.passwordResetCode
      ? params.searchParams.passwordResetCode
      : "";

  const router = useRouter();
  const [error, setError] = useState("");
  const [password1, setPassword1] = useState("");
  const handleChangePassword1 = (event: any) => {
    setPassword1(event.target.value);
  };
  const [passwordVisible, setPasswordVisible] = useState(false);
  const handleOnClickPassword = (event: any) => {
    setPasswordVisible(!passwordVisible);
  };
  const [password2, setPassword2] = useState("");
  const handleChangePassword2 = (event: any) => {
    setPassword2(event.target.value);
  };

  function isValidPassword(event: any) {
    let pw = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!.@#$%^&*_=+-]).{8,}$/;
    return pw.test(event);
  }
  
  const [resetEnabled, setResetEnabled] = useState(true);

  const resetPasswordFunction = async (event:any) => {
    
    event?.preventDefault();

    if (!isValidPassword(password2)) {
      setError(
        "Password must contain at least 8 characters, one uppercase and one lowercase letter, at least one number, at least one character."
      );
      return;
    }
    setError("");

    try {
      if (!(password1 === password2)) {
        setError("Passwords do not match");
        return;
      }

      setResetEnabled(false);

      const requestBody = {
        password: password1,
        passwordResetCode: passwordResetCode,
      };

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/reset-password-web2`,
        requestBody,
        {
          timeout: 15000,
        }
      );

      if (response.status == 200) {
        router.push("/sign-in");
      }
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured.");
      }
      setResetEnabled(true);
    }
  };

  return (
    <div className="container w-full   h-full  mx-auto flex bg-cover  ">
      <div className="settings   w-full">
        <div className="settings--header pt-5 mx-12 flex justify-center">
          <div className="settings--logo pt-5">
            <Link href={"/"}>
              <Image
                src={vacabeeLogo}
                width={180}
                height={90}
                alt="Logo Vacabee"
              />
            </Link>
          </div>
        </div>
        <div className="settings--content flex justify-center  items-center text-center ">
          <div className="settings--form bg-white/20 p-20  mx-2 rounded-3xl ">
            <h2 className="text-white text-2xl pb-4">Set New Password</h2>
            <form>
              <div className="w-full relative">
                <input
                  type={passwordVisible ? "text" : "password"}
                  id="password1"
                  name="password1"
                  autoComplete="password"
                  onChange={handleChangePassword1}
                  required
                  placeholder="New Password"
                  className="signin--inputPassword p-2 w-full mb-5 text-center border  rounded-3xl  placeholder-gray-500"
                />
                <i
                  className="settings--eye absolute p-2"
                  onClick={handleOnClickPassword}
                >
                  <Image
                    style={{ display: "inline-block" }}
                    src={passwordVisible ? eyeIcon : eyeCrossedIcon}
                    width={23}
                    height={20}
                    alt="eye"
                  />
                </i>
              </div>
              <input
                type="password"
                id="password2"
                name="password2"
                autoComplete="password"
                onChange={handleChangePassword2}
                required
                placeholder="Confirm New Password"
                className="signin--inputPassword p-2 mb-5 text-center border  rounded-3xl  placeholder-gray-500"
              />
              <div className="error-info pb-4 w-2/3 text-center justify-center mx-auto">
                {" "}
                {error && (
                  <p className="text-rose-600 pt-2 text-sm text-center">
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="signin--btn  mx-auto  "
                onClick={resetPasswordFunction}
                disabled={!resetEnabled}
              >
                Save changes
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
