import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const getPosts = async () => {
      try {
        setLoading(true);
        const response = await axios.get("https://dummyjson.com/posts");
        setPosts(response.data.posts);
      } catch (error) {
        console.error("Ошибка при получении постов:", error);
      } finally {
        setLoading(false);
      }
    };

    getPosts();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!title.trim() || !body.trim()) {
      setError("Заполните все поля!");
      return;
    }

    try {
      setSending(true);

      const response = await axios.post(
        "https://dummyjson.com/posts/add",
        {
          title,
          body,
          userId: 1,
        }
      );

      setPosts((prevPosts) => [response.data, ...prevPosts]);
      setMessage("Пост успешно добавлен!");
      setTitle("");
      setBody("");
    } catch (error) {
      console.error("Ошибка при добавлении поста:", error);
      setError("Произошла ошибка при добавлении поста.");
    } finally {
      setSending(false);
    }
  };

  const deletePost = (id) => {
    setPosts((prevPosts) => prevPosts.filter((post) => post.id !== id));
  };

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <div className="container">
        <header className="page-header">
          <span className="badge">React + Axios</span>
          <h1>React Posts</h1>
          <p>Работа с DummyJSON API: GET + POST</p>
        </header>

        <form className="post-form" onSubmit={handleSubmit}>
          <h2>Создать новый пост</h2>

          <div className="form-group">
            <label htmlFor="title">Заголовок</label>
            <input
              id="title"
              type="text"
              placeholder="Введите заголовок..."
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="body">Текст поста</label>
            <textarea
              id="body"
              placeholder="Введите текст поста..."
              value={body}
              onChange={(event) => setBody(event.target.value)}
            />
          </div>

          {error && <p className="error-message">{error}</p>}
          {message && <p className="success-message">{message}</p>}

          <button className="submit-button" type="submit" disabled={sending}>
            {sending ? "Отправка..." : "Отправить"}
          </button>
        </form>

        <section className="posts-section">
          <div className="posts-top">
            <div>
              <h2>Список постов</h2>
              <p>Найдено: {filteredPosts.length}</p>
            </div>

            <input
              className="search-input"
              type="text"
              placeholder="Поиск по заголовку..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          {loading ? (
            <div className="loader-block">
              <div className="loader"></div>
              <p>Загрузка постов...</p>
            </div>
          ) : (
            <div className="posts">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <article className="post-card" key={post.id}>
                    <span className="post-number">POST #{post.id}</span>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                    <button
                      className="delete-button"
                      type="button"
                      onClick={() => deletePost(post.id)}
                    >
                      Удалить
                    </button>
                  </article>
                ))
              ) : (
                <div className="not-found">Посты не найдены</div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
