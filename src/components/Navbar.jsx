function Navbar() {
  return (
    <nav style={styles.nav}>
      <h1>MyPortfolio</h1>
      <ul style={styles.ul}>
  <li><a href="#home">Home</a></li>
  <li><a href="#about">About</a></li>
  <li><a href="#skills">Skills</a></li>
  <li><a href="#experience">Experience</a></li>
  <li><a href="#projects">Projects</a></li>
  <li><a href="#contact">Contact</a></li>
</ul>

    </nav>
  )
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 10%",
    background: "#343d4d",
    position: "sticky",
    top: 0
  },
  ul: {
  display: "flex",
  listStyle: "none",
  gap: "20px"
}

}

export default Navbar
