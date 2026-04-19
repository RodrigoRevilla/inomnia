package handlers

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"strings"

	domainAuth "inomnia-backend/internal/domain/auth"
)

type AuthHandler struct {
	jwt domainAuth.TokenService
}

func NewAuthHandler(jwt domainAuth.TokenService) *AuthHandler {
	return &AuthHandler{jwt: jwt}
}

func (h *AuthHandler) Login(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Usuario  string `json:"usuario"`
		Password string `json:"password"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		respondErr(w, http.StatusBadRequest, "cuerpo inválido")
		return
	}

	if req.Usuario != getEnv("ADMIN_USER", "admin") ||
		req.Password != getEnv("ADMIN_PASS", "inomnia2024") {
		respondErr(w, http.StatusUnauthorized, "credenciales incorrectas")
		return
	}

	token, err := h.jwt.Generar(req.Usuario)
	if err != nil {
		respondErr(w, http.StatusInternalServerError, "error generando token")
		return
	}
	respond(w, http.StatusOK, map[string]string{"token": token})
}

func (h *AuthHandler) CambiarPassword(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Usuario    string `json:"usuario"`
		PassActual string `json:"passActual"`
		PassNueva  string `json:"passNueva"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		respondErr(w, http.StatusBadRequest, "cuerpo inválido")
		return
	}

	if req.Usuario != getEnv("ADMIN_USER", "admin") ||
		req.PassActual != getEnv("ADMIN_PASS", "inomnia2024") {
		respondErr(w, http.StatusUnauthorized, "credenciales incorrectas")
		return
	}

	if len(req.PassNueva) < 6 {
		respondErr(w, http.StatusBadRequest, "la contraseña debe tener al menos 6 caracteres")
		return
	}

	os.Setenv("ADMIN_PASS", req.PassNueva)
	if err := actualizarEnv("ADMIN_PASS", req.PassNueva); err != nil {
		log.Printf("advertencia: no se pudo escribir .env: %v", err)
	}

	respond(w, http.StatusOK, map[string]string{"mensaje": "contraseña actualizada"})
}

func actualizarEnv(key, value string) error {
	contenido, err := os.ReadFile(".env")
	if err != nil {
		return os.WriteFile(".env", []byte(fmt.Sprintf("%s=%s\n", key, value)), 0600)
	}

	lineas := strings.Split(string(contenido), "\n")
	encontrado := false
	for i, linea := range lineas {
		if strings.HasPrefix(linea, key+"=") {
			lineas[i] = fmt.Sprintf("%s=%s", key, value)
			encontrado = true
			break
		}
	}
	if !encontrado {
		lineas = append(lineas, fmt.Sprintf("%s=%s", key, value))
	}

	return os.WriteFile(".env", []byte(strings.Join(lineas, "\n")), 0600)
}

func getEnv(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}
