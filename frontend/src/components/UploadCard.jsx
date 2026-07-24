import { useState } from "react";
import API from "../services/api";

function UploadCard() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const analyzeResume = async () => {
    if (!file) {
      alert("Please select a PDF file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const response = await API.post("/analyze", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log(response.data);

      const clean = response.data.analysis
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      const parsedResult = JSON.parse(clean);

      setResult(parsedResult);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze resume.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">
        AI Resume Analyzer
      </h2>

      <div className="flex items-center gap-4 mb-6">
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
          className="border p-2 rounded w-full"
        />

        <button
          onClick={analyzeResume}
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>
      </div>

      {result && (
        <div className="bg-gray-100 rounded-xl p-6 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-blue-700">
              ATS Score: {result.ats_score}/100
            </h2>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Summary</h3>
            <p>{result.summary}</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Strengths</h3>

            <ul className="list-disc ml-6">
              {result.strengths.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Weaknesses</h3>

            <ul className="list-disc ml-6">
              {result.weaknesses.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Missing Skills</h3>

            <ul className="list-disc ml-6">
              {result.missing_skills.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Recommended Roles</h3>

            <ul className="list-disc ml-6">
              {result.recommended_roles.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default UploadCard;
