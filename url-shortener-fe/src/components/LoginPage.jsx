import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import TextField from './TextField';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import toast from 'react-hot-toast';
import { useStoreContext } from '../contextApi/ContextApi';
import { motion } from 'framer-motion';

const LoginPage = () => {
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);
  const { setToken } = useStoreContext();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: '',
      password: '',
    },
    mode: 'onTouched',
  });

  const loginHandler = async (data) => {
    setLoader(true);
    try {
      const { data: response } = await api.post('/api/auth/public/login', data);
      setToken(response.token);
      localStorage.setItem('JWT_TOKEN', JSON.stringify(response.token));
      toast.success('Login Successful!');
      reset();
      navigate('/dashboard');
    } catch (error) {
      console.log(error);
      toast.error('Login Failed!');
    } finally {
      setLoader(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gradient-to-tr from-[#0f172a] to-[#1e293b] px-4">
      <motion.form
        onSubmit={handleSubmit(loginHandler)}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="sm:w-[450px] w-full bg-[#0f172a]/80 backdrop-blur-md border border-[#7F00FF]/30 rounded-2xl shadow-lg shadow-[#7F00FF]/40 p-8 flex flex-col gap-6"
      >
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#7F00FF] to-[#E100FF] text-center">
          Login
        </h1>

        <div className="flex flex-col gap-4">
          <TextField
            label="Username"
            required
            id="username"
            type="text"
            message="*Username is required"
            placeholder="Type your username"
            register={register}
            errors={errors}
          />
          <TextField
            label="Password"
            required
            id="password"
            type="password"
            message="*Password is required"
            placeholder="Type your password"
            register={register}
            min={6}
            errors={errors}
          />
        </div>

        <button
          disabled={loader}
          type="submit"
          className="w-full py-3 mt-2 font-semibold rounded-xl text-white bg-gradient-to-r from-[#7F00FF] to-[#E100FF] shadow-lg shadow-[#7F00FF]/50 hover:scale-105 hover:shadow-[#E100FF]/60 transition-all duration-200"
        >
          {loader ? 'Loading...' : 'Login'}
        </button>

        <p className="text-center text-gray-400 text-sm mt-4">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#7F00FF] font-semibold hover:text-[#E100FF] transition-colors duration-200">
            Sign Up
          </Link>
        </p>
      </motion.form>
    </div>
  );
};

export default LoginPage;
