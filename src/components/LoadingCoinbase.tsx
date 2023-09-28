import "../styles/pages/_loading-page.scss";
import "../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../public/images/vacabe-logo-white.png";

export const LoadingCoinbase = () => {
  return (
    <div className="container w-full   h-screen justify-center items-center content-center  mx-auto flex bg-cover  ">
      <div className="settings   w-full">
        <div className="settings--header pt-5 mx-12 flex justify-between">
          <div className="home--logo pt-5">
          </div>
        </div>
        <div className="flex justify-center h-screen content-center  items-center text-center animate-pulse flex-col">
            <Image
                src={vacabeeLogo}
                width={180}
                height={90}
                alt="Logo Vacabee"
              />
              <p className="pt-6 px-3 text-gray-300 font-semibold">Waiting for transaction confirmation on the blockchain network...</p>
        </div>
      </div>
    </div>
  );
}
