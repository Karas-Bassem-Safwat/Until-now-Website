# UntilNow

Course resources hub: pick a subject, then browse its lectures, labs, sheets, summaries and exams.

## Structure

```
src/
  api/        axios client (VITE_API_URL)
  components/ Navbar, Section, Title, Content, Note
  config/     section keys, labels and icons
  context/    subjects list shared by Navbar and Home
  hooks/      useSubjects, useSubjectContent (polling)
  pages/      Home, SubjectPage
  styles/     style.css (original design) + filter.css (section filter)
```

## Run

```
npm install
npm run dev
```
