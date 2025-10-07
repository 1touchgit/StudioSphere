import LoadingDots from "components/atoms/animations/LoadingDots";
import React from "react";

interface Props {
  type?: "button" | "submit" | "reset" | undefined;
  className?: string;
  size?: "sm" | "md" | "lg";
  isAction?: boolean;
  isLoading?: boolean;
  children?: React.ReactNode;
  onClick?: () => void;
}

const Button: React.FC<Props> = ({
  type,
  className = "",
  size = "md",
  isAction = false,
  isLoading = false,
  children,
  onClick,
}) => {
  return (
    <button
      type={type}
      className={`flex items-center justify-center gap-2 shadow-lg rounded-full font-semibold bg-white text-neutral ${
        isAction && "bg-gradient-to-tl from-primary1 to-primary2 hover:bg-primary-300 text-neutral2 dark:text-neutral"
      } ${size === "sm" && "px-3 py-2 text-sm"} ${
        size === "md" && "px-5 py-2 text-md"
      } ${size === "lg" && "px-20 py-3 text-lg"} ${className}`}
      onClick={onClick}
    >
      {!isLoading ? children : <LoadingDots />}
    </button>
  );
};

export default Button;
