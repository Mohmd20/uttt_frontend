import React from 'react';

interface OheadSvgProps {
    // Define your props here
}

const OheadSvg: React.FC<OheadSvgProps> = () => {
    return (
        <div className="flex flex-col items-center">
            <svg className='stroke-[#c81d11] -rotate-120 w-10' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier">
                    <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C14.8273 3 17.35 4.30367 19 6.34267" strokeWidth="3.3" strokeLinecap="round"></path>
                </g></svg>
                <svg className='w-26 stroke-[#c81d11]' viewBox="0 13.5 24 8.5" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier">
                    <path d="M17.5 21.0001H6.5C5.11929 21.0001 4 19.8808 4 18.5001C4 14.4194 10 14.5001 12 14.5001C14 14.5001 20 14.4194 20 18.5001C20 19.8808 18.8807 21.0001 17.5 21.0001Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </g></svg>
        </div>
    );
};

export default OheadSvg;