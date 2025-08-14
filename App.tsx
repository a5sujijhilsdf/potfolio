
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Links from './components/Actions';
import CardFooter from './components/Footer';
import PageFooter from './components/About';

export interface ProfileData {
    imageUrl: string;
    username: string;
    slogan: string;
}

export interface Link {
    href: string;
    text: string;
    iconName?: string;
    customIconUrl?: string;
}

const App: React.FC = () => {
    const [isEditing, setIsEditing] = useState(false);

    const initialProfile: ProfileData = {
        imageUrl: "https://i.ibb.co/hJKdFYZ2/Whats-App-Image-2025-08-12-at-08-13-43-0b434307.jpg",
        username: "@dlynnsstandard",
        slogan: "Fast, Affordable, Reliable Laundry Service"
    };

    const initialLinks: Link[] = [
        { href: "#", text: "Schedule a Pickup" },
        { href: "#", text: "Order Detergent" },
        { href: "tel:+15551234567", text: "Call Us", iconName: "phone" },
        { href: "mailto:info@dlynnsstandard.com", text: "Email Us", iconName: "email" },
        { href: "#", text: "PayPal", iconName: "paypal" },
        { href: "#", text: "Cash App", iconName: "cash_app" },
        { href: "#", text: "Venmo", iconName: "venmo" },
        { href: "#", text: "Facebook", iconName: "facebook" },
        { href: "#", text: "Instagram", iconName: "instagram" },
    ];
    
    const [profileData, setProfileData] = useState<ProfileData>(() => {
        const savedProfile = localStorage.getItem('profileData');
        return savedProfile ? JSON.parse(savedProfile) : initialProfile;
    });

    const [links, setLinks] = useState<Link[]>(() => {
        const savedLinks = localStorage.getItem('links');
        return savedLinks ? JSON.parse(savedLinks) : initialLinks;
    });

    useEffect(() => {
        localStorage.setItem('profileData', JSON.stringify(profileData));
    }, [profileData]);

    useEffect(() => {
        localStorage.setItem('links', JSON.stringify(links));
    }, [links]);


    const handleAddLink = () => {
        setLinks([...links, { href: '#', text: 'New Link', iconName: '', customIconUrl: undefined }]);
    };

    const handleDeleteLink = (index: number) => {
        setLinks(links.filter((_, i) => i !== index));
    };

    const handleLinkChange = (index: number, newLink: Link) => {
        const newLinks = [...links];
        newLinks[index] = newLink;
        setLinks(newLinks);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 pt-10 pb-6 sm:p-6">
            <div className="bg-[#F4F1EA] rounded-3xl w-full max-w-sm sm:max-w-md p-5 sm:p-6 relative shadow-lg text-center flex flex-col items-center">
                <Header 
                    isEditing={isEditing}
                    setIsEditing={setIsEditing}
                    profileData={profileData}
                    setProfileData={setProfileData}
                />
                <main className="mt-6 w-full">
                    <Links 
                        isEditing={isEditing}
                        links={links}
                        onLinkChange={handleLinkChange}
                        onDeleteLink={handleDeleteLink}
                        onAddLink={handleAddLink}
                    />
                </main>
                <CardFooter />
            </div>
            <PageFooter />
        </div>
    );
};

export default App;