import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../features/auth/authSlice";
import { setProfile } from "../features/auth/authSlice";
import { setBalance } from "../features/auth/authSlice";
import axios from "axios";
import "./login.css";

function Login({ onClose }) {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const dispatch = useDispatch();

  // Username Validation
  const validateLogin = (value) => {
    if (!value) {
      return "Username is required";
    }
    if (value.length < 4) {
      return "Minimum 4 characters required";
    }
    if (value.length > 20) {
      return "Maximum 20 characters allowed";
    }
    if (!/^[A-Za-z0-9_]+$/.test(value)) {
      return "Only letters, numbers and underscore are allowed";
    }
    return "";
  };

  // Password Validation
  const validatePassword = (value) => {
    if (!value) {
      return "Password is required";
    }
    if (value.length < 6) {
      return "Minimum 6 characters required";
    }
    return "";
  };

  const handleLoginChange = (e) => {
    const value = e.target.value;
    setLogin(value);

    if (touched.login) {
      setErrors((prev) => ({
        ...prev,
        login: validateLogin(value),
      }));
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (touched.password) {
      setErrors((prev) => ({
        ...prev,
        password: validatePassword(value),
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const loginError = validateLogin(login);
    const passwordError = validatePassword(password);

    setErrors({
      login: loginError,
      password: passwordError,
    });

    setTouched({
      login: true,
      password: true,
    });

    if (loginError || passwordError) {
      return;
    }

    try {
      const response = await axios.post(
        "/api/player/login",
        {
          login,
          password,
        },
        {
          headers: {
            siteId: "deshbet",
          },
        }
      );
      console.log(response.data);
if(response.data){
    if(response.data.success){
        dispatch(loginSuccess({    
            token: response.data.sessionId
        }));
        const profileResponse = await axios.post("/api/player/getProfile",{} ,{       
            headers: {
              siteId: "deshbet",
              wsession: response.data.sessionId?response.data.sessionId: localStorage.getItem('session')
            },
          });
          if(profileResponse.data){
              dispatch(setProfile(profileResponse.data));
          }
        const balanceResponse = await axios.post("/api/cashier/balance",{}, {
            headers: {
                siteId: "deshbet",
                wsession: response.data.sessionId?response.data.sessionId: localStorage.getItem('session')
              }
        });
if(balanceResponse.data){
    dispatch(setBalance(balanceResponse.data.balance));
}
 
        onClose();
        localStorage.setItem('session', response.data.sessionId );

    }else{
        setErrorMessage(response.data.description);
    }
}
 

    } catch (error) {
      console.error(error);
    }
  };

  const isFormValid =
    validateLogin(login) === "" &&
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

        <h2>Login</h2>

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

          <button className="s_form_l"
            type="submit"
            disabled={!isFormValid}
          >
            Login
          </button>

        </form>

      </div>
    </div>
  );
}

export default Login;