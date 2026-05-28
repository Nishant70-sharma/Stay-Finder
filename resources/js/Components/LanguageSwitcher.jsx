import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Dropdown from '@/Components/Dropdown';

export default function LanguageSwitcher() {
    const { i18n } = useTranslation();
    const [currentLanguage, setCurrentLanguage] = useState(i18n.language || 'en');

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        setCurrentLanguage(lng);
    };

    const languages = {
        en: 'English',
        it: 'Italiano',
        hi: 'हिंदी'
    };

    return (
        <Dropdown>
            <Dropdown.Trigger>
                <span className="inline-flex rounded-md">
                    <button
                        type="button"
                        className="inline-flex items-center rounded-md border border-transparent bg-white px-3 py-2 text-sm font-medium leading-4 text-gray-500 transition duration-150 ease-in-out hover:text-gray-700 focus:outline-none"
                    >
                        {languages[currentLanguage] || languages['en']}
                        <svg
                            className="-me-0.5 ms-2 h-4 w-4"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path
                                fillRule="evenodd"
                                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </button>
                </span>
            </Dropdown.Trigger>

            <Dropdown.Content align="right" width="48">
                {Object.entries(languages).map(([code, name]) => (
                    <button
                        key={code}
                        onClick={() => changeLanguage(code)}
                        className={`block w-full px-4 py-2 text-left text-sm leading-5 transition duration-150 ease-in-out hover:bg-gray-100 focus:bg-gray-100 focus:outline-none ${
                            currentLanguage === code ? 'font-bold text-indigo-600 bg-gray-50' : 'text-gray-700'
                        }`}
                    >
                        {name}
                    </button>
                ))}
            </Dropdown.Content>
        </Dropdown>
    );
}
