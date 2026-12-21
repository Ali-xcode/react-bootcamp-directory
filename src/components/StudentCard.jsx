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
        <div className="avatar-wrap">
          <img
            className="student-avatar"
            src={student.image}
            alt=""
            loading="lazy"
            onError={(event) => {
              event.currentTarget.hidden = true;
              event.currentTarget.nextElementSibling.hidden = false;
            }}
          />
          <span className="avatar-fallback" hidden aria-hidden="true">
            {getInitials(student.name)}
          </span>
        </div>
        <span className="student-id">{student.id}</span>
      </div>

      <div className="student-details">
        <h3>{student.name}</h3>
        <a className="student-email" href={`mailto:${student.email}`}>
          {student.email}
        </a>
      </div>

      <div className="student-card-footer">
        <span className="course-label">SPECIALIZATION</span>
        <span className="course-name">{student.course}</span>
      </div>
    </article>
  );
}

export default StudentCard;
