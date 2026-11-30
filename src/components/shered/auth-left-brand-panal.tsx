import Link from 'next/link';
import React from 'react';

const AuthLeftBrandPanal = () => {
    return (
         <section className="relative hidden min-h-[700px] flex-col justify-between overflow-hidden bg-[#071a2c] p-10 text-white lg:flex xl:p-14">

          <div className="absolute -right-32 top-32 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

          {/* Brand */}
         <Link href={'/'}>
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400 text-2xl font-black text-[#071a2c]">
                W
              </div>

              <div>
                <h1 className="text-2xl font-extrabold tracking-tight">
                  Wash<span className="text-cyan-400">Pro</span>
                </h1>

                <p className="text-xs tracking-[3px] text-slate-400">
                  PREMIUM CAR CARE
                </p>
              </div>
            </div>
          </div>

         </Link>
          {/* Main content */}
          <div className="relative z-10 my-12">

            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold tracking-wider text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              WELCOME BACK
            </span>

            <h2 className="mt-7 text-4xl font-extrabold leading-[1.2] xl:text-5xl">
              Your car.
              <br />
              Your comfort.
              <br />
              <span className="text-cyan-400">
                Your WashPro.
              </span>
            </h2>

            <p className="mt-6 max-w-sm text-base leading-7 text-slate-400">
              Sign in to manage your bookings, explore premium
              services, and keep your vehicle looking its best.
            </p>

            {/* Car illustration */}
            <div className="relative mt-12 flex h-56 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#102d42] to-[#0a1a2b]">

              <div className="absolute bottom-7 left-0 h-px w-full bg-cyan-400/20" />

              <svg
                viewBox="0 0 420 200"
                fill="none"
                className="relative z-10 w-[90%] max-w-[390px]"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M64 126L82 91C89 76 105 68 123 68H285C302 68 315 76 325 90L352 126L372 139V161H45V140L64 126Z"
                  fill="#12364c"
                  stroke="#35d9f2"
                  strokeWidth="3"
                />

                <path
                  d="M103 91C109 80 119 76 133 76H183V120H82L103 91Z"
                  fill="#0b1a29"
                  stroke="#35d9f2"
                  strokeWidth="2"
                />

                <path
                  d="M196 76H282C295 76 304 82 311 94L328 120H196V76Z"
                  fill="#0b1a29"
                  stroke="#35d9f2"
                  strokeWidth="2"
                />

                <path
                  d="M46 140H375"
                  stroke="#35d9f2"
                  strokeWidth="3"
                />

                <path
                  d="M52 143H75"
                  stroke="#e0fbff"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                <path
                  d="M343 143H366"
                  stroke="#e0fbff"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                <circle
                  cx="111"
                  cy="158"
                  r="23"
                  fill="#07111f"
                  stroke="#35d9f2"
                  strokeWidth="4"
                />

                <circle
                  cx="111"
                  cy="158"
                  r="9"
                  fill="#35d9f2"
                />

                <circle
                  cx="308"
                  cy="158"
                  r="23"
                  fill="#07111f"
                  stroke="#35d9f2"
                  strokeWidth="4"
                />

                <circle
                  cx="308"
                  cy="158"
                  r="9"
                  fill="#35d9f2"
                />

                <path
                  d="M145 42L153 27M210 35V15M275 42L284 27"
                  stroke="#35d9f2"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>

              <span className="absolute bottom-3 right-5 text-[10px] tracking-[3px] text-cyan-300/50">
                PREMIUM DETAILING
              </span>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 border-t border-white/10 pt-7">
            <p className="text-sm text-slate-400">
              Experience the difference of premium car care.
            </p>

            <p className="mt-5 text-xs text-slate-500">
              © 2026 WashPro. All rights reserved.
            </p>
          </div>
        </section>

    );
};

export default AuthLeftBrandPanal;