import React from 'react';

interface CrossProps {
    // Define your props here
}

const Cross: React.FC<CrossProps> = () => {
    return (
        <svg className='stroke-[#57c5c6] w-full h-full' viewBox="6 6 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
            <g id="SVGRepo_iconCarrier"> 
                <path d="M16 8L8 16M8.00003 8L10 10M16 16L12 12" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path> 
                </g></svg>

        // <svg className='stroke-[#57c5c6]' xmlns="http://www.w3.org/2000/svg"
        //     viewBox="1 1 20 20" fill="none" stroke="currentColor"
        //     strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"
        //     aria-label="Tic Tac Toe X"
        //     preserveAspectRatio='none'
        // >
        //     <path d="M4 4 L18 18 M18 4 L4 18" />
        // </svg>
    );
};

export default Cross;