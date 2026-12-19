package org.example.backend.auth;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "users")
public record AppUser(
        @Id String id,
        String name,
        @Indexed(unique = true) String username,
        @Indexed(unique = true) String email,
        String passwordHash
) {
}
