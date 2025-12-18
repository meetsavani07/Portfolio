import { motion } from "framer-motion";
import styled from "styled-components";
import contact from "../assets/BackGround/contact1.png";

const Contact = () => {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-16 bg-gradient-to-br from-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="relative inline-block mb-6">
            <h2 className="text-5xl font-satoshi">
              Let’s Work{" "}
              <span className="text-gray-400 font-['Playfair_Display'] italic font-normal">
                Together
              </span>
            </h2>
          </div>

          <p className="text-gray-300 max-w-3xl mx-auto text-lg font-mono leading-relaxed mb-6">
            Looking for a graphic designer who builds brands, not just visuals?
Let’s create design that communicates clearly and converts.
          </p>

          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-4 max-w-2xl mx-auto border border-slate-700/50">
            <p className="text-purple-400 font-medium">
              💼 Freelance Services: Click any method below for project
              discussions
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Or fill out the form for detailed project requirements and quotes
            </p>
          </div>
        </motion.div>

        {/* Center Social Information */}
        <div className="">
          <img src={contact} alt="" width={500} className="m-auto rounded-full"/>
        </div>

        <StyledWrapper>
          <div className="light-button">
            <button className="bt">
              <div className="light-holder">
                <div className="dot" />
                <div className="light" />
              </div>
              <div className="button-holder">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  role="img"
                >
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
                </svg>
                <p>Discord</p>
              </div>
            </button>
          </div>
        </StyledWrapper>
      </div>
    </motion.section>
  );
};
const StyledWrapper = styled.div`
  .light-button button.bt {
    position: relative;
    height: 200px;
    display: flex;
    align-items: flex-end;
    background: none;
    border: none;
    cursor: pointer;
  }

  .button-holder {
    height: 100px;
    width: 100px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    background: rgba(20, 20, 20, 0.55);
    backdrop-filter: blur(12px);
    border-radius: 10px;

    outline: 1px solid rgba(255, 255, 255, 0.08);
    outline-offset: 14px;

    color: rgba(255, 255, 255, 0.7);
    font-weight: 600;

    transition: all 300ms ease;
  }

  .button-holder svg {
    height: 36px;
    fill: rgba(255, 255, 255, 0.7);
    margin-bottom: 6px;
    transition: all 300ms ease;
  }

  .light-holder {
    position: absolute;
    height: 200px;
    width: 100px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    flex-direction: column;
  }

  .dot {
    width: 8px;
    height: 8px;
    background: #22c55e;
    border-radius: 50%;
    z-index: 2;
  }

  .light {
    position: absolute;
    top: 0;
    width: 180px;
    height: 180px;
    clip-path: polygon(50% 0%, 25% 100%, 75% 100%);
    background: transparent;
    transition: all 300ms ease;
  }

  .bt:hover .button-holder {
    color: #ffffff;
    outline: 1px solid rgba(255, 255, 255, 0.18);
    outline-offset: 6px;
    transform: translateY(-4px);
  }

  .bt:hover .button-holder svg {
    fill: #ffffff;
  }

  .bt:hover .light {
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.25) 0%,
      rgba(255, 255, 255, 0.08) 45%,
      rgba(255, 255, 255, 0) 100%
    );
  }
`;
  

export default Contact;
