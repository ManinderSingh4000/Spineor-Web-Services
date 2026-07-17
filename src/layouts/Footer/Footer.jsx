import React from "react";
import { Link } from "react-router-dom";

import ChatBot from "../../components/ChatBot";
import { FaLinkedinIn, FaFacebookF, FaYoutube, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#0b122f] text-slate-200 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 lg:px-5 py-14">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
          <div className="max-w-md">
            <p className="font-serif text-2xl tracking-tight text-white">Spineor</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Human-forward talent solutions for teams that want to hire smarter,
              faster, and more confidently.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/spineor-technologies-ilc/"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 inline-flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition"
              >
                <FaLinkedinIn />
              </a>
              
              <a
                href="https://www.facebook.com/Spineor"
                aria-label="Facebook"
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 inline-flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://www.youtube.com/@spineor2549"
                aria-label="YouTube"
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 inline-flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition"
              >
                <FaYoutube />
              </a>
              <a
                href="https://www.instagram.com/spineorwebservices?igshid=OGQ5ZDc2ODk2ZA"
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 inline-flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-10 flex-1">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-slate-400 font-medium">
                Company
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link to="/" className="hover:text-white transition">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-white transition">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-slate-400 font-medium">
                Resources
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link to="/jobs" className="hover:text-white transition">
                    Find Jobs
                  </Link>
                </li>
                <li>
                  <Link to="/resources/blogs" className="hover:text-white transition">
                    Blogs
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-slate-400 font-medium">
                Legal
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link to="/privacy-policy" className="hover:text-white transition">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-white transition">
                    T &amp; C
                  </Link>
                </li>
                <li>
                  <Link to="/disclaimer" className="hover:text-white transition">
                    Disclaimer
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="min-w-[260px]">
            <p className="text-xs tracking-[0.22em] uppercase text-slate-400 font-medium">
              Contact
            </p>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div>
                <p className="text-white font-medium">Bsmt
                  </p>
                  <p>
                  87 jewel crescent 
                  </p>
                  <p>
                    Brampton, Ontario, Canada L6R2P4
                    </p>
              </div>
              <div className="pt-2">
                <a href="mailto:hrd@spineor.com" className="hover:text-white transition">
                  hrd@spineor.com
                </a>
              </div>
              <div>
                <a href="tel:+17807081869" className="hover:text-white transition">
                  +1 78070-81869
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Spineor. All rights reserved.
          </p>
          {/* <p className="text-xs text-slate-500">
            registered office: Spineor India Private Limited, CIN U74210TN1992PTC023097
          </p> */}
        </div>
      </div>

      <ChatBot />
    </footer>
  );
};

export default Footer;
