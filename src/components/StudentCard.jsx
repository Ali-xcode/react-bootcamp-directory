function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');
}

function StudentCard({ student }) {
  return (
    <article className="student-card">
      <div className="student-card-top">
        <span className="student-avatar" aria-hidden="true">
          {getInitials(student.name)}
        </span>
        <span className="student-id">{student.id}</span>
      </div>

      <div className="student-details">
        <h3>{student.name}</h3>
        <a className="student-email" href={`mailto:${student.email}`}>
          {student.email}
        </a>
      </div>

      <div className="student-card-footer">
        <span className="course-name">{student.course}</span>
        <span className="student-city">{student.city}</span>
      </div>
    </article>
  );
}

export default StudentCard;
