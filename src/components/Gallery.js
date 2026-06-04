function Gallery({ images }) {
  return (
    <section className="gallery">
      {images.map((url, index) => (
        <img key={index} src={url} alt={`items ${index + 1}`} />

      ))}
    </section>
  )
}

export default Gallery;