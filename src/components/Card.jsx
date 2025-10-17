import React, { useState } from "react";

const JobCard = (props) => {
  const [button, setButton] = useState(
    "cursor-pointer border border-[#e8e8e8] text-[1rem] w-21.5 h-10.5 rounded-xl flex items-center justify-center text-[#a6a6a6]"
  );
  const [save, setSave] = useState("Save");
  const [book, setBook] = useState("fa-regular fa-bookmark font-[100] ml-2");

  const tags = props.tags

  const saveSystem = () => {
    if (save == "Save") {
      setSave("Saved");
    } else {
      setSave("Save");
    }
    if (book == "fa-regular fa-bookmark font-[100] ml-2") {
      setBook("fa-solid fa-bookmark font-[100] ml-2");
    } else {
      setBook("fa-regular fa-bookmark font-[100] ml-2");
    }
    if (
      button ==
      "cursor-pointer border border-[#e8e8e8] text-[1rem] w-21.5 h-10.5 rounded-xl flex items-center justify-center text-[#a6a6a6]"
    ) {
      setButton(
        "bg-[#e8e8e8] py-1 px-2 cursor-pointer border border-[#e8e8e8] text-[1rem] w-21.5 h-10.5 rounded-xl flex items-center justify-center text-black"
      );
    } else {
      setButton(
        "cursor-pointer border border-[#e8e8e8] text-[1rem] w-21.5 h-10.5 rounded-xl flex items-center justify-center text-[#a6a6a6]"
      );
    }
  };

  return (
    <div className="w-100 h-110 bg-white m-10 rounded-2xl p-7 flex flex-col gap-9 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-transform duration-300 ease-out">
      <div className="flex justify-between">
        <div className="w-16 h-16 rounded-4xl border border-[#e8e8e8] flex items-center justify-center">
          <img src={props.logo} className="w-10 h-10 rounded-4xl" alt="" />
        </div>
        <button onClick={saveSystem} className={button}>
          {save} <i className={book}></i>
        </button>
      </div>

      <div className="">
        <h3 className="text-[#303030]">
          <span className="font-semibold text-xl">{props.company}</span>{" "}
          <span className="ml-3 text-[#a8a8a8]">{props.post}</span>
        </h3>
        <h1 className="text-3xl font-semibold mt-3">{props.job}</h1>
        {/* <div className="flex gap-5">
          <button className="mt-5 ml-1 rounded bg-[#e8e8e8] w-25.5 h-10 cursor-pointer">
            Part-time
          </button>
          <button className="mt-5 ml-1 rounded bg-[#e8e8e8] w-25.5 h-10 cursor-pointer">
            Senior level
          </button>
        </div> */}

        <div className="flex gap-5 mt-5 ml-1">
          {tags.map((tag) => (
            <button key={tag} className="bg-[#e8e8e8] rounded px-4 py-2 text-sm cursor-pointer hover:bg-gray-200">
              {tag}
            </button>
          ))}
        </div>

        {/* <button className='bg-red-600 w-21.5 h-10'>Senior level</button> */}
      </div>

      <div className="border-t-2 border-[#e8e8e8] mt-8 py-5 flex items-center justify-between">
        <div className="flex flex-col">
          <h3>{props.pay}</h3>
          <span className="text-[#a8a8a8]">{props.location}</span>
        </div>
        <button className="bg-black w-30 h-11 rounded-xl text-white cursor-pointer">
          Apply now
        </button>
      </div>
    </div>
  );
};

export default JobCard;
