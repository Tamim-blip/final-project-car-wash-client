
"use client";

import { useState, type FormEvent } from "react";

import {
  Button,
  Checkbox,
  FieldError,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import Link from "next/link";
import { signIn } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";
import AuthLeftBrandPanal from "@/components/shered/auth-left-brand-panal";

type SignInFormData = {
  email: string;
  password: string;
};

type SignInErrors = Partial<
  Record<keyof SignInFormData, string>
>;

export default function SignInPage() {
  const [formData, setFormData] = useState<SignInFormData>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<SignInErrors>({});
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);


  const router = useRouter()

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Validate form
  const validateForm = () => {
    const newErrors: SignInErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle sign in
  const handleSubmit = async(e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

   

    const {data, error} = await signIn.email({
        email: formData.email.trim(),
      password: formData.password,
    //   rememberMe,
    })

    if(data){
        router.refresh()
        router.push('/')
        toast.add({
            type : "success",
            title : "Sign in successfully"
        })
    }

   if(error){
     toast.add({
            type : "error",
            title : "Sign in failed!"
        })
   }
 

    // Connect your sign-in API here
  };

  // Handle Google sign in
  const handleGoogleSignIn = () => {
    console.log("Continue with Google");

    // Connect Google authentication here
  };

  return (
    <main className="min-h-screen bg-[#07111f] px-4 py-8 sm:px-8 lg:flex lg:items-center lg:justify-center lg:py-12">

      <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-[28px] bg-white shadow-2xl shadow-black/30 lg:grid-cols-[0.9fr_1.1fr]">

        {/* LEFT BRAND PANEL */}
      <AuthLeftBrandPanal></AuthLeftBrandPanal>

        {/* RIGHT SIGN IN PANEL */}
        <section className="flex flex-col justify-center px-5 py-12 sm:px-10 lg:px-12 xl:px-16">

          {/* Mobile logo */}
          <div className="mb-12 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#071a2c] text-xl font-black text-cyan-400">
              W
            </div>

            <h2 className="text-xl font-extrabold text-[#071a2c]">
              Wash<span className="text-cyan-500">Pro</span>
            </h2>
          </div>

          {/* Heading */}
          <div className="mb-9">
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-cyan-600">
              Welcome back
            </p>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#102033] sm:text-4xl">
              Sign in to your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Enter your credentials to access your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email */}
            <TextField
              name="email"
              isRequired
              isInvalid={Boolean(errors.email)}
              validationBehavior="aria"
              className="w-full"
            >
              <Label className="mb-2 text-sm font-semibold text-slate-700">
                Email Address
              </Label>

              <Input
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                className="rounded-xl border-slate-200 bg-slate-50"
              />

              <FieldError>{errors.email}</FieldError>
            </TextField>

            {/* Password */}
            <TextField
              name="password"
              isRequired
              isInvalid={Boolean(errors.password)}
              validationBehavior="aria"
              className="w-full"
            >
              <Label className="mb-2 text-sm font-semibold text-slate-700">
                Password
              </Label>

              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  className="rounded-xl border-slate-200 bg-slate-50 pr-20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-cyan-700 hover:text-cyan-500"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <FieldError>{errors.password}</FieldError>
            </TextField>

            {/* Remember me and forgot password */}
            <div className="flex flex-wrap items-center justify-between gap-3">

              <Checkbox
                isSelected={rememberMe}
                onChange={setRememberMe}
                className="text-sm"
              >
                Remember me
              </Checkbox>

              <a
                href="/forgot-password"
                className="text-sm font-semibold text-cyan-700 transition hover:text-cyan-500"
              >
                Forgot password?
              </a>
            </div>

            {/* Sign in button */}
            <Button
              type="submit"
              className="h-12 w-full rounded-xl bg-[#06b6d4] text-sm font-bold text-[#071a2c] shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300"
            >
              Sign In
              <span aria-hidden="true">→</span>
            </Button>

            {/* Divider */}
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />

              <span className="text-xs font-medium text-slate-400">
                OR CONTINUE WITH
              </span>

              <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* Google sign in */}
            <Button
              type="button"
              variant="outline"
              onPress={handleGoogleSignIn}
              className="h-12 w-full rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <span className="text-lg font-extrabold text-[#4285F4]">
                G
              </span>

              Continue with Google
            </Button>
          </form>

          {/* Footer */}
          <p className="mt-10 text-center text-sm text-slate-500">
            Don&apos;t have an account?{" "}
            <Link
              href="/sign-up"
              className="font-bold text-cyan-700 transition hover:text-cyan-500"
            >
              Create account
            </Link>
          </p>

        </section>
      </div>
    </main>
  );
}
