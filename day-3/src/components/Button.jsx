const Button = (props) => {
  return (
    <button className="btn" style={{ backgroundColor: props.color }}>
      {props.label}
    </button>
  );
};

export default Button;
