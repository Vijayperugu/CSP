import React, { useContext, useState } from 'react';
import '../../style/AuthFile.css';
import { AuthContext } from '../../../context/authContext';
import { useNavigate } from 'react-router-dom';

const AuthFile = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [state,setState]=useState("login")
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [village,setVillage]=useState(' ');
    const {userLogin}  = useContext(AuthContext);

    const navigate = useNavigate();

    const handleLoginSubmit =  async (e) => {
        e.preventDefault();
        const success = await userLogin("login", { name, email, password });
        if (success) {
            console.log("Registereed Sucessfully")
        }
    };

    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        const success = await userLogin("register", { name, email, password,village });
        if (success) {
            navigate('/'); 
        }
      
    };
    return (
        <div className="auth-page">
            <div className="auth-container">
                {/* Header */}
                <div className="auth-header">
                    <h1 className="auth-header__logo">Jan Sewa Portal</h1>
                </div>

                {/* Tabs */}
                <div className="auth-tabs">
                    <button 
                        className={`auth-tabs__btn ${isLogin ? 'auth-tabs__btn--active' : ''}`}
                        onClick={() => setIsLogin(true)}
                    >
                        Login
                    </button>
                    <button 
                        className={`auth-tabs__btn ${!isLogin ? 'auth-tabs__btn--active' : ''}`}
                        onClick={() =>{
                            setIsLogin(false)
                            setState("register")
                        }}
                    >
                        Register
                    </button>
                </div>

                {/* Content */}
                <div className="auth-content">
                    {isLogin ? (
                        /* Login Form */
                        <form className="login-form" onSubmit={handleLoginSubmit}>
                            <div className="login-form__field">
                                <label className="login-form__label">Email</label>
                                <input className="login-form__input" name="username" 
                                value={email}
                                onChange={(e)=>setEmail(e.target.value)}
                                required />
                            </div>

                            <div className="login-form__field">
                                <label className="login-form__label">Password</label>
                                <input type="password" name="password" className="login-form__input" 
                                value={password}
                                onChange={(e)=>setPassword(e.target.value)}
                                required />
                            </div>

                            <div className="login-form__role-select">
                                <label>
                                    <input type="radio" name="role" value="user" defaultChecked required /> User
                                </label>
                                <label>
                                    <input type="radio" name="role" value="admin" /> Admin
                                </label>
                            </div>

                            <button className="login-form__submit-btn" type="submit">Login</button>
                        </form>
                    ) : (
                        /* Register Form */
                        <form className="register-form" onSubmit={handleRegisterSubmit}>
                            <div className="register-form__field">
                                <label className="register-form__label">Full Name</label>
                                <input className="register-form__input"  
                                value={name}
                                onChange={(e)=>setName(e.target.value)}
                                required />
                            </div>

                            <div className="register-form__field">
                                <label className="register-form__label">Village</label>
                                <input className="register-form__input" 
                                value={village}
                                onChange={(e)=>setVillage(e.target.value)}
                                required />
                            </div>

                            <div className="register-form__field">
                                <label className="register-form__label">email</label>
                                <input className="register-form__input" 
                                value={email}
                                onChange={(e)=>setEmail(e.target.value)}
                                required />
                            </div>

                            <div className="register-form__field">
                                <label className="register-form__label">Password</label>
                                <input type="password" name="password" className="register-form__input" 
                                value={password}
                                onChange={(e)=>setPassword(e.target.value)}
                                required />
                            </div>

                            <button className="register-form__submit-btn" onClick={handleRegisterSubmit} type="submit">Register</button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AuthFile;
