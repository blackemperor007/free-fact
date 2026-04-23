import React from "react";
import { FaUser } from "react-icons/fa"
import { TbFileInvoice } from "react-icons/tb"


export function AppLogo() {
    return (
        <div className="w-9 h-9 bg-primary rounded-md flex items-center  justify-center">
            <TbFileInvoice className="text-white text-[19px]"/>
        </div>
    )
}

export default AppLogo