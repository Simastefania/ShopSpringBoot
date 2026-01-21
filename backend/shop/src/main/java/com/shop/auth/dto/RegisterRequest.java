package com.shop.auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterRequest(

        @NotBlank(message = "Email-ul este obligatoriu.")
        @Email(message = "Email-ul este invalid.")
        String username,

        @NotBlank(message = "Parola este obligatorie.")
        @Size(min = 8, message = "Parola trebuie să aibă minim 8 caractere.")
        @Pattern(
                regexp = "^(?=.*[A-Z])(?=.*\\d).*$",
                message = "Parola trebuie să conțină o majusculă și un număr."
        )
        String password

) {}
