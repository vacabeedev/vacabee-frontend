'use client';
import "../../styles/pages/_settings-page.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import signBack from '../../public/images/sign-in-back.png'
import Link from "next/link";
import { useState } from "react";
import axios from "axios";
import { getToken } from "@/util/auth";
import { useRouter } from 'next/navigation'

export default function SettingsPage() {

  const router = useRouter();
  const [error, setError] =useState('');

  function isValidPassword(event: any) {
      let pw = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*_=+-]).{8,16}$/;
      return pw.test(event);
  }


  const [password, setPassword] = useState("");
  const handleChangePassword = (event:any) => {
      setPassword(event.target.value);
  };
  
  const [password1, setPassword1] = useState("");
  const handleChangePassword1 = (event:any) => {
      setPassword1(event.target.value);
  };
  
  const [password2, setPassword2] = useState("");
  const handleChangePassword2 = (event:any) => {
      setPassword2(event.target.value);
  };
  
	const [saveEnabled, setSaveEnabled] = useState(true);


  const resetPasswordFunction = async () => {
    
    if (!isValidPassword(password)) {
      setError("Old password is invalid.");
      return;
    }
    if (!isValidPassword(password1)) {
      setError("Password must contain at least 8 characters, one uppercase and one lowercase letter, at least one number, at least one character.");
      return;
    }
    setError("");
    try{
        if(!password || (!(password1 === password2)))
        {
            setError("Passwords do not match");
            return;
        }

        setSaveEnabled(false);
        const requestBody = {
            oldPassword: password,
            newPassword: password1
        };
        const response = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/reset-password-user-web2`,
            requestBody,
            {
                timeout: 5000,
                headers:{"x-access-token":getToken()}
            }
        );
        
        setSaveEnabled(true);
        router.push("/home");
    }
    catch{setSaveEnabled(true);}
};

  return (
    <div className="container w-full   h-full  mx-auto flex bg-cover  ">
      <div className="settings   w-full">
        <div className="settings--header pt-5 mx-12 flex justify-between">
          <div className="home--logo pt-5">
            <Link href={"/"}>
              <Image
                src={vacabeeLogo}
                width={180}
                height={90}
                alt="Logo Vacabee"
              />
            </Link>
          </div>
          <div className="settings--actions flex gap-x-4 pt-4">
            <Link href='/home' className="hover:scale-110">
              <Image src={signBack} width={40} height={40} alt="Back" />
            </Link>
          </div>
        </div>
        <div className="settings--content flex justify-center  items-center text-center ">
           
          <div className="settings--form bg-white/20 p-20  mx-2 rounded-3xl ">
          <h2 className="text-white text-2xl pb-4">Change Password</h2>
          <input
              type="password"
              id="password"
              name="password"
              autoComplete="password"
              onChange={handleChangePassword}
              required
              placeholder="Old Password"
              className="signin--inputPassword p-2 mb-5 text-center border  rounded-3xl  placeholder-gray-500"
            />
            <input
              type="password"
              id="password"
              name="password"
              autoComplete="password"
              onChange={handleChangePassword1}
              required
              placeholder="New Password"
              className="signin--inputPassword p-2 mb-5 text-center border  rounded-3xl  placeholder-gray-500"
            />
            <input
              type="password"
              id="password"
              name="password"
              autoComplete="password"
              onChange={handleChangePassword2}
              required
              placeholder="Confirm New Password"
              className="signin--inputPassword p-2 mb-5 text-center border  rounded-3xl  placeholder-gray-500"
            />
            <div className="error-info pb-4 w-2/3 text-center justify-center mx-auto">	{error && (
                  <p className="text-rose-600 pt-2 text-sm text-center">{error}</p>
                )}
            </div>
            <button disabled={!saveEnabled} onClick={resetPasswordFunction} className="btn mx-auto  ">Save changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}
