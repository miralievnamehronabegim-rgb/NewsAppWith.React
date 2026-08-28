function NewsForm({ category, setCategory, search, setSearch, handleSubmit }) {
  return (
    <form className="main__form" onSubmit={handleSubmit}>
      <select
        className="main__form-select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="business">business</option>
        <option value="entertainment">entertainment</option>
        <option value="general">general</option>
        <option value="health">health</option>
        <option value="science">science</option>
        <option value="sports">sports</option>
        <option value="technology">technology</option>
      </select>

      <input
        required
        type="text"
        placeholder="Search..."
        className="main__form-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button className="main__form-btn">Submit</button>
    </form>
  );
}

export default NewsForm;
