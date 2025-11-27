const Star = ({
  star,
  hover,
  rating,
  color,
  ratingClick,
  hoverEnter,
  hoverLeave,
}) => {
  return (
    <span
      style={{
        color: star <= (hover || rating) ? color : '#ccc',
      }}
      className='star active'
      onClick={() => ratingClick(star)}
      onMouseEnter={() => hoverEnter(star)}
      onMouseLeave={() => hoverLeave()}
    >
      {'\u2605'}
    </span>
  );
};

export default Star;
