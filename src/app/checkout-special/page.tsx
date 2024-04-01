"use client";
// import "../../styles/pages/_sign-up.scss";
import "../../styles/pages/_checkout.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import bg from '../../public/images/vacabee-hotel-offer-ny.jpeg';
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import { useEffect, useState } from "react";

import { CheckoutWeb2 } from "@/components/CheckoutWeb2";

import { StripeElementsOptions, loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { getAxiosConfig, getSpecialOffers, shouldUserHaveAccess, shouldUserPay, validateToken } from "@/util/auth";
import { useRouter } from "next/navigation";
import { Loading } from "@/components/Loading";
import { InfoModalStripe } from "@/components/InfoModalStripe";
import { CheckoutWeb2Special } from "@/components/CheckoutWeb2Special";

let emailTmp = "";

export default function CheckoutFiatSpecial(params: any) {
  const router = useRouter();
  const [validated, setValidated] = useState(false);

  let special_use =
    params && params.searchParams && params.searchParams.special
      ? params.searchParams.special
      : -1;
  let special_offer =
    params && params.searchParams && params.searchParams.offer
      ? params.searchParams.offer
      : -1;
      
  const referralId =
    params && params.searchParams && params.searchParams.ref
      ? params.searchParams.ref
      : "";

  const discountCode = 
    params && params.searchParams && params.searchParams.discountCode
    ? params.searchParams.discountCode
    : "";

  const paymentType =
    params && params.searchParams && params.searchParams.type
    ? params.searchParams.type
    : "";
      
  const isCrypto =
    (params && params.searchParams && params.searchParams.isCrypto
      ? params.searchParams.isCrypto
      : "") == 'true';

  // console.log("payment type " + paymentType)
      
  const oppGhl =
  params && params.searchParams && params.searchParams.oppGhl
    ? params.searchParams.oppGhl
    : "";

  let obj1 = { special_use: special_use, special_offer: special_offer, 
    referralId: referralId, oppGhl, email:emailTmp, type: paymentType,
    offerEvent: null, discountCode, isCrypto };

  const [offers, setOffers] = useState<any[]>([]);
  const [objGlobal, setObjGlobal] = useState<any>();

  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();      
      if (validateTokenData && shouldUserHaveAccess(validateTokenData)) {   // NOTE: pogledati ovo za upgrade
        router.push("/home");
      }

      const offTmp = await getSpecialOffers();

      if(!offTmp || offTmp.length == 0){
        setShowInfoModal(true);
        return;
      }

      if(special_offer < 0){
        obj1.offerEvent = offTmp[0];
        obj1.special_offer = offTmp[0].idNum;
        obj1.special_use = (offTmp[0].events.filter((el:any) => {return el.active;})[0])?.idNum;
      }else{
        const tmpOff = offTmp.find((el1:any)=>{return el1.idNum == special_offer});
        if(tmpOff){
          obj1.offerEvent = tmpOff;
          obj1.special_offer = tmpOff.idNum;   
          const tmpOffIn = (tmpOff.events.filter((el:any) => {return (el.active && el.idNum == special_use);})[0])?.idNum;
          if(tmpOffIn){
            obj1.special_use = tmpOffIn;
          }else{
            obj1.special_use = (tmpOff.events.filter((el:any) => {return el.active;})[0])?.idNum;
          }
        }
      }
      setObjGlobal(obj1);
      setOffers(offTmp);
      setValidated(true);
    };

    validateTokenTemp();
    
  }, [special_use, special_offer, router]);
  
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [infoModalError, setInfoModalError] = useState("");

  const setShowInfoModalStripe = (e:any) => {
    setShowInfoModal(true);
  }  

  if (!validated) {
    return <>
      <Loading />
      {showInfoModal && <InfoModalStripe message={infoModalError} closeModal={() => {setShowInfoModal(false);}}/>}
    </>;
  }

  return (
    <>
      <div className="container web2bckg h-full  mx-auto flex bg-cover bg-center bg-fixed">
        <div className="checkout w-full   ">
          <div className="checkout--header flex justify-left items-center content-center  ">
            <Image
              src={vacabeeLogo}
              width={200}
              height={70}
              alt="Logo Vacabee"
            />
          </div>
         
          <div className="checkout--contentSpecial  mx-auto content-center   justify-center items-center ">
              <div>
                <h2 className="text-center text-white uppercase">Choose Event</h2>
              </div>
              <div className="checkout--chooseEvent flex justify-center gap-x-4 content-center items-center">
                {
                  offers?.map((offer:any)=>{
                    return (
                      <div  key={offer.idNum}
                      className={objGlobal?.special_offer==offer.idNum ? "checkout--eventBox checkout--eventActive" : "checkout--eventBox"} 
                      style={{ backgroundImage: `url(${offer.imgUrl})`,backgroundRepeat:'no-repeat',
                        backgroundSize:'cover', boxShadow:'inset 0 0 0 2000px rgba(23, 23, 23, 0.8)',
                        cursor:'pointer'}}
                      onClick={()=>{
                        setObjGlobal(null);
                        obj1.special_offer = offer.idNum;
                        obj1.offerEvent = offer;
                        obj1.special_use = (offer.events.filter((el:any) => {return el.active;})[0])?.idNum;
                        setObjGlobal(obj1);
                      }}>
                        <h1>{offer.h1}</h1>
                        <p>{offer.h2}</p>
                      </div>
                    )
                  })
                }
              </div>
              {
                (objGlobal && objGlobal.offerEvent) &&
              <CheckoutWeb2Special 
                objectIn={objGlobal} 
                showInfoStripeModal={setShowInfoModalStripe} 
                setInfoStripeModalError={setInfoModalError}/>              
              }
              {showInfoModal && <InfoModalStripe message={infoModalError} closeModal={() => {setShowInfoModal(false);}}/>}
            
          </div>
        </div>
      </div>
    </>
  );
}
