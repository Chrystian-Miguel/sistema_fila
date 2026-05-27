package com.GerenciadorDeFila.gerenciador_filas_online.infra.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity

public class SecurityConfig {
    
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http, SecurityFilter securityFilter, CustomAuthenticationEntryPoint customAuthenticationEntryPoint) throws Exception {
        return http
                .cors(Customizer.withDefaults()) // Habilita a configuração de CORS do WebConfig
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/auth/login").permitAll()
                        .requestMatchers("api/senha/gerar-senha").permitAll()
                        .requestMatchers(HttpMethod.OPTIONS).permitAll() // Permite todas as requisições OPTIONS
                        .requestMatchers("/api/auth/registro").permitAll()
                        .requestMatchers("/api/auth/registroadmin").hasAuthority("ROLE_ADMIN")
                        .requestMatchers("/api/setores/**").hasAnyAuthority( "ROLE_ADMIN","ROLE_ATENDENTE")
                        .requestMatchers("/api/fila/**").hasAnyAuthority( "ROLE_ADMIN","ROLE_ATENDENTE")
                        .requestMatchers("/api/servicos/**").authenticated()
                        .requestMatchers("/api/prioridades/**").authenticated()
                        .requestMatchers("/api/caixas/**").authenticated()
                        .requestMatchers("/swagger-ui/**", "/v3/api-docs/**").permitAll() // Libera acesso ao Swagger
                        .requestMatchers("/v3/api-docs.yaml").permitAll()
                        .anyRequest().authenticated()
                )
                .exceptionHandling(exception -> exception.authenticationEntryPoint(customAuthenticationEntryPoint))
                .addFilterBefore(securityFilter, UsernamePasswordAuthenticationFilter.class)
                .build();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration)
            throws Exception {

        return authenticationConfiguration.getAuthenticationManager();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();

    }
}
