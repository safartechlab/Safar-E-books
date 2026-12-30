import BookShelf from "./BookShelf";

function FreeBooks() {
  return (
    <BookShelf
      libraryCards
      title="Free Books"
      subtitle="Start reading right away — no payment needed."
      access="free"
      limit={10}
      viewAllTo="/library?access=free"
      hideWhenEmpty
    />
  );
}

export default FreeBooks;