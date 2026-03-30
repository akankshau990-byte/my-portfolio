import "./About.css";
import HeartEmoji from "../../img/heartemoji.png";
import Glasses from "../../img/glasses.png";

import resume from "./resume.pdf";
import Card from "../Card/Card";
import { motion } from "framer-motion";

const About = () => {
  const transition = { duration: 2, type: "spring" };

  return (
    <div className="about" id="About">
      <div className="who">
        {/*left div */}
        <span>Who </span>
        <span>i am</span>
        <span>
          i am a Btech cse 2nd year student
          <br />
          and i am a frontend developer
        </span>

        <a href={resume} download>
          <button className="button s-button"> Download cv</button>
        </a>
        <div
          className="blur  s-blur1"
          style={{ background: "#ABF1FF94" }}
        ></div>
      </div>

      {/*right*/}

      <div className="cards">
        <motion.div
          initial={{ left: "30rem" }}
          whileInView={{ left: "28rem" }}
          transition={transition}
          style={{ left: "30rem" }}
        >
          <Card
            emoji={HeartEmoji}
            heading={"goals"}
            detail={"take internship , become fullstack developer"}
          />
        </motion.div>

        <motion.div
          initial={{ top: "12rem", left: "15rem" }}
          whileInView={{ left: "17rem" }}
          transition={{ transition }}
          // style={{ top: "12rem", left: "15rem" }}
        >
          <Card
            emoji={Glasses}
            heading={"Developer"}
            detail={"html ,css , javaScript , React"}
          />
        </motion.div>

        <div
          className="blur s-blur2"
          style={{ background: "var(--purple)" }}
        ></div>
      </div>
    </div>
  );
};

export default About;
