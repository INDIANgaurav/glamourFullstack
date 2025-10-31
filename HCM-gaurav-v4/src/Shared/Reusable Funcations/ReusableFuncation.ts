import { setAlertsMsg, setIsAlert } from "../redux/features/alerts/alertsSlice";
import { store } from "../redux/store";

const waitForAlertDismiss = () => {
    return new Promise<void>((resolve) => {
        const unsubscribe = store.subscribe(() => {
            const state = store.getState();
            if (!state.alerts.isAlert) {
                unsubscribe();
                resolve();
            }
        });
    });
};

const showAlert = (msg: string, type: "success" | "error" | "warning" | "info", id: string = "default", duration: number | null, isConfirmBtn: boolean) => {
    const dispatch = store.dispatch;
    dispatch(setAlertsMsg({ field: "Mandatory fields", type, msg, id, duration, isConfirmBtn }));
    dispatch(setIsAlert(true));
};

export const SuccessAlert = (msg: string = "Saved Successfully", id?: string, duration: number | null = 2000, isConfirmBtn: boolean = false, isWait: boolean = false) => {
    if (isWait) {
        return new Promise<void>((resolve) => {
            showAlert(msg, "success", id, duration, isConfirmBtn);
            waitForAlertDismiss().then(resolve);
        });
    } else {
        return new Promise<void>((resolve) => {
            showAlert(msg, "success", id, duration, isConfirmBtn);
            setTimeout(() => resolve(), duration || 0);
        });
    }
};

export const ErrorAlert = (msg: string, id?: string, duration: number | null = 2000, isConfirmBtn: boolean = false) => {
    showAlert(msg, "error", id, duration, isConfirmBtn);
};

export const WarningAlert = (msg: string, id?: string, duration: number | null = 2000, isConfirmBtn: boolean = false, isWait: boolean = false) => {
    if (isWait) {
        return new Promise<void>((resolve) => {
            showAlert(msg, "warning", id, duration, isConfirmBtn);
            waitForAlertDismiss().then(resolve);
        });
    } else {
        showAlert(msg, "warning", id, duration, isConfirmBtn);
    }
};

export const InfoAlert = (msg: string, id?: string, duration: number | null = null, isConfirmBtn: boolean = true) => {
    showAlert(msg, "info", id, duration, isConfirmBtn);
};