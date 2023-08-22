import "./_boomerang.scss";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import linkIcon from "../../public/images/copycb.png";
import carIcon from "../../public/icons/electric-car.svg";
import hotelIcon from "../../public/icons/review.svg";
import surfIcon from "../../public/icons/surfing.svg";

import Image from "next/image";
import Link from "next/link";

export default function Boomerang() {
  return (
    <div className="boomerang py-10">
      <div className="boomerang-content flex flex-col gap-y-4 justify-center content-center items-center">
        <div className="boomerang--logo mx-auto">
          <Link href={"/"}>
            <Image
              className="mx-auto"
              src={vacabeeLogo}
              width={200}
              height={70}
              alt="Logo Vacabee"
            />
          </Link>
        </div>
        <div className="boomerang--title">
          <h1>BOOMERANG REWARDS</h1>
          <h3>Send savings. Receive Rewards.</h3>
        </div>
        <div className="boomerang--box1 flex flex-row  justify-center">
          <div className="boomerang--listbox ">
            <h3>
              Invite your <span>friends</span> and earn rewards!
            </h3>
            <ul>
              <li>Send invite to your friends</li>
              <li>Friends create free account</li>
              <li>Friends can book discounted travel</li>
              <li>You earn Reward Credits</li>
            </ul>
            <div className="boomerang--copyClip flex mt-4 justify-center">
              <Link href={"/"}>
                <Image
                  className="hover:scale-105"
                  src={linkIcon}
                  width={190}
                  height={60}
                  alt="link icon"
                />
              </Link>
            </div>
          </div>
          <div className="boomerang--formbox  ">
            <h3>Send an email. Invite friends to join for free.</h3>
            <div className="boomerang--form py-4 grid grid-cols-1   justify-center">
              <form>
                <div className="boomerang--formName grid grid-cols-2 gap-2 my-2 px-4">
                  <input type="text" placeholder="First Name" />
                  <input type="text" placeholder="Last Name" />
                </div>
                <div className="boomerang--formEmail grid grid-cols-2 gap-2 my-2 px-4">
                  <input type="email" placeholder="Email" />
                  <input type="email" placeholder="Confirm Email" />
                </div>
                <div className="boomerang--formCountry grid grid-cols-2 gap-2 my-2 px-4">
                  <select placeholder="Country of Residence">
                    <option selected>Country of Residence </option>
                  </select>
                  <select placeholder="Preferred Language">
                    <option selected>Preferred Language </option>
                  </select>
                </div>
                <div className="boomerang--formTerms">
                  <h4>
                    By inviting your friend, you agree to the{" "}
                    <Link href={"/"}>
                      <span>Boomerang Rewards Terms and Conditions.</span>
                    </Link>
                  </h4>
                </div>
                <div className="boomerang--formBtn flex justify-center">
                  <button>Send</button>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className="boomerang--box2">
          <h2>
            <span>50%</span> For You
          </h2>
          <h4>
            Earn 50% of the saving in Reward Credits when friends book hotels.
          </h4>
          <h3>How it works</h3>
          <div className="boomerang--saving">
            <h3>Sample Hotel Savings : $500</h3>
            <div className="flex flex-row justify-evenly items-center my-4">
              <div className="boomerang--saving1">
                <h4>Friends save : $250</h4>
              </div>
              <div className="boomerang--saving2">
                <h4>
                  You save : <span>$250</span>
                </h4>
              </div>
            </div>
          </div>
        </div>
        <div className="boomerang--box3">
          <h2>
            <span>50%</span> For Friends
          </h2>
          <h4>
            Friends receive 50% of your savings on top hotels and resorts
            worldwide.
          </h4>
          <h3>Friends Will Have Access to Book</h3>
          <div className="boomerang--access">
            <div className="flex flex-row justify-evenly items-center my-4">
              <div className="boomerang--access1 justify-center">
                <Image
                  className="hover:scale-105  mx-auto"
                  src={carIcon}
                  width={90}
                  height={90}
                  alt="car icon"
                />
                <h4 className="text-center">Car</h4>
              </div>
              <div className="boomerang--access2">
                <Image
                  className="hover:scale-105  mx-auto"
                  src={hotelIcon}
                  width={90}
                  height={90}
                  alt="hotel icon"
                />
                <h4 className="text-center">Hotels</h4>
              </div>
              <div className="boomerang--access3">
                <Image
                  className="hover:scale-105 mx-auto"
                  src={surfIcon}
                  width={90}
                  height={90}
                  alt="surf icon"
                />
                <h4 className="text-center">Car</h4>
              </div>
            </div>
          </div>
        </div>
        <div className="boomerang--box4">
          <h2>Learn More About Boomerang Rewards</h2>
        </div>
        <div className="boomerang--videoBox flex justify-center">
          <iframe
            src="https://player.vimeo.com/video/838146233?h=2e6dd669d7"
            allow="autoplay; fullscreen"
            style={{ width: "100%", height: "600px" }}
          ></iframe>
        </div>
      </div>
    </div>
  );
}
