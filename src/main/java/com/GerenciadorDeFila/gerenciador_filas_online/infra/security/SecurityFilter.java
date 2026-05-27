package com.GerenciadorDeFila.gerenciador_filas_online.infra.security;

import java.io.IOException;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import com.GerenciadorDeFila.gerenciador_filas_online.services.AuthService;
import com.GerenciadorDeFila.gerenciador_filas_online.services.TokenService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class SecurityFilter extends OncePerRequestFilter {

    private final TokenService tokenService;
    private final AuthService authService;

    public SecurityFilter(TokenService tokenService, AuthService authService) {
        this.tokenService = tokenService;
        this.authService = authService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        var token = this.recoverToken(request);

        if (token != null) {
            var login = tokenService.validateToken(token);
            
            if (login != null && !login.isEmpty()) {
                UserDetails user = authService.loadUserByUsername(login);
                

                System.out.println("Usuário autenticado: " + user.getUsername());
                System.out.println("Permissões: " + user.getAuthorities());

                var authentication = new UsernamePasswordAuthenticationToken(user, null, user.getAuthorities());
                SecurityContextHolder.getContext().setAuthentication(authentication);
            } else {
                System.out.println("Token inválido ou expirado.");
            }

        } else {
             System.out.println("Token não encontrado na requisição.");
        }
        filterChain.doFilter(request, response); // Esta chamada deve ocorrer apenas uma vez, no final.
    }

    private String recoverToken(HttpServletRequest request) {

        var authHeader = request.getHeader("Authorization");

        if (authHeader == null)
            return null;

        return authHeader.replace("Bearer ", "");
    }

}