import React, { useState } from "react";
import "./SegmentModal.css";

const schemaOptions = [
  { label: "First Name", value: "first_name", type: "user" },
  { label: "Last Name", value: "last_name", type: "user" },
  { label: "Gender", value: "gender", type: "user" },
  { label: "Age", value: "age", type: "user" },
  { label: "Account Name", value: "account_name", type: "group" },
  { label: "City", value: "city", type: "group" },
  { label: "State", value: "state", type: "group" },
];

const SegmentModal = ({ onClose }) => {
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchemas, setSelectedSchemas] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");

  const handleAddSchema = () => {
    if (!selectedOption) return;
    const schema = schemaOptions.find((opt) => opt.value === selectedOption);
    setSelectedSchemas([...selectedSchemas, schema]);
    setSelectedOption("");
  };

  const handleRemoveSchema = (index) => {
    const updated = [...selectedSchemas];
    updated.splice(index, 1);
    setSelectedSchemas(updated);
  };

  const handleSave = async () => {
    const payload = {
      segment_name: segmentName,
      schema: selectedSchemas.map((s) => ({ [s.value]: s.label })),
    };

    const webhookURL = "https://webhook.site/4d47ce77-5166-48e1-a39b-746b0d705162";
    await fetch(webhookURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    alert("Segment saved successfully!");
    onClose();
  };

  const availableOptions = schemaOptions.filter(
    (opt) => !selectedSchemas.some((sel) => sel.value === opt.value)
  );

  return (
    <div className="modal-overlay">
      <div className="segment-modal">
        <div className="modal-header">
          <span className="back-icon">←</span>
          <h3>Saving Segment</h3>
        </div>

        <div className="modal-body">
          <label className="label-title">Enter the Name of the Segment</label>
          <input
            type="text"
            placeholder="Name of the segment"
            className="segment-input"
            value={segmentName}
            onChange={(e) => setSegmentName(e.target.value)}
          />

          <p className="helper-text">
            To save your segment, you need to add the schemas to build the query
          </p>

          <div className="legend">
            <span className="dot user-dot"></span> User Traits
            <span className="dot group-dot"></span> Group Traits
          </div>

          <div className="schema-box">
            {selectedSchemas.map((schema, index) => (
              <div key={index} className="schema-row">
                <span
                  className={`dot ${
                    schema.type === "user" ? "user-dot" : "group-dot"
                  }`}
                ></span>
                <select
                  className="schema-select"
                  value={schema.value}
                  onChange={(e) => {
                    const newValue = e.target.value;
                    const updatedSchema = schemaOptions.find(
                      (opt) => opt.value === newValue
                    );
                    const updated = [...selectedSchemas];
                    updated[index] = updatedSchema;
                    setSelectedSchemas(updated);
                  }}
                >
                  {schemaOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <button
                  className="remove-btn"
                  onClick={() => handleRemoveSchema(index)}
                >
                  –
                </button>
              </div>
            ))}

            
            <div className="schema-row">
              <span
                className={`dot ${
                  selectedOption
                    ? schemaOptions.find((opt) => opt.value === selectedOption)?.type ===
                      "group"
                      ? "group-dot"
                      : "user-dot"
                    : ""
                }`}
              ></span>
              <select
                className="schema-select"
                value={selectedOption}
                onChange={(e) => setSelectedOption(e.target.value)}
              >
                <option value="">Add schema to segment</option>
                {availableOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <button className="remove-btn">–</button>
            </div>

            <button className="add-schema-btn" onClick={handleAddSchema}>
              + Add new schema
            </button>
          </div>
        </div>

        <div className="modal-footer">
          <button className="save-btn" onClick={handleSave}>
            Save the Segment
          </button>
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SegmentModal;
