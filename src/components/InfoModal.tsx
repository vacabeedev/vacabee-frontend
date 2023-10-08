import { useState } from "react";
import "../styles/components/_infomodal.scss";
import Image from "next/image";
import infoIcon from "../public/images/info-vacabee.png";

export const InfoModal = () => {
  const [showInfoModal, setShowInfoModal] = useState(false);
  return (
    <div className="infomodal--container">
      <button
        className="btn font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        type="button"
        onClick={() => setShowInfoModal(true)}
      >
        View Modal
      </button>
      <button
        className="btn font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        type="button"
        onClick={() => setShowInfoModal(false)}
      >
        Close Modal
      </button>

      {showInfoModal ? (
        <>
          <div className="infomodal--container">
            <div className="infomodal--content flex flex-col justify-center items-center content-center">
              <div className="infomodal--title">
                <Image
                  className="rounded-t-lg mx-auto"
                  src={infoIcon}
                  width={80}
                  height={80}
                  alt="Travel Vacabee"
                />
                <h1 className="text-white text-center">INFO</h1>
              </div>
              <div className="infomodal--message py-6">
                <h4 className="text-white text-center px-2 font-bold">
                  Your membership and contracted benefits will be available
                  <br />
                  before October 31
                </h4>
              </div>
              <div className="infomodal--footer">
                <button
                  className="btn font-bold uppercase text-sm px-2 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                  type="button"
                  onClick={() => setShowInfoModal(false)}
                >
                  Close Modal
                </button>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
};
