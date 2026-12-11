import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { LogIn, School, ShieldCheck, Mail, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to login. Please check your credentials.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 relative overflow-hidden font-sans">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary-200 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-200 rounded-full blur-[100px] animate-pulse"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-lg p-10 bg-white shadow-2xl shadow-primary-100/40 rounded-3xl border border-white relative z-10 mx-4"
            >
                <div className="flex flex-col items-center mb-10">
                    <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-200 mb-6 ring-4 ring-primary-50 ring-offset-2">
                        <School size={32} />
                    </div>
                    <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Welcome Back</h1>
                    <p className="text-slate-500 mt-2 font-medium tracking-wide">Sign in to your Smart Campus portal</p>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-4 mb-8 text-sm text-red-600 bg-red-50 rounded-xl border border-red-100 flex items-center"
                    >
                        <ShieldCheck size={18} className="mr-3 shrink-0" />
                        <span className="font-semibold">{error}</span>
                    </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="relative group">
                        <Mail size={18} className="absolute left-4 top-[42px] text-slate-400 pointer-events-none transition-colors group-focus-within:text-primary-500" />
                        <Input
                            label="Institutional Email"
                            type="email"
                            placeholder="e.g. jdoe@campus.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="pl-12 py-3.5 bg-slate-50 border-slate-100 focus:bg-white text-[15px] font-medium placeholder:text-slate-400 placeholder:font-normal"
                        />
                    </div>

                    <div className="relative group">
                        <Lock size={18} className="absolute left-4 top-[42px] text-slate-400 pointer-events-none transition-colors group-focus-within:text-primary-500" />
                        <Input
                            label="Password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="pl-12 py-3.5 bg-slate-50 border-slate-100 focus:bg-white text-[15px] font-medium placeholder:text-slate-400 placeholder:font-normal"
                        />
                    </div>

                    <div className="flex items-center justify-between text-sm py-2">
                        <label className="flex items-center space-x-2.5 cursor-pointer group">
                            <input type="checkbox" className="w-4 h-4 rounded-lg border-2 border-slate-200 text-primary-500 focus:ring-primary-400 transition-all" />
                            <span className="text-slate-500 group-hover:text-primary-600 transition-colors font-medium">Remember me</span>
                        </label>
                        <a href="#" className="text-primary-600 font-bold hover:text-primary-700 transition-colors tracking-tight">Forgot Password?</a>
                    </div>

                    <Button
                        type="submit"
                        variant="primary"
                        className="w-full py-4 text-[16px] font-bold tracking-wide shadow-lg shadow-primary-200/50 rounded-2xl flex items-center justify-center space-x-2 active:scale-[0.98] transition-all"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                            <>
                                <LogIn size={20} />
                                <span>Sign In Now</span>
                            </>
                        )}
                    </Button>
                </form>

                <div className="mt-10 text-center">
                    <p className="text-slate-500 font-medium">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-primary-600 font-bold hover:text-primary-700 hover:underline transition-all tracking-tight">Create an account</Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
