import React from "react";
import { useAppSelector } from "../redux/hooks";
import { Alerts } from "./Alerts";

const AlertProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { isAlert, alertsMsg } = useAppSelector((state) => state.alerts);
    return (
        <>
            {children}
            {isAlert ? (
                <Alerts
                    type={alertsMsg?.type}
                    text={alertsMsg?.msg}
                    id={`#${alertsMsg?.id}`}
                    countdown={alertsMsg?.duration ?? 2000}
                    isConfirmBtn={alertsMsg?.isConfirmBtn}
                />)
                : null}
        </>
    );
};

export default AlertProvider
