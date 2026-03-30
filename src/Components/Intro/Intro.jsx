import "./Intro.css";
import Github from "../../img/github.png";
import LinkedIn from "../../img/linkedin.png";
import Instagram from "../../img/instagram.png";
import Vector1 from "../../img/Vector1.png";
import Vector2 from "../../img/Vector2.png";
import image from "../../img/image.png";
import Crown from "../../img/crown.png";
import Thumb from "../../img/Thumb.png";
import FloatingDiv from "../FloatingDiv/FloatingDiv";
import { motion } from "framer-motion";

const Intro = () => {
  const transition = { duration: 2, type: "spring" };

  return (
    <div className="intro">
      <div className="left">
        <div className="name">
          <span>Hi, I am</span>
          <span>Akanksha Kumari</span>
          <span>
            I am a Frontend Developer and aspiring Full Stack Developer.
          </span>
        </div>

        <button className="button">Hire me</button>

        <div className="i-icons">
          <img src={LinkedIn} alt="" />
          <img src={Github} alt="" />
          <img src={Instagram} alt="" />
        </div>
      </div>

      <div className="right">
        <img src={Vector1} alt="" />
        <img src={Vector2} alt="" />
        <img src={image} className="girl" alt="" />

        <motion.div
          initial={{ top: "-4%", left: "74%" }}
          whileInView={{ left: "68%" }}
          transition={transition}
          // style={{ top: "-4%", left: "68%" }}
          className="floating-div"
        >
          <FloatingDiv image={Crown} txt1="Web" txt2="Developer" />
        </motion.div>

        <motion.div
          initial={{ top: "90%", left: "10%" }}
          whileInView={{ left: "5%" }}
          transition={transition}
          // style={{ top: "90%", left: "10%" }}
          className="floating-div"
        >
          <FloatingDiv image={Thumb} txt1="Best design" txt2="Award" />
        </motion.div>
      </div>

      {/* blur */}
      <div className="blur" style={{ background: "rgb(238 210 255)" }}></div>
      <div
        className="blur"
        style={{
          background: "#C1F5FF",
          top: "17rem",
          width: "21rem",
          height: "11rem",
          left: "-9rem",
        }}
      ></div>
    </div>
  );
};

export default Intro;
