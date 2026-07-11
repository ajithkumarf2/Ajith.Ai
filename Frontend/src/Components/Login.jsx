import { Lock, Mail, User } from 'lucide-react'
import React,{useState} from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import {FcGoogle} from "react-icons/fc"
import {FaApple} from "react-icons/fa"
import { useGoogleLogin } from '@react-oauth/google'
import AppleSignin from 'react-apple-signin-auth'

const Login = () => {
    const [state, setState] =useState("login")
    const navigate = useNavigate()

    const [formData, setFormData] =useState({
        name: '',
        email: '',
        password: ''
    })

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        try {
            if (state === "login") {
                const response = await axios.post('/api/user/login', {
                    email: formData.email,
                    password: formData.password
                });

                if (response.data.success) {
                    localStorage.setItem("user", JSON.stringify(response.data.user))
                    toast.success("Login successful!")
                    navigate("/")
                } else {
                    toast.error(response.data.message)
                }
            } else {
                const response = await axios.post('/api/user/register', {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password
                });

                if (response.data.success) {
                    localStorage.setItem("user", JSON.stringify(response.data.user))
                    toast.success("Account created successfully!")
                    navigate("/")
                } else {
                    toast.error(response.data.message)
                }
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "An error occurred")
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const loginWithGoogle = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            try {
                const response = await axios.post('/api/user/google-login', {
                    token: tokenResponse.access_token
                });
                
                if (response.data.success) {
                    localStorage.setItem("user", JSON.stringify(response.data.user))
                    toast.success("Google Login successful!")
                    navigate("/")
                } else {
                    toast.error(response.data.message)
                }
            } catch (error) {
                toast.error("Google Authentication Failed")
            }
        },
        onError: () => toast.error("Google Login Failed")
    })

    const AppleSigninComponent = AppleSignin.default || AppleSignin;

    return (
        <div className="flex items-center justify-center min-h-screen bg-blue-150 px-4 font-['Outfit']">
            {/* Background Gradient Orbs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] 
                bg-indigo-300/50 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] 
                bg-indigo-300/50 blur-[120px] rounded-full"></div>
            </div>

            <form
                onSubmit={handleSubmit}
                className="sm:w-96 w-full text-center bg-blue-100/50 backdrop-blur-xl 
                border border-white/10 rounded-3xl p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                
                <div className="mb-8">
                    <h1 className="text-gray-500 text-3xl font-semibold tracking-tight">
                        {state === "login" ? "Welcome Back" : "Create Account"}
                    </h1>
                    <p className="text-gray-500 text-sm mt-2">
                        {state === "login" ? "Please sign in to continue" : "Start your journey with us"}
                    </p>
                </div>

                <div className="space-y-4">
                    {state !== "login" && (
                        <div className="group flex items-center w-full bg-white border border-white h-13 rounded-2xl px-5 
                        gap-3 focus-within:border-blue-500 focus-within:bg-white transition-all duration-300">
                            <User className='text-gray-500 group-focus-within:text-indigo-400 transition-colors' size={18} />
                            <input 
                                type="text" 
                                name="name" 
                                placeholder="Full Name" 
                                className="w-full bg-transparent text-blue-500 placeholder-gray-500 
                                border-none outline-none text-[15px]" 
                                value={formData.name} 
                                onChange={handleChange} 
                                required 
                            />
                        </div>
                    )}

                    <div className="group flex items-center w-full bg-white border border-white h-13 rounded-2xl px-5 gap-3 
                    focus-within:border-blue-500 focus-within:bg-white transition-all duration-300">
                        <Mail className='text-gray-500 group-focus-within:text-indigo-400 transition-colors' size={18} />
                        <input 
                            type="email" 
                            name="email" 
                            placeholder="Email Address" 
                            className="w-full bg-transparent text-blue-500 placeholder-gray-500 
                            border-none outline-none text-[15px]" 
                                value={formData.email} 
                                onChange={handleChange} 
                                required 
                        />
                    </div>

                    <div className="group flex items-center w-full bg-white border border-white h-13 rounded-2xl px-5 gap-3 
                    focus-within:border-blue-500 focus-within:bg-white transition-all duration-300">
                        <Lock className='text-gray-500 group-focus-within:text-indigo-400 transition-colors' size={18} />
                        <input 
                            type="password" 
                            name="password" 
                            placeholder="Password" 
                            className="w-full bg-transparent text-blue-500 
                            placeholder-gray-500 border-none outline-none text-[15px]" 
                            value={formData.password} 
                            onChange={handleChange} 
                            required 
                        />
                    </div>
                </div>

                <div className="mt-4 text-right">
                    <button type="button" className="text-xs font-medium text-indigo-500
                    hover:text-indigo-300 transition-colors">
                        Forgot password?
                    </button>
                </div>

                <button 
                    type="submit" 
                    className="mt-8 w-full h-13 rounded-2xl text-white bg-indigo-600
                    hover:bg-indigo-500 font-semibold text-[15px] transition-all duration-300 
                     hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] active:scale-[0.98]" 
                >
                    {state === "login" ? "Sign In" : "Create Account"}
                </button>

                <p className="text-gray-600 text-sm mt-8">
                    {state === "login" ? "Don't have an account?" : "Already have an account?"}
                    <button 
                        type="button"
                        onClick={() => setState(prev => prev === "login" ? "register" : "login") } 
                        className="text-indigo-500 hover:text-indigo-300 ml-2 font-medium transition-colors"
                    >
                        {state === "login" ? "Sign up" : "Login"}
                    </button>
                </p>
                <div className="flex flex-col gap-3 mt-5">
                    <AppleSigninComponent
                        authOptions={{
                            clientId: import.meta.env.VITE_APPLE_CLIENT_ID,
                            scope: 'email name',
                            redirectURI: import.meta.env.VITE_APPLE_REDIRECT_URI,
                            usePopup: true,
                        }}
                        render={(props) => (
                            <button
                                {...props}
                                type="button"
                                className="w-full flex items-center gap-2 justify-center bg-black py-2.5 rounded-full text-white cursor-pointer hover:bg-gray-900 transition-all duration-300 active:scale-[0.98]"
                            >
                                <FaApple className="text-2xl" />
                                Log in with Apple
                            </button>
                        )}
                        onSuccess={async (response) => {
                            try {
                                const res = await axios.post('/api/user/apple-login', { authorization: response.authorization });
                                if (res.data.success) {
                                    localStorage.setItem("user", JSON.stringify(res.data.user));
                                    toast.success("Apple Login successful!");
                                    navigate("/");
                                } else {
                                    toast.error(res.data.message);
                                }
                            } catch (error) {
                                toast.error("Apple Authentication Failed");
                            }
                        }}
                        onError={(error) => toast.error("Apple Sign In Error")}
                    />

                    <div className="w-full flex justify-center">
                        <button
                            type="button"
                            onClick={() => loginWithGoogle()}
                            className="w-full flex items-center gap-2 cursor-pointer justify-center bg-white border border-gray-500/30 py-2.5 rounded-full text-gray-800 hover:bg-gray-50 transition-all duration-300 active:scale-[0.98]"
                        >
                            <FcGoogle className="text-2xl" />
                            Log in with Google
                        </button>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default Login
