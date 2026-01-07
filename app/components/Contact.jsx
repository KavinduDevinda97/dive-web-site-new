import { Check, Mail, Send, User } from "lucide-react";
import React from "react";

const Contact = () => {
  return (
    <div
      id="contact"
      className="flex flex-col items-center gap-4 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 "
    >
      <h4 className="text-lg font-outfit font-bold text-center ">
        {" "}
        📞 Contact Us
      </h4>
      <h2 className="text-4xl md:text-5xl  text-[#1765F4] font-bold text-center">
        We'd Love to Hear From You!
      </h2>
      <form className="grid sm:grid-cols-2 max-w-2xl w-full mb-3 gap-4">
        <div>
          <p className="mb-2 text-sm font-medium ">Name</p>
          <div className="flex items-center pl-3 rounded-lg border border-gray-300 ">
            <User size={18} className="text-gray-400" />
            <input
              type="text"
              name="name"
              placeholder="Enter Your name"
              className="w-full  p-3 text-sm outline-none"
              required
            />
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium ">Email</p>
          <div className="flex items-center pl-3 rounded-lg border border-gray-300 ">
            <Mail size={18} className="text-gray-400" />
            <input
              type="text"
              name="email"
              placeholder="Enter Your email"
              className="w-full  p-3 text-sm outline-none"
              required
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium ">Message</p>

          <textarea
            rows={8}
            name="message"
            placeholder="Enter Your message"
            className="w-full p-3 text-sm outline-none rounded-lg border border-gray-300 "
            required
          />
        </div>
        <button
          className="mt-6 mb-4 bg-[#FFD701] text-black font-ovo font-bold
                             px-5 py-2.5 rounded-full hover:scale-105
                               transition shadow-md shadow-gray-400"
        >
          Submit 
        </button>
      </form>
    </div>
  );
};

export default Contact;
