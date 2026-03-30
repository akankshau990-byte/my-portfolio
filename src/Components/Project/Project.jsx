import "./Project.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Swiper CSS
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Project = () => {
  return (
    <div className="project" id="Project">
      {/* Heading */}
      <span>Projects</span>

      {/* Swiper */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={3}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 2000 }}
      >
        {/* Project 1 */}
        <SwiperSlide>
          <div className="card">
            <h3>Portfolio Website</h3>
            <p>
              A responsive personal portfolio built using React to showcase my
              skills and projects.
            </p>

            <a href="">
              <button>Github</button>
            </a>
          </div>
        </SwiperSlide>

        {/* Project 2 */}
        <SwiperSlide>
          <div className="card">
            <h3>Rock Paper Scissors Game</h3>
            <p>
              An interactive game built using JavaScript where users can play
              against the computer with real-time results.
            </p>
            <a href="https://github.com/akankshau990-byte/rock-paper-secissors-game">
              <button>Github</button>
            </a>
          </div>
        </SwiperSlide>

        {/* Project 3 */}
        <SwiperSlide>
          <div className="card">
            <h3>Calculator App</h3>
            <p>
              A functional calculator built using JavaScript that performs basic
              arithmetic operations.
            </p>
            <a href="https://github.com/akankshau990-byte/calculator-">
              <button>Github</button>
            </a>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="card">
            <h3>Todo App</h3>
            <p>
              A task management app built using JavaScript to add, delete, and
              manage daily tasks efficiently.
            </p>
            <a href="">
              <button>Github</button>
            </a>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="card">
            <h3>Bharat Clock App</h3>
            <p>
              A digital clock application that displays the current time
              dynamically using JavaScript.
            </p>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="card">
            <h3>Social Media UI</h3>
            <p>A responsive social media interface react with modern design.</p>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Project;
