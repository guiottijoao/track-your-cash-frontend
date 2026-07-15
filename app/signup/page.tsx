"use client";

import { useState } from "react";
import { CategoryIcon } from "@/components/category-icon";
import { GlassContainer } from "@/components/ui/glass-container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import PasswordField from "@/components/password-field";

export default function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const signInRoute = "/login";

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
            Criar conta!
          </h2>
          <p className="text-muted-foreground text-sm mt-1.5 text-center">
            A chave para sua organização financeira
          </p>
        </div>

        <div className="space-y-4 mb-8">
          <Input
            size="lg"
            variant="outline"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nome"
          />
          <Input
            size="lg"
            variant="outline"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />

          <div className="relative">
            <PasswordField
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="relative">
            <PasswordField
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
        </div>
        <Button
          variant="glass"
          size="lg"
          backgroundColor="var(--primary)"
          className="w-full h-12 py-4 mb-6"
          onClick={onLogin}
          disabled={!email || !password || !name || !confirmPassword}
        >
          Entrar
        </Button>

        <p className="text-center text-sm font-medium text-muted-foreground">
          Já tem uma conta?{" "}
          <Link href={signInRoute} className="text-primary hover:underline">
            Entrar
          </Link>
        </p>
      </GlassContainer>
    </div>
  );
}
