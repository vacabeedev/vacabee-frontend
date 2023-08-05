import "../styles/pages/_loadingMrbee-page.scss";
import "../styles/_button.scss";
import Image from "next/image";
import logoMrbee from "../public/images/mrbee-face-500.png";

export const LoadingMrBee = () => {
  return (
    <div className=" w-full mt-8 h-full justify-center items-center content-center flex bg-cover  ">
      <div className="settings1 ">
        <div className="settings1--header h-full pt-5 mx-12 flex justify-center items-center content-center">
          <div className="home--logo pt-5"></div>
        </div>
        <div className="flex justify-center content-center  text-center animate-spin ">
          <Image src={logoMrbee} width={90} height={90} alt="Logo Vacabee" />
        </div>
        <p className="text-center pt-4">Loading...</p>
      </div>
    </div>
  );
};
