import React, { useRef } from "react";

export default function CourseFeedbackForm() {
  const formRef = useRef(null);
  const studentNameRef = useRef(null);
  const courseNameRef = useRef(null);
  const messageRef = useRef(null);
  const ratingRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const studentName = studentNameRef.current?.value?.trim() || "";
    const courseName = courseNameRef.current?.value?.trim() || "";
    const message = messageRef.current?.value?.trim() || "";
    const ratingRaw = ratingRef.current?.value ?? "";
    const rating = Number(ratingRaw);

    if (!studentName) {
      alert("Please enter Student Name.");
      studentNameRef.current?.focus();
      return;
    }
    if (!courseName) {
      alert("Please enter Course Name.");
      courseNameRef.current?.focus();
      return;
    }
    if (!message) {
      alert("Please enter your Feedback Message.");
      messageRef.current?.focus();
      return;
    }
    if (!ratingRaw || Number.isNaN(rating) || rating < 1 || rating > 5) {
      alert("Please provide a Rating between 1 and 5.");
      ratingRef.current?.focus();
      return;
    }

    alert(
      [
        "=== Course Feedback Submitted ===",
        `Student Name : ${studentName}`,
        `Course Name  : ${courseName}`,
        `Message      : ${message}`,
        `Rating (1-5) : ${rating}`,
      ].join("\n")
    );

    formRef.current?.reset();
    studentNameRef.current?.focus();
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} style={{ maxWidth: "500px", margin: "30px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h2 style={{ textAlign: "center", color: "#333" }}>Uncontrolled Form — Course Feedback</h2>

      <label style={{ display: "block", marginBottom: "15px", fontWeight: "bold" }}>
        Student Name
        <input
          ref={studentNameRef}
          type="text"
          placeholder="e.g., Alex Johnson"
          style={{ width: "100%", padding: "8px", marginTop: "5px", border: "1px solid #ddd", borderRadius: "4px", boxSizing: "border-box" }}
        />
      </label>

      <label style={{ display: "block", marginBottom: "15px", fontWeight: "bold" }}>
        Course Name
        <input
          ref={courseNameRef}
          type="text"
          placeholder="e.g., React Fundamentals"
          style={{ width: "100%", padding: "8px", marginTop: "5px", border: "1px solid #ddd", borderRadius: "4px", boxSizing: "border-box" }}
        />
      </label>

      <label style={{ display: "block", marginBottom: "15px", fontWeight: "bold" }}>
        Feedback Message
        <textarea
          ref={messageRef}
          placeholder="Share your thoughts…"
          rows={4}
          style={{ width: "100%", padding: "8px", marginTop: "5px", border: "1px solid #ddd", borderRadius: "4px", boxSizing: "border-box" }}
        />
      </label>

      <label style={{ display: "block", marginBottom: "15px", fontWeight: "bold" }}>
        Rating (1–5)
        <input
          ref={ratingRef}
          type="number"
          min={1}
          max={5}
          step={1}
          placeholder="5"
          style={{ width: "100%", padding: "8px", marginTop: "5px", border: "1px solid #ddd", borderRadius: "4px", boxSizing: "border-box" }}
        />
      </label>

      <div style={{ display: "flex", gap: "10px" }}>
        <button type="submit" style={{ flex: 1, padding: "10px", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" }}>
          Submit Feedback
        </button>
        <button
          type="button"
          onClick={() => {
            formRef.current?.reset();
            studentNameRef.current?.focus();
          }}
          style={{ flex: 1, padding: "10px", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" }}
        >
          Reset
        </button>
      </div>
    </form>
  );
}