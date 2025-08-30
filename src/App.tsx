import { useEffect, useState } from "react";
import { Multiselect } from "./components/Multiselect";

type Option = { label: string; value: string };

export default function App() {
  const [options, setOptions] = useState<Option[]>([]);
  const [selected, setSelected] = useState<string[]>([]);

  const apiUrl = "https://timeapi.io/api/timezone/availabletimezones";

  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data: string[]) => {
        setOptions(data.map((tz) => ({ label: tz, value: tz })));
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <Multiselect
        options={options}
        selectedOptions={selected}
        onSelectionChange={setSelected}
        placeholder="Select timezones"
      />
    </div>
  );
}
