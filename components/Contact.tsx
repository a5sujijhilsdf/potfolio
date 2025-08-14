
import React from 'react';

interface ContactItemProps {
    icon: string;
    text: string;
}

const ContactItem: React.FC<ContactItemProps> = ({ icon, text }) => (
    <div className="flex items-center justify-center text-stone-700">
        <span className="material-icons text-emerald-800 mr-3">{icon}</span>
        <span>{text}</span>
    </div>
);

const Contact: React.FC = () => {
    return (
        <section className="mt-12" id="contact">
            <h2 className="text-2xl font-bold text-center text-emerald-900 mb-6">Contact</h2>
            <div className="space-y-4">
                <ContactItem icon="phone" text="+1 (555) 123-4567" />
                <ContactItem icon="email" text="info@dlynnsstandard.com" />
                <ContactItem icon="home" text="123 Clean St, Fresh City, 12345" />
            </div>
        </section>
    );
};

export default Contact;
