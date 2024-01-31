"use client";
import "../../styles/pages/_settings-page.scss";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import signBack from "../../public/images/sign-in-back.png";
import Link from "next/link";
import { useState } from "react";
import axios from "axios";
import { getAxiosConfig } from "@/util/auth";
import { useRouter } from "next/navigation";

import Image from "next/image";
import eyeIcon from "../../public/icons/password_eye.svg";
import eyeCrossedIcon from "../../public/icons/password_eye_crossed.svg";

export default function SettingsPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  function isValidPassword(event: any) {
    let pw = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*_=+-]).{8,}$/;
    return pw.test(event);
  }

  const [password, setPassword] = useState("");
  const handleChangePassword = (event: any) => {
    setPassword(event.target.value);
  };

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

  const [saveEnabled, setSaveEnabled] = useState(true);

  const resetPasswordFunction = async () => {
    if (!isValidPassword(password)) {
      setError("Old password is invalid.");
      return;
    }
    if (!isValidPassword(password1)) {
      setError(
        "Password must contain at least 8 characters, one uppercase and one lowercase letter, at least one number, at least one character."
      );
      return;
    }
    setError("");
    try {
      if (!password || !(password1 === password2)) {
        setError("Passwords do not match");
        return;
      }

      setSaveEnabled(false);
      const requestBody = {
        oldPassword: password,
        newPassword: password1,
      };
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/reset-password-user-web2`,
        requestBody,
        getAxiosConfig(15000)
      );

      setSaveEnabled(true);
      router.push("/home");
    } catch {
      setSaveEnabled(true);
    }
  };

  return (
    <div className="container w-full   h-full  mx-auto flex bg-cover  ">
      <div className="settings   w-full">
        <div className="settings--header   flex items-center content-center justify-between">
          <div className="settings--logo ">
            <Link href={"/"} legacyBehavior passHref={true}>
              <a>
                <Image
                  src={vacabeeLogo}
                  width={180}
                  height={90}
                  alt="Logo Vacabee"
                />
              </a>
            </Link>
          </div>
          <div className="settings--actions flex justify-center content-center items-center ">
            <Link href="/home">
              <p className=" ">Back</p>
            </Link>
          </div>
        </div>
        <div className="settings--content flex justify-center  items-center text-center ">
          <div className="settings--form ">
            <h2 className="settings--title">Change Password</h2>
            <input
              type="password"
              id="password"
              name="password"
              autoComplete="password"
              onChange={handleChangePassword}
              required
              placeholder="Old Password"
              className="settings--inputPassword p-2 text-center w-full placeholder-gray-500"
            />
            <div className="w-full relative">
              <input
                type={passwordVisible ? "text" : "password"}
                id="password"
                name="password"
                autoComplete="password"
                onChange={handleChangePassword1}
                required
                placeholder="New Password"
                className="settings--inputPassword  p-2 text-center w-full placeholder-gray-500"
              />

              <i
                className="settings--eye absolute p-2"
                onClick={handleOnClickPassword}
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
            <input
              type="password"
              id="password"
              name="password"
              autoComplete="password"
              onChange={handleChangePassword2}
              required
              placeholder="Confirm New Password"
              className="settings--inputPassword  p-2 text-center w-full placeholder-gray-500"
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
              disabled={!saveEnabled}
              onClick={resetPasswordFunction}
              className="settings--saveBtn mx-auto  "
            >
              Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
