@Repository
public interface BookRepository extends JpaRepository<Book, Long> {

    Optional<Book> findByTitle(String title);

    List<Book> findByAuthorAndPublisherName(String author, String publisherName);

    List<Book> findTop3ByOrderByIdDesc();

    @Query("SELECT b FROM Book b WHERE b.author = :author AND b.publisher.name = :publisherName")
    List<Book> findByAuthorAndPublisher(@Param("author") String author, @Param("publisherName") String publisherName);

    @Query("SELECT COUNT(b) FROM Book b WHERE b.publisher.name = :publisherName")
    long countByPublisherName(@Param("publisherName") String publisherName);
}
