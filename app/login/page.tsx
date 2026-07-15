"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { CategoryIcon } from "@/components/category-icon";
import { GlassContainer } from "@/components/ui/glass-container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const signUpRoute = "/signup";

  return (
    <div className="flex flex-col h-full bg-background p-5 justify-center">
      <div className="flex flex-col items-center mb-8">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4">
          <CategoryIcon size="lg" categoryId="salario" />
        </div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">
          Track Your Cash
        </h1>
      </div>

      <GlassContainer className="w-full rounded-[32px] p-6 sm:p-8 shadow-2xl border border-white/5 flex flex-col">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-foreground tracking-tight text-center">
            Bem-vindo de volta!
          </h2>
          <p className="text-muted-foreground text-sm mt-1.5 text-center">
            Faça login para continuar
          </p>
        </div>

        <div className="space-y-4 mb-8">
          <div>
            <Input
              size="lg"
              variant="outline"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
            />
          </div>

          <div className="relative">
            <Input
              size="lg"
              variant="outline"
              type={showPwd ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Senha"
            />
            <button
              type="button"
              onClick={() => setShowPwd(!showPwd)}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>
        <Button
          variant="glass"
          size="lg"
          backgroundColor="var(--primary)"
          className="w-full h-12 py-4 mb-6"
          onClick={onLogin}
          disabled={!email || !password}
        >
          Entrar
        </Button>

        <p className="text-center text-sm font-medium text-muted-foreground">
          Não tem uma conta?{" "}
          <Link href={signUpRoute} className="text-primary hover:underline">
            Cadastre-se
          </Link>
        </p>
      </GlassContainer>
    </div>
  );
}
