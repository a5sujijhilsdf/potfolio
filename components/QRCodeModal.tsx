
import React, { useEffect, useRef } from 'react';

// Allow TypeScript to recognize the QRCode library from the CDN
declare const QRCode: any;

interface QRCodeModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const QRCodeModal: React.FC<QRCodeModalProps> = ({ isOpen, onClose }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const url = typeof window !== 'undefined' ? window.location.href : '';

    useEffect(() => {
        if (isOpen && canvasRef.current && url) {
            QRCode.toCanvas(canvasRef.current, url, { width: 256, margin: 2, errorCorrectionLevel: 'H' }, (error: Error | null) => {
                if (error) console.error(error);
            });
        }
    }, [isOpen, url]);

    const handleDownload = () => {
        if (canvasRef.current) {
            const dataUrl = canvasRef.current.toDataURL('image/png');
            const link = document.createElement('a');
            link.href = dataUrl;
            link.download = 'portfolio-qrcode.png';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    if (!isOpen) {
        return null;
    }

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="qr-modal-title"
        >
            <div 
                className="bg-[#F4F1EA] rounded-2xl p-6 sm:p-8 shadow-2xl text-center max-w-sm w-full flex flex-col items-center"
                onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
            >
                <h2 id="qr-modal-title" className="text-xl font-bold font-serif mb-4 text-[#393430]">Scan to Share</h2>
                <p className="text-sm text-stone-600 mb-5">Point your camera at the code to open this profile.</p>
                <div className="bg-white p-4 rounded-lg inline-block shadow-inner">
                    <canvas ref={canvasRef} />
                </div>
                <p className="text-xs text-stone-500 mt-4 break-all bg-stone-200 px-2 py-1 rounded">{url}</p>
                <div className="flex gap-4 w-full mt-6">
                     <button
                        onClick={handleDownload}
                        className="flex-1 text-center bg-[#393430] text-white rounded-lg py-3 px-4 font-semibold hover:bg-black transition duration-200 text-sm"
                    >
                        Download
                    </button>
                    <button
                        onClick={onClose}
                        className="flex-1 text-center bg-gray-300 rounded-lg py-3 px-4 font-semibold hover:bg-gray-400 transition duration-200 text-sm"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default QRCodeModal;