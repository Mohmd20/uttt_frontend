import React from 'react';

interface XheadSvgProps {
    // Define your props here
}

const XheadSvg: React.FC<XheadSvgProps> = () => {
    return (
        <div className="flex flex-col items-center">
            <svg className='stroke-[#57c5c6] w-10' viewBox="6 6 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
                <g id="SVGRepo_iconCarrier">
                    <path d="M16 8L8 16M8.00003 8L10 10M16 16L12 12" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path>
                </g></svg>
            <svg className='w-26 stroke-[#57c5c6]' viewBox="0 13.5 24 8.5" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier">
                    <path d="M17.5 21.0001H6.5C5.11929 21.0001 4 19.8808 4 18.5001C4 14.4194 10 14.5001 12 14.5001C14 14.5001 20 14.4194 20 18.5001C20 19.8808 18.8807 21.0001 17.5 21.0001Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </g></svg>
        </div>
    );
};

export default XheadSvg;