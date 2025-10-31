import React, { useLayoutEffect } from 'react';
import Swal from 'sweetalert2';
import { setIsAlert } from '../redux/features/alerts/alertsSlice';
import { useAppDispatch } from '../redux/hooks';

export type AlertType = 'success' | 'error' | 'warning' | 'info' | 'question';

interface CustomAlertProps {
  type: AlertType;
  title?: string;
  text: string;
  isBehindVisible?: boolean;
  isConfirmBtn?: boolean;
  countdown?: number;
  popupCustomClass?: string;
  id?: string;
}

export const Alerts: React.FC<CustomAlertProps> = ({
  type = 'warning',
  title = 'Skip',
  text,
  isBehindVisible = true,
  isConfirmBtn = false,
  countdown = 2000,
  popupCustomClass = 'alerts',
  id = '#default',
}) => {
  const dispatch = useAppDispatch();

  useLayoutEffect(() => {
    const applySwalContainerStyles = () => {
      const container = Swal.getContainer();
      if (container) {
        container.style.position = 'absolute';
        container.style.top = '50%';
        container.style.right = '0';
        container.style.transform = 'translateY(-50%)';
      }
    };
    const showSweetAlert = () => {
      const hasHTML = /<\/?[a-z][\s\S]*>/i.test(text);
      const config:any = {
        title: title !== 'Skip' ? title : '',
        icon: type,
        // text,
        target: id,
        customClass: {
          popup: popupCustomClass,
          title: 'sweet-custom-title-class',
        },
        backdrop: isBehindVisible,
        showConfirmButton: isConfirmBtn,
        timer: countdown,
        allowOutsideClick: false,
        didOpen: () => {
          applySwalContainerStyles();
        },
        didClose: () => {
          dispatch(setIsAlert(false));
        },
      };
      if (hasHTML) {
        config.html = text;
      } else {
        config.text = text;
      }
      Swal.fire(config);
    };
    showSweetAlert();
    return () => {
    };
  }, []);

  return null;
};
