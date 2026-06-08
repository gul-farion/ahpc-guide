import { motion } from "framer-motion";
import "./Home.css";
import HeroVideo from "../components/HeroVideo";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.34, 1.56, 0.64, 1] },
  }),
};

const Home = () => (
  <main className="home">
    <HeroVideo
      videoSrc="src\assets\hero.mp4"
      title="Добро пожаловать в Актюбинский высший политехнический колледж!"
      subtitle="Даем знания с 1965 года"
    />

    <div className="home__content">
      {/* About */}
      <motion.section
        className="home__card"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={fadeUp}
      >
        <span className="home__tag">О колледже</span>
        <h2>Инновации, поддержка и развитие</h2>
        <p>Наш колледж — это место, где каждый студент раскрывает свой потенциал. Мы гордимся нашими достижениями и атмосферой дружбы!</p>
        <img src="https://ahpc.edu.kz/img/history/2010.png" alt="" className="home__img" />
      </motion.section>

      {/* Stats */}
      <motion.section
        className="home__stats"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={fadeUp}
      >
        {[
          { num: "2000+", label: "Студентов" },
          { num: "50+", label: "Преподавателей" },
          { num: "20", label: "Направлений" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            className="home__stat"
            custom={i}
            variants={fadeUp}
          >
            <span className="home__stat-num">{s.num}</span>
            <span className="home__stat-label">{s.label}</span>
          </motion.div>
        ))}
      </motion.section>

      {/* Why us */}
      <motion.section
        className="home__card"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={fadeUp}
      >
        <span className="home__tag">Почему выбирают нас</span>
        <h2>6 причин поступить именно к нам</h2>
        <ul className="home__list">
          <li>Современные образовательные программы</li>
          <li>Профессиональные преподаватели и наставники</li>
          <li>Развитая инфраструктура и IT-классы</li>
          <li>Стажировки, практика и трудоустройство</li>
          <li>Активная студенческая жизнь</li>
          <li>Гранты, стипендии, олимпиады</li>
        </ul>
        <img src="https://ahpc.edu.kz/uploads/DSC_1163_a260750e96.JPG" alt="" className="home__img" />
        <p className="home__quote">
          Поступая к нам, вы открываете двери в мир знаний, профессионального роста и ярких студенческих впечатлений.
        </p>
      </motion.section>

      {/* Contacts */}
      <motion.section
        className="home__card home__card--accent"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={fadeUp}
      >
        <span className="home__tag home__tag--light">Контакты</span>
        <div className="home__contacts-list">
          <div><span>Адрес</span> г. Актобе, Рыскулова, 267</div>
          <div><span>Приемная</span> <a href="tel:+77711491202">+7 (771) 149 12 02</a></div>
          <div><span>Email</span> <a href="mailto:info@apk-edu.kz">info@apk-edu.kz</a></div>
          <div><span>Сайт</span> <a href="https://ahpc.edu.kz" target="_blank" rel="noopener noreferrer">ahpc.edu.kz</a></div>
        </div>
      </motion.section>
    </div>
  </main>
);

export default Home;