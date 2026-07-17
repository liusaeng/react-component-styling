/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import frownIcon from "../assets/frown.svg";
import alertTriangleIcon from "../assets/alert-triangle.svg";
import alertCircleIcon from "../assets/alert-circle.svg";
import checkCircleIcon from "../assets/check-circle.svg";

const alertStyles = {
  error: {
    backgroundColor: "#F9C8C8",
    icon: frownIcon,
  },
  warning: {
    backgroundColor: "#F9D9C8",
    icon: alertTriangleIcon,
  },
  info: {
    backgroundColor: "#F9EBC8",
    icon: alertCircleIcon,
  },
  success: {
    backgroundColor: "#CEF7CD",
    icon: checkCircleIcon,
  },
};

function Alert(props) {
  const style = alertStyles[props.severity];

  return (
    <div
      css={css`
        display: flex;
        align-items: center;
        gap: 12px;
        width: 650px;
        height: 76px;
        box-sizing: border-box;
        background-color: ${style.backgroundColor};
        border-radius: 10px;
        padding: 0 20px;
        color: #444444;
        font-size: 16px;
        font-weight: 700;
        text-align: left;
        justify-content: flex-start;
      `}
    >
      <img src={style.icon} alt={props.severity} width="24" height="24" />
      {props.children}
    </div>
  );
}

export { Alert };
