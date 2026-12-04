
"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import {
  Button,
  FieldError,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import Link from "next/link";
import { signUp } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";
import AuthLeftBrandPanal from "@/components/shered/auth-left-brand-panal";

type SignupFormData = {
  name: string;
  email: string;
//   phone: string;
  password: string;
  confirmPassword: string;
};

type SignupErrors = Partial<
  Record<keyof SignupFormData, string>
>;

const initialFormData: SignupFormData = {
  name: "",
  email: "",
//   phone: "",
  password: "",
  confirmPassword: "",
};

export default function SignupPage() {
  const [formData, setFormData] =
    useState<SignupFormData>(initialFormData);

  const [errors, setErrors] = useState<SignupErrors>({});
  const [imageUrl, setImageUrl] = useState("");
  const [imageError, setImageError] = useState("");
  const [imgLink, setImgLink] = useState<string | null>(null)

  const previewUrlRef = useRef<string | null>(null);

  const router = useRouter()

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  // Handle input changes
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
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

  // Handle image upload
   const handleImageChange = async (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

     const formData = new FormData()
   formData.append("image", file)

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setImageError("Only JPG, PNG and WEBP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setImageError("Image must be smaller than 5MB.");
      e.target.value = "";
      return;
    }

    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }

    const url = URL.createObjectURL(file);

    previewUrlRef.current = url;

    setImageUrl(url);
    setImageError("");
const imgBB = `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMMAGE_BB_API}`;

const res = await fetch(imgBB, {
  method: "POST",
  body: formData,
});

const result = await res.json();
const imgURL= result.data.url
setImgLink(imgURL)


  };

  // Validate form
  const validateForm = () => {
    const newErrors: SignupErrors = {};

    const {
      name,
      email,
    //   phone,
      password,
      confirmPassword,
    } = formData;

    if (!name.trim()) {
      newErrors.name = "Full name is required.";
    } else if (name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters.";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    // if (!phone.trim()) {
    //   newErrors.phone = "Phone number is required.";
    // } else if (!/^\+?[0-9\s()-]{7,20}$/.test(phone.trim())) {
    //   newErrors.phone = "Enter a valid phone number.";
    // }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 8) {
      newErrors.password = "At least 8 characters required.";
    } else if (
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[0-9]/.test(password)
    ) {
      newErrors.password =
        "Include uppercase, lowercase and a number.";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Confirm your password.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle submit
  const handleSubmit = async(e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm() || imageError) return;

    // const signupData = {
    //   name: formData.name.trim(),
    //   email: formData.email.trim(),
    // //   phone: formData.phone.trim(),
    //   password: formData.password,
    //   image: imgLink || null,
    // };

   const {data, error} = await signUp.email({
    name: formData.name.trim(),
      email: formData.email.trim(),
    //   phone: formData.phone.trim(),
      password: formData.password,
      image: imgLink ?? undefined,
   })

   if(data){
        router.refresh()
        router.push('/')
        toast.add({
            type : "success",
            title : "Sign up successfully"
        })
    }

   if(error){
     toast.add({
            type : "error",
            title : "Sign up failed!"
        })
   }
   console.log(error)
  };

  // Google signup
  const handleGoogleSignup = () => {
    console.log("Continue with Google");

    // Connect Google authentication here
  };

  return (
    <main className="min-h-screen bg-[#07111f] px-4 py-8 sm:px-8 lg:flex lg:items-center lg:justify-center lg:py-12">

      <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-[28px] bg-white shadow-2xl shadow-black/30 lg:grid-cols-[0.9fr_1.1fr]">

        {/* LEFT BRAND PANEL */}
       <AuthLeftBrandPanal></AuthLeftBrandPanal>

        {/* RIGHT SIGNUP PANEL */}
        <section className="px-5 py-9 sm:px-10 sm:py-12 lg:px-12 xl:px-16">

          {/* Mobile logo */}
          <div className="mb-9 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#071a2c] text-xl font-black text-cyan-400">
              W
            </div>
            <h2 className="text-xl font-extrabold text-[#071a2c]">
              Wash<span className="text-cyan-500">Pro</span>
            </h2>
          </div>

          <div className="mb-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-cyan-600">
              Get started today
            </p>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#102033] sm:text-4xl">
              Create your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Join WashPro and give your car the care it deserves.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name */}
            <TextField
              name="name"
              isRequired
              isInvalid={Boolean(errors.name)}
              validationBehavior="aria"
              className="w-full"
            >
              <Label className="mb-2 text-sm font-semibold text-slate-700">
                Full Name
              </Label>

              <Input
                placeholder="e.g. John Smith"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                className="rounded-xl border-slate-200 bg-slate-50"
              />

              <FieldError>{errors.name}</FieldError>
            </TextField>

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

            {/* Phone */}
            {/* <TextField
              name="phone"
              isRequired
              isInvalid={Boolean(errors.phone)}
              validationBehavior="aria"
              className="w-full"
            >
              <Label className="mb-2 text-sm font-semibold text-slate-700">
                Phone Number
              </Label>

              <Input
                type="tel"
                placeholder="+880 1XXXXXXXXX"
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
                className="rounded-xl border-slate-200 bg-slate-50"
              />

              <FieldError>{errors.phone}</FieldError>
            </TextField> */}

            {/* Password fields */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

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

                <Input
                  type="password"
                  placeholder="Create password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  className="rounded-xl border-slate-200 bg-slate-50"
                />

                <FieldError>{errors.password}</FieldError>
              </TextField>

              <TextField
                name="confirmPassword"
                isRequired
                isInvalid={Boolean(errors.confirmPassword)}
                validationBehavior="aria"
                className="w-full"
              >
                <Label className="mb-2 text-sm font-semibold text-slate-700">
                  Confirm Password
                </Label>

                <Input
                  type="password"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  className="rounded-xl border-slate-200 bg-slate-50"
                />

                <FieldError>{errors.confirmPassword}</FieldError>
              </TextField>
            </div>

            {/* Profile Image */}
            <div className="space-y-3">
              <Label className="text-sm font-semibold text-slate-700">
                Profile Photo
                <span className="ml-2 font-normal text-slate-400">
                  (Optional)
                </span>
              </Label>

              <div className="flex items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4">

                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-cyan-100 text-2xl text-cyan-700">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt="Profile preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    "👤"
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <label
                    htmlFor="profileImage"
                    className="inline-flex cursor-pointer rounded-lg bg-[#102033] px-4 py-2 text-xs font-semibold text-white transition hover:bg-cyan-700"
                  >
                    Upload Photo
                  </label>

                  <input
                    id="profileImage"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                    className="sr-only"
                    
                  />

                  <p className="mt-2 text-xs text-slate-400">
                    JPG, PNG or WEBP · Max 5MB
                  </p>
                </div>
              </div>

              {imageError && (
                <p className="text-xs text-danger">
                  {imageError}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="h-12 w-full rounded-xl bg-[#06b6d4] text-sm font-bold text-[#071a2c] shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300"
            >
              Create Account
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

            {/* Google Button */}
            <Button
              type="button"
              variant="outline"
              onPress={handleGoogleSignup}
              className="h-12 w-full rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <span className="text-lg font-extrabold text-[#4285F4]">
                G
              </span>
              Continue with Google
            </Button>

          </form>

          {/* Footer */}
          <p className="mt-8 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="font-bold text-cyan-700 transition hover:text-cyan-500"
            >
              Sign in
            </Link>
          </p>

        </section>
      </div>
    </main>
  );
}
