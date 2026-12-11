import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Select from '../components/common/Select';
import { UserPlus, School, ShieldCheck, Mail, Lock, User, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'student',
        department: 'CSE'
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            return setError('Passwords do not match');
        }

        setIsLoading(true);
        try {
            await register({
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role: formData.role,
                department: formData.department
            });
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to create account. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const roleOptions = [
        { label: 'Student', value: 'student' },
        { label: 'Staff/Admin', value: 'staff' },
        { label: 'HOD', value: 'hod' },
        { label: 'Super Admin', value: 'admin' },
        { label: 'Canteen Staff', value: 'canteen' }
    ];

    const departmentOptions = [
        { label: 'CSE (Computer Science)', value: 'CSE' },
        { label: 'ECE (Electronics)', value: 'ECE' },
        { label: 'EEE (Electrical)', value: 'EEE' },
        { label: 'MECH (Mechanical)', value: 'MECH' },
        { label: 'CIVIL (Civil)', value: 'CIVIL' },
        { label: 'MGMT (Management)', value: 'MGMT' },
        { label: 'HOSTEL (Hostels)', value: 'HOSTEL' },
        { label: 'ADMIN (Administrative)', value: 'ADMIN' }
    ];

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 relative overflow-hidden font-sans py-12">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary-200 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-200 rounded-full blur-[100px] animate-pulse"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-2xl p-10 bg-white shadow-2xl shadow-primary-100/40 rounded-3xl border border-white relative z-10 mx-4"
            >
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-200 mb-6 ring-4 ring-primary-50 ring-offset-2">
                        <UserPlus size={32} />
                    </div>
                    <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Create Account</h1>
                    <p className="text-slate-500 mt-2 font-medium tracking-wide">Join the Smart Campus community</p>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-4 mb-6 text-sm text-red-600 bg-red-50 rounded-xl border border-red-100 flex items-center"
                    >
                        <ShieldCheck size={18} className="mr-3 shrink-0" />
                        <span className="font-semibold">{error}</span>
                    </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative group">
                            <User size={18} className="absolute left-4 top-[42px] text-slate-400 pointer-events-none transition-colors group-focus-within:text-primary-500" />
                            <Input
                                label="Full Name"
                                name="name"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="pl-12 py-3.5 bg-slate-50 border-slate-100"
                            />
                        </div>
                        <div className="relative group">
                            <Mail size={18} className="absolute left-4 top-[42px] text-slate-400 pointer-events-none transition-colors group-focus-within:text-primary-500" />
                            <Input
                                label="Institutional Email"
                                type="email"
                                name="email"
                                placeholder="jdoe@campus.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="pl-12 py-3.5 bg-slate-50 border-slate-100"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative group">
                            <Lock size={18} className="absolute left-4 top-[42px] text-slate-400 pointer-events-none transition-colors group-focus-within:text-primary-500" />
                            <Input
                                label="Password"
                                type="password"
                                name="password"
                                placeholder="Min. 6 characters"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="pl-12 py-3.5 bg-slate-50 border-slate-100"
                            />
                        </div>
                        <div className="relative group">
                            <Lock size={18} className="absolute left-4 top-[42px] text-slate-400 pointer-events-none transition-colors group-focus-within:text-primary-500" />
                            <Input
                                label="Confirm Password"
                                type="password"
                                name="confirmPassword"
                                placeholder="Repeat password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                className="pl-12 py-3.5 bg-slate-50 border-slate-100"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative group">
                            <Briefcase size={18} className="absolute left-4 top-[42px] text-slate-400 pointer-events-none transition-colors group-focus-within:text-primary-500" />
                            <Select
                                label="Role"
                                name="role"
                                options={roleOptions}
                                value={formData.role}
                                onChange={handleChange}
                                className="pl-12 py-3.5 bg-slate-50 border-slate-100"
                            />
                        </div>
                        <div className="relative group">
                            <School size={18} className="absolute left-4 top-[42px] text-slate-400 pointer-events-none transition-colors group-focus-within:text-primary-500" />
                            <Select
                                label="Department"
                                name="department"
                                options={departmentOptions}
                                value={formData.department}
                                onChange={handleChange}
                                className="pl-12 py-3.5 bg-slate-50 border-slate-100"
                            />
                        </div>
                    </div>

                    <Button
                        type="submit"
                        variant="primary"
                        className="w-full py-4 text-[16px] font-bold tracking-wide shadow-lg shadow-primary-200/50 rounded-2xl flex items-center justify-center space-x-2 active:scale-[0.98] transition-all mt-4"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                            <>
                                <UserPlus size={20} />
                                <span>Create Account</span>
                            </>
                        )}
                    </Button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-slate-500 font-medium">
                        Already have an account?{' '}
                        <Link to="/login" className="text-primary-600 font-bold hover:text-primary-700 hover:underline transition-all tracking-tight">Sign in here</Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Register;
