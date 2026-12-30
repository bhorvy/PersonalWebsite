import "../../App.css";

function BlogOne() {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center min-vw-100">
      <div
        className="col-lg-2 d-flex flex-column justify-content-center text-center div-style-3 mb-2 py-2"
        style={{ minHeight: "10vh", minWidth: "20vh" }}
      >
        <h2
          className="m-0"
          data-usal="text-fluid split-letter duration-1750 split-delay-75"
        >
          First Post
        </h2>
      </div>
      <div
        className="col-lg-2 d-flex flex-column justify-content-center div-style-3 my-2 text-center"
        style={{ minHeight: "20vh", minWidth: "70vh" }}
      >
        <p>This is the content of the first blog post.</p>
      </div>
    </div>
  );
}

export default BlogOne;
