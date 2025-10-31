import { createSlice } from '@reduxjs/toolkit';
interface initialStateProps {
  isAlert: boolean;
  data: {
    id: number;
    fieldName: string;
    position: number;
    userChecked: boolean;
    membersChecked: boolean;
  };
  alertsMsg: {
    field: string;
    type: 'success' | 'error' | 'warning' | 'info' | 'question';
    msg: string;
    id: string;
    duration: number | null,
    isConfirmBtn: boolean
  };
}
const initialState = {
  isAlert: false,
  data: {
    id: -1,
    fieldName: '',
    position: -1,
    userChecked: false,
    membersChecked: false,
  },
  alertsMsg: {
    field: '',
    type: 'success',
    msg: '',
    id: '',
  },
} as initialStateProps;

export const alertsSlice = createSlice({
  name: 'alerts',
  initialState,
  reducers: {
    setIsAlert: (state, action) => {
      state.isAlert = action.payload;
    },

    setAlertsMsg: (state, action) => {
      state.alertsMsg = action.payload;
    },

    setData: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { setIsAlert, setAlertsMsg, setData } = alertsSlice.actions;
export default alertsSlice.reducer;
