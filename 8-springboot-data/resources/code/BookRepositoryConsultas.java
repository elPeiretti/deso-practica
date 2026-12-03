@Repository
public interface BookRepository extends JpaRepository<Book, Long> {

    Optional<Book> findByTitle(String title);

    List<Book> findByAuthorAndPublisherName(String author, String publisherName);

    List<Book> findTop3ByOrderByIdDesc();
}
