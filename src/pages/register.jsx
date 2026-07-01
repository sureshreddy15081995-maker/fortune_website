import { useState } from "react";
import { useDispatch } from "react-redux";
import { registerSuccess } from "../features/auth/authSlice";
import { setProfile } from "../features/auth/authSlice";
import { setBalance } from "../features/auth/authSlice";
import axios from "axios";
import { useEffect } from "react";
import "./login.css";

function Register({ onClose }) {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const dispatch = useDispatch();
  const [campaignCode, setCampaignCode] = useState("");
  const [wmReferenceId, setWmReferenceId] = useState("");
  const [referralType, setReferralType] = useState("");
  const [reID, setReID] = useState(null);
  // Username Validation

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
  
    const type = urlParams.get("type");
    const agentId = urlParams.get("ID");
    const clickId = urlParams.get("click_id");
  
    if (type === "agent") {
      setReferralType("agent");
  
      if (!localStorage.getItem("agentCid")) {
        localStorage.setItem("agentCid", agentId);
        setCampaignCode(agentId);
      } else {
        setCampaignCode(localStorage.getItem("agentCid"));
      }
  
      return;
    }
  
    if (type === "affiliate") {
      setReferralType("affiliate");
  
      if (!localStorage.getItem("affCid")) {
        localStorage.setItem("affCid", agentId);
      }
  
      setCampaignCode(localStorage.getItem("affCid"));
  
      if (!localStorage.getItem("affcheckid")) {
        localStorage.setItem("affcheckid", clickId);
      }
  
      setWmReferenceId(localStorage.getItem("affcheckid"));
    }
  }, []);
  useEffect(() => {
    if (campaignCode) return;
  
    const host = window.location.hostname;
  
    if (host === "deshbet.com" || host === "www.deshbet.com") {
      setCampaignCode("d1760955");
    } else if (host === "staging.deshbet.com") {
      setCampaignCode("d2b3170f");
    } else {
      setCampaignCode("d2b3170f");
    }
  }, [campaignCode]);
  useEffect(() => {
    const path = window.location.pathname;
    const params = new URLSearchParams(window.location.search);
  
    if (path === "/register" || path === "/referrer") {
      setReID(params.get("ID"));
    }
  }, []);
  const validateLogin = (value) => {
    if (!value) {
      return "Username is required";
    }
    if (value.length < 4) {
      return "Minimum 4 characters required";
    }
    if (value.length > 15) {
      return "Maximum 15 characters allowed";
    }
    if (!/^[a-zA-Z0-9]*$/.test(value)) {
        return "Only letters and numbers are allowed";
    }
    return "";
  };
  const validateEmail = (value) => {
    if (!value)
      return "Email is required";
  
    const regex =
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  
    if (!regex.test(value))
      return "Invalid email";
  
    return "";
  };

  // Password Validation
  const validatePassword = (value) => {
    if (!value) return "Password is required";
  
    if (value.length < 6)
      return "Minimum 6 characters required";
  
    if (value.length > 15)
      return "Maximum 15 characters allowed";
  
    if (/\s/.test(value))
      return "Password cannot contain spaces";
  
    return "";
  };

  const handleLoginChange = (e) => {
    const value = e.target.value.replace(/[^a-zA-Z0-9]/g, "");
  
    setLogin(value);
  
    if (touched.login) {
      setErrors((prev) => ({
        ...prev,
        login: validateLogin(value),
      }));
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value.replace(/\s/g, "");
  
    setPassword(value);
  
    if (touched.password) {
      setErrors((prev) => ({
        ...prev,
        password: validatePassword(value),
      }));
    }
  };
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    if (touched.email) {
      setErrors((prev) => ({
        ...prev,
        email: validateEmail(value),
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const loginError = validateLogin(login);
    const passwordError = validatePassword(password);
    const emailError = validateEmail(email);

    setErrors({
      login: loginError,
      password: passwordError,
      email: emailError,
    });

    setTouched({
      login: true,
      password: true,
      email: true,
    });

    if (loginError || passwordError || emailError) {
      return;
    }
    const body = {
        login,
        nickname: login,
        firstName: login,
        lastName: login,
        email: email.toLowerCase(),
        password,
      
        campaignCode,
        wmReferenceId,
        referralType,
      
        promocode: "",
      
        address: {
          phone: "",
        },
      
        ...(reID && {
          referrerLogin: reID,
        }),
      };
    try {
      const response = await axios.post(
        "/api/player/register",
        body,
        {
          headers: {
            siteId: "deshbet",
          },
        }
      );
      console.log(response.data);
if(response.data){
    if(response.data.success){
        dispatch(registerSuccess({    
            token: response.data.sessionId
        }));
        const profileResponse = await axios.post("/api/player/getProfile", {},{
            headers: {
              siteId: "deshbet",
              wsession: response.data.sessionId || localStorage.getItem('session')
            },
          });
        dispatch(setProfile(profileResponse.data));
        const balanceResponse = await axios.post("/api/cashier/balance", {},{
            headers: {
                siteId: "deshbet",
                wsession: response.data.sessionId || localStorage.getItem('session')
              }
        } ,);

dispatch(
    setBalance(balanceResponse.data)
);
 
        onClose();
        localStorage.setItem('session', response.data.sessionId );

    }
    if (!response.data.success) {
        switch (response.data.description) {
          case "login already used":
            setErrorMessage("Username already used");
            break;
      
          case "email already used":
            setErrorMessage("E-mail already used");
            break;
      
          default:
            setErrorMessage(response.data.description);
        }
      
        return;
      }
}

      // Close popup after successful login
      // onClose();

    } catch (error) {
      console.error(error);
    }
  };

  const isFormValid =
  login &&
  email &&
  password &&
  validateLogin(login) === "" &&
  validateEmail(email) === "" &&
  validatePassword(password) === "";

  return (
    <div className="login-overlay">
      <div className="login-popup">
      {errorMessage && (
  <p className="error">{errorMessage}</p>
)}
        <button
          className="close-btn"
          onClick={onClose}
        >
          ✖
        </button>

        <h2>Register</h2>

        <form onSubmit={handleSubmit} noValidate>

          <input
            type="text"
            placeholder="Username"
            value={login}
            onChange={handleLoginChange}
            onBlur={() => {
              setTouched((prev) => ({ ...prev, login: true }));
              setErrors((prev) => ({
                ...prev,
                login: validateLogin(login),
              }));
            }}
          />

          {touched.login && errors.login && (
            <p className="error">{errors.login}</p>
          )}

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={handlePasswordChange}
            onBlur={() => {
              setTouched((prev) => ({ ...prev, password: true }));
              setErrors((prev) => ({
                ...prev,
                password: validatePassword(password),
              }));
            }}
          />

          {touched.password && errors.password && (
            <p className="error">{errors.password}</p>
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={handleEmailChange}
            onBlur={() => {
              setTouched((prev) => ({ ...prev, email: true }));
              setErrors((prev) => ({
                ...prev,
                email: validateEmail(email),
              }));
            }}
          />

          {touched.email && errors.email && (
            <p className="error">{errors.email}</p>
          )}

          <button className="s_form_l"
            type="submit"
            disabled={!isFormValid}
          >
            Register
          </button>

        </form>

      </div>
    </div>
  );
}

export default Register;