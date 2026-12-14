public class User {
    private long id;
    private String name;
    private String email;
    private boolean isActive;
    private int age;
    private List<String> skills;
    private Address address;

    public static class Address {
        private String street;
        private int number;
        private String city;
        private String country;
    }
}
