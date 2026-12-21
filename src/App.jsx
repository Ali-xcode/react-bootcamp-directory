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
      <Header studentCount={students.length} />
      <main className="page-content">
        <section className="directory-intro" aria-labelledby="page-title">
          <span className="eyebrow">
            <span className="eyebrow-line" />
            THE PEOPLE BEHIND THE PROGRESS
          </span>
          <h1 id="page-title">
            Meet your <span>community.</span>
          </h1>
          <p>
            A directory of curious minds learning, building, and growing
            together.
          </p>
        </section>

        <section className="directory" aria-label="Student directory">
          <div className="directory-toolbar">
            <div className="directory-heading">
              <h2>All students</h2>
              <span className="result-count">
                {students.length} students
              </span>
              {searchValue.trim() && (
                <span className="match-count">
                  {filteredStudents.length}{' '}
                  {filteredStudents.length === 1 ? 'match' : 'matches'}
                </span>
              )}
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
        <span>Bootcamp Directory</span>
        <span>Built for learners, by learners.</span>
      </footer>
    </div>
  );
}

export default App;
