import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import '../../styles/profile.css'

const UserProfile = () => {
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        fetchProfile()
    }, [])

    const fetchProfile = async () => {
        try {
            const response = await axios.get('http://localhost:3000/api/auth/profile', {
                withCredentials: true
            })
            setProfile(response.data)
        } catch (error) {
            console.error('Failed to fetch profile:', error)
            // If not authenticated, redirect to login
            navigate('/user/login')
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = async () => {
        try {
            if (profile?.type === 'user') {
                await axios.get('http://localhost:3000/api/auth/user/logout', {
                    withCredentials: true
                })
            } else if (profile?.type === 'foodPartner') {
                await axios.get('http://localhost:3000/api/auth/food-partner/logout', {
                    withCredentials: true
                })
            }
            navigate('/user/login')
        } catch (error) {
            console.error('Logout failed:', error)
        }
    }

    if (loading) {
        return (
            <div className="profile-page">
                <div className="profile-loading">Loading...</div>
            </div>
        )
    }

    if (!profile) {
        return null
    }

    const isUser = profile.type === 'user'
    const data = isUser ? profile.user : profile.foodPartner

    return (
        <div className="profile-page">
            <div className="profile-header">
                <div className="profile-avatar">
                    {isUser 
                        ? data.fullName?.charAt(0).toUpperCase() 
                        : data.name?.charAt(0).toUpperCase()
                    }
                </div>
                <h1 className="profile-name">
                    {isUser ? data.fullName : data.name}
                </h1>
                <p className="profile-email">{data.email}</p>
                {!isUser && (
                    <div className="profile-meta">
                        <p><strong>Contact:</strong> {data.contactName}</p>
                        <p><strong>Phone:</strong> {data.phone}</p>
                        <p><strong>Address:</strong> {data.address}</p>
                    </div>
                )}
            </div>

            <div className="profile-section">
                <h2 className="profile-section-title">Quick Links</h2>
                <div className="profile-links">
                    <Link to="/" className="profile-link">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 10.5 12 3l9 7.5"/>
                            <path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"/>
                        </svg>
                        Home Feed
                    </Link>
                    
                    {isUser ? (
                        <Link to="/saved" className="profile-link">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/>
                            </svg>
                            Saved Videos
                        </Link>
                    ) : (
                        <>
                            <Link to="/create-food" className="profile-link">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10"/>
                                    <line x1="12" y1="8" x2="12" y2="16"/>
                                    <line x1="8" y1="12" x2="16" y2="12"/>
                                </svg>
                                Create Food Video
                            </Link>
                            <Link to={`/food-partner/${data._id}`} className="profile-link">
                                My Profile Page
                            </Link>
                        </>
                    )}
                </div>
            </div>

            <div className="profile-section">
                <h2 className="profile-section-title">Account</h2>
                <div className="profile-links">
                    <button onClick={handleLogout} className="profile-link profile-link-danger">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                            <polyline points="16 17 21 12 16 7"/>
                            <line x1="21" y1="12" x2="9" y2="12"/>
                        </svg>
                        Logout
                    </button>
                </div>
            </div>

            <div className="profile-footer">
                <p className="profile-type-badge">
                    {isUser ? '👤 Regular User' : '🏪 Food Partner'}
                </p>
            </div>
        </div>
    )
}

export default UserProfile
