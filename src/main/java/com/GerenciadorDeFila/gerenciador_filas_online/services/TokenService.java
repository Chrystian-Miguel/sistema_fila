package com.GerenciadorDeFila.gerenciador_filas_online.services;

import com.GerenciadorDeFila.gerenciador_filas_online.model.usuario.Usuario;
import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTCreationException;
import com.auth0.jwt.exceptions.JWTVerificationException;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneOffset;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class TokenService {

    @Value("${api.sercurity.token.secret}")
    private String secret;

    public String gerarToken(Usuario usuario) {

        try {
            Algorithm algorithm = Algorithm.HMAC256(secret);
            String token = JWT.create().withIssuer("auth-api")
                    .withSubject(usuario.getEmail())
                    .withClaim("role", usuario.getRole().toString()) // Adiciona a role como uma claim
                    .withExpiresAt(genExpirationDate()) // Token expira em 1 hora
                    .sign(algorithm);

            return token;

        } catch (JWTCreationException exception) {

            throw new RuntimeException("Erro ao gerar token", exception);
        }

    }

    private Instant genExpirationDate() {

        return Instant.now().plusSeconds(3600); // 1 hora em segundos
    }

    public String validateToken(String token) {

        Algorithm algorithm = Algorithm.HMAC256(secret);


        try {
            return JWT.require(algorithm)
            .withIssuer("auth-api")
            .build()
            .verify(token)
            .getSubject();
            
        } catch (JWTVerificationException exception) {

            System.out.println("Erro na validação do token: " + exception.getMessage());
            return "";
            
        }

    }



}
