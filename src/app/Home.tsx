"use client";

import { ethers, getDefaultProvider } from "ethers";

import { ERC721_ABI } from "./erc20-abi";

const nftAddress = "0x068e750729b8671235d866a8fd38C61BE3eb2C3e";

// async function priceCalculation(tier: number) {
//   const erc20 = new ethers.Contract(erc20address, erc20, client.getProvider());
//   const erc721 = new ethers.Contract(nftAddress, ERC721_ABI, client.getProvider());

//   const decimals: BigNumber = await erc20.decimals();
//   const nftPrice: BigNumber = await erc721.tierPrices(tier);
//   const finalPrice = nftPrice.div(ethers.constants.WeiPerEther).mul(BigNumber.from(10).pow(decimals));
//   console.log(finalPrice.toString());
// }

// async function handleApprove(address: string) {
//   const provider = getDefaultProvider("goerli");
//   console.log(provider.network);
//   const erc721 = new ethers.Contract(nftAddress, ERC721_ABI, client.getProvider());
//   const erc20 = new ethers.Contract(erc20address, erc20ABI, client.getProvider());
//   await priceCalculation(0);
//   // console.log(await erc20.balanceOf(address));
//   // console.log(await erc20.approve(address, nftAddress, ));
// }

// import "../styles/globals.css";
// import { useMemo, useState } from "react";
// import Head from "next/head";
// import {
//   Box,
//   Button,
//   HStack,
//   Input,
//   Text,
//   VStack,
// } from "@chakra-ui/react";
// import { IWeb3Context, useWeb3Context } from "./web3-stuff/context/Web3Context";
// import useGetTokenBalance from './web3-stuff/hooks/getTokenBalance';
// import useSignMessage from './web3-stuff/hooks/signMessage';
// import useMint from './web3-stuff/hooks/useMint';

// const GoerliChainId = 5;

export default function Home() {
  // const {
  //   connectWallet,
  //   disconnect,
  //   state: { isAuthenticated, address, currentChain },
  // } = useWeb3Context() as IWeb3Context;

  // const { tokenBalance } = getTokenBalance();
  // const { getSignature, loading } = useSignMessage();
  // const { mint, mintLoading } = useMint(2); // TODO: Set tier

  // const [newMessage, setNewMessage] = useState<string>("");

  // const correctNetwork = useMemo(() => {
  //   return currentChain === GoerliChainId;
  // }, [currentChain]);

  // const handleSubmit = async (e: any) => {
  //   e.preventDefault();
  //   if (newMessage.trim() === "") return;

  //   console.log("CALLING GET SIGNATURE");

  //   await getSignature(newMessage);
  // };

  // const handleMint = async (e: any) => {
  //   e.preventDefault();

  //   console.log("CALLING HANDLE MINT");

  //   await mint();
  // }

  // return (
  //   <div>
  //     <Head>
  //       <title>Next + Ethers dApp</title>
  //     </Head>
  //     <HStack
  //       width="full"
  //       as="header"
  //       height="80px"
  //       px={4}
  //       alignItems="center"
  //       bg="gray.100"
  //     >
  //       <HStack as="nav" width="full" justifyContent="space-between">
  //         <HStack>
  //           {!isAuthenticated ? (
  //             <Button
  //               onClick={connectWallet}
  //               variant="solid"
  //               bg="blue.400"
  //               colorScheme="blue"
  //               gap={2}
  //               color="white"
  //             >
  //               Connect wallet
  //             </Button>
  //           ) : (
  //             <Button
  //               onClick={disconnect}
  //               variant="solid"
  //               bg="red.400"
  //               colorScheme="red"
  //               color="white"
  //               gap={2}
  //             >
  //               Disconnect
  //             </Button>
  //           )}
  //         </HStack>
  //       </HStack>
  //     </HStack>
  //     {isAuthenticated &&
  //       (correctNetwork ? (
  //         <VStack ml={4} mt={4} spacing={4} alignItems="flex-start">
  //           <Text>
  //             Token balance: {tokenBalance ? tokenBalance: "Loading..." }
  //           </Text>
  //           <Box
  //             onSubmit={handleSubmit}
  //             as="form"
  //             display="flex"
  //             flexDirection="column"
  //             gap={4}
  //           >
  //             <Input
  //               type="text"
  //               placeholder="Enter new message..."
  //               variant="flushed"
  //               colorScheme="blue"
  //               name="message"
  //               value={newMessage}
  //               onChange={(e) => setNewMessage(e.target.value)}
  //             />
  //             <Button
  //               type="submit"
  //               variant="solid"
  //               bg="green.400"
  //               colorScheme="green"
  //               color="white"
  //               gap={2}
  //               isLoading={loading}
  //             >
  //               Sign Message
  //             </Button>
  //           </Box>
  //           <Box
  //             onSubmit={handleMint}
  //             as="form"
  //             display="flex"
  //             flexDirection="column"
  //             gap={4}
  //           >
  //             <Button
  //               type="submit"
  //               variant="solid"
  //               bg="green.400"
  //               colorScheme="green"
  //               color="white"
  //               gap={2}
  //               isLoading={mintLoading}
  //             >
  //               Mint
  //             </Button>
  //           </Box>
  //         </VStack>
  //       ) : (
  //         <HStack spacing={2} ml={4} mt={4}>
  //           <Text color="red.400">Please switch to Göerli Testnet</Text>
  //         </HStack>
  //       ))}
  //   </div>
  // );
  return null;
}
