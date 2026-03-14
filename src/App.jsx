import { useState } from "react";
import "./App.scss";
import logo from "./assets/logo.png";

export default function Calculator() {
  const [data, setData] = useState({
    weight: "",
    roll: "",
    box: "",
    dozen: "",
    type: "20ml",
  });

  const rate = {
    "20ml": {
      weight: 35000,
      roll: 24790,
      box: 4861,
      dozen: 145830,
    },
    "35ml": {
      weight: 35000,
      roll: 20000,
      box: 5555,
      dozen: 83333,
    },
  };

  const handleChange = (field, value) => {
    if (!value) {
      setData({ ...data, weight: "", roll: "", box: "", dozen: "" });
      return;
    }

    const currentRate = rate[data.type];
    const ratio = value / currentRate[field];

   const newData = {
  type: data.type,
  weight: Math.ceil(ratio * currentRate.weight),
  roll: Math.ceil(ratio * currentRate.roll),
  box: Math.ceil(ratio * currentRate.box),
  dozen: Math.ceil(ratio * currentRate.dozen),
  };

    setData(newData);
  };

  const handleTypeChange = (e) => {
    setData({
      weight: "",
      roll: "",
      box: "",
      dozen: "",
      type: e.target.value,
    });
  };

  return (
    <div className="container">
      <div className="divimage">
        <img src={logo} alt="logo" />
      </div>

      <div className="divfatherlabelandinput">

        <div className="divlabelandinput">
      <label>Chọn loại:</label>
      <select value={data.type} onChange={handleTypeChange}>
        <option value="20ml">20ml</option>
        <option value="35ml">35ml</option>
      </select>
    </div>
      <div className="divlabelandinput">
        <label>Weight (kg):</label>
        <input
          type="number"
          value={data.weight}
          onChange={(e) => handleChange("weight", Number(e.target.value))}
        />
      </div>

      <div className="divlabelandinput">
        <label>Roll film (m):</label>
        <input
          type="number"
          value={data.roll}
          onChange={(e) => handleChange("roll", Number(e.target.value))}
        />
      </div>

      <div className="divlabelandinput">
        <label>Box:</label>
        <input
          type="number"
          value={data.box}
          onChange={(e) => handleChange("box", Number(e.target.value))}
        />
      </div>

      <div className="divlabelandinput">
        <label>Dozen:</label>
        <input
          type="number"
          value={data.dozen}
          onChange={(e) => handleChange("dozen", Number(e.target.value))}
        />
      </div>

      </div>

    
    </div>
  );
}