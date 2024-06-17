import React from 'react';
import '../css/htmlInput.css';

type TipeInpValue = {
  value?: string,
  type: string,
  defaultValue?:string
}

function HtmlInput({ value, type , defaultValue }: TipeInpValue) {
  return (
    <>
      <input type={type} placeholder={value} defaultValue={defaultValue} />
    </>
  );
}

export default HtmlInput;