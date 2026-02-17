import { useState } from "react"

import spam1 from "../assets/spam1.jpg"
import spam2 from "../assets/spam2.jpg"
import spam3 from "../assets/spam3.jpg"

import food1 from "../assets/food1.jpg"
import food2 from "../assets/food2.jpg"
import food3 from "../assets/food3.jpg"

import currency1 from "../assets/currency1.jpg"
import currency2 from "../assets/currency2.jpg"
import currency3 from "../assets/currency3.jpg"

function Projects() {
  const [currentImages, setCurrentImages] = useState([])
  const [currentIndex, setCurrentIndex] = useState(null)

  const openModal = (images, index) => {
    setCurrentImages(images)
    setCurrentIndex(index)
  }

  const closeModal = () => {
    setCurrentImages([])
    setCurrentIndex(null)
  }

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === currentImages.length - 1 ? 0 : prev + 1
    )
  }

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? currentImages.length - 1 : prev - 1
    )
  }

  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="project-container">

        {/* Spam Project */}
        <div className="project-card">
          <div className="project-images">
            {[spam1, spam2, spam3].map((img, index) => (
              <img
                key={index}
                src={img}
                alt=""
                onClick={() => openModal([spam1, spam2, spam3], index)}
              />
            ))}
          </div>
          <h3>SMS Spam Detection</h3>
          <p>Machine learning web app using SVM + Flask backend.</p>
          <div className="project-links">
  <a href="https://www.github.com/RamyaSathish-rgv/sms-spam" target="_blank">
    GitHub
  </a>
  <a 
  href="https://project-sigma-six-67.vercel.app/" 
  target="_blank" 
  rel="noopener noreferrer"
>
  Live Demo
</a>

</div>
        </div>

        {/* Food Project */}
        <div className="project-card">
          <div className="project-images">
            {[food1, food2, food3].map((img, index) => (
              <img
                key={index}
                src={img}
                alt=""
                onClick={() => openModal([food1, food2, food3], index)}
              />
            ))}
          </div>
          <h3>Food Delivery App</h3>
          <p>Responsive React-based food ordering interface.</p>
          <div className="project-links">
  <a href="https://www.github.com/RamyaSathish-rgv/delivery" target="_blank">
    GitHub
  </a>
<a 
  href="https://delivery-delta-tawny.vercel.app/" 
  target="_blank" 
  rel="noopener noreferrer"
>
  Live Demo
</a>
</div>
        </div>

        {/* Currency Project */}
        <div className="project-card">
          <div className="project-images">
            {[currency1, currency2, currency3].map((img, index) => (
              <img
                key={index}
                src={img}
                alt=""
                onClick={() => openModal([currency1, currency2, currency3], index)}
              />
            ))}
          </div>
          <h3>Currency Converter</h3>
          <p>Interactive currency converter using live API.</p>
          <div className="project-links">
  <a href="https://www.github.com/RamyaSathish-rgv/CurrencyCon" target="_blank">
    GitHub
  </a>
  <a 
  href="https://food-del-y92v.vercel.app/" 
  target="_blank" 
  rel="noopener noreferrer"
>
  Live Demo
</a>
</div>
        </div>

      </div>

      {/* Modal */}
      {currentIndex !== null && (
        <div className="image-modal">
          <button className="close-btn" onClick={closeModal}>✖</button>
          <button className="prev-btn" onClick={prevImage}>⬅</button>
          <img src={currentImages[currentIndex]} alt="Preview" />
          <button className="next-btn" onClick={nextImage}>➡</button>
        </div>
      )}
    </section>
  )
}

export default Projects
