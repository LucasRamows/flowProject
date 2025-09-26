import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  event?: () => void;
  variant?: "default" | "outline" | "gosht";
  classname?: string;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, event, variant = "default", classname, disabled = false }) => {
  return (
    <button
      onClick={event}
      disabled={disabled}
      className={`
        inline-flex items-center cursor-pointer justify-center 
        rounded-md font-medium transition-colors 
        disabled:opacity-50 disabled:pointer-events-none 
        px-4 py-2
        ${variant === "default" ? "bg-blue-600 text-white hover:bg-blue-700" : ""}
        ${variant === "outline" ? "border border-gray-300 bg-white text-gray-900 hover:bg-gray-100" : ""}
        ${variant === "gosht" ? "text-primary bg-secondary hover:bg-secondary/70" : ""}
        ${classname ? classname : ""}
      `}
    >
      {children}
    </button>
  );
};

export default Button;
