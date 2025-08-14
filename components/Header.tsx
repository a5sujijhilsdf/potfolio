import React from 'react';
import type { ProfileData } from '../App';

const EditIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
    </svg>
);

const SaveIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
);

interface HeaderProps {
    isEditing: boolean;
    setIsEditing: (isEditing: boolean) => void;
    profileData: ProfileData;
    setProfileData: (data: ProfileData) => void;
}

const Header: React.FC<HeaderProps> = ({ isEditing, setIsEditing, profileData, setProfileData }) => {
    
    const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setProfileData({
            ...profileData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <header className="flex flex-col items-center w-full">
             <div className="absolute top-4 left-4">
                <button 
                    aria-label={isEditing ? "Save changes" : "Enable editing"} 
                    className="bg-white p-2 rounded-full shadow-sm hover:bg-gray-100 transition-colors"
                    onClick={() => setIsEditing(!isEditing)}
                >
                    {isEditing ? <SaveIcon /> : <EditIcon />}
                </button>
            </div>
            
            <img 
                key={profileData.imageUrl}
                src={profileData.imageUrl}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover"
            />

            {isEditing && (
                 <input 
                    type="text"
                    name="imageUrl"
                    value={profileData.imageUrl}
                    onChange={handleProfileChange}
                    placeholder="Image URL"
                    className="mt-2 text-xs p-1 border rounded w-full text-center"
                 />
            )}

            {isEditing ? (
                 <input 
                    type="text"
                    name="username"
                    value={profileData.username}
                    onChange={handleProfileChange}
                    className="font-serif text-xl font-medium mt-4 bg-transparent text-center border-b-2 border-dashed"
                 />
            ) : (
                <h1 className="font-serif text-xl font-medium mt-4">{profileData.username}</h1>
            )}

            {isEditing ? (
                <textarea
                    name="slogan"
                    value={profileData.slogan}
                    onChange={handleProfileChange}
                    className="text-sm mt-2 text-stone-700 px-4 bg-transparent text-center border-b-2 border-dashed w-full resize-none"
                    rows={2}
                />
            ) : (
                <p className="text-sm mt-2 text-stone-700 px-4">{profileData.slogan}</p>
            )}
        </header>
    );
};

export default Header;