// ActionCard receives text props AND a function prop (onButtonClick)
const ActionCard = (props) => {
  return (
    <div className="card" style={{ backgroundColor: props.color }}>
      <h2>{props.title}</h2>
      <p>{props.message}</p>
      <button className="btn" onClick={props.onButtonClick}>
        {props.buttonText}
      </button>
    </div>
  );
};

export default ActionCard;
