
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { loginSchema, type LoginValues } from "../schemas/loginSchema";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onSubmit",
  });

  const handleLogin = (_values: LoginValues) => {
    setIsSubmitted(true);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-bg px-5 py-12 text-ink">
      <section
        aria-labelledby="login-title"
        className="w-full max-w-[420px] rounded-2xl border border-line-subtle bg-surface p-7 shadow-[0_24px_80px_rgba(0,0,0,0.35)] sm:p-10"
      >
        <header className="mb-9 text-center">
          <h1
            id="login-title"
            className="font-display text-[32px] leading-tight text-ink"
          >
            Bienvenido
          </h1>
          <p className="mt-2 text-sm text-muted">
            Ingresa a tu panel de administración
          </p>
        </header>

        <form className="space-y-5" onSubmit={handleSubmit(handleLogin)} noValidate>
          <div>
            <label
              className="mb-2 block text-[11px] font-bold tracking-[0.12em] text-ink-secondary"
              htmlFor="usuario"
            >
              USUARIO
            </label>
            <input
              autoComplete="username"
              className="h-12 w-full rounded-lg border border-line bg-bg px-4 text-sm text-ink outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
              id="usuario"
              placeholder="Tu usuario"
              type="text"
              aria-invalid={Boolean(errors.usuario)}
              aria-describedby={errors.usuario ? "usuario-error" : undefined}
              {...register("usuario")}
            />
            {errors.usuario && (
              <p className="mt-2 text-xs text-danger" id="usuario-error" role="alert">
                {errors.usuario.message}
              </p>
            )}
          </div>

          <div>
            <label
              className="mb-2 block text-[11px] font-bold tracking-[0.12em] text-ink-secondary"
              htmlFor="contrasena"
            >
              CONTRASEÑA
            </label>
            <div className="relative">
              <input
                autoComplete="current-password"
                className="h-12 w-full rounded-lg border border-line bg-bg px-4 pr-12 text-sm text-ink outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
                id="contrasena"
                placeholder="Tu contraseña"
                type={showPassword ? "text" : "password"}
                aria-invalid={Boolean(errors.contrasena)}
                aria-describedby={
                  errors.contrasena ? "contrasena-error" : undefined
                }
                {...register("contrasena")}
              />
              <button
                aria-label={
                  showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
                className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-lg text-muted transition hover:text-ink-secondary focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent"
                onClick={() => setShowPassword((visible) => !visible)}
                type="button"
              >
                {showPassword ? (
                  <svg
                    aria-hidden="true"
                    className="size-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.7 10.7 0 0112 5c5.2 0 8.6 5.7 8.6 5.7a12 12 0 01-3 3.6M6.2 6.2A13.3 13.3 0 003.4 10.7S6.8 16.4 12 16.4a9.7 9.7 0 003.3-.6"
                    />
                  </svg>
                ) : (
                  <svg
                    aria-hidden="true"
                    className="size-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.8 12s3.3-6 9.2-6 9.2 6 9.2 6-3.3 6-9.2 6-9.2-6-9.2-6z"
                    />
                    <circle cx="12" cy="12" r="2.5" />
                  </svg>
                )}
              </button>
            </div>
            {errors.contrasena && (
              <p
                className="mt-2 text-xs text-danger"
                id="contrasena-error"
                role="alert"
              >
                {errors.contrasena.message}
              </p>
            )}
          </div>

          {isSubmitted && (
            <p
              className="rounded-lg border border-accent-line bg-accent-soft px-4 py-3 text-xs leading-relaxed text-ink-secondary"
              role="status"
            >
              Datos validados. La autenticación debe conectarse al servicio de acceso.
            </p>
          )}

          <button
            className="flex h-12 w-full items-center justify-center rounded-lg bg-accent px-4 text-sm font-bold text-accent-ink transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Ingresando…" : "Ingresar"}
          </button>
        </form>

        <p className="mt-8 border-t border-line-subtle pt-5 text-center text-xs text-muted">
          Acceso exclusivo para administración
        </p>
      </section>
    </main>
  );
}
