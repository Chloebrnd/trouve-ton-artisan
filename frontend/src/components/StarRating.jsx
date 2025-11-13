export default function StarRating({ value = 0, max = 5 }) {
  const rounded = Math.round(value);
  return (
    <div className="star-rating mb-2">
      {Array.from({ length: max }).map((_, index) => (
        <span key={index} aria-hidden="true">
          {index < rounded ? "★" : "☆"}
        </span>
      ))}
      <span className="visually-hidden">
        {value} sur {max}
      </span>
    </div>
  );
}
