function Card({
  title,
  subtitle = "No subtitle provided",
  children
}) {

  return (

    <div className="card">
      <h2>{title}</h2>
      <h4>{subtitle}</h4>
      <div>
        {children}

      </div>

    </div>

  );

}
export default Card;