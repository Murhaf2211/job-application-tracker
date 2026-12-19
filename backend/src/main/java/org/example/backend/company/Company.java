package org.example.backend.company;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.With;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@With
@Document(collection = "companies")
public record Company(
        @Id String id,
        @NotBlank(message = "Company name is required") String name,
        String contactPerson,
        String jobTitle,
        String phone,
        @Email(message = "Email must be valid") String email,
        String companyWebPage,
        @Pattern(regexp = "Pending|Waiting|Negative|Positive",
                message = "Status must be Pending, Waiting, Negative or Positive") String status,
        String date,
        String moreInfo,
        String meetingDate
) {
}
