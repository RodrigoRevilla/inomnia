package middleware

import (
	"net/http"
	"strings"

	domainAuth "inomnia-backend/internal/domain/auth"
)

func RequireAuth(svc domainAuth.TokenService) func(http.Handler) http.Handler {
	return func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			header := r.Header.Get("Authorization")
			if header == "" || !strings.HasPrefix(header, "Bearer ") {
				http.Error(w, `{"ok":false,"error":"no autorizado"}`, http.StatusUnauthorized)
				return
			}

			tokenStr := strings.TrimPrefix(header, "Bearer ")
			_, err := svc.Validar(tokenStr)
			if err != nil {
				http.Error(w, `{"ok":false,"error":"token inválido"}`, http.StatusUnauthorized)
				return
			}

			next.ServeHTTP(w, r)
		})
	}
}
