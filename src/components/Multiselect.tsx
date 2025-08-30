import { useState, useRef, useEffect } from "react";
import { X } from "lucide-react";

type Option = {
  label: string;
  value: string;
};
type MultiselectProps = {
  options: Option[];
  selectedOptions: string[];
  onSelectionChange: (selected: string[]) => void;
  placeholder?: string;
};

export const Multiselect = ({
  options,
  selectedOptions,
  onSelectionChange,
  placeholder = "Select options",
}: MultiselectProps) => {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(search.toLowerCase())
  );

  const toggleOption = (value: string) => {
    if (selectedOptions.includes(value)) {
      onSelectionChange(selectedOptions.filter((option) => option !== value));
    } else {
      onSelectionChange([...selectedOptions, value]);
    }
  };

  const removeOption = (value: string) => {
    onSelectionChange(selectedOptions.filter((option) => option !== value));
  };

  const clearSearch = () => {
    setSearch("");
  };

  const clearAll = () => {
    onSelectionChange([]);
    clearSearch();
  };

  return (
    <div className="mx-auto w-80 max-w-160 h-85 flex gap-1 box-border">
      <div ref={containerRef} className="relative w-full">
        <input
          type="text"
          value={search}
          name="search"
          placeholder={placeholder}
          autoComplete="off"
          onFocus={() => setIsOpen(true)}
          onChange={(e) => setSearch(e.target.value)}
          className="outline-0 border border-solid border-white transition-colors duration-300 hover:border-[#9ac9ff] focus:border-[#9ac9ff] p-2 rounded-xl w-60 pr-6 overflow-x-clip"
        />
        {search && (
          <button
            onClick={clearSearch}
            className="absolute right-22 top-3 cursor-pointer text-white hover:text-[#9ac9ff]"
          >
            <X size={16} strokeWidth={3} />
          </button>
        )}
        {isOpen && (
          <ul className="absolute w-60 border rounded-xl mt-1 max-h-63 overflow-y-auto bg-white box-border">
            {options.length > 0 && filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <li
                  key={option.value}
                  onClick={() => toggleOption(option.value)}
                  className={`p-2 cursor-pointer text-black h-9 hover:bg-gray-200 ${
                    selectedOptions.includes(option.value)
                      ? "bg-gray-200"
                      : "bg-white"
                  }`}
                >
                  {option.label}
                </li>
              ))
            ) : (
              <li className="p-2 text-gray-500">No options available</li>
            )}
          </ul>
        )}
      </div>
      <div className="flex flex-col">
        <div>
          {selectedOptions.length > 0 && (
            <button
              onClick={clearAll}
              className="w-25  cursor-pointer border rounded-xl p-2 hover:bg-white hover:text-black transition-colors duration-300
              text-white md:text-blue-400 lg:text-emerald-600 xl:text-fuchsia-400 2xl:text-orange-500"
              style={{ marginLeft: "auto", cursor: "pointer" }}
            >
              Clear All
            </button>
          )}
        </div>
        <div className="w-full flex  my-1 flex-wrap overflow-y-auto">
          {selectedOptions &&
            selectedOptions.map((value) => {
              const option = options.find((opt) => opt.value === value);
              return (
                <span
                  key={option?.value}
                  className="relative pr-6 inline-flex items-center bg-white text-black rounded-xl px-2 py-1 m-1"
                >
                  {option?.label}
                  <button
                    onClick={() => removeOption(value)}
                    className="absolute p-1 top-1.5 right-0 ml-1 text-black  hover:text-[#9ac9ff] cursor-pointer font-semibold"
                  >
                    <X size={14} strokeWidth={2} />
                  </button>
                </span>
              );
            })}
        </div>
      </div>
    </div>
  );
};
