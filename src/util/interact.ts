require("dotenv").config();

const alchemyKey = "https://eth-rinkeby.alchemyapi.io/v2/BMcGhEIOfgRSfcCUfnR3ltkwTSn_FtXo";
const contractABI = require("../app/contract/contract-abi.json");
const contractAddress = "0x08858bff8a17e9157e7f227aac0400157d368f39";

const infuraProjectId  = process.env.INFURA_API_KEY;

const { createAlchemyWeb3 } = require("@alch/alchemy-web3");
const web3 = createAlchemyWeb3(alchemyKey);


// const MMSDK = new MetaMaskSDK();
// const ethereum = MMSDK.getProvider();


// export const connectWallet = async () => {
//   if (ethereum) {
//     try {
//       const addressArray = await ethereum.request({
//         method: "eth_requestAccounts",
//       });
//       const obj = {
//         status: "👆🏽 Mint an NFT, or log in!",
//         address: addressArray ? addressArray[0 as keyof unknown] : null,
//       };
//       return obj;
//     } catch (err:any) {
//       return {
//         address: "",
//         status: "😥 " + err.message,
//       };
//     }
//   } else {
//     return {
//       address: "",
//       status: "You must install Metamask, a virtual Ethereum wallet, in your browser."
//     }
//   }
// };

// export const getCurrentWalletConnected = async () => {
//   if (ethereum) {
//     try {
//       const addressArray = await ethereum.request({
//         method: "eth_accounts",
//       });
//       if (addressArray && (<any>addressArray).length > 0) {
//         return {
//           address: addressArray ? addressArray[0 as keyof unknown] : null,
//           status: "👆🏽 Write a message in the text-field above.",
//         };
//       } else {
//         return {
//           address: "",
//           status: "🦊 Connect to Metamask using the top right button.",
//         };
//       }
//     } catch (err:any) {
//       return {
//         address: "",
//         status: "😥 " + err.message,
//       };
//     }
//   } else {
//     return {
//       address: "",
//       status: "You must install Metamask, a virtual Ethereum wallet, in your browser."
//     }
//   }
// };

// export const createSignature = async (address:any, message:any) => {
//   try {
//     if(ethereum){
//       return await ethereum.request({ method: 'personal_sign', params: [message, address, ""] });
//     }else{
//       throw new Error("no wallet");
//     }
//   } catch (error) {
//       console.error(error);
//   }
// }


// export const mintNFT = async () => {

//   window.contract = await new web3.eth.Contract(contractABI, contractAddress);

//   const transactionParameters = {
//     to: contractAddress, // Required except during contract publications.
//     from: ethereum.selectedAddress, // must match user's active address.
//     data: window.contract.methods
//       .mint()
//       .encodeABI(),
//     value: "0x11C37937E08000"
//   };

//   try {
//     const txHash = ethereum.request({
//       method: "eth_sendTransaction",
//       params: [transactionParameters],
//     });
//     return {
//       success: true,
//       status:
//         "✅ Check out your transaction on Etherscan: https://rinkeby.etherscan.io/tx/" +
//         txHash,
//     };
//   } catch (error:any) {
//     return {
//       success: false,
//       status: "😥 Something went wrong: " + error.message,
//     };
//   }
// };
