import { useState } from "react";
import data from "./data";

export default function Accordian() {
  const [SelectedID, setSelectedID] = useState(null);
  const [multiEnable, setMultiEnable] = useState(false);
  const [selectMultiple, setSelectMultiple] = useState([]);

  const SingleHandled = (currentID) => {
    setSelectedID(currentID === SelectedID ? null : currentID);
  };

  const MultiHandled = (currentID) => {
    let cpyMultiple = [...selectMultiple];
    const index = cpyMultiple.indexOf(currentID);

    index === -1
      ? cpyMultiple.push(currentID)
      : cpyMultiple.splice(index, 1);

    setSelectMultiple(cpyMultiple);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start py-10">
      <div className="w-full max-w-2xl">

        {/* Toggle Button */}
        <button
          onClick={() => setMultiEnable(!multiEnable)}
          className={`mb-6 w-full py-3 rounded-lg font-semibold transition-all
            ${multiEnable
              ? "bg-green-600 text-white shadow-lg"
              : "bg-gray-300 text-gray-700 hover:bg-gray-400"
            }`}
        >
          {multiEnable ? "Multiple Select Enabled" : "Enable Multiple Select"}
        </button>

        {/* Accordion */}
        <div className="space-y-4">
          {data && data.length > 0 ? (
            data.map((item) => {
              const isOpen = multiEnable
                ? selectMultiple.includes(item.id)
                : SelectedID === item.id;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl shadow-md overflow-hidden"
                >
                  <div
                    onClick={() =>
                      multiEnable
                        ? MultiHandled(item.id)
                        : SingleHandled(item.id)
                    }
                    className={`cursor-pointer flex justify-between items-center px-6 py-4
                      ${isOpen ? "bg-blue-600 text-white" : "bg-gray-200"}
                    `}
                  >
                    <h3 className="font-semibold text-lg">
                      {item.question}
                    </h3>
                    <span className="text-2xl font-bold">
                      {isOpen ? "-" : "+"}
                    </span>
                  </div>

                  {isOpen && (
                    <div className="px-6 py-4 text-gray-700 bg-gray-50">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center text-gray-500">
              <h3>No data found</h3>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
