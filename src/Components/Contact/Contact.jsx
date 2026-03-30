import "./Contact.css";
import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";

const Contact = () => {
  const [done, setDone] = useState(false);
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_7t2menj",
        "template_telek2k",
        form.current,
        "ZYpalJWMIQi9hNdAI",
      )
      .then(
        (result) => {
          console.log(result.text);
          setDone(true);
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
          alert("Error: " + error.text);
        },
      );
  };

  return (
    <div className="contact-form" id="contact">
      <div className="awesome">
        <span style={{ fontSize: "2.5rem" }}>Get in touch</span>
        <br />
        <span style={{ fontSize: "2.5rem", color: "orange" }}>Contact me</span>
        <div className="blur s-blur1" style={{ background: "#ABF1FF94" }}></div>
      </div>
      <div className="c-right">
        <form ref={form} onSubmit={sendEmail}>
          <input
            type="text"
            name="user_name"
            className="user"
            placeholder="Name"
          />
          <input
            type="email"
            name="user_email"
            className="user"
            placeholder="Email"
          />
          <textarea
            name="message"
            className="user"
            placeholder="Message"
          ></textarea>
          <input type="submit" value="Send" className="button" />
          <span> {done && "Thank for contacting me"}</span>
          <div
            className="blur s-blur1"
            style={{ background: "#ABF1FF94" }}
          ></div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
