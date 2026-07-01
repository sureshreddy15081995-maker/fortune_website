import "./header.css";
import Login from "./login";
import axios from "axios";
import Homepage from "./homepage";
import { useSelector, useDispatch } from "react-redux";
import { logout, loginSuccess,setBalance,setProfile } from "../features/auth/authSlice";
import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Register from "./register";
import logo from "../assets/logo_m.png"
import signOut from "../assets/sign-out.png"
import { Outlet } from "react-router-dom"; 
function Header() {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector(
    (state) => state.auth.isLoggedIn
  );
  const profile = useSelector((state) => state.auth.profile);
    const balance = useSelector((state) => state.auth.balance);


    const playerBalance = balance?.values?.find(
        (item) => item.preferred
      );
    
  if(isLoggedIn){      
      console.log(isLoggedIn);
      console.log(profile); 
      console.log(playerBalance); 
      }
      useEffect(() => {
        const session = localStorage.getItem("session");
      
        // Session లేదు
        if (!session) return;
      
        // ఇప్పటికే Profile & Balance ఉన్నాయి
        if (
          Object.keys(profile).length > 0 && playerBalance
        ) {
          return;
        }
      
        const loadUser = async () => {
          try {
            dispatch(loginSuccess({ token: session }));
      
            const profileResponse = await axios.post(
              "/api/player/getProfile",
              {},
              {
                headers: {
                  siteId: "deshbet",
                  wsession: session,
                },
              }
            );
      
            dispatch(setProfile(profileResponse.data));
      
            const balanceResponse = await axios.post(
              "/api/cashier/balance",
              {},
              {
                headers: {
                  siteId: "deshbet",
                  wsession: session,
                },
              }
            );      
            dispatch(setBalance(balanceResponse.data));
          } catch (err) {
            console.error(err);
            localStorage.removeItem("session");
            dispatch(logout());
          }
        };
        loadUser();
      if(isLoggedIn){
      }

      }, [dispatch]);
  const navigate = useNavigate();
  const location = useLocation();

  const showLogin = location.pathname === "/login";
  const showRegister = location.pathname === "/register";
  const isDashboard = location.pathname.startsWith("/dashboard");
  const handleLogout = async () => {
      localStorage.removeItem("session");
      window.location.reload();
    try {
      await axios.post(
        "/api/player/logout",
        {},
        {
          headers: {
            siteId: "deshbet",
            wsession: localStorage.getItem("session"),
          },
        }
      );
      dispatch(logout());
      localStorage.removeItem("session");
      navigate("/", { replace: true });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <div className="HD_Mn">
        <div>
          <img className="d_view" onClick={() => navigate("/")}
            src="https://fortuneaviator.com/images/fortunelogo.png"
            alt="logo"
            width={180}
            height={40}
          />
                    <img className="m_view lo_dy" onClick={() => navigate("/")} src={logo} alt="logo"  /> 

        </div>

        {isLoggedIn ? (
          <div className="hd_lg_rg">
          <div className="pl_ba_card">
  <div className="pr_d_ba">
    <h4 className="player-name"    onClick={() => navigate("/dashboard/profile")}
    style={{ cursor: "pointer" }}>{profile?.login}</h4>

    <div className="balance-row"    onClick={() => navigate("/dashboard/balance")}
    style={{ cursor: "pointer" }}>
      <span>Cash</span>
      <span>
        {playerBalance?.symbol} {playerBalance?.cash?.value}
      </span>
    </div>

    {/* <div className="balance-row">
      <span>Bonus</span>
      <span>
        {playerBalance?.symbol} {playerBalance?.bonus?.value}
      </span>
    </div> */}
  </div>
</div>
            <button onClick={() => navigate("/dashboard/deposit")}>Deposit</button>
            <button className="d_view" onClick={handleLogout}> Logout</button>
            <img className="m_view  sing_out"onClick={handleLogout} src={signOut} alt="Logout" />
          </div>
        ) : (
          <div className="hd_lg_rg">
            <button onClick={() => navigate("/login")}>
              Login
            </button>

            <button onClick={() => navigate("/register")}>Register</button>
          </div>
        )}
      </div>

      {showLogin && (
        <Login onClose={() => navigate("/")} />
      )}
      { showRegister && (<Register onClose={() => navigate("/")} />)}

      <Outlet />

    </>
  );
}

export default Header;