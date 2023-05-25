import Image from "next/image";
import tierFirst from "../public/images/firstPass-500.png";
import "../styles/components/_checkout-web3.scss";
import "../styles/_button.scss";

export const CheckoutWeb3 = (params: any) => {
  return (
    <div className="checkout  ">
      <h1 className="checkout--title text-2xl font-bold mb-4">
        Crypto Payments Options
      </h1>
      <div className="checkout--heading  p-5  flex justify-around  align-middle items-center rounded-3xl mx-12 bg-gradient-to-r from-yellow-100 via-yellow-300 to-yellow-500    ">
          <div className="checkout--tier  ">
            <h2 className="font-bold">First Boarding Pass</h2>

            <Image
              className="mx-auto rotate-12 hover:scale-110"
              src={tierFirst}
              width={300}
              height={250}
              alt="Logo Vacabee"
            />
          </div>
          <div className="checkout--price  text-center">
            <h2 className="">You`ve to pay.</h2>
            <h1 className="font-bold border my-2 p-2  rounded-xl drop-shadow-xl bg-white text-xl">
              0.005 USDT
            </h1>
           <div className="checkout--buttons flex justify-center">
           <button className="checkout--btn3 font-bold m-2 drop-shadow-xl border ">DAI</button>
           <button className="checkout--btn3 font-bold m-2 drop-shadow-xl border">USDT</button>

           </div>
            <button className="btn  drop-shadow-xl border">Mint NFT</button>
          </div>
      </div>
    </div>
  );
};