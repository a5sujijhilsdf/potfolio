import React from 'react';
import type { Link } from '../App';

const iconPaths: { [key: string]: string } = {
    phone: "M6.62 10.79a15.35 15.35 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z",
    email: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z",
    paypal: "M8.32 22.95c-.42.04-.63-.03-.8-.43l-2.18-8.12c-.08-.3-.22-.59-.39-.86-.03-.05-.06-.09-.1-.14-.49-1.29-.4-2.6.24-3.83.6-1.15 1.5-2.03 2.62-2.61.01 0 .01 0 .01-.01.01 0 .01 0 .02 0 .1-.05.2-.09.3-.13.84-.37 1.7-.58 2.58-.65.6-.05 1.2-.07 1.8-.07.45 0 .89.02 1.34.05l.39.03c.53.04 1.06.1 1.58.18 1.03.17 2.05.45 3 .85.12.05.24.1.36.16.01 0 .01 0 .01 0 .9.43 1.72 1.03 2.42 1.78.68.73 1.22 1.57 1.58 2.5.38.97.55 1.99.51 3.02-.04.88-.26 1.75-.64 2.56-.4.83-.93 1.57-1.58 2.2-1.31 1.28-3.04 2.1-4.93 2.3-.3.03-.6.05-.9.06-.57.02-1.14.02-1.71.01zM11.96.05c-.46.03-.78.1-.99.18-1.53.59-2.83 1.6-3.75 2.94-.49.71-.87 1.5-1.12 2.34-.27.88-.41 1.79-.41 2.72 0 1.03.17 2.05.51 3.01.33.93.81 1.8 1.41 2.59l1.46 1.93.63.85.29.38.11.16c.01.01.01.01.02.02l.06.09.11.16.21.29c.17.24.35.47.54.69l.13.15.52.55c.01 0 .01.01.02.01h.01c.07.07.14.14.21.2l.2.2c.26.25.53.48.81.7l.18.14c.3.21.6.4.92.57l.19.1c.32.17.65.32.99.46.2.08.39.15.59.21.32.1.65.18.98.24.69.13 1.39.2 2.09.2H18c.3 0 .59-.01.89-.04l.23-.02c.28-.03.57-.06.85-.1.55-.08 1.1-.2 1.63-.36.52-.16 1.02-.36 1.51-.6.48-.24.93-.52 1.37-.84.02-.01.03-.02.05-.03.4-.3.78-.63 1.13-.99.33-.35.63-.73.9-1.14.25-.39.47-.8.66-1.22.18-.4.34-.82.46-1.25.11-.41.2-.82.25-1.25.06-.43.08-.86.07-1.3-.02-.49-.07-1-.16-1.49-.09-.49-.22-.97-.39-1.44-.16-.47-.36-.92-.59-1.36-.23-.44-.5-.86-.79-1.27-.3-.41-.62-.8-.98-1.17-.37-.38-.76-.73-1.18-1.06-.42-.33-.87-.63-1.34-.9-.48-.27-.98-.51-1.5-.71-.52-.2-1.07-.37-1.62-.51-.55-.14-1.12-.25-1.69-.33C14.07.1 13.01 0 11.96.05z",
    cash_app: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.89 4.22h3.78c.8 0 1.44.27 1.9.8.47.53.7 1.2.7 2v.2c-.06.53-.26.96-.58 1.3-.32.34-.7.58-1.15.7l1.78 2.98H15.1l-1.65-2.9h-1.55v2.9H10.1v-8.4h.01zM11.9 8.62v1.9h1.8c.45 0 .8-.13 1.05-.4.25-.27.38-.6.38-1s-.13-.73-.38-1c-.25-.27-.6-.4-1.05-.4h-1.8z",
    venmo: "m20.9 11.75-2.06 8.3c-.2.83-.9 1.4-1.74 1.4H6.92c-.82 0-1.54-.57-1.74-1.4L3.1 11.75c-.2-.84.05-1.7.64-2.3L9.5 3.12c.58-.6 1.4-.92 2.25-.92h.5c.84 0 1.67.32 2.25.92l5.78 6.32c.58.6.84 1.46.63 2.3zm-8.83-2.1c-.23-.23-.54-.36-.87-.36h-1.9c-.32 0-.63.13-.86.36s-.36.54-.36.87v3.9c0 .32.13.63.36.86s.54.36.86.36h1.9c.32 0 .63-.13.86-.36s.36-.54.36-.86V10.5c0-.33-.14-.64-.37-.86z",
    facebook: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z",
    instagram: "M8 3H5a2 2 0 0 0-2 2v3m15 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3m6-10a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
};

