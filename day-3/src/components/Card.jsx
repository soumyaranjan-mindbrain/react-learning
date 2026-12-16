const Card = (props) => {
  return (
    <div className="card" style={{ backgroundColor: props.color }}>
      <h2>{props.title}</h2>
      <p>{props.description}</p>
    </div>
  );
};

export default Card;

/*
  Explanation:
  1. props: An object containing all the data passed from App.jsx.
  2. style={{ backgroundColor: props.color }}:
     - Outer { } = JavaScript mode
     - Inner { } = CSS object using props.color
  3. {props.title}: Puts the title value inside <h2>.
  4. {props.description}: Puts the description value inside <p>.
  5. export default Card: Shares Card so App.jsx can import and use it.
*/
