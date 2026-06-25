function Nav({ data, onChangeMode }) {
  return (
    <nav>
      <ul>
        {data.map((work) => (
          <li key={work.id}>
            <a href=""
              onClick={(e) => {
                e.preventDefault();
                onChangeMode(work.id);
              }}
            >
              {work.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
export default Nav;