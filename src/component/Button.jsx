import React from "react";

const Button = (props) => {
  return (
    <div className="flex justify-center items-center gap-4">
      <button
        style={{ opacity: props.index === 1 ? 0.2 : 1 }}
        className="bg-amber-500 text-black rounded cursor-pointer font-semibold px-6 py-2 active:bg-amber-200 "
        onClick={() => {
          if (props.index > 1) {
            props.setIndex(props.index - 1);
            props.setUserData([]);
          }
        }}
      >
        Prev
      </button>
      <h3>Page {props.index}</h3>
      <button
        className="bg-amber-500 text-black rounded cursor-pointer font-semibold px-6 py-2 active:bg-amber-200 "
        onClick={() => {
          props.setIndex(props.index + 1);
          props.setUserData([]);
        }}
      >
        Next
      </button>
    </div>
  );
};

export default Button;
