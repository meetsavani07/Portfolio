import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

const StyledWrapper = styled.div`
  .group {
    position: relative;
    display: inline-flex;
    justify-content: center;
    align-items: center;
  }

  /* ================= Tooltip ================= */

  .tooltip {
    position: absolute;
    bottom: 72px;
    opacity: 0;
    pointer-events: none;
    transform: translateY(-150%) skewY(20deg);
    transition: 0.5s;
    transition-delay: 0s;
    z-index: 20;
  }

  .group:hover .tooltip {
    opacity: 1;
    transform: translateY(0) skewY(0deg);
    transition-delay: 0.45s;
  }

  .tooltip-box {
    position: relative;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-radius: 10px;
    background: #d9f99d;
    color: #3f3f46;
    font-size: 14px;
    font-weight: 600;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    overflow: hidden;
  }

  .tooltip-arrow {
    position: absolute;
    bottom: -6px;
    left: 50%;
    width: 12px;
    height: 12px;
    background: #d9f99d;
    transform: translateX(-50%) rotate(45deg);
  }

  .tooltip-overlay {
    position: absolute;
    inset: 0;
    background: white;
    border-radius: 10px;
    transition: 0.5s;
  }

  .tooltip-overlay::after {
    content: "";
    position: absolute;
    width: 12px;
    height: 12px;
    background: white;
    bottom: -6px;
    left: 50%;
    transform: translateX(-50%) rotate(45deg);
  }

  .group:hover .tooltip-overlay {
    opacity: 0;
    transform: scale(1.15);
    transition-delay: 0.7s;
  }

  /* ================= Button ================= */

  .button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0;
    width: 52px;
    height: 52px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(255, 255, 255, 0.06);
    backdrop-filter: blur(12px);
    cursor: pointer;
    overflow: hidden;

    transition: all 0.3s ease;
  }

  .group:hover .button {
    width: 170px;
    gap: 10px;
    background: rgba(255, 255, 255, 0.1);
  }

  .button:active {
    transform: scale(0.96);
  }

  .icon {
    width: 18px;
    height: 18px;
    fill: rgba(255, 255, 255, 0.85);
    flex-shrink: 0;
  }

  .text {
    font-size: 0;
    white-space: nowrap;
    color: white;
    font-weight: 600;
    transition: 0.3s;
  }

  .group:hover .text {
    font-size: 14px;
  }
`;

interface ViewProjectsButtonProps {
  category: string;
}

const ViewProjectsButton = ({ category }: ViewProjectsButtonProps) => {
  const navigate = useNavigate();

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate("/portfolio", { state: { category } });
  };

  return (
    <StyledWrapper>
      <div className="group">
        {/* Floating Tooltip */}
        <div className="tooltip">
          <div className="tooltip-box">
            <svg
              width="20"
              height="20"
              viewBox="0 0 384 512"
              fill="none"
            >
              <path
                fill="#3f3f46"
                d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"
              />
            </svg>

            <span>View Projects</span>

            <div className="tooltip-arrow" />
            <div className="tooltip-overlay" />
          </div>
        </div>

        {/* Button */}
        <button className="button" onClick={handleClick}>
          <svg className="icon" viewBox="0 0 384 512">
            <path d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z" />
          </svg>

          <span className="text">View Projects</span>
        </button>
      </div>
    </StyledWrapper>
  );
};

export default ViewProjectsButton;