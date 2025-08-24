import React from 'react';

interface CircleProps {
    // Define your props here
}

const Circle: React.FC<CircleProps> = () => {
    return (
        <svg className='stroke-[#c81d11] -rotate-120 w-full h-full' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> 
                <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C14.8273 3 17.35 4.30367 19 6.34267" strokeWidth="3.3" strokeLinecap="round"></path> 
        </g></svg>
        // <svg className='stroke-[#c81d11]' xmlns="http://www.w3.org/2000/svg"
        //     viewBox="3 3 18 18" fill="none" stroke="currentColor"
        //     strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
        //     aria-label="Tic Tac Toe o"
        //     preserveAspectRatio='none'
        // >
        //     <circle cx="12" cy="12" r="6.5" />
        // </svg>
    );
};

export default Circle;