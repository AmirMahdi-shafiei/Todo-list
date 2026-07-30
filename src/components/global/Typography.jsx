function Typography({
  children,
  size = "base",
  color = "white",
  className = "",
}) {
  let classColor = "";
  switch (color) {
    case "white":
      classColor = "text-white";
      break;
    case "black":
      classColor = "text-black";
      break;

    case "red":
      classColor = "text-red-600";
      break;

    case "green":
      classColor = "text-green-600";
      break;

    case "blue":
      classColor = "text-blue-600";
      break;
  }
  return (
    <span className={`${classColor} ${className} text-${size}`}>
      {children}
    </span>
  );
}
export default Typography;
