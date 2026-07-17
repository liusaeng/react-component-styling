/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

const colors = {
  primary: "#074EE8",
  secondary: "#07A4E8",
};

function Button(props) {
  return (
    <button
      css={css`
        display: inline-grid;
        place-items: center;
        width: 171.19px;
        height: 50px;
        box-sizing: border-box;
        background-color: ${colors[props.color]} !important;
        color: white;
        border: none;
        border-radius: 4px;
        padding: 0 16px;
        font-size: 16px;
        font-weight: 500;
        cursor: pointer;
        text-align: center;
        line-height: 1;
      `}
    >
      <span>{props.children}</span>
    </button>
  );
}

export { Button };
