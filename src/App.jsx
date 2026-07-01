import "./App.css";
import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "./features/auth/authSlice";

import Header from "./pages/header";
import Homepage from "./pages/homepage";

import Dashboard from "./pages/Dashboard";
import MyProfile from "./pages/dashboard/MyProfile";
import MyBalance from "./pages/dashboard/MyBalance";
import Deposit from "./pages/dashboard/Deposit";
import Cashout from "./pages/dashboard/Cashout";
import TransactionHistory from "./pages/dashboard/TransactionHistory";
import GameHistory from "./pages/dashboard/GameHistory";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const session = localStorage.getItem("session");

    if (session) {
      dispatch(loginSuccess({ token: session }));
    }
  }, [dispatch]);

  return (
    <Routes>

      {/* Header Layout */}
      <Route path="/" element={<Header />}>

        {/* Home */}
        <Route index element={<Homepage />} />

        {/* Login */}
        <Route path="login" element={<Homepage />} />

        {/* Register */}
        <Route path="register" element={<Homepage />} />

        {/* Dashboard */}
        <Route path="dashboard" element={<Dashboard />}>

          <Route index element={<MyProfile />} />

          <Route path="profile" element={<MyProfile />} />

          <Route path="balance" element={<MyBalance />} />

          <Route path="deposit" element={<Deposit />} />

          <Route path="cashout" element={<Cashout />} />

          <Route
            path="transactions"
            element={<TransactionHistory />}
          />

          <Route
            path="games"
            element={<GameHistory />}
          />

        </Route>

      </Route>

    </Routes>
  );
}

export default App;