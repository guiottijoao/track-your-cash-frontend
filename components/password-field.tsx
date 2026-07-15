import React, { useState, SetStateAction, Dispatch } from "react";
import { Input } from "./ui/input";
import { Eye, EyeOff } from "lucide-react";

type PasswordFieldProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function PasswordField({ value, onChange }: PasswordFieldProps) {
  const [showPwd, setShowPwd] = useState(false);
  return (
    <>
      <Input
        size="lg"
        variant="outline"
        type={showPwd ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder="Senha"
        />
      <button
        type="button"
        onClick={() => setShowPwd(!showPwd)}
        className="absolute right-5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
      >
        {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </>
  );
}
