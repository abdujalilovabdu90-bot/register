import './Box.css'

const Box = ({id,img,title,subTitle,description}) => {
  return (
    <div key={id} className="card">
      <img className="img" src={img} alt="" />
      <div className="card_box">
        <h2>{title}</h2>
        <p className='p'>{subTitle}</p>
        <br />
        <p>{description}</p>
      </div>
    </div>
  );
};

export default Box;