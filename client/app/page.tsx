"use client"
import { useState } from "react";
import { GraftConfig } from "@graft/nuget-MyEnergyService";
GraftConfig.host = `ws://localhost/ws`;
import { EnergyPriceCalculator } from "@graft/nuget-MyEnergyService"

export default function Home() {

    const [message, setMessage] = useState<string>('')
    const load = () => {
        if(message) return;
        EnergyPriceCalculator.GetMessage().then(setMessage);
    }
      return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <main
                className="flex flex-col justufy-center items-center gap-3">
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full mx-auto" onClick={load}>
                    Load Message
                </button>

                <h1>
                    Message:
                </h1>
                <p>{message}</p>
            </main>
        </div>
  );
}
