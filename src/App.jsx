import { useState } from 'react';
import Header from './components/Header.jsx';
import SearchBar from './components/SearchBar.jsx';
import StudentList from './components/StudentList.jsx';
import initialStudents from './data/students.js';

function App() {
  const [students] = useState(initialStudents);
  const [searchValue, setSearchValue] = useState('');
  const normalizedSearch = searchValue.trim().toLowerCase();
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(normalizedSearch) ||
      student.course.toLowerCase().includes(normalizedSearch),
  );

  return (
    <div className="app-shell">
      <Header />
      <main className="page-content">
        <section className="directory-intro" aria-labelledby="page-title">
          <p className="eyebrow">ETHIOPIA</p>
          <h1 id="page-title">Bootcamp student directory</h1>
          <p>
            Meet the learners building their next chapter across Ethiopia.
          </p>
        </section>

        <section className="directory" aria-label="Student directory">
          <div className="directory-toolbar">
            <div className="directory-heading">
              <h2>All students</h2>
              <span className="result-count" aria-live="polite">
                {normalizedSearch
                  ? `${filteredStudents.length} of ${students.length} students`
                  : `${students.length} students`}
              </span>
            </div>
            <SearchBar
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              onClear={() => setSearchValue('')}
            />
          </div>
          <StudentList
            students={filteredStudents}
            searchValue={searchValue.trim()}
            onClearSearch={() => setSearchValue('')}
          />
        </section>
      </main>
      <footer className="site-footer">
        <span>Ethiopia Bootcamp Directory</span>
        <span>Fictional student profiles for demonstration.</span>
      </footer>
    </div>
  );
}

export default App;
