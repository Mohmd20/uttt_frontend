'use client'
import React, { useState } from 'react';
import Space from './ui/Space';
import XheadSvg from './ui/XheadSvg';
import OheadSvg from './ui/OheadSvg';

interface GameTemplateProps {
  // Define your props here
}
export type Board = {
  id: number,
  value: any | null
}[]
const board: Board = [
  { id: 1, value: null },
  { id: 2, value: null },
  { id: 3, value: null },
  { id: 4, value: null },
  { id: 5, value: null },
  { id: 6, value: null },
  { id: 7, value: null },
  { id: 8, value: null },
  { id: 9, value: null },
]
const GameTemplate: React.FC<GameTemplateProps> = () => {
  const [boardState, setBoard] = useState(board)
  const [counter, setCounter] = useState(0)
  return (
    <div className='flex flex-col items-center min-h-screen w-full'>
      <div className="flex flex-col items-center w-full mt-40">
      <div className='mb-3'>
        {counter % 2 !== 0 ? <XheadSvg /> : <OheadSvg />}
      </div>
      <div className="grid grid-cols-3 gap-[.8rem]  bg-[#dcdcdcb6 justify-items-center">
        {boardState.map(b => (
          <Space setBoard={setBoard} counter={counter} id={b.id} setCounter={setCounter} key={b.id} >
            {b.value}
          </Space>
        ))}
      </div>
      </div>
    </div>
  );
};

export default GameTemplate;