import "../../styles/pages/_settings-page.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import logoutVacabee from "../../public/images/logout-vacabee.png";
import Link from "next/link";
import settingsImg from "../../public/images/settings.png";

export default function SettingsPage() {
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
            <Link href={"#"} className="hover:scale-110">
              <Image src={settingsImg} width={40} height={40} alt="Logout" />
            </Link>
            <Link href={"#"} className="hover:scale-110">
              <Image src={logoutVacabee} width={40} height={40} alt="Logout" />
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
              required
              placeholder="Old Password"
              className="signin--inputPassword p-2 mb-5 text-center border  rounded-3xl  placeholder-gray-500"
            />
            <input
              type="password"
              id="password"
              name="password"
              autoComplete="password"
              required
              placeholder="New Password"
              className="signin--inputPassword p-2 mb-5 text-center border  rounded-3xl  placeholder-gray-500"
            />
            <input
              type="password"
              id="password"
              name="password"
              autoComplete="password"
              required
              placeholder="Confirm New Password"
              className="signin--inputPassword p-2 mb-5 text-center border  rounded-3xl  placeholder-gray-500"
            />
            <button className="btn mx-auto  ">Save changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}
