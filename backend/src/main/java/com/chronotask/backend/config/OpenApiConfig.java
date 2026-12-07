package com.chronotask.backend.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI chronoTaskOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("ChronoTask API")
                        .version("1.0.0")
                        .description("API REST para la gestión inteligente de misiones, carpetas, enfoque y usuarios de ChronoTask.")
                        .contact(new Contact()
                                .name("David Ricardo Marca Salazar")
                                .url("https://github.com")));
    }
}