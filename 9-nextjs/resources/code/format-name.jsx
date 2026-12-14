function formatName(user) {
  return user.firstName + " " + user.lastName;
}

const user = {
  firstName: "John",
  lastName: "Smith",
};

const element = <h1>{formatName(user)}!</h1>;
