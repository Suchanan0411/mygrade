import { useState } from "react";
import "../index.css"; // ถูกต้องแล้ว

type Subject = {
  id: number;
  name: string;
  grade: string;
};

const gradePointMap: Record<string, number> = {
  "A": 4,
  "B+": 3.5,
  "B": 3,
  "C+": 2.5,
  "C": 2,
  "D+": 1.5,
  "D": 1,
  "F": 0,
  "W": 0,
};

export default function GPAComponent() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("A");
  const [gpa, setGpa] = useState<number | null>(null);

  const addSubject = () => {
    if (!name.trim()) return;
    setSubjects([...subjects, { id: Date.now(), name, grade }]);
    setName("");
    setGrade("A");
    setGpa(null);
  };

  const deleteSubject = (id: number) => {
    setSubjects(subjects.filter(s => s.id !== id));
    setGpa(null);
  };

  const calculateGPA = () => {
    if (subjects.length === 0) return;
    const totalPoints = subjects.reduce((sum, s) => sum + (gradePointMap[s.grade] || 0), 0);
    const result = totalPoints / subjects.length;
    setGpa(Number(result.toFixed(2)));
  };

  return (
    <div className="container">
      <h2 style={{ color: "#006400" }}>ระบบคำนวณ GPA</h2>

      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "10px" }}>
        <input
          className="input-box"
          placeholder="ชื่อวิชา"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select className="input-box" value={grade} onChange={(e) => setGrade(e.target.value)}>
          {Object.keys(gradePointMap).map(g => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <button className="btn btn-add" onClick={addSubject}>เพิ่มรายวิชา</button>
      </div>

      <table className="subject-list">
        <thead>
          <tr>
            <th>ชื่อวิชา</th>
            <th>เกรด</th>
            <th>ลบ</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td className={s.grade === "F" ? "grade-F" : ""}>{s.grade}</td>
              <td>
                <button className="btn btn-delete" onClick={() => deleteSubject(s.id)}>ลบ</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="btn btn-calc" onClick={calculateGPA}>คำนวณ GPA</button>

      {gpa !== null && <div className="gpa-result">GPA: {gpa}</div>}
    </div>
  );
}
