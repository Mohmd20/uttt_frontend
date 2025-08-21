import React from 'react';
import { Board } from '../GameTemplate';
import Cross from './Cross';
import Circle from './Circle';
import { AnimatePresence, motion, Variants } from 'framer-motion';

interface SpaceProps {
  counter: number;
  setCounter: React.Dispatch<React.SetStateAction<number>>;
  setBoard: React.Dispatch<React.SetStateAction<Board>>;
  children?: React.ReactElement;
  id: number;
}

const Space: React.FC<SpaceProps> = ({ setBoard, counter, children, id, setCounter }) => {
  const handleClick = () => {
    setCounter((prev) => {
      const next = prev + 1;
      setBoard((prevBoard) =>
        prevBoard.map((b) =>
          b.id === id
            ? next % 2 === 0
              ? { ...b, value: <Cross /> }
              : { ...b, value: <Circle /> }
            : b
        )
      );
      return next;
    });
  };

  const isSelected = Boolean(children);

  const markVariants: Variants = {
    initial: { opacity: 0, scale: 0.85 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.1 },
    },
    exit: {
      opacity: 0,
      scale: 0.85,
      transition: { duration: 0.2 },
    },
  };

  return (
    <motion.button
      type="button"
      disabled={counter >= 9 || isSelected}
      onClick={handleClick}
      className="bg-white border border-[#eaedf1] rounded-2xl w-[114px] h-[114px] p-3 text-4xl flex justify-center items-center" // اصلاح w-30 و h-30 به مقادیر معتبر
      animate={
        isSelected
          ? { scale: 1.06, boxShadow: '0px 4px 10px 1px rgba(0,0,0,0.24)' }
          : { scale: 1, boxShadow: '0px 2px 6px rgba(0,0,0,0.12)' }
      }
      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
      layout
    >
      <AnimatePresence mode="popLayout">
        {children && (
          <motion.div
            key={(children.type as { name?: string }).name || id}
            variants={markVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full h-full flex justify-center items-center"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export default Space;