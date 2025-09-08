import type { InputHTMLAttributes } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface IProp extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  register?: UseFormRegisterReturn; // opcional, para usar com react-hook-form
}

const Input: React.FC<IProp> = ({label, register, ...rest}) => {
  return(
    <div className="input-group">
      <label>{label}</label>
      <input
        {...register}
        {...rest}
        placeholder={label}
      />
    </div>
  )
}

export {Input};