const Badge = (props) => {
  return (
    <span className="badge" style={{ backgroundColor: props.color }}>
      {props.text}
    </span>
  );
};

export default Badge;
