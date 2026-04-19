package main

import (
	"fmt"
	"inomnia-backend/internal/application/commands"
	"inomnia-backend/internal/application/queries"
	infraAuth "inomnia-backend/internal/infrastructure/auth"
	"inomnia-backend/internal/infrastructure/db"
	"inomnia-backend/internal/infrastructure/email"
	"inomnia-backend/internal/infrastructure/http/handlers"
	authMiddleware "inomnia-backend/internal/infrastructure/http/middleware"
	"log"
	"net/http"
	"os"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"
	"github.com/joho/godotenv"
)

func main() {
	if err := godotenv.Load(); err != nil {
		log.Println("Sin archivo .env, usando variables de entorno del sistema")
	}

	dbPath := os.Getenv("DB_PATH")
	if dbPath == "" {
		dbPath = "inomnia.db"
	}
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	repo, err := db.NewSQLiteCitasRepo(dbPath)
	if err != nil {
		log.Fatalf("error abriendo DB: %v", err)
	}

	jwtSvc := infraAuth.NewJWTService()
	emailSvc := email.NewEmailService()

	citasH := handlers.NewCitasHandler(
		commands.NewAgendarCitaHandler(repo, emailSvc),
		commands.NewCambiarEstadoHandler(repo),
		queries.NewListarCitasHandler(repo),
		queries.NewObtenerCitaHandler(repo),
	)
	authH := handlers.NewAuthHandler(jwtSvc)

	r := chi.NewRouter()
	r.Use(middleware.Logger)
	r.Use(middleware.Recoverer)
	r.Use(cors.Handler(cors.Options{
		AllowedOrigins: []string{"*"},
		AllowedMethods: []string{"GET", "POST", "PATCH", "OPTIONS"},
		AllowedHeaders: []string{"Content-Type", "Authorization"},
	}))

	r.Post("/api/auth/login", authH.Login)
	r.Post("/api/auth/cambiar-password", authH.CambiarPassword)
	r.Post("/api/citas", citasH.Agendar)

	r.Group(func(r chi.Router) {
		r.Use(authMiddleware.RequireAuth(jwtSvc))
		r.Get("/api/citas", citasH.Listar)
		r.Get("/api/citas/{id}", citasH.Obtener)
		r.Patch("/api/citas/{id}/estado", citasH.CambiarEstado)
	})

	r.Get("/health", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
		fmt.Fprint(w, `{"ok":true}`)
	})

	log.Printf("Servidor en :%s", port)
	log.Fatal(http.ListenAndServe(":"+port, r))
}
