export const ToDo = () => {
  return (
    <div className="text-black ">
      <div className="flex p-5">
        <div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-list-todo preview-icon"
          >
            <path d="M13 5h8" />
            <path d="M13 12h8" />
            <path d="M13 19h8" />
            <path d="m3 17 2 2 4-4" />
            <rect x="3" y="4" width="6" height="6" rx="1" />
          </svg>
        </div>
        <h1>My Tasks</h1>
      </div>
      <div className="bg-[#F4F8F5] w-100 h-15 flex gap-10 justify-center items-center">
        <input
          className="bg-white h-10 rounded-xl w-70 p-2"
          placeholder="Plan this week's projects"
          type="text"
        />
        <button className="bg-green-700 text-white rounded-xl h-10 cursor-pointer ">
          Add task
        </button>
      </div>
      <div className="flex justify-end gap-3 mt-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-corner-down-left preview-icon"
        >
          <path d="M20 4v7a4 4 0 0 1-4 4H4" />
          <path d="m9 10-5 5 5 5" />
        </svg>
        <p className="text-[#7A8881]">Enter to add a task</p>
      </div>
      <div className="flex pl-4 pr-4 mt-2 justify-between">
        <div className="flex gap-4">
          <p className="text-green-700 border-b-1 cursor-pointer">All</p>
          <p className="text-[#7B8680] cursor-pointer">Active</p>
          <p className="text-[#7B8680] cursor-pointer">Completed</p>
        </div>
        <p>0</p>
      </div>
      <div className="border-t-1">
        <div className="flex flex-col gap-1 items-center mt-14">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-check preview-icon"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
          <h1>Your List Starts Here</h1>
          <p>Add your First Task Above.</p>
        </div>
      </div>
    </div>
  );
};
