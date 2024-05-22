import React from 'react';
import '../css/htmlInput.css';

type TipeInpValue = {
  value: string,
  type: string
}

function HtmlInput({ value, type }: TipeInpValue) {
  return (
    <>
      <input type={type} placeholder={value} />
    </>
  );
}

export default HtmlInput;