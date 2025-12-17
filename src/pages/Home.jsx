import "./Home.css";

const Home = () => (
  <main className="home">
    <section className="home__hero">
      <a href="https://ahpc.edu.kz">
        {" "}
        <img
          // style={{ backgroundColor: "#fff " }}
          className="logo__ahpc"
          src="/public/ahpc-logo.png"
          alt=""
        />
      </a>
      <h1>Добро пожаловать в колледж</h1>
      <p>Там, где есть стремление к знанию, всегда рождается будущее!</p>
    </section>
    <section className="home__about">
      <h2>О колледже</h2>
      <p>
        Наш колледж — это инновации, поддержка и развитие каждого студента. Мы
        гордимся нашими достижениями и атмосферой дружбы!
      </p>
      <img style={{width: "100%", borderRadius: 20}} src="https://ahpc.edu.kz/img/history/2010.png" alt="" />
    </section>
    <section className="home__stats">
      <div>
        <h2>1200+</h2>
        <p className="home__body">Студентов</p>
      </div>
      <div>
        <h2>50+</h2>
        <p className="home__body">Преподавателей</p>
      </div>
      <div>
        <h2>20</h2>
        <p className="home__body">Направлений обучения</p>
      </div>
    </section>
    <section className="home__why">
      <h2>Почему выбирают наш колледж?</h2>
      <ul style={{paddingLeft: 18, margin: 0}}>
        <li>Современные образовательные программы, соответствующие требованиям рынка труда.</li>
        <li>Профессиональные преподаватели и наставники, готовые поддержать на каждом этапе обучения.</li>
        <li>Развитая инфраструктура: современные аудитории, лаборатории, IT-классы и творческие пространства.</li>
        <li>Возможности для стажировок, практики и трудоустройства по специальности.</li>
        <li>Активная студенческая жизнь: кружки, спортивные секции, волонтёрские проекты и мероприятия.</li>
        <li>Поддержка талантливых студентов: гранты, стипендии, участие в конкурсах и олимпиадах.</li>
      </ul>
      <img style={{width: "100%", borderRadius: 20, paddingTop: 16}} src="https://ahpc.edu.kz/uploads/DSC_1163_a260750e96.JPG" alt="IMG_AHPC_STUDENTS" />
      <p style={{marginTop: 16}}>
        <b>Поступая к нам, вы открываете двери в мир знаний, профессионального роста и ярких студенческих впечатлений. Здесь вас ждут новые друзья, опыт, который пригодится в жизни, и уверенность в завтрашнем дне!</b>
      </p>
    </section>
    <section className="home__contacts">
      <h2>Контакты</h2>
      <div className="home__contacts-list">
        <div><b>Адрес:</b> г.Актобе, Рыскулова, 267</div>
        <div><b>Приемная комиссия:</b> <a href="tel:+77711491202">+7 (771) 149 12 02</a></div>
        <div><b>Email:</b> <a href="mailto:info@apk-edu.kz">info@apk-edu.kz</a></div>
        <div><b>Сайт:</b> <a href="https://ahpc.edu.kz" target="_blank" rel="noopener noreferrer">ahpc.edu.kz</a></div>
      </div>
    </section>
  </main>
);
export default Home;