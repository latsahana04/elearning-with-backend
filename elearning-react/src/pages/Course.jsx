import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

// Progress logic from script.js converted to React state:
//   completeLesson()  →  completeLesson() using useState + localStorage
//   updateProgress()  →  automatic via React re-render (no DOM needed)

const TOTAL_LESSONS = 3

const courses = [
  { id: 1, img: '/images/course1.jpg', title: 'Full-Stack Development' },
  { id: 2, img: '/images/course2.jpg', title: 'Data Science' },
  { id: 3, img: '/images/course3.jpg', title: 'Security & Networking' },
  { id: 4, img: '/images/course4.jpg', title: 'AI & Ethics' },
  { id: 5, img: '/images/course5.jpg', title: 'DevOps & Cloud Infrastructure' },
  { id: 6, img: '/images/course6.jpg', title: 'Creative Tech & Game Development' },
]

function Course() {
  const navigate = useNavigate()

  // Load saved progress from localStorage on first render
  // Same as: JSON.parse(localStorage.getItem("completedLessons")) || []
  const [completed, setCompleted] = useState(
    () => JSON.parse(localStorage.getItem('completedLessons')) || []
  )

  // "learn more" button → goes to /price and pre-fills the course name & price
  function selectCourse(title, price) {
    navigate(`/price?course=${encodeURIComponent(title)}&price=${price}`)
  }

  // Replaces completeLesson() from script.js
  function completeLesson(lesson) {
    if (!completed.includes(lesson)) {
      const updated = [...completed, lesson]
      setCompleted(updated)
      localStorage.setItem('completedLessons', JSON.stringify(updated))
    }
  }

  // percent recalculates automatically when `completed` state changes
  // No need for updateProgress() or document.getElementById
  const percent = Math.round((completed.length / TOTAL_LESSONS) * 100)

  return (
    <>
      <Navbar />

      {/* Video Section */}
      <section className="course-video">
        <h2 className="heading">Course Preview</h2>
        <div className="video-container">
          <iframe
            src="https://www.youtube.com/embed/nUGhepu5Dl0"
            title="Course Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      {/* Popular Courses */}
      <h1 className="heading">popular courses</h1>

      <section className="course">
        {courses.map(c => (
          <div className="box" key={c.id}>
            <span className="amount">$59.90</span>
            <img src={c.img} alt={c.title} />
            <div className="stars">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </div>
            <h3>{c.title}</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius saepe blanditiis
              explicabo in, voluptas quisquam doloribus? Perferendis ipsa explicabo nostrum ab
              alias eum autem dolorum nulla ipsam, eius, ex incidunt!
            </p>
            <a href="#" className="btn" onClick={e => { e.preventDefault(); selectCourse(c.title, '59.90') }}>learn more</a>
            <div className="icons">
              <p><i className="far fa-clock"></i> 2 hours</p>
              <p><i className="far fa-calendar"></i> 6 months</p>
              <p><i className="fas fa-book"></i> 12 modules</p>
            </div>
          </div>
        ))}
      </section>

      <Footer />
    </>
  )
}

export default Course
