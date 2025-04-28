import { NextResponse } from "next/server";

export async function GET() {
    const ids = "bitcoin,ethereum,solana,binancecoin,dogecoin,cardano,polkadot,ripple,litecoin,chainlink,uniswap,stellar,tron,monero,bitcoin-cash,tether,cosmos,algorand,dai,vechain,near-protocol,matic-network,aave,sandbox,flow,tezos,theta-token,hedera-hashgraph";
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}`;

    const res = await fetch(url, {
        cache: "no-cache",
    });
    const data = await res.json();

    return NextResponse.json(data);
}
