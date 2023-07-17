// TODO: Goerli testnet RPC

// Sets if the example should run locally or on chain
export enum Chain {
    POLYGON,
    MAINNET,
}

// Inputs that configure this example to run
interface ExampleConfig {
    chain: Chain
    rpc: {
        polygon: string
        mainnet: string
    }
}

// Example Configuration
export const CurrentConfig: ExampleConfig = {
    chain: Chain.MAINNET,
    rpc: {
        polygon: '',
        mainnet: 'https://mainnet.infura.io/v3/35d77d61fcc64b2a90f3ffcc4a2b2b3c',
    },
}
