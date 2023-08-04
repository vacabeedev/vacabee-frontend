import "../styles/pages/_loading-page.scss";
import "../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../public/images/vacabe-logo-white.png";

export const Loading = () => {
  return (
    <div className="container w-full   h-screen justify-center items-center content-center  mx-auto flex bg-cover  ">
      <div className="settings   w-full">
        <div className="settings--header pt-5 mx-12 flex justify-between">
          <div className="home--logo pt-5">
          </div>
        </div>
        <div className="flex justify-center h-screen   content-center  items-center text-center animate-pulse">
            <Image
                src={vacabeeLogo}
                width={180}
                height={90}
                alt="Logo Vacabee"
              />
        </div>
      </div>
    </div>
  );
}
