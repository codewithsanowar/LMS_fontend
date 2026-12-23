import React from 'react'
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Code2,
} from "lucide-react";

const Footer = () => {
  return (
    <div>
      <footer className="bg-[#101b13] px-5 pb-7 pt-20 text-white sm:px-8 lg:px-[7%]">

        <div className="flex flex-col justify-between gap-12 border-b border-white/15 pb-16 lg:flex-row lg:items-center">

          <Link to="/" className="flex items-center gap-3 self-start">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-green-800">
              <Code2 size={25} />
            </div>

            <div className="text-xl font-bold">
              CodeWith<span className="text-green-400">Sanowar</span>
            </div>
          </Link>

          <h2 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-xl">
            Let's Enjoy Your Journey
            <br />
            <span className="text-green-300">Learn coding step-by-step with India's most loved programming mentor.</span>
          </h2>

          <Link
            to="/register"
            className="flex w-fit items-center gap-4 rounded-lg bg-[#bfe8c5] px-6 py-4 font-extrabold text-[#063d26] transition hover:scale-105"
          >
            Let's Start <ArrowUpRight />
          </Link>
        </div>

        <div className="flex flex-col justify-between gap-6 pt-7 text-xs text-gray-400 md:flex-row md:items-center">

          <p>© 2026 CodeWithSanowar. All rights reserved.</p>

          <div className="flex gap-6 font-semibold">
            <a href="#home" className="hover:text-green-300">Home</a>
            <a href="#courses" className="hover:text-green-300">Courses</a>
            <a href="#about" className="hover:text-green-300">About</a>
          </div>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-green-300"
          >
            
          </a>
        </div>
      </footer>
    </div>
  )
}

export default Footer
