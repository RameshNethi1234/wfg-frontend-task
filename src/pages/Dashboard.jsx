import { useState } from "react";
import ChartCard from "../components/ChartCard";
import EmailModal from "../components/EmailModal";
import ConfirmModal from "../components/ConfirmModal";
import { supabase } from "../services/supabase";
import { callAnalyticsData } from "../data/dummyData";

function updateValue(index, key, value, data, setData) {
  const updated = data.map((row, i) => {
    if (i === index) {
      const val = Math.max(0, Number(value) || 0);

      if (key === "totalCalls") {
        const sum = row.answered + row.missed;
        let newAnswered = row.answered;
        let newMissed = row.missed;
        if (sum > val) {
          newAnswered = Math.min(row.answered, val);
          newMissed = Math.max(0, val - newAnswered);
        }
        return { ...row, totalCalls: val, answered: newAnswered, missed: newMissed };
      } else if (key === "answered") {
        const newAnswered = val;
        const newMissed = Math.max(0, row.totalCalls - val);
        return { ...row, answered: newAnswered, missed: newMissed };
      } else if (key === "missed") {
        const newMissed = val;
        const newAnswered = Math.max(0, row.totalCalls - val);
        return { ...row, missed: newMissed, answered: newAnswered };
      } else {
        return { ...row, [key]: val };
      }
    }
    return row;
  });
  setData(updated);
}


export default function Dashboard() {
  const [data, setData] = useState(callAnalyticsData);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingEmail, setPendingEmail] = useState("");

  async function handleSave(email) {
    setPendingEmail(email);
    setShowEmailModal(false);

    const { data: existing } = await supabase
      .from("user_chart_data")
      .select("email")
      .eq("email", email)
      .single();

    if (existing) {
      setShowConfirmModal(true);
    } else {
      await saveData(email);
    }
  }

  async function saveData(email) {
    await supabase.from("user_chart_data").upsert({
      email,
      chart_data: data,
    });

    setShowConfirmModal(false);
    alert("Data saved successfully");
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-semibold mb-6">
        Call Analytics Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <ChartCard title="Total Calls" dataKey="totalCalls" data={data} />
        <ChartCard title="Answered Calls" dataKey="answered" data={data} />
        <ChartCard title="Missed Calls" dataKey="missed" data={data} />
      </div>

      <div className="mt-8 bg-white p-4 rounded-lg shadow">
        <h2 className="text-lg font-medium mb-4">Edit Data</h2>

        <div className="grid grid-cols-4 gap-4 mb-2 font-medium text-sm text-gray-600">
          <span>Day</span>
          <span>Total</span>
          <span>Answered</span>
          <span>Missed</span>
        </div>

        {data.map((row, index) => (
          <div
            key={row.name}
            className="grid grid-cols-4 gap-4 mb-2 items-center"
          >
            <span>{row.name}</span>

            <input
              type="number"
              value={row.totalCalls}
              onChange={(e) =>
                updateValue(index, "totalCalls", e.target.value, data, setData)
              }
              className="border p-2 rounded w-full"
            />

            <input
              type="number"
              value={row.answered}
              onChange={(e) =>
                updateValue(index, "answered", e.target.value, data, setData)
              }
              className="border p-2 rounded w-full"
            />

            <input
              type="number"
              value={row.missed}
              onChange={(e) =>
                updateValue(index, "missed", e.target.value, data, setData)
              }
              className="border p-2 rounded w-full"
            />
          </div>
        ))}

        <button
          onClick={() => setShowEmailModal(true)}
          className="mt-6 px-4 py-2 bg-black text-white rounded"
        >
          Save Data
        </button>
      </div>

      {showEmailModal && (
        <EmailModal
          onSubmit={handleSave}
          onClose={() => setShowEmailModal(false)}
        />
      )}

      {showConfirmModal && (
        <ConfirmModal
          onConfirm={() => saveData(pendingEmail)}
          onCancel={() => setShowConfirmModal(false)}
        />
      )}
    </div>
  );
}
