@PostMapping("/users/{id}")
public ResponseEntity<UserDto> updateUser(
        @PathVariable Long id,
        @RequestParam(required = false, defaultValue = "false") boolean active,
        @RequestBody User user
) {
    if (user.getName() == null || user.getName().isEmpty()) {
        // Bad request if name is missing
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body("User name is required");
    }

    userService.update(id, user);
    // Return 200 OK with the updated user info
    return ResponseEntity.ok(user);
}
