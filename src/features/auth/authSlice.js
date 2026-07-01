import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoggedIn: false, 
  token: null,
  profile: {},
  balance: {},
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {

    loginSuccess: (state, action) => {
        state.isLoggedIn = true;
        state.token = action.payload.token;
      },
      registerSuccess: (state, action) => {
        state.isLoggedIn = true;
        state.token = action.payload.token;
      },
      setProfile: (state, action) => {
        console.log(state,action);
        state.profile = action.payload;
    },
    
    setBalance: (state, action) => {
          console.log(state,action);

        state.balance = action.payload;
      },
  
    logout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
      localStorage.removeItem("session");
      window.location.reload();
      state.token = null;
    }

  }
});

export const { loginSuccess,setProfile,setBalance,registerSuccess, logout } = authSlice.actions;

export default authSlice.reducer;