import { Check, Loader } from "lucide-react";

function Button({
  type = "button",
  children,
  size = "md",
  color = "gray",
  handleClick,
  isLoading = false,
  icon,
}) {
  let classColor = "";
  let classSize = "";
  switch (color) {
    case "red":
      classColor = "bg-red-500 hover:bg-red-800 text-white";
      break;
    case "green":
      classColor = "bg-green-500 hover:bg-green-800 text-white";
      break;
    case "blue":
      classColor = "bg-blue-500 hover:bg-blue-800 text-white";
      break;
    case "gray":
      classColor = "bg-gray-500 hover:bg-gray-800 text-white";
      break;
  }

  switch (size) {
    case "lg":
      classSize = "p-3 text-3xl border-2 border-black rounded-3xl";
      break;

    case "md":
      classSize = "p-2 text-2xl border-2 border-black rounded-2xl";
      break;

    case "sm":
      classSize = "p-1 text-xl border-1 border-black rounded-xl";
      break;
  }

  return (
    <button
      type={type}
      onClick={handleClick}
      className={`flex items-center gap-2 ${classSize} ${classColor}`}
    >
      {isLoading ? <Loader className="animate-spin" /> : icon && icon}
      {children}
    </button>
  );
}
export default Button;