const Icon: React.FC<{ name: string }> = ({ name }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-stone-600">
        <path d={iconPaths[name]} />
    </svg>
);

interface LinkItemProps {
    link: Link;
    isEditing: boolean;
    index: number;
    onChange: (newLink: Link) => void;
    onDelete: () => void;
}

const LinkItem: React.FC<LinkItemProps> = ({ link, isEditing, index, onChange, onDelete }) => {
    
    if (isEditing) {
        return (
            <div className="bg-[#EDEAE2] rounded-lg p-3 my-3 space-y-2 text-left">
                <div className="flex items-center gap-2">
                    <input 
                        type="text"
                        value={link.text}
                        placeholder="Link Text"
                        onChange={(e) => onChange({ ...link, text: e.target.value })}
                        className="flex-grow p-1 border rounded text-sm w-full"
                    />
                    <button onClick={onDelete} className="text-red-500 hover:text-red-700 p-1 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg>
                    </button>
                </div>
                 <input 
                    type="text"
                    value={link.href}
                    placeholder="URL (e.g., https://...)"
                    onChange={(e) => onChange({ ...link, href: e.target.value })}
                    className="w-full p-1 border rounded text-sm"
                />
                 <div className="space-y-2">
                    <div>
                        <label htmlFor={`icon-select-${index}`} className="block text-xs font-medium text-stone-600 mb-1">Select Standard Icon</label>
                        <select
                            id={`icon-select-${index}`}
                            value={link.iconName || ''}
                            onChange={(e) => onChange({ ...link, iconName: e.target.value || undefined })}
                            className="w-full p-1 border rounded text-sm bg-white"
                        >
                            <option value="">-- No Icon --</option>
                            {Object.keys(iconPaths).map(iconName => (
                                <option key={iconName} value={iconName}>
                                    {iconName.charAt(0).toUpperCase() + iconName.slice(1).replace(/_/g, ' ')}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                         <label htmlFor={`custom-icon-upload-${index}`} className="block text-xs font-medium text-stone-600 mb-1">Or Upload Custom Icon</label>
                         <div className="flex items-center gap-2">
                             <input
                                type="file"
                                id={`custom-icon-upload-${index}`}
                                accept="image/*"
                                className="w-full text-xs file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-stone-200 file:text-stone-700 hover:file:bg-stone-300"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        const reader = new FileReader();
                                        reader.onload = (loadEvent) => {
                                            onChange({ ...link, customIconUrl: loadEvent.target?.result as string });
                                        };
                                        reader.readAsDataURL(file);
                                    }
                                }}
                            />
                            {link.customIconUrl && (
                                <button
                                    onClick={() => onChange({ ...link, customIconUrl: undefined })}
                                    className="text-red-500 text-xs flex-shrink-0 hover:underline"
                                    title="Clear custom icon"
                                >
                                    Clear
                                </button>
                            )}
                         </div>
                    </div>
                </div>
            </div>
        )
    }
    
    return (
        <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center justify-center w-full text-center bg-[#EDEAE2] rounded-lg py-4 px-6 font-semibold hover:scale-105 transform transition duration-200 ease-in-out my-3 text-sm"
        >
            {link.customIconUrl ? (
                <img src={link.customIconUrl} alt="" className="w-6 h-6 absolute left-4 object-contain" />
            ) : (
                link.iconName && iconPaths[link.iconName] && <span className="absolute left-4"><Icon name={link.iconName} /></span>
            )}
            <span>{link.text}</span>
        </a>
    );
};


interface LinksProps {
    isEditing: boolean;
    links: Link[];
    onLinkChange: (index: number, newLink: Link) => void;
    onDeleteLink: (index: number) => void;
    onAddLink: () => void;
}

const Links: React.FC<LinksProps> = ({ isEditing, links, onLinkChange, onDeleteLink, onAddLink }) => {
    return (
        <div className="w-full mt-2">
            {links.map((link, index) => (
                <LinkItem 
                    key={index}
                    link={link}
                    index={index}
                    isEditing={isEditing}
                    onChange={(newLink) => onLinkChange(index, newLink)}
                    onDelete={() => onDeleteLink(index)}
                />
            ))}
            {isEditing && (
                 <button
                    onClick={onAddLink}
                    className="w-full text-center bg-gray-300 rounded-lg py-3 px-6 font-semibold hover:bg-gray-400 transition duration-200 ease-in-out my-3 text-sm"
                >
                    + Add New Link
                </button>
            )}
        </div>
    );
};

export default Links;