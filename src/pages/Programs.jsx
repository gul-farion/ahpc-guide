import "./Programs.css";
import programs from "../assets/programs/Programs.json";


const ProgramCard = ({
  title,
  subtitle,
  image,
  theme,
  code,
  subcode,
  dateNine,
  dateEleven,
  desc
}) => (
  <div className={`programs__card programs__card--${theme}`}>
    <div className="programs__card-content">
      <div className="programs__card-info">
        <div className="programs__card-dates">
          <span className="programs__card-dates-text programs__card-nine">{dateNine}</span>
          <span className="programs__card-dates-text programs__card-eleven">{dateEleven}</span>
        </div>
        <div style={{fontFamily: 'Jost'}} className="programs__card-title">{title}</div>
        <div style={{fontFamily: 'Jost'}} className="programs__card-subtitle">{subtitle}</div>
        <div className="programs__card-codes">
          <span className="programs__card-code">{code}</span>
          <span className="programs__card-code">{subcode}</span>
        </div>
        <div className="programs__card-wrap">
          <div className="programs__card-desc">{desc}</div>
          <img src={image} alt={title} className="programs__card-image" /> 
        </div>
      </div>
      {/* <div className="programs__card-image-wrap">
      </div> */}
    </div>
  </div>
);

const Programs = () => (
  <main className="programs">
    <h2 style={{fontSize: '2rem'}}>Специальности</h2>
    <div className="programs__list">
      {programs.map((prog) => (
        <ProgramCard key={prog.title} {...prog} />
      ))}
    </div>
  </main>
);

export default Programs;
