import "../../styles/pages/_page-404.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import Link from "next/link";

export default function GuestPasses() {
  return (
    <div className="container h-full  ">
      <div className="page404 flex gap-7 h-screen  flex-col justify-center item-center ">
        <div className="page404--logo  justify-center  item-center ">
          <Image
            className="mx-auto"
            src={vacabeeLogo}
            width={200}
            height={70}
            alt="Logo Vacabee"
          />
        </div>
        <div className="page404--text">
          <h1 className="page404--404 text-8xl font-bold py-10">Work in progress!</h1>
          <h2 className="page404--title text-6xl font-bold py-5">
            We are currently working on this.
          </h2>
          <h3 className="page404--subtitle text-4xl py-4 ">
            Sorry for the inconvenience. We hope to see you back in a day or two.
          </h3>
        </div>
        <div className="page404--cta mx-auto">
          <Link href={"/"} className="btn">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
