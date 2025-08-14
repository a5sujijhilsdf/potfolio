
import React from 'react';

interface PaymentOptionProps {
    icon: React.ReactNode;
    name: string;
}

const PaymentOption: React.FC<PaymentOptionProps> = ({ icon, name }) => (
    <div className="flex items-center">
        {icon}
        <span className="font-semibold text-stone-700">{name}</span>
    </div>
);

const PayPalIcon = () => (
    <svg aria-hidden="true" className="h-6 w-6 mr-2 text-sky-600" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path clipRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434L10.788 3.21z" fillRule="evenodd"></path></svg>
);

const CashAppIcon = () => (
    <svg aria-hidden="true" className="h-6 w-6 mr-2 text-green-500" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.41 12.59L12 11.17l-3.41 3.42L7.17 14 12 9.17 16.83 14l-1.42 1.41z"></path></svg>
);

const VenmoIcon = () => (
    <svg aria-hidden="true" className="h-6 w-6 mr-2 text-cyan-500" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M21.3,8.2c-0.2-1.3-0.8-2.5-1.7-3.4c-0.9-0.9-2.1-1.5-3.4-1.7C14.9,3,13.5,3,12,3s-2.9,0-4.2,0.1c-1.3,0.2-2.5,0.8-3.4,1.7 c-0.9,0.9-1.5,2.1-1.7,3.4C2.6,9.5,2.6,10.9,2.6,12.4s0,2.9,0.1,4.2c0.2,1.3,0.8,2.5,1.7,3.4c0.9,0.9,2.1,1.5,3.4,1.7 c1.3,0.1,2.7,0.1,4.2,0.1s2.9,0,4.2-0.1c1.3-0.2,2.5-0.8,3.4-1.7c0.9-0.9,1.5-2.1,1.7-3.4c0.1-1.3,0.1-2.7,0.1-4.2 S21.4,9.5,21.3,8.2z M12,17.4c-2.8,0-5.1-2.3-5.1-5.1s2.3-5.1,5.1-5.1s5.1,2.3,5.1,5.1S14.8,17.4,12,17.4z M16.4,7.8 c-0.7,0-1.2-0.5-1.2-1.2s0.5-1.2,1.2-1.2s1.2,0.5,1.2,1.2S17,7.8,16.4,7.8z"></path></svg>
);

const Payment: React.FC = () => {
    return (
        <section className="mt-12" id="payment">
            <h3 className="text-xl font-bold text-center text-emerald-900 mb-6">Payment Options</h3>
            <div className="flex justify-center items-center space-x-6">
                <PaymentOption icon={<PayPalIcon />} name="PayPal" />
                <PaymentOption icon={<CashAppIcon />} name="Cash App" />
                <PaymentOption icon={<VenmoIcon />} name="Venmo" />
            </div>
        </section>
    );
};

export default Payment;
