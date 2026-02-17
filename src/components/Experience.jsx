function Experience() {
  return (
    <section id="experience" className="experience">
      <h2>Experience</h2>

      <div className="experience-wrapper">

        {/* Internship 1 */}
        <div className="experience-card">
          <div className="experience-left">
            <h3>ADVI Group of Companies</h3>
            <p className="role">
              Intern — Deployment of CUDA Python on NVIDIA Board
            </p>
            <span className="type">Internship</span>
          </div>

          <div className="experience-right">
            <ul>
              <li>Deployed CUDA-enabled Python applications on NVIDIA boards.</li>
              <li>Optimized GPU acceleration for performance improvement.</li>
              <li>Configured CUDA drivers and execution environments.</li>
              <li>Worked with parallel computing techniques.</li>
            </ul>
          </div>
        </div>

        {/* Internship 2 */}
        <div className="experience-card">
          <div className="experience-left">
            <h3>Livewire</h3>
            <p className="role">
              Intern — Storage in Virtual Private Cloud using S3
            </p>
            <span className="type">Internship</span>
          </div>

          <div className="experience-right">
            <ul>
              <li>Configured secure storage using Amazon S3.</li>
              <li>Implemented storage inside a Virtual Private Cloud (VPC).</li>
              <li>Managed bucket policies and access control.</li>
              <li>Strengthened cloud infrastructure understanding.</li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Experience
