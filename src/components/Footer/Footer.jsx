import React from "react";
import { Link } from "react-router-dom";
import Logo from "../Logo";

function Footer() {
  return (
    <section className="relative overflow-hidden py-16 bg-[#060913] border-t border-white/10 z-10">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="-m-6 flex flex-wrap">
          <div className="w-full p-6 md:w-1/2 lg:w-5/12">
            <div className="flex h-full flex-col justify-between">
              <div className="mb-6 inline-flex items-center">
                <Logo />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">
                  &copy; Copyright 2023. All Rights Reserved by DevUI.
                </p>
                <p className="text-xs text-slate-600 mt-2">
                  Built with ❤️ using React & TailwindCSS
                </p>
              </div>
            </div>
          </div>
          <div className="w-full p-6 md:w-1/2 lg:w-2/12">
            <div className="h-full">
              <h3 className="tracking-widest mb-6 text-xs font-bold uppercase text-slate-400">
                Company
              </h3>
              <ul className="space-y-4">
                <li>
                  <Link
                    className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition-colors duration-200"
                    to="/"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition-colors duration-200"
                    to="/"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition-colors duration-200"
                    to="/"
                  >
                    Affiliate Program
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition-colors duration-200"
                    to="/"
                  >
                    Press Kit
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="w-full p-6 md:w-1/2 lg:w-2/12">
            <div className="h-full">
              <h3 className="tracking-widest mb-6 text-xs font-bold uppercase text-slate-400">
                Support
              </h3>
              <ul className="space-y-4">
                <li>
                  <Link
                    className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition-colors duration-200"
                    to="/"
                  >
                    Account
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition-colors duration-200"
                    to="/"
                  >
                    Help
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition-colors duration-200"
                    to="/"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition-colors duration-200"
                    to="/"
                  >
                    Customer Support
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="w-full p-6 md:w-1/2 lg:w-3/12">
            <div className="h-full">
              <h3 className="tracking-widest mb-6 text-xs font-bold uppercase text-slate-400">
                Legals
              </h3>
              <ul className="space-y-4">
                <li>
                  <Link
                    className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition-colors duration-200"
                    to="/"
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition-colors duration-200"
                    to="/"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition-colors duration-200"
                    to="/"
                  >
                    Licensing
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Footer;
