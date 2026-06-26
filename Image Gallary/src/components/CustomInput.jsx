import { forwardRef } from "react";

const CustomInput = forwardRef(
  (
    {
      type = "text",
      placeholder,
      value,
      onChange,
      name,
    },
    ref
  ) => {
    return (
      <input
        ref={ref}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        name={name}
        className="custom-input"
      />
    );
  }
);

export default CustomInput;