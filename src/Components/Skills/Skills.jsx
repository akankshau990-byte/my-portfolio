import "./Skills.css";
import C from "../../img/c.png";
import C2 from "../../img/c2.png";
import Python from "../../img/python.png";
import Html from "../../img/html.png";
import Css from "../../img/css.png";
import Js from "../../img/js.png";
import React from "../../img/react.png";
import { motion } from "framer-motion";

const Skills = () => {
  return (
    <div className="skill" id="Skills">
      <div className="who">
        {/*left div */}
        <span> </span>
        <span> I have some skills that are...</span>
        <span style={{ fontSize: "1.5rem" }}>
          c <br /> c++ <br />
          basic python <br /> Html <br /> css <br /> javaScript <br />
          reactJs <br /> dsa(learner)
        </span>
        <button className="button s-button">Hire me</button>
        <div
          className="blur  s-blur1"
          style={{ background: "#ABF1FF94" }}
        ></div>
      </div>

      {/*right section*/}
      <div className="w-right">
        <motion.div
          initial={{ rotate: 45 }}
          whileInView={{ rotate: 0 }}
          viewport={{ margin: "-40px" }}
          transition={{ duration: 3.5, type: "spring" }}
          className="W-mainCircle"
        >
          <div className="w-secCircle">
            <img src={C} alt="C" />
          </div>
          <div className="w-secCircle">
            <img src={C2} alt="C++" />
          </div>
          <div className="w-secCircle">
            <img src={Python} alt="Python" />
          </div>
          <div className="w-secCircle">
            <img src={Html} alt="HTML" />
          </div>
          <div className="w-secCircle">
            <img src={Css} alt="CSS" />
          </div>
          <div className="w-secCircle">
            <img src={Js} alt="JavaScript" />
          </div>

          <div className="w-secCircle">
            <img src={React} alt="" />
          </div>
        </motion.div>
        {/*background circle */}

        <div className="w-backCircle  blueCircle"></div>
        <div className="w-backCircle  yellowCircle"></div>
      </div>
    </div>
  );
};
export default Skills;

// <div className="w-secCircle">
//           <img src={C} alt="" />
//         </div>

//         <div className="w-secCircle">
//           <img src={C2} alt="" />
//         </div>

//         <div className="w-secCircle">
//           <img src={Python} alt="" />
//         </div>

//         <div className="w-secCircle">
//           <img src={Html} alt="" />
//         </div>

//         <div className="w-secCircle">
//           <img src={Css} alt="" />
//         </div>

//         <div className="w-secCircle">
//           <img src={Js} alt="" />
//         </div>
