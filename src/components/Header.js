function Header(props) {
  return(
    <header>
      <div className="container flex">
        <h1>Components</h1>
        <nav>
          <ul className="flex">
            <li><a href="#">Home</a></li>
            <li><a href="#">Gallery</a></li>
            <li><a href="#">More</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
export default Header;