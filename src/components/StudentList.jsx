import StudentCard from './StudentCard.jsx';

function StudentList({ students, searchValue, onClearSearch }) {
  if (students.length === 0) {
    return (
      <div className="empty-state" role="status">
        <span className="empty-icon" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none">
            <circle cx="21" cy="21" r="12" />
            <path d="m30 30 9 9M16 21h10" />
          </svg>
        </span>
        <h3>No students found.</h3>
        <p>
          We couldn&apos;t find anyone matching &ldquo;{searchValue}&rdquo;.
          Try a different name or course.
        </p>
        <button
          className="empty-clear-button"
          type="button"
          onClick={onClearSearch}
        >
          Clear search
        </button>
      </div>
    );
  }

  return (
    <div className="student-grid">
      {students.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  );
}

export default StudentList;
