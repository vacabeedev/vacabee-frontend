import "../styles/components/_infomodal.scss";
import Image from "next/image";
import infoIcon from "../public/images/info-vacabee.png";

export const InfoModalStripe = ({
  message,
  closeModal
}: {
  message: string | null;
  closeModal: (e: any) => void;
}) => {
  return (
    <div className="infomodal--container">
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
            {/* <h1 className="text-white text-center">INFO</h1> */}
          </div>
          <div className="infomodal--message py-6 flex flex-col">
            <div className="text-rose-600 pt-2 text-sm text-center">
              {message}
            </div>
            <h4 className="text-center px-2 font-bold">
              There was an error with your payment. 
              <br />
              Please refresh the page and try again 
              <br />
              or contact our customer service: 
              <br />
              +1 877 469 6366 
              <br />
              or
              <br /> 
              support@vacabee.com
            </h4>
          </div>
          <div className="infomodal--footer">
            <button
              className="btn font-bold text-sm px-2 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
              type="button"
              onClick={closeModal}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
