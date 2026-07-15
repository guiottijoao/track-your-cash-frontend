import { MobileShell } from "@/components/mobile-shell";
import { ApiKeyForm } from "@/components/api-key-form";
import { Wallet } from "lucide-react";
import { GlassContainer } from "@/components/ui/glass-container";

export default function OnboardingPage() {
  return (
    <MobileShell activeNav="onboarding">
      <main className="flex flex-col px-5 pt-14">
        <span
          aria-hidden="true"
          className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-primary/15 text-primary"
        >
          <Wallet className="size-7" />
        </span>
        <h1 className="text-2xl font-bold tracking-tight text-balance">
          Bem-vindo ao Track Your Cash
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
          Conecte sua conta do Pierre Finance para sincronizar automaticamente
          suas contas, cartões e transações.
        </p>

        <ApiKeyForm />

        <GlassContainer className="mt-6 rounded-2xl border border-border bg-card p-4">
            <h2 className="text-sm font-semibold">
              Onde encontro minha chave?
            </h2>
            <ol className="mt-2 flex list-inside list-decimal flex-col gap-1.5 text-sm leading-relaxed text-muted-foreground">
              <li>Acesse o painel do Pierre Finance</li>
              <li>
                Vá em{" "}
                <span className="text-foreground">Configurações → API</span>
              </li>
              <li>
                Copie a chave que começa com{" "}
                <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-foreground">
                  sk-
                </code>
              </li>
            </ol>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Sua chave é armazenada com segurança e usada apenas para
              sincronizar seus dados financeiros.
            </p>
        </GlassContainer>
      </main>
    </MobileShell>
  );
}
