import React from 'react'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import UserRegister from '../pages/auth/UserRegister';
import ChooseRegister from '../pages/auth/ChooseRegister';
import UserLogin from '../pages/auth/UserLogin';
import FoodPartnerRegister from '../pages/auth/FoodPartnerRegister';
import FoodPartnerLogin from '../pages/auth/FoodPartnerLogin';
import Home from '../pages/general/Home';
import Saved from '../pages/general/Saved';
import UserProfile from '../pages/general/UserProfile';
import BottomNav from '../components/BottomNav';
import CreateFood from '../pages/food-partner/CreateFood';
import Profile from '../pages/food-partner/Profile';
import PrivateRoute from '../components/PrivateRoute';
import FoodPartnerRoute from '../components/FoodPartnerRoute';

const AppRoutes = () => {
    return (
        <Router>
            <Routes>
                {/* Public routes */}
                <Route path="/register" element={<ChooseRegister />} />
                <Route path="/user/register" element={<UserRegister />} />
                <Route path="/user/login" element={<UserLogin />} />
                <Route path="/food-partner/register" element={<FoodPartnerRegister />} />
                <Route path="/food-partner/login" element={<FoodPartnerLogin />} />
                
                {/* Protected routes - require authentication */}
                <Route path="/" element={
                    <PrivateRoute>
                        <Home />
                        <BottomNav />
                    </PrivateRoute>
                } />
                
                <Route path="/saved" element={
                    <PrivateRoute>
                        <Saved />
                        <BottomNav />
                    </PrivateRoute>
                } />
                
                <Route path="/profile" element={
                    <PrivateRoute>
                        <UserProfile />
                        <BottomNav />
                    </PrivateRoute>
                } />
                
                {/* Food partner only routes */}
                <Route path="/create-food" element={
                    <FoodPartnerRoute>
                        <CreateFood />
                    </FoodPartnerRoute>
                } />
                
                <Route path="/food-partner/:id" element={
                    <PrivateRoute>
                        <Profile />
                    </PrivateRoute>
                } />
            </Routes>
        </Router>
    )
}

export default AppRoutes